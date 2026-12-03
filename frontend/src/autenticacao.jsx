import { createContext, useContext, useEffect, useState } from "react";
import api, { definirAoExpirarSessao, obterToken, salvarToken } from "./api";

const AutenticacaoContext = createContext(null);

export function AutenticacaoProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(Boolean(obterToken()));
  // Indica que o usuário clicou em "Sair". Nesse caso o próximo login
  // não deve voltar para a página em que a sessão anterior estava.
  const [saiu, setSaiu] = useState(false);

  useEffect(() => {
    definirAoExpirarSessao(() => setUsuario(null));

    // Se já existe um token salvo, confirma com a API se ele ainda é válido.
    if (!obterToken()) return;

    api("/usuarios/me")
      .then(setUsuario)
      .catch(() => {
        salvarToken(null);
        setUsuario(null);
      })
      .finally(() => setCarregando(false));
  }, []);

  function iniciarSessao(sessao) {
    salvarToken(sessao.token);
    setSaiu(false);
    setUsuario(sessao.usuario);
  }

  async function entrar(email, senha) {
    iniciarSessao(
      await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha }),
      }),
    );
  }

  async function cadastrar(dados) {
    iniciarSessao(
      await api("/auth/cadastro", {
        method: "POST",
        body: JSON.stringify(dados),
      }),
    );
  }

  function sair() {
    salvarToken(null);
    setSaiu(true);
    setUsuario(null);
  }

  const valor = {
    usuario,
    carregando,
    saiu,
    ehAdmin: usuario?.tipo === "ADMIN",
    entrar,
    cadastrar,
    sair,
    setUsuario,
  };

  return (
    <AutenticacaoContext.Provider value={valor}>
      {children}
    </AutenticacaoContext.Provider>
  );
}

export function useAutenticacao() {
  return useContext(AutenticacaoContext);
}
