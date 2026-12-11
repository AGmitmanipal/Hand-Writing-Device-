import React from "react";

const Contacts = () => {
  return (
    <div className="pt-15 min-h-screen bg-gradient-to-br from-purple-100 to-blue-200 flex flex-col items-center p-6">
      
      <header className="w-full bg-blue-600 text-white py-6 shadow-md text-center">
        <h1 className="text-3xl font-bold">Contact Us</h1>
      </header>

      <main className="max-w-3xl mt-10 space-y-10">
        
        <section className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Medical Support</h2>
          <p className="text-gray-700 mb-2">
            For guidance on using the device for patient assessment:
          </p>
          <p className="text-gray-600"><strong>Email:</strong> support@handwritingdevice.com</p>
          <p className="text-gray-600"><strong>Phone:</strong> +91 12345 67890</p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Corporate Office</h2>
          <p className="text-gray-700 mb-2">
            Visit for demonstrations or professional inquiries:
          </p>
          <p className="text-gray-600">
            123 HealthTech Avenue, Bengaluru, India
          </p>
        </section>

        <section className="bg-white rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Follow Us</h2>
          <p className="text-gray-700 mb-2">
            Updates, research, and device tips:
          </p>
          <p className="text-gray-600">Twitter | LinkedIn | Instagram | Facebook</p>
        </section>

      </main>

      <footer className="mt-16 text-gray-600 text-center">
        &copy; 2025 Handwriting Device. All rights reserved.
      </footer>
    </div>
  );
};

export default Contacts;
