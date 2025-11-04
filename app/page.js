export default function Home() {
  return (
    <main className="max-w-4xl mx-auto py-20 px-6 space-y-20">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-cyan-400">Hamzat Muhsin</h1>
        <p className="text-lg text-gray-300 mt-2">
          Frontend Web Developer | HTML • CSS • JavaScript • React • Next.js
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-cyan-400 border-l-4 border-cyan-400 pl-3 mb-4">
          About Me
        </h2>
        <p className="text-gray-300">
          Motivated and detail-oriented Frontend Developer with experience building
          responsive and user-friendly web applications.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-cyan-400 border-l-4 border-cyan-400 pl-3 mb-4">
          Projects
        </h2>
        <ul className="space-y-4">
          <li className="border border-cyan-400 p-4 rounded-md">
            <h3 className="font-semibold text-cyan-300">CasaFind — Real Estate Web App</h3>
            <p>Browse and view property listings.</p>
          </li>
          <li className="border border-cyan-400 p-4 rounded-md">
            <h3 className="font-semibold text-cyan-300">Jellof-Nation — Food Delivery</h3>
            <p>Restaurant homepage for food delivery.</p>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-cyan-400 border-l-4 border-cyan-400 pl-3 mb-4">
          Contact
        </h2>
        <p>Email: muhsinhamzat23@gmail.com</p>
        <p>GitHub: github.com/Dollypee18</p>
      </section>
    </main>
  );
}