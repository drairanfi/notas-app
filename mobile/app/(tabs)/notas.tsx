import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { api } from '../../src/api/client';

export default function Notas() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [materia, setMateria] = useState('');
  const [n, setN] = useState({ nota1: '', nota2: '', nota3: '', nota4: '' });
  const [definitiva, setDefinitiva] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err' | 'info'; texto: string } | null>(null);
  const [cargando, setCargando] = useState(false);

  const consultar = async () => {
    setMensaje(null);
    setNombre('');
    if (!cedula.trim()) {
      setMensaje({ tipo: 'err', texto: 'Escribe una cédula' });
      return;
    }
    setCargando(true);
    try {
      const est = await api.buscarEstudiante(cedula);
      setNombre(est.nombre);
      setMateria(est.materia || '');
      setMensaje({ tipo: 'ok', texto: `Estudiante: ${est.nombre}` });
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: e.message });
    } finally {
      setCargando(false);
    }
  };

  const calcular = () => {
    const nums = [n.nota1, n.nota2, n.nota3, n.nota4].map((x) => parseFloat(x) || 0);
    setDefinitiva(nums.reduce((a, b) => a + b, 0) / 4);
  };

  const guardar = async () => {
    setMensaje(null);
    if (!nombre) {
      setMensaje({ tipo: 'err', texto: 'Primero consulta el estudiante' });
      return;
    }
    if (!materia.trim()) {
      setMensaje({ tipo: 'err', texto: 'Falta la materia (regístrala en Tab 2)' });
      return;
    }
    setCargando(true);
    try {
      await api.guardarNotas({
        cedula,
        materia,
        nota1: parseFloat(n.nota1) || 0,
        nota2: parseFloat(n.nota2) || 0,
        nota3: parseFloat(n.nota3) || 0,
        nota4: parseFloat(n.nota4) || 0
      });
      setMensaje({ tipo: 'ok', texto: 'Notas guardadas correctamente' });
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: e.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.label}>Cédula</Text>
      <TextInput style={s.input} value={cedula} onChangeText={setCedula} keyboardType="numeric" />
      <Text style={s.label}>Nombre</Text>
      <TextInput style={[s.input, s.readonly]} value={nombre} editable={false} />
      <Text style={s.label}>Materia</Text>
      <TextInput style={s.input} value={materia} onChangeText={setMateria} />
      <Button title="Consultar" onPress={consultar} disabled={cargando} />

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

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10, alignItems: 'center' }}>
        <View style={s.box}><Text>{definitiva !== null ? definitiva.toFixed(2) : '----'}</Text></View>
        <Button title="definitiva" onPress={calcular} />
        <Button title={cargando ? '...' : 'guardar'} onPress={guardar} disabled={cargando} />
      </View>

      {mensaje && (
        <Text style={[s.msg, s[mensaje.tipo]]}>{mensaje.texto}</Text>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 20 },
  label: { fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 },
  readonly: { backgroundColor: '#f1f1f1' },
  box: { backgroundColor: '#cfe9d4', padding: 10, borderRadius: 6, minWidth: 70, alignItems: 'center' },
  msg: { marginTop: 12, padding: 10, borderRadius: 6, textAlign: 'center' },
  ok: { backgroundColor: '#d4edda', color: '#155724' },
  err: { backgroundColor: '#f8d7da', color: '#721c24' },
  info: { backgroundColor: '#fff3cd', color: '#856404' }
});