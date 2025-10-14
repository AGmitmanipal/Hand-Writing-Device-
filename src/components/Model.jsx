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
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ax: parseFloat(formData.ax),
          ay: parseFloat(formData.ay),
          az: parseFloat(formData.az),
          gx: parseFloat(formData.gx),
          gy: parseFloat(formData.gy),
          gz: parseFloat(formData.gz),
        }),
      });

      const data = await response.json();
      setResult(data.ability_score);
    } catch (error) {
      console.error("Error:", error);
      setResult("Error fetching prediction");
    }

    setLoading(false);
  };

  return (
    <div className="relative top-[55px] pt-[50px] flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-blue-500 p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Ability Score Predictor</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-800 rounded-2xl p-8 shadow-2xl w-full max-w-md"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          Enter Sensor Values
        </h2>

        {["ax", "ay", "az", "gx", "gy", "gz"].map((field) => (
          <div key={field} className="mb-4">
            <label className="block font-medium mb-1 uppercase">{field}</label>
            <input
              type="number"
              step="any"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
          disabled={loading}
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
    </div>
  );
};

export default Model;
