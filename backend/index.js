const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const { transcreverAudio } = require('./whisper');
const { gerarRespostaIA } = require('./gpt');
require('dotenv').config();

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

// ROTA 1 — Transcrever
app.post('/transcrever', upload.single('audio'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const transcript = await transcreverAudio(filePath);
    fs.unlinkSync(filePath);
    res.json({ texto: transcript });
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: 'Não consegui te ouvir..', detalhe: error.message });
  }
});

// ROTA 2 — Resposta canalizada
app.post('/resposta', async (req, res) => {
  const { pergunta, cartas } = req.body;

  if (!pergunta || !cartas || !Array.isArray(cartas)) {
    return res.status(400).json({ error: "Dados inválidos. Envie pergunta e cartas." });
  }

  try {
    const resposta = await gerarRespostaIA(pergunta, cartas);
    res.json({ resposta });
  } catch (error) {
    console.error('Erro ao gerar resposta:', error);
    res.status(500).json({ error: 'Erro ao gerar resposta.', detalhe: error.message });
  }
});

app.listen(3001, '0.0.0.0', () => {
  console.log('🧠 Servidor rodando em http://0.0.0.0:3001');
});
