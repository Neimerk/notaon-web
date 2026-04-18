// lib/api.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;

/**
 * Função genérica para chamadas na BrasUX API.
 * Agora lidamos com o prefixo da versão de forma centralizada.
 */
export async function fetchFromAPI(endpoint: string) {
  if (!BASE_URL) {
    throw new Error("A URL da API (NEXT_PUBLIC_API_URL) não foi configurada.");
  }

  // Garante que o endpoint comece com /v1/cursos/ se for uma busca de disciplina
  // ou simplesmente formata a URL corretamente.
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${BASE_URL}${cleanEndpoint}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${API_TOKEN?.trim() || ''}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store' // Garante dados frescos durante o desenvolvimento no Ubuntu
    });

    if (!response.ok) {
      // Tenta capturar a mensagem de erro detalhada do FastAPI (detail)
      const errorBody = await response.json().catch(() => ({}));
      const errorMessage = errorBody.detail || `Erro na API: ${response.status}`;
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error(`🚨 Erro de conexão BrasUX [${url}]:`, error);
    throw error;
  }
}

/**
 * Helper específico para buscar cursos/disciplinas
 */
export async function getCurso(slug: string) {
  // Chamada centralizada para evitar erros de digitação na rota v1
  return fetchFromAPI(`/v1/cursos/${slug.toLowerCase().trim()}`);
}