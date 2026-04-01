import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera a pasta /out com arquivos HTML/CSS/JS estáticos
  output: 'export',
  
  // Necessário para que imagens funcionem em hospedagens sem Node.js (Locaweb)
  images: {
    unoptimized: true,
  },

  // Garante que o Next.js não tente adicionar barras extras no final das URLs
  trailingSlash: true,
};

export default nextConfig;