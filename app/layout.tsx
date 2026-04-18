"use client"; // Alterado para Client para gerenciar UI dinâmica

import { usePathname } from "next/navigation";
import { StudyProvider } from "@/context/StudyContext";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Define que qualquer rota que comece com /sala-de-aula entra em Modo Fullscreen
  const isStudyMode = pathname.startsWith("/sala-de-aula");

  return (
    <html lang="pt-BR">
      <body className="bg-white text-[#171717]">
        <StudyProvider>

          <main className={`${!isStudyMode ? "pt-20 min-h-screen" : "h-screen w-full overflow-hidden"}`}>
            {children}
          </main>

        </StudyProvider>
      </body>
    </html>
  );
}