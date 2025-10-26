const fs = require('fs');
const axios = require('axios');

async function transcreverAudio(filePath) {
  const uploadUrl = await uploadAudio(filePath);
  const transcript = await pedirTranscricao(uploadUrl);
  return transcript;
}

async function uploadAudio(filePath) {
  const data = fs.readFileSync(filePath);
  const response = await axios({
    method: 'POST',
    url: 'https://api.assemblyai.com/v2/upload',
    headers: {
      authorization: process.env.ASSEMBLYAI_API_KEY,
      'content-type': 'application/octet-stream',
    },
    data,
  });

  return response.data.upload_url;
}

async function pedirTranscricao(audioUrl) {
  const response = await axios.post(
    'https://api.assemblyai.com/v2/transcript',
    {
      audio_url: audioUrl,
      language_code: 'pt',
    },
    {
      headers: {
        authorization: process.env.ASSEMBLYAI_API_KEY,
        'content-type': 'application/json',
      },
    }
  );

  const id = response.data.id;

  while (true) {
    const status = await axios.get(`https://api.assemblyai.com/v2/transcript/${id}`, {
      headers: { authorization: process.env.ASSEMBLYAI_API_KEY },
    });

    if (status.data.status === 'completed') return status.data.text;
    if (status.data.status === 'error') throw new Error(status.data.error);

    await new Promise((res) => setTimeout(res, 2000));
  }
}

module.exports = { transcreverAudio };
