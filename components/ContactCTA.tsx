export default function ContactCTA() {
  return (
    <section className="bg-[#0f3d2e] text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-3xl font-light mb-6">
          Fale com o NotaOn
        </h2>

        <p className="text-lg text-white/80 mb-10">
          Tire suas dúvidas, conheça nossos cursos e comece a estudar com método.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {/* WhatsApp */}
          <a
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:opacity-90 transition"
          >
            WhatsApp
          </a>

          {/* Formulário */}
          <a
            href="/contato"
            className="px-10 py-4 rounded-full border border-white text-white font-semibold hover:bg-white/10 transition"
          >
            Enviar mensagem
          </a>
        </div>

      </div>
    </section>
  );
}
