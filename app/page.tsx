import Link from "next/link";
import Header from "@/components/Header"; // Reaproveite seus componentes
import Footer from "@/components/Footer";

const disciplinas = [
  { slug: "matematica", nome: "Matemática", icon: "📐" },
  { slug: "fisica", nome: "Fisica", icon: "⚛️" },
  { slug: "quimica", nome: "Química", icon: "🧪" },
  { slug: "biologia", nome: "Biologia", icon: "🧬" },
  { slug: "portugues", nome: "Português", icon: "📚" },
  { slug: "redacao", nome: "Redação", icon: "✍️" },
  { slug: "historia", nome: "História", icon: "🏛️" },
  { slug: "geografia", nome: "Geografia", icon: "🌍" },
  { slug: "filosofia", nome: "Filosofia", icon: "🤔" },
  { slug: "sociologia", nome: "Sociologia", icon: "👥" },
  { slug: "ingles", nome: "Inglês", icon: "🇬🇧" },
  { slug: "espanhol", nome: "Espanhol", icon: "🇪🇸" },
  { slug: "programacao", nome: "Programação", icon: "💻" },
  { slug: "artes", nome: "Artes", icon: "🎨" },
  { slug: "musica", nome: "Música", icon: "🎵" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section - Foco no Manifesto Social da BrasUX */}
      <section className="bg-[#0f3d2e] text-white py-32 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">Educação de Elite, 100% Gratuita.</h1>
        <p className="text-xl opacity-80 max-w-2xl mx-auto mb-10">
          O NotaOn utiliza a tecnologia da BrasUX para democratizar o ensino fundamental e médio.
        </p>
      </section>

      {/* Grid de Acesso Direto */}
      <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-3 gap-8">
        {disciplinas.map((disc) => (
          <Link 
            key={disc.slug} 
            href={`/sala-de-aula/${disc.slug}`}
            className="p-8 border border-emerald-100 rounded-3xl hover:shadow-xl transition-all group"
          >
            <span className="text-4xl mb-4 block">{disc.icon}</span>
            <h2 className="text-2xl font-bold text-[#0f3d2e]">{disc.nome}</h2>
            <p className="text-emerald-700 mt-2 font-medium">Entrar na sala de aula →</p>
          </Link>
        ))}
      </section>

      <Footer />
    </main>
  );
}
