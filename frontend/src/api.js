const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3006/api";
const CHAVE_DO_TOKEN = "aerogestor.token";

let aoExpirarSessao = () => {};

export function obterToken() {
  return localStorage.getItem(CHAVE_DO_TOKEN);
}

export function salvarToken(token) {
  if (token) localStorage.setItem(CHAVE_DO_TOKEN, token);
  else localStorage.removeItem(CHAVE_DO_TOKEN);
}

// Permite que a autenticação seja avisada quando a API recusar o token.
export function definirAoExpirarSessao(funcao) {
  aoExpirarSessao = funcao;
}

async function api(caminho, opcoes = {}) {
  const token = obterToken();
  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opcoes.headers,
    },
  });

  if (resposta.status === 204) return null;

  const dados = await resposta.json().catch(() => ({}));

  if (resposta.status === 401 && token) {
    salvarToken(null);
    aoExpirarSessao();
  }

  if (!resposta.ok) {
    throw new Error(dados.erro || "Não foi possível concluir a operação.");
  }

  return dados;
}

export default api;
