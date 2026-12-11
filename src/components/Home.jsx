const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-5 pb-12 pt-28">
      <section className="mx-auto max-w-5xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Full-stack engineering prototype</p>
        <h1 className="text-4xl font-extrabold text-slate-950 sm:text-5xl">
          Handwriting sensor-score demo
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">
          A React interface, two REST APIs, MongoDB persistence, and a scikit-learn inference workflow.
          Sensor features are entered manually; physical device integration is not implemented.
        </p>

        <div className="mt-10 grid gap-5 text-left md:grid-cols-3">
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-slate-900">Frontend</h2>
            <p className="mt-2 text-slate-600">React forms capture participant details and six numeric sensor features.</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-slate-900">Backend APIs</h2>
            <p className="mt-2 text-slate-600">Express persists participant records; Flask validates inputs and serves model predictions.</p>
          </article>
          <article className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-slate-900">ML demonstration</h2>
            <p className="mt-2 text-slate-600">A Random Forest trained on synthetic proxy data, reported with explicit limitations.</p>
          </article>
        </div>

        <p className="mx-auto mt-8 max-w-3xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-left text-amber-950">
          This is not a medical product or validated assessment. Its synthetic-data score must not inform healthcare decisions.
        </p>
      </section>
    </main>
  )
}

export default Home
