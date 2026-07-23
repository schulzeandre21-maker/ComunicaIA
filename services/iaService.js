const { GoogleGenAI } = require("@google/genai");
const promptMaster = require("../prompts/promptMaster");

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("A variável GEMINI_API_KEY não foi encontrada no arquivo .env.");
}

const ia = new GoogleGenAI({
  apiKey,
});

async function gerarComunicacao(dados) {
  const {
    tipo,
    publico,
    objetivo,
    informacoes,
    tom,
    limite,
  } = dados;

  const pedidoDoUsuario = `
Tipo de comunicação: ${tipo}
Público-alvo: ${publico}
Objetivo: ${objetivo}
Informações obrigatórias: ${informacoes}
Tom de voz: ${tom}
Limite aproximado: ${limite} palavras
  `.trim();

  const promptCompleto = `
${promptMaster}

DADOS FORNECIDOS PELO USUÁRIO:

${pedidoDoUsuario}
  `.trim();

  console.log("Enviando solicitação ao Gemini...");

  const resposta = await ia.models.generateContent({
     model: "gemini-3.5-flash",
    contents: promptCompleto,
  });

  const textoGerado = resposta.text;

  if (!textoGerado) {
    throw new Error("O Gemini não retornou nenhum texto.");
  }

  return textoGerado;
}

module.exports = {
  gerarComunicacao,
};