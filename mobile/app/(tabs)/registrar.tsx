import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { api } from '../../src/api/client';

export default function Registrar() {
  const [form, setForm] = useState({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const registrar = async () => {
    try {
      await api.crearEstudiante(form);
      Alert.alert('OK', 'Estudiante registrado');
      setForm({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={s.container}>
      {(['cedula', 'nombre', 'correo', 'celular', 'materia'] as const).map((k) => (
        <View key={k}>
          <Text style={s.label}>{k}</Text>
          <TextInput style={s.input} value={form[k]} onChangeText={(v) => set(k, v)} />
        </View>
      ))}
      <Button title="Registrar" onPress={registrar} />
    </View>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, gap: 4 },
  label: { fontWeight: '600', textTransform: 'capitalize' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 }
});