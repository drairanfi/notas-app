import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { api } from '../../src/api/client';

export default function Consulta() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [resultado, setResultado] = useState<any[]>([]);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err' | 'info'; texto: string } | null>(null);
  const [cargando, setCargando] = useState(false);

  const consultar = async () => {
    setMensaje(null);
    setNombre('');
    setResultado([]);

    if (!cedula.trim()) {
      setMensaje({ tipo: 'err', texto: 'Escribe una cédula' });
      return;
    }

    setCargando(true);

    // 1) Buscar estudiante
    let estudiante;
    try {
      estudiante = await api.buscarEstudiante(cedula);
      setNombre(estudiante.nombre);
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: `Estudiante no encontrado: ${e.message}` });
      setCargando(false);
      return;
    }

    // 2) Buscar notas (puede no haber, no es error fatal)
    try {
      const notas = await api.consultarNotas(cedula);
      setResultado(notas);
      setMensaje({ tipo: 'ok', texto: `Encontradas ${notas.length} materia(s)` });
    } catch (e: any) {
      setMensaje({ tipo: 'info', texto: 'El estudiante existe pero aún no tiene notas registradas.' });
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.label}>Cédula</Text>
      <TextInput
        style={s.input}
        value={cedula}
        onChangeText={setCedula}
        keyboardType="numeric"
        autoCapitalize="none"
      />
      <Text style={s.label}>Nombre</Text>
      <TextInput style={[s.input, s.readonly]} value={nombre} editable={false} />
      <Button title={cargando ? 'Consultando...' : 'Consultar'} onPress={consultar} disabled={cargando} />

      {mensaje && (
        <Text style={[s.msg, s[mensaje.tipo]]}>{mensaje.texto}</Text>
      )}

      {resultado.map((n, i) => (
        <View key={i} style={s.card}>
          <Text>Materia: {n.materia}</Text>
          <Text>Nota1: {n.nota1}</Text>
          <Text>Nota2: {n.nota2}</Text>
          <Text>Nota3: {n.nota3}</Text>
          <Text>Nota4: {n.nota4}</Text>
          <Text style={{ fontWeight: '700' }}>Definitiva: {n.definitiva}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, gap: 6 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 },
  readonly: { backgroundColor: '#f1f1f1' },
  card: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, marginTop: 12 },
  msg: { marginTop: 12, padding: 10, borderRadius: 6, textAlign: 'center' },
  ok: { backgroundColor: '#d4edda', color: '#155724' },
  err: { backgroundColor: '#f8d7da', color: '#721c24' },
  info: { backgroundColor: '#fff3cd', color: '#856404' }
});