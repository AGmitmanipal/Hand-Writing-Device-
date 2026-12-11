const Buy = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-5 pb-12 pt-28">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-7 shadow-lg sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Project status</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Prototype, not a product</h1>
        <p className="mt-4 leading-relaxed text-slate-700">
          This repository demonstrates a software workflow. It does not offer a physical device for sale,
          a clinical service, or integration with hospital systems.
        </p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Implemented in this repository</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>React frontend for participant details and manual sensor-value entry.</li>
          <li>Express/MongoDB API for saving participant details.</li>
          <li>Flask API for inference with a scikit-learn model trained on synthetic data.</li>
          <li>Model metadata and a reproducible training script.</li>
        </ul>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Not implemented</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>Physical sensor capture, calibration, or hardware drivers.</li>
          <li>Clinical validation, diagnosis, injury prediction, or treatment guidance.</li>
          <li>Commercial ordering, patient tracking, or hospital-system integration.</li>
        </ul>
      </section>
    </main>
  )
}

export default Buy
