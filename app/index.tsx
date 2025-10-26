import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔮 Bem-vindo ao Oráculo de Lumen</Text>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push('/consultar')}
      >
        <Text style={styles.buttonText}>✨ Consulta com a Cigana</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonDisabled} disabled>
        <Text style={styles.buttonText}>☀️ Tiragem do Dia (em breve)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonDisabled} disabled>
        <Text style={styles.buttonText}>💬 Conselho Rápido (em breve)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#9b59b6',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 20,
    width: '100%',
  },
  buttonDisabled: {
    backgroundColor: '#555',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 20,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});
