import { useEffect, useState } from "react"

const FIELDS = ["ax", "ay", "az", "gx", "gy", "gz"]
const FIELD_LABELS = {
  ax: "Accelerometer X (ax)",
  ay: "Accelerometer Y (ay)",
  az: "Accelerometer Z (az)",
  gx: "Gyroscope X (gx)",
  gy: "Gyroscope Y (gy)",
  gz: "Gyroscope Z (gz)",
}
const EMPTY_FORM = Object.fromEntries(FIELDS.map(field => [field, ""]))
const ML_API_URL = import.meta.env.VITE_ML_API_URL || "http://localhost:5000"

const Model = () => {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [modelInfo, setModelInfo] = useState(null)
  const [modelStatus, setModelStatus] = useState("loading")

  useEffect(() => {
    let active = true
    fetch(`${ML_API_URL}/model`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Model details returned HTTP ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        if (active) {
          setModelInfo(data)
          setModelStatus("available")
        }
      })
      .catch(() => {
        if (active) {
          setModelStatus("unavailable")
        }
      })

    return () => {
      active = false
    }
  }, [])

  const handleChange = (event) => {
    setFormData(previous => ({ ...previous, [event.target.name]: event.target.value }))
    setError("")
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")
    setResult(null)

    const payload = {}
    for (const field of FIELDS) {
      const value = formData[field].trim()
      if (!value) {
        setError(`${FIELD_LABELS[field]} is required.`)
        return
      }

      const number = Number(value)
      if (!Number.isFinite(number)) {
        setError(`${FIELD_LABELS[field]} must be a finite number.`)
        return
      }
      payload[field] = number
    }

    setLoading(true)
    try {
      const response = await fetch(`${ML_API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setError(data.error || `Prediction request failed (HTTP ${response.status}).`)
        return
      }
      if (typeof data.ability_score !== "number" || !Number.isFinite(data.ability_score)) {
        setError("The prediction service returned an invalid response.")
        return
      }

      setResult(data.ability_score)
    } catch {
      setError("Could not reach the prediction service. Check that the ML API is running.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-4 pb-12 pt-24 text-white sm:px-6">
      <section className="mx-auto max-w-2xl">
        <header className="mb-6 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Interactive software demo</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Sensor feature score</h1>
          <p className="mt-3 text-blue-100">
            Enter six numeric sensor features to request a prediction from the ML API.
            Values are entered manually; physical sensor capture is not implemented.
          </p>
        </header>

        <aside className="mb-6 rounded-xl border border-amber-300/70 bg-amber-50 p-4 text-sm text-amber-950" role="note">
          <strong>Prototype limitation:</strong> The model was trained on synthetic proxy data.
          Its 0–100 output is not a validated measure of writing ability, injury risk, or clinical probability.
          Do not use it for medical decisions.
          <p className="mt-2" aria-live="polite">
            {modelStatus === "loading" && "Checking model details…"}
            {modelStatus === "available" && `Model details loaded (${modelInfo.training_rows} synthetic rows).`}
            {modelStatus === "unavailable" && "Model details are unavailable; the ML service may be offline."}
          </p>
        </aside>

        <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
          <h2 className="mb-1 text-xl font-semibold">Enter sensor features</h2>
          <p className="mb-6 text-sm text-slate-600">Use numeric values from a dataset. The prototype does not connect to a device.</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {FIELDS.map(field => (
              <div key={field}>
                <label htmlFor={field} className="mb-1 block text-sm font-medium text-slate-800">
                  {FIELD_LABELS[field]}
                </label>
                <input
                  type="number"
                  step="any"
                  inputMode="decimal"
                  name={field}
                  id={field}
                  value={formData[field]}
                  onChange={handleChange}
                  aria-invalid={Boolean(error && error.startsWith(FIELD_LABELS[field]))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
            ))}
          </div>

          {error && <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Requesting prediction…" : "Run demo prediction"}
          </button>
        </form>

        {result !== null && (
          <section className="mt-6 rounded-2xl border border-cyan-200 bg-white p-6 text-center text-slate-900 shadow-xl" role="status">
            <h2 className="text-lg font-semibold">Synthetic proxy score</h2>
            <p className="mt-2 text-4xl font-bold text-blue-800">{result.toFixed(2)} <span className="text-xl">/ 100</span></p>
            <p className="mt-2 text-sm text-slate-600">Demo output only. This is not a clinical or real-world probability.</p>
          </section>
        )}
      </section>
    </main>
  )
}

export default Model
