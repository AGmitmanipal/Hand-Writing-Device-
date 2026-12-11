import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center justify-center text-center p-6">
      
      {/* Hero Section */}
      <section className="max-w-4xl">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">
          Predict Hand Injuries with Handwriting Analysis
        </h1>
        <p className="text-lg text-gray-700 mb-10">
          Our device evaluates your handwriting ability score to assess potential hand injuries.
          It’s designed for medical professionals, therapists, and rehabilitation specialists.
        </p>
        
        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">Accurate Assessment</h3>
            <p className="text-gray-600">
              Analyze handwriting patterns to detect muscle fatigue, tremors, or potential injuries.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">Real-Time Feedback</h3>
            <p className="text-gray-600">
              Get instant evaluation of handwriting ability scores with predictive injury reports.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-2">Data-Driven Therapy</h3>
            <p className="text-gray-600">
              Track improvements over time and support rehabilitation with actionable insights.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-gray-600">
        &copy; 2025 Handwriting Device. Medical assessment tool. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
