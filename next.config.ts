import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export', // Descomente se for gerar apenas HTML/CSS/JS estáticos
  
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  
  // Otimização para os pacotes de LaTeX que instalamos
  transpilePackages: ['katex', 'react-markdown', 'rehype-katex', 'remark-math'],
};

export default nextConfig;