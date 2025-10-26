import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import React, { useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

export function VoiceRecorder({ onTranscription }: { onTranscription: (text: string) => void }) {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRecord = async () => {
    try {
      if (recording) {
        await recording.stopAndUnloadAsync();
        const uri = recording.getURI();
        setRecording(null);
        if (uri) await sendAudio(uri);
      } else {
        const { granted } = await Audio.requestPermissionsAsync();
        if (!granted) return;

        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });

        const { recording } = await Audio.Recording.createAsync(
          Audio.RecordingOptionsPresets.HIGH_QUALITY
        );

        setRecording(recording);
      }
    } catch (err) {
      console.error('Erro ao gravar:', err);
    }
  };

  const sendAudio = async (uri: string) => {
    setLoading(true);
    try {
      const filename = uri.split('/').pop();

      const formData = new FormData();
      formData.append('audio', {
        uri,
        name: filename || 'audio.m4a',
        type: Platform.OS === 'ios' ? 'audio/x-m4a' : 'audio/m4a',
      } as any);

      const res = await fetch('http://192.168.1.15:3001/transcrever', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await res.json();
      onTranscription(data.texto);
    } catch (e) {
      console.error('Erro ao enviar áudio:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleRecord} style={styles.button}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Ionicons
            name={recording ? 'stop-circle' : 'mic-circle'}
            size={72}
            color={recording ? '#ff4d4d' : '#00bfff'}
          />
        )}
      </TouchableOpacity>
      <Text style={styles.label}>
        {recording ? 'Gravando...' : loading ? 'Hmm...' : 'Pergunte à cigana'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 25,
  },
  button: {
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
  },
});
