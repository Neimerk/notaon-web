import Link from "next/link";

const cursos = [
  {
    slug: "enem",
    title: "ENEM",
    desc: "Preparação completa focada no que realmente cai",
  },
  {
    slug: "vestibular",
    title: "Vestibulares",
    desc: "Conteúdo direcionado para as principais universidades",
  },
  {
    slug: "concursos",
    title: "Concursos",
    desc: "Base sólida e estratégia para aprovação",
  },
  {
    slug: "reforco",
    title: "Reforço Escolar",
    desc: "Acompanhamento para ensino fundamental e médio",
  },
];

export default function Cursos() {
  return (
    <main className="bg-white text-[#0f3d2e]">

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0f3d2e] to-[#1f6f4a] text-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-light mb-6">
            Nossos Cursos
          </h1>
          <p className="text-lg text-white/85 max-w-2xl">
            Métodos claros para objetivos diferentes.
          </p>
        </div>
      </section>

      {/* LISTA */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">

          {cursos.map((curso) => (
            <Link
              key={curso.slug}
              href={`/cursos/${curso.slug}`}
              className="group border border-[#cfe6da] rounded-2xl p-8 hover:bg-[#f3faf6] transition"
            >
              <h2 className="text-2xl mb-3">
                {curso.title}
              </h2>
              <p className="text-[#335e4c] mb-4">
                {curso.desc}
              </p>
              <span className="text-sm text-[#1f6f4a] group-hover:underline">
                Ver detalhes →
              </span>
            </Link>
          ))}

        </div>
      </section>

    </main>
  );
}
