import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  ImageBackground,
  ImageSourcePropType,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import verso from '../assets/images/cards/verso.png';
import backgroundImg from '../assets/images/scene/background.png';
import ciganaImg from '../assets/images/scene/cigana.png';
import { VoiceRecorder } from '../components/VoiceRecorder';
import { cartasTarot, preloadCartasImages } from '../data/cartas';

type CartaItem = {
  imagem: ImageSourcePropType;
  nome: string;
};

type CartaProps = {
  imagemFrente: ImageSourcePropType;
  imagemVerso: ImageSourcePropType;
  virada: boolean;
  onPress: () => void;
};

const Carta = ({ imagemFrente, imagemVerso, virada, onPress }: CartaProps) => (
  <TouchableOpacity onPress={onPress}>
    <Image
      source={virada ? imagemFrente : imagemVerso}
      style={styles.carta}
      resizeMode="contain"
    />
  </TouchableOpacity>
);

export default function ConsultarScreen() {
  const router = useRouter();

  const [imagesAreLoaded, setImagesAreLoaded] = useState(false);
  const [texto, setTexto] = useState('');
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [perguntaConfirmada, setPerguntaConfirmada] = useState(false);
  const [cartasSelecionadas, setCartasSelecionadas] = useState<number[]>([]);
  const [viradas, setViradas] = useState<boolean[]>([]);

  useEffect(() => {
    setViradas(new Array(cartasTarot.length).fill(false));

    const loadImages = async () => {
      try {
        await preloadCartasImages();
        setImagesAreLoaded(true);
      } catch (error) {
        console.error("Erro ao carregar imagens:", error);
        setImagesAreLoaded(true);
      }
    };

    loadImages();
  }, []);

  const handleTranscription = (t: string) => {
    setTexto(t);
    setMostrarConfirmacao(true);
  };

  const confirmarPergunta = () => {
    setMostrarConfirmacao(false);
    setPerguntaConfirmada(true);
  };

  const refazerPergunta = () => {
    setTexto('');
    setMostrarConfirmacao(false);
    setPerguntaConfirmada(false);
    setCartasSelecionadas([]);
    setViradas(new Array(cartasTarot.length).fill(false));
  };

  const handleCartaSelecionada = (index: number) => {
    if (cartasSelecionadas.includes(index)) {
      console.log('Carta já selecionada. Ignorando.');
      return;
    }
    if (cartasSelecionadas.length >= 3) {
      console.log('Limite de 3 cartas atingido. Ignorando.');
      return;
    }

    setCartasSelecionadas([...cartasSelecionadas, index]);
    setViradas((prev) => {
      const nova = [...prev];
      nova[index] = true;
      return nova;
    });
  };

  const confirmarTiragem = () => {
    const cartasSelecionadasData = cartasSelecionadas.map(i => cartasTarot[i]);

    router.push({
      pathname: '/resposta',
      params: {
        pergunta: texto,
        cartas: JSON.stringify(cartasSelecionadasData.map(c => c.nome)),
      },
    });
  };

  if (!imagesAreLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Carregando cartas...</Text>
      </View>
    );
  }

  return (
    <View style={styles.containerBody}>
      <ImageBackground source={backgroundImg} style={styles.container} resizeMode="stretch">
        <Image source={ciganaImg} style={styles.cigana} resizeMode="stretch" />

        {/* contentOverlay: Esta View agora gerencia o layout do conteúdo principal */}
        <View style={styles.contentOverlay}>

          {!perguntaConfirmada && (
            <View style={styles.recorderContainer}>
              <VoiceRecorder onTranscription={handleTranscription} />
            </View>
          )}

          {perguntaConfirmada && (
            <>
              <View style={styles.perguntaBox}>
                <Text style={styles.label}>Você perguntou:</Text>
                <Text style={styles.pergunta}>{texto}</Text>
                <Button title="Refazer pergunta" onPress={refazerPergunta} color="#ff5e57" />
              </View>

              <View style={styles.cardsSelection}>
                <Text style={styles.textCads}>Selecione 3 cartas</Text>
                <FlatList
                  horizontal
                  data={cartasTarot}
                  keyExtractor={(_, index) => index.toString()}
                  renderItem={({ item, index }) => (
                    <Carta
                      imagemFrente={item.imagem}
                      imagemVerso={verso}
                      virada={viradas[index]}
                      onPress={() => handleCartaSelecionada(index)}
                    />
                  )}
                  contentContainerStyle={{ paddingHorizontal: 20 }}
                  ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                  showsHorizontalScrollIndicator={false}
                />

                {cartasSelecionadas.length === 3 && (
                  <View style={styles.confirmButtonContainer}>
                    <Button title="Confirmar Tiragem" onPress={confirmarTiragem} color="#9b59b6" />
                  </View>
                )}
              </View>
            </>
          )}
        </View> {/* Fim do contentOverlay */}

        {/* Modal de confirmação da pergunta, fora do contentOverlay para garantir que ele sobreponha tudo */}
        <Modal visible={mostrarConfirmacao} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.label}>Você perguntou:</Text>
              <Text style={styles.pergunta}>{texto}</Text>

              <View style={styles.botoes}>
                <Button title="Refazer" onPress={refazerPergunta} color="#888" />
                <Button title="Confirmar" onPress={confirmarPergunta} color="#2e86de" />
              </View>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  containerBody: {
    flex: 1,
    backgroundColor: '#000',
  },
  cigana: {
    width: '100%',
    height: 600,
    position: 'absolute',
    bottom: 0,
  },
  recorderContainer: {
    position: 'absolute',
    bottom: 0, // Alinha ao fundo da tela (ou do containerBody se for o pai)
    height: 160, // Altura da área do microfone
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center', // Centraliza o microfone verticalmente dentro de sua área
    backgroundColor: 'transparent', // Ou '#000' se quiser um fundo para a barra
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center', // Centraliza o modal verticalmente
    alignItems: 'center',     // Centraliza o modal horizontalmente
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modalContent: {
    backgroundColor: '#121212',
    padding: 24,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#9b59b6',
  },
  perguntaBox: {
    backgroundColor: '#121212',
    padding: 20,
    marginHorizontal: 20,
    width: '90%',
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 100,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  pergunta: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  botoes: {
    flexDirection: 'row',
    gap: 12,
  },
  textCads: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#fff',
    backgroundColor: '#9b59b6',
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: '70%',
  },
  cardsSelection: {
    alignItems: 'center',
  },
  carta: {
    width: 100,
    height: 160,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    fontSize: 20,
    marginTop: 10,
  },

  contentOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0, // Ocupa toda a área da tela
    flex: 1,
    alignItems: 'center',
    paddingTop: 80, // Espaço do topo para a pergunta não bater na borda ou na cigana
    paddingBottom: 420, // Espaço do fundo para o botão não bater na área do microfone/cigana
  },
  confirmButtonContainer: {
    alignItems: 'center',
    width: '100%', // Garante que o botão seja centralizado
  },
});