export default function CapturaPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0f3d2e] via-[#1f6f55] to-[#4fd1a5] px-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">

        {/* HEADLINE */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#0f3d2e]">
          Estude com método.<br />Passe com estratégia.
        </h1>

        <p className="mt-4 text-[#555] text-lg">
          Receba gratuitamente um plano de estudos personalizado
          para <strong>ENEM, Vestibular ou Concursos</strong>.
        </p>

        {/* FORM */}
        <form className="mt-8 flex flex-col gap-4 max-w-md mx-auto">

          <input
            type="text"
            placeholder="Seu nome"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4fd1a5]"
          />

          <input
            type="tel"
            placeholder="WhatsApp"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4fd1a5]"
          />

          <a
            href="https://wa.me/5500000000000?text=Quero%20meu%20plano%20de%20estudos%20NotaOn"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block w-full px-6 py-4 rounded-full bg-[#0f3d2e] text-white font-semibold text-lg hover:opacity-90 transition"
          >
            Quero meu plano gratuito
          </a>

        </form>

        {/* TRUST */}
        <p className="mt-6 text-sm text-gray-500">
          Sem spam. Atendimento humano. Método testado.
        </p>
      </div>
    </section>
  );
}
