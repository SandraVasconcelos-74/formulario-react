import { useState } from "react";

function FeedbackForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [comentario, setComentario] = useState("");

  function enviarFormulario(event) {
    event.preventDefault();

    if (nome === "" || email === "" || comentario === "") {
      alert("Preencha todos os campos!");
      return;
    }

    alert(
      "Nome: " + nome +
      "\nEmail: " + email +
      "\nComentário: " + comentario
    );
  }

  return (
    <form onSubmit={enviarFormulario} className="form">
      <input
        type="text"
        placeholder="Seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="email"
        placeholder="Seu email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <textarea
        placeholder="Seu comentário"
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
      />

      <button type="submit">Enviar</button>
    </form>
  );
}

export default FeedbackForm;
