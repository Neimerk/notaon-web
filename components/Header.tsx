"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0f3d2e] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO + NOME */}
        <Link href="/" className="flex items-center gap-3 z-50">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-black">
            <Image
              src="/logo-notaon.png"
              alt="NotaOn"
              width={36}
              height={36}
              className="object-cover"
              priority
            />
          </div>

          <span className="text-white text-xl font-semibold tracking-wide">
            NotaOn
          </span>
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/cursos">Cursos</NavLink>
          <NavLink href="/metodo">Método</NavLink>
          <NavLink href="/contato">Contato</NavLink>

          {/* CTA */}
          <Link
            href="/contato"
            className="ml-4 px-5 py-2 rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:bg-[#6ee7c7] transition"
          >
            Inscreva-se agora
          </Link>
        </nav>

        {/* HAMBURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white focus:outline-none z-50"
          aria-label="Menu"
        >
          <div className="space-y-1">
            <span className={`block h-0.5 w-6 bg-white transition ${open && "rotate-45 translate-y-1.5"}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open && "opacity-0"}`} />
            <span className={`block h-0.5 w-6 bg-white transition ${open && "-rotate-45 -translate-y-1.5"}`} />
          </div>
        </button>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#0f3d2e] border-t border-white/10">
          <nav className="flex flex-col p-6 gap-4 text-sm">
            <MobileLink href="/" onClick={() => setOpen(false)}>Home</MobileLink>
            <MobileLink href="/cursos" onClick={() => setOpen(false)}>Cursos</MobileLink>
            <MobileLink href="/metodo" onClick={() => setOpen(false)}>Método</MobileLink>
            <MobileLink href="/contato" onClick={() => setOpen(false)}>Contato</MobileLink>

            {/* CTA MOBILE */}
            <Link
              href="/contato"
              onClick={() => setOpen(false)}
              className="mt-4 px-5 py-3 text-center rounded-full bg-[#4fd1a5] text-[#0f3d2e] font-semibold hover:bg-[#6ee7c7] transition"
            >
              Inscreva-se agora
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- helpers ---------- */

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-white/80 hover:text-white transition"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="text-white/80 hover:text-white transition"
    >
      {children}
    </Link>
  );
}
