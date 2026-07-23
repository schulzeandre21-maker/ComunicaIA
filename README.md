# <h1 align="center">🤖 ComunicaIA</h1>



![Banner ComunicaIA](./assets/banner.png)





Um assistente inteligente para geração de comunicações corporativas utilizando Inteligência Artificial Generativa.

Desenvolvido como atividade prática da disciplina **Fundamentos da IA Generativa** da graduação em IA e Automação Digital (Rocketseat + UniFECAF).

---

## 📌 Objetivo

O ComunicaIA foi criado para auxiliar empresas na produção de textos corporativos de forma rápida, organizada e profissional.

A aplicação utiliza um Modelo de Linguagem (LLM) para gerar automaticamente conteúdos como:

- 📧 E-mails corporativos
- 📢 Comunicados internos
- 📱 Mensagens para WhatsApp corporativo
- 📝 Resumos de reuniões
- 📅 Convites internos
- 💬 Mensagens motivacionais

---

## 🚀 Funcionalidades

- Interface simples e intuitiva
- Geração automática de textos
- Escolha do tipo de comunicação
- Definição do público-alvo
- Definição do objetivo
- Escolha do tom de voz
- Inserção de informações obrigatórias
- Integração com IA Generativa (Google Gemini)
- Prompt Engineering para padronização das respostas

---

## 🛠 Tecnologias Utilizadas

<p align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)</p>
---

## 📂 Estrutura do Projeto

```
ComunicaIA
│
├── prompts/
│   └── promptMaster.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── services/
│   └── iaService.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

## 🏗 Arquitetura da Aplicação

O diagrama abaixo apresenta o fluxo completo da comunicação entre o usuário, o servidor e o modelo de Inteligência Artificial utilizado pelo sistema.

![Fluxograma ComunicaIA](./assets/fluxograma.png)

## ⚙ Como executar

### 1. Clone o projeto

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Crie um arquivo `.env`

```env
GEMINI_API_KEY=SUA_CHAVE
```

### 4. Execute

```bash
node server.js
```

Abra:

```
http://localhost:3000
```

---

## 💡 Como utilizar

1. Escolha o tipo de comunicação.
2. Informe o público-alvo.
3. Descreva o objetivo.
4. Insira as informações necessárias.
5. Escolha o tom de voz.
6. Clique em **Gerar Comunicação**.

A IA produzirá automaticamente um texto adequado ao contexto informado.

---

## 🧠 Engenharia de Prompt

O projeto utiliza um **Prompt Master** responsável por:

- definir o papel da IA;
- orientar o estilo de escrita;
- manter o padrão organizacional;
- evitar informações inventadas;
- solicitar mais informações quando necessário.

---

## 📷 Demonstração

<p align="center">
  <img src="./assets/print1.png" width="30%">
  <img src="./assets/print2.png" width="30%">
  <img src="./assets/print3.png" width="30%">
</p>
---

## 🔒 Segurança

A chave da API é armazenada em um arquivo `.env`, que não é enviado ao GitHub graças ao `.gitignore`.

---

## 📈 Melhorias Futuras

- Histórico de comunicações
- Exportação para PDF
- Login de usuários
- Banco de dados
- Diferentes modelos de IA
- Dashboard administrativo

---

## 👨‍💻 Autor

Desenvolvido por **André Alves Schulze** como projeto acadêmico da graduação em IA e Automação Digital.

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.