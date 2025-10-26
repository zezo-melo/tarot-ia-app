// Declarações de tipos para arquivos de imagem
declare module '*.png' {
  import { ImageSourcePropType } from 'react-native';
  const value: ImageSourcePropType;
  export default value;
}

declare module '*.jpg' {
  import { ImageSourcePropType } from 'react-native';
  const value: ImageSourcePropType;
  export default value;
}

declare module '*.jpeg' {
  import { ImageSourcePropType } from 'react-native';
  const value: ImageSourcePropType;
  export default value;
}

// Declarações globais para resolver problemas de tipos implícitos
declare global {
  interface Window {
    // Adicione aqui qualquer propriedade global se necessário
  }
} 