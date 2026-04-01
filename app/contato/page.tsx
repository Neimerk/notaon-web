import Link from "next/link";

export default function ContatoPage() {
  return (
    <main className="min-h-screen pt-24 bg-gradient-to-b from-[#0f3d2e] to-[#1b5e46] text-white">
      <section className="max-w-5xl mx-auto px-6 py-20">

        {/* TÍTULO */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-light mb-6">
            Fale com a equipe NotaOn
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">
            Tire dúvidas, conheça nossos cursos e descubra como podemos ajudar você
            a alcançar sua aprovação.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* CTA WHATSAPP */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-4">
              Atendimento rápido pelo WhatsApp
            </h2>

            <p className="text-white/80 mb-8">
              Clique no botão abaixo e fale diretamente com nossa equipe.
              Atendimento humano e sem robôs.
            </p>

            <Link
              href="https://wa.me/5548984470474?text=Olá!%20Quero%20saber%20mais%20sobre%20os%20cursos%20do%20NotaOn."
              target="_blank"
              className="block w-full text-center px-6 py-4 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold text-lg hover:bg-[#6ee7c7] transition"
            >
              Falar no WhatsApp agora
            </Link>

            <p className="text-xs text-white/60 mt-4 text-center">
              Atendimento em horário comercial
            </p>
          </div>

          {/* FORMULÁRIO */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-4">
              Prefere que a gente fale com você?
            </h2>

            <p className="text-white/80 mb-6">
              Preencha seus dados que entraremos em contato.
            </p>

            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#4fd1a5]"
              />

              <input
                type="tel"
                placeholder="WhatsApp"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#4fd1a5]"
              />

              <button
                type="submit"
                className="mt-4 px-6 py-3 rounded-full bg-white text-[#0f3d2e] font-semibold hover:bg-white/90 transition"
              >
                Quero receber contato
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}
