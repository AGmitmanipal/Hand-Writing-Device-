import React from "react";

const Buy = () => {
  return (
    <div className="pt-15 min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center p-6">
      
      <header className="w-full bg-blue-600 text-white py-6 shadow-md text-center">
        <h1 className="text-3xl font-bold">Purchase the Handwriting Assessment Device</h1>
      </header>

      <main className="max-w-4xl mt-10 space-y-10">
        <section className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Device Overview</h2>
          <p className="text-gray-700 mb-4">
            Accurately predicts hand injuries using handwriting ability scores. Ideal for clinics, hospitals, and rehabilitation centers.
          </p>
          <p className="text-xl font-bold text-blue-600">₹1999</p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Why Choose This Device?</h2>
          <ul className="list-disc list-inside space-y-3 text-gray-700 max-w-xl mx-auto">
            <li>Clinical-grade handwriting analysis for injury prediction.</li>
            <li>Easy-to-use device with real-time scoring.</li>
            <li>Track patient progress and support rehabilitation programs.</li>
            <li>Compatible with hospital systems and electronic records.</li>
          </ul>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">How to Order</h2>
          <p className="text-gray-700">
            Contact our sales team via the Contact page or purchase from our official store. Bulk orders and institutional setups are supported.
          </p>
        </section>
      </main>

      <footer className="mt-16 text-gray-600 text-center">
        &copy; 2025 Handwriting Device. All rights reserved.
      </footer>
    </div>
  );
};

export default Buy;

