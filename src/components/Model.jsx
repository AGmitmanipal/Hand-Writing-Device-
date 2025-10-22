import React, { useState } from "react";

const Model = () => {
  const [formData, setFormData] = useState({
    ax: "",
    ay: "",
    az: "",
    gx: "",
    gy: "",
    gz: "",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          Object.fromEntries(
            Object.entries(formData).map(([k, v]) => [k, parseFloat(v) || 0])
          )
        ),
      });

      const data = await response.json();
      if (response.ok) {
        setResult(data.ability_score);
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-blue-500 p-6 text-white relative top-15">
      <h1 className="text-3xl font-bold mb-6 text-center">Ability Score Predictor</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-800 rounded-2xl p-8 shadow-2xl w-full max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Enter Sensor Values
        </h2>

        {["ax", "ay", "az", "gx", "gy", "gz"].map((field) => (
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
              required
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

      {result !== null && (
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

