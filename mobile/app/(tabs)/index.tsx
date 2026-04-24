import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { api } from '../../src/api/client';

export default function Consulta() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [resultado, setResultado] = useState<any[]>([]);

  const consultar = async () => {
    try {
      const est = await api.buscarEstudiante(cedula);
      setNombre(est.nombre);
      const notas = await api.consultarNotas(cedula);
      setResultado(notas);
    } catch (e: any) {
      Alert.alert('Error', e.message);
      setResultado([]);
    }
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.label}>Cédula</Text>
      <TextInput style={s.input} value={cedula} onChangeText={setCedula} keyboardType="numeric" />
      <Text style={s.label}>Nombre</Text>
      <TextInput style={s.input} value={nombre} editable={false} />
      <Button title="Consultar" onPress={consultar} />
      {resultado.map((n, i) => (
        <View key={i} style={s.card}>
          <Text>Materia: {n.materia}</Text>
          <Text>Nota1: {n.nota1}</Text>
          <Text>Nota2: {n.nota2}</Text>
          <Text>Nota3: {n.nota3}</Text>
          <Text>Nota4: {n.nota4}</Text>
          <Text>Definitiva: {n.definitiva}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, gap: 8 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 },
  card: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginTop: 12 }
});