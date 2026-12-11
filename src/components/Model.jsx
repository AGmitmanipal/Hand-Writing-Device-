import React, { useEffect, useState } from "react";

const FIELDS = ["ax", "ay", "az", "gx", "gy", "gz"];

const Model = () => {
  const [formData, setFormData] = useState(
    FIELDS.reduce((acc, field) => ({ ...acc, [field]: "" }), {})
  );
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelInfo, setModelInfo] = useState(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_ML_API_URL || "http://localhost:5000";
    fetch(`${apiUrl}/model`)
      .then((response) => response.ok ? response.json() : null)
      .then((data) => setModelInfo(data))
      .catch(() => setModelInfo(null));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null); // clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    // Prepare payload: convert to float
    const payload = {};
    for (let key of FIELDS) {
      const value = formData[key].trim();
      if (value === "") {
        setError(`Field ${key} cannot be empty`);
        setLoading(false);
        return;
      }
      const number = parseFloat(value);
      if (isNaN(number)) {
        setError(`Field ${key} must be a valid number`);
        setLoading(false);
        return;
      }
      payload[key] = number;
    }

    try {
      const apiUrl = import.meta.env.VITE_ML_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data.ability_score.toFixed(2));
      } else {
        setError(data.error || "Prediction failed");
      }
    } catch (err) {
      console.error(err);
      setError("Network error: Could not reach server");
    }

    setLoading(false);
  };

  return (
    <div className="pt-20 flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-blue-500 p-6 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">Ability Score Predictor</h1>
      {modelInfo?.data_provenance?.synthetic && (
        <p className="mb-6 max-w-2xl rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
          Demo model: trained on synthetic proxy data and not clinically validated.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-800 rounded-2xl p-8 shadow-2xl w-full max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">Enter Sensor Values</h2>

        {FIELDS.map((field) => (
          <div key={field} className="mb-4">
            <label htmlFor={field} className="block font-medium mb-1 uppercase">
              {field}
            </label>
            <input
              type="number"
              step="any"
              name={field}
              id={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
        >
          {loading ? "Predicting..." : "Predict"}
        </button>
      </form>

      {result && (
        <div className="mt-6 bg-white text-blue-800 rounded-xl shadow-lg p-4 w-full max-w-sm text-center">
          <h3 className="text-xl font-semibold">Predicted Ability Score</h3>
          <p className="text-3xl font-bold mt-2">{result}</p>
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-200 text-red-800 rounded-xl shadow-lg p-4 w-full max-w-sm text-center">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default Model;
