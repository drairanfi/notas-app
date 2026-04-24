import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { api } from '../../src/api/client';

export default function Notas() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [materia, setMateria] = useState('');
  const [n, setN] = useState({ nota1: '', nota2: '', nota3: '', nota4: '' });
  const [definitiva, setDefinitiva] = useState<number | null>(null);

  const consultar = async () => {
    try {
      const est = await api.buscarEstudiante(cedula);
      setNombre(est.nombre);
      setMateria(est.materia || '');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  const calcular = () => {
    const nums = [n.nota1, n.nota2, n.nota3, n.nota4].map((x) => parseFloat(x) || 0);
    setDefinitiva(nums.reduce((a, b) => a + b, 0) / 4);
  };

  const guardar = async () => {
    try {
      await api.guardarNotas({
        cedula, materia,
        nota1: parseFloat(n.nota1) || 0,
        nota2: parseFloat(n.nota2) || 0,
        nota3: parseFloat(n.nota3) || 0,
        nota4: parseFloat(n.nota4) || 0
      });
      Alert.alert('OK', 'Notas guardadas');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={s.container}>
      <Text style={s.label}>Cédula</Text>
      <TextInput style={s.input} value={cedula} onChangeText={setCedula} />
      <Text style={s.label}>Nombre</Text>
      <TextInput style={s.input} value={nombre} editable={false} />
      <Button title="Consultar" onPress={consultar} />

      {(['nota1', 'nota2', 'nota3', 'nota4'] as const).map((k) => (
        <View key={k}>
          <Text style={s.label}>{k}</Text>
          <TextInput
            style={s.input}
            keyboardType="numeric"
            value={n[k]}
            onChangeText={(v) => setN({ ...n, [k]: v })}
          />
        </View>
      ))}

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        <View style={s.box}><Text>{definitiva !== null ? definitiva.toFixed(2) : '----'}</Text></View>
        <Button title="definitiva" onPress={calcular} />
        <Button title="guardar" onPress={guardar} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { padding: 20 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 },
  box: { backgroundColor: '#cfe9d4', padding: 10, borderRadius: 6, minWidth: 70, alignItems: 'center' }
});