import React from "react";

const Instruct = () => {
  return (
    <div className="pt-15 min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center p-6">
      
      <header className="w-full bg-blue-600 text-white py-6 shadow-md text-center">
        <h1 className="text-3xl font-bold">How to Use the Device</h1>
      </header>

      <main className="max-w-4xl mt-10 space-y-10">
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">1. Setup</h2>
          <p className="text-gray-700">
            Connect your device to the computer or tablet using the provided cable. Ensure drivers are installed and the device is calibrated.
          </p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">2. Performing the Test</h2>
          <p className="text-gray-700">
            Write naturally on the device surface. The device measures handwriting patterns, pressure, speed, and tremors to generate an ability score.
          </p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">3. Understanding Results</h2>
          <p className="text-gray-700">
            The device predicts the likelihood of hand injuries based on your handwriting ability score. Use the insights for medical assessment or rehabilitation planning.
          </p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-4">4. Tips for Accurate Results</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Write in a relaxed, natural posture to avoid skewed results.</li>
            <li>Ensure the device surface is clean and responsive.</li>
            <li>Repeat tests regularly to track rehabilitation progress.</li>
          </ul>
        </section>
      </main>

      <footer className="mt-16 text-gray-600 text-center">
        &copy; 2025 Handwriting Device. All rights reserved.
      </footer>
    </div>
  );
};

export default Instruct;
