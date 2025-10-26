import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { API_URL } from '../constants/config';
import { cartasTarot } from '../data/cartas';


export default function RespostaScreen() {
  const { pergunta, cartas } = useLocalSearchParams();
  const router = useRouter();

  const [resposta, setResposta] = useState('');
  const [carregando, setCarregando] = useState(true);

  // Tipagem adequada para os parâmetros
  const perguntaStr = typeof pergunta === 'string' ? pergunta : '';
  const cartasStr = typeof cartas === 'string' ? cartas : '[]';
  const cartasSelecionadas: string[] = JSON.parse(cartasStr);

  useEffect(() => {
    const gerarResposta = async () => {
      try {
        const res = await fetch(`${API_URL}/resposta`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pergunta: perguntaStr,
            cartas: cartasSelecionadas,
          }),
        });

        const data = await res.json();
        setResposta(data.resposta);
      } catch (err) {
        console.error('Erro ao buscar resposta:', err);
        setResposta('O universo está em silêncio agora. Tente novamente em breve.');
      } finally {
        setCarregando(false);
      }
    };

    gerarResposta();
  }, [perguntaStr, cartasSelecionadas]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>🧙‍♀️ Resposta da Cigana Lumen</Text>

      <Text style={styles.subtitulo}>Pergunta:</Text>
      <Text style={styles.pergunta}>"{perguntaStr}"</Text>

      <Text style={styles.subtitulo}>Cartas sorteadas:</Text>
      <View style={styles.cartasContainer}>
        {cartasSelecionadas.map((nome: string, i: number) => {
          const carta = cartasTarot.find(c => c.nome === nome);
          return (
            <Image
              key={i}
              source={carta?.imagem}
              style={styles.carta}
              resizeMode="contain"
            />
          );
        })}
      </View>

      <Text style={styles.subtitulo}>Resposta canalizada:</Text>
      {carregando ? (
        <ActivityIndicator size="large" color="#a66fff" style={{ marginTop: 20 }} />
      ) : (
        <Text style={styles.resposta}>{resposta}</Text>
      )}

      <View style={{ marginTop: 30 }}>
        <Button title="Nova Consulta" onPress={() => router.replace('/')} color="#6f42c1" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#121212',
    flexGrow: 1,
    justifyContent: 'flex-start',
  },
  titulo: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#ccc',
    marginTop: 16,
    marginBottom: 4,
  },
  pergunta: {
    fontSize: 18,
    color: '#fff',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  cartasContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginVertical: 16,
  },
  carta: {
    width: 80,
    height: 130,
    marginHorizontal: 4,
  },
  resposta: {
    fontSize: 18,
    color: '#e6d6ff',
    textAlign: 'left',
    lineHeight: 26,
    marginTop: 10,
  },
});
