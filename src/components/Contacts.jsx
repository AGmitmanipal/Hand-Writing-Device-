const Contacts = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-5 pb-12 pt-28">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-7 shadow-lg sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Project resources</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">Repository and feedback</h1>
        <p className="mt-4 text-slate-700">
          This is a portfolio prototype. There is no official support desk, sales office, or medical support service.
        </p>
        <a
          className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          href="https://github.com/AGmitmanipal/Hand-Writing-Device-"
          target="_blank"
          rel="noreferrer"
        >
          View the GitHub repository
        </a>
        <p className="mt-5 text-sm text-slate-600">
          For project feedback or bugs, use the repository’s issue tracker. Do not submit personal or health information.
        </p>
      </section>
    </main>
  )
}

export default Contacts
