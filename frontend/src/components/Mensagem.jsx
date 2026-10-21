function Mensagem({ erro, sucesso }) {
  if (erro) return <p className="mensagem mensagem-erro">{erro}</p>;
  if (sucesso) return <p className="mensagem mensagem-sucesso">{sucesso}</p>;
  return null;
}

export default Mensagem;
