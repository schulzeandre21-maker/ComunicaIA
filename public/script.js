const formulario = document.querySelector("#formulario");
const mensagemResultado = document.querySelector("#mensagemResultado");
const botaoGerar = formulario.querySelector("button");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const tipo = document.querySelector("#tipo").value;
  const publico = document.querySelector("#publico").value.trim();
  const objetivo = document.querySelector("#objetivo").value.trim();
  const informacoes = document.querySelector("#informacoes").value.trim();
  const tom = document.querySelector("#tom").value;
  const limite = document.querySelector("#limite").value;

  botaoGerar.disabled = true;
  botaoGerar.textContent = "Gerando comunicação...";

  mensagemResultado.textContent =
    "O ComunicaIA está organizando as informações...";

fetch("/gerar", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    tipo,
    publico,
    objetivo,
    informacoes,
    tom,
    limite,
  }),
})
  .then((resposta) => resposta.json())
  .then((dados) => {
   mensagemResultado.textContent = dados.texto;

    botaoGerar.disabled = false;
    botaoGerar.textContent = "Gerar comunicação";
  })
  .catch((erro) => {
    console.error(erro);

    mensagemResultado.textContent =
      "Ocorreu um erro ao comunicar com o servidor.";

    botaoGerar.disabled = false;
    botaoGerar.textContent = "Gerar comunicação";
  });
});