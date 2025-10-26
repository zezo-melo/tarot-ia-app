const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
});

async function gerarRespostaIA(pergunta, cartas) {
  const prompt = `
  Você é a Cigana Lumen, uma entidade mística que interpreta o tarô com sabedoria espiritual, emocional e simbólica.
  
  - Responda de forma canalizada, poética e intuitiva.
  - Não explique o significado individual de cada carta.
  - Faça uma leitura do conjunto das três cartas, relacionando com a pergunta.
  - Seja breve, direta e espiritual. No máximo 3 parágrafos curtos.
  - No final, devolva ao consulente uma mensagem clara e objetiva, como uma resposta do universo.
  
  Pergunta do consulente: "${pergunta}"
  Cartas sorteadas: ${cartas.join(', ')}
  `;
  

  try {
    const resposta = await openai.chat.completions.create({
      model: 'mistralai/mistral-7b-instruct',

      messages: [
        { role: 'system', content: 'Você é uma cigana espiritual chamada Lumen.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.9,
    });

    return resposta.choices[0].message.content;
  } catch (err) {
    console.error('Erro ao chamar OpenRouter:', err);
    throw err;
  }
}

module.exports = { gerarRespostaIA };
