import React, { useState } from 'react';
import { Image, ImageSourcePropType, StyleSheet, TouchableOpacity } from 'react-native';


type CartaProps = {
  imagemFrente: ImageSourcePropType;
  imagemVerso: ImageSourcePropType;
  onSelect: () => void;
};

export const Carta = ({ imagemFrente, imagemVerso, onSelect }: CartaProps) => {
  const [virada, setVirada] = useState(false);

  const handlePress = () => {
    if (!virada) {
      setVirada(true);
      onSelect();
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.card}>
      <Image
        source={virada ? imagemFrente : imagemVerso}
        style={styles.image}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 120,
    height: 180,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
