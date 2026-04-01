export default function Footer() {
  return (
    <footer className="bg-[#0b2e23] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* MARCA */}
        <div>
          <h3 className="text-2xl font-semibold mb-4">NotaOn</h3>
          <p className="text-white/70 text-sm">
            Educação com método, clareza e estratégia.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="font-semibold mb-4">Cursos</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            <li><a href="/cursos/enem">ENEM</a></li>
            <li><a href="/cursos/vestibular">Vestibulares</a></li>
            <li><a href="/cursos/concursos">Concursos</a></li>
          </ul>
        </div>

        {/* INSTITUCIONAL */}
        <div>
          <h4 className="font-semibold mb-4">Institucional</h4>
          <ul className="space-y-2 text-white/70 text-sm">
            <li><a href="/sobre">Sobre o método</a></li>
            <li><a href="/contato">Contato</a></li>
          </ul>
        </div>

        {/* REDES SOCIAIS */}
        <div>
          <h4 className="font-semibold mb-4">Siga o NotaOn</h4>
          <div className="flex gap-4 text-white/80">
            <a href="https://www.youtube.com/@cursonotaon" aria-label="YouTube">YouTube</a>
            <a href="https://www.instagram.com/cursonotaon/" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="TikTok">TikTok</a>
            <a href="#" aria-label="X">X</a>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="text-center text-white/50 text-sm mt-12">
        © {new Date().getFullYear()} NotaOn. Todos os direitos reservados.
      </div>
    </footer>
  );
}
