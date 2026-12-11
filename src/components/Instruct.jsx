const Instruct = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-5 pb-12 pt-28">
      <section className="mx-auto max-w-3xl">
        <header className="rounded-2xl bg-blue-800 p-6 text-white shadow-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Manual demo workflow</p>
          <h1 className="mt-2 text-3xl font-bold">Run the software prototype</h1>
          <p className="mt-3 text-blue-100">There is no physical sensor connection in the current implementation.</p>
        </header>

        <ol className="mt-6 space-y-4">
          <li className="rounded-xl bg-white p-5 shadow">
            <h2 className="font-semibold text-slate-900">1. Start the services</h2>
            <p className="mt-1 text-slate-700">Follow the README to start MongoDB, the Express user API, the Flask ML API, and the Vite frontend.</p>
          </li>
          <li className="rounded-xl bg-white p-5 shadow">
            <h2 className="font-semibold text-slate-900">2. Enter participant details</h2>
            <p className="mt-1 text-slate-700">The demo sends these details to the user API, which stores them in MongoDB.</p>
          </li>
          <li className="rounded-xl bg-white p-5 shadow">
            <h2 className="font-semibold text-slate-900">3. Enter six feature values manually</h2>
            <p className="mt-1 text-slate-700">Provide numeric values for accelerometer X/Y/Z and gyroscope X/Y/Z. The form does not read a device or assign physical units.</p>
          </li>
          <li className="rounded-xl bg-white p-5 shadow">
            <h2 className="font-semibold text-slate-900">4. Review the demo output</h2>
            <p className="mt-1 text-slate-700">The Flask API returns a synthetic proxy score. It is not a measure of an individual’s writing ability or health.</p>
          </li>
        </ol>

        <p className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          Do not use this prototype or its score for diagnosis, treatment, injury assessment, or other medical decisions.
        </p>
      </section>
    </main>
  )
}

export default Instruct
