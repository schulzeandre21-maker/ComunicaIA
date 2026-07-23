require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { gerarComunicacao } = require("./services/iaService");



const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/gerar", async (req, res) => {
  try {
    const dadosRecebidos = req.body;

    console.log("Dados recebidos:", dadosRecebidos);

    const textoGerado = await gerarComunicacao(dadosRecebidos);

    res.json({
      sucesso: true,
      texto: textoGerado,
    });
  } catch (erro) {
    console.error("Erro ao gerar comunicação:", erro);

    res.status(500).json({
      sucesso: false,
      mensagem: "Não foi possível gerar a comunicação.",
    });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
