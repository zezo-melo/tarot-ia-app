import React from 'react';
import { Button, FlatList, ImageSourcePropType, Text, View } from 'react-native';
import { Carta } from './Carta';

interface PerguntaConfirmadaViewProps {
  texto: string;
  cartas: ImageSourcePropType[];
  verso: ImageSourcePropType;
  cartasSelecionadas: number[];
  onSelectCarta: (index: number) => void;
  onRefazer: () => void;
}

export function PerguntaConfirmadaView({
  texto,
  cartas,
  verso,
  cartasSelecionadas,
  onSelectCarta,
  onRefazer
}: PerguntaConfirmadaViewProps) {
  return (
    <>
      <View style={{
        backgroundColor: '#121212',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
      }}>
        <Text style={{ fontSize: 18, color: '#ccc', marginBottom: 8 }}>Você perguntou:</Text>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 16 }}>{texto}</Text>
        <Button title="Refazer pergunta" onPress={onRefazer} color="#ff5e57" />
      </View>

      <FlatList
        horizontal
        data={cartas}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Carta
            imagemFrente={item}
            imagemVerso={verso}
            onSelect={() => onSelectCarta(index)}
          />
        )}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        showsHorizontalScrollIndicator={false}
      />
    </>
  );
}

