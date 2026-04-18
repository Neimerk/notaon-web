"use client";

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import 'katex/dist/katex.min.css';

interface LatexRendererProps {
  content: string;
}

// Corrigido: Destruturação simples das props
export default function LatexRenderer({ content }: LatexRendererProps) {
  return (
    <div className="prose prose-emerald max-w-none prose-p:leading-relaxed prose-headings:text-[#0f3d2e]">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => <h1 className="text-3xl font-black mb-6">{children}</h1>,
          h2: ({ children }) => <h2 className="text-2xl font-bold mt-8 mb-4">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xl font-bold mt-6 mb-2">{children}</h3>,
          p: ({ children }) => <p className="mb-4 text-[#355f52]">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>,
          li: ({ children }) => <li className="text-[#355f52]">{children}</li>,
          code: ({ children }) => (
            <code className="bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-mono text-sm">
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}