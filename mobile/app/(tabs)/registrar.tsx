import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { api } from '../../src/api/client';

export default function Registrar() {
  const [form, setForm] = useState({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err'; texto: string } | null>(null);
  const [enviando, setEnviando] = useState(false);

  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const registrar = async () => {
    setMensaje(null);
    if (!form.cedula.trim() || !form.nombre.trim()) {
      setMensaje({ tipo: 'err', texto: 'Cédula y nombre son obligatorios' });
      return;
    }
    setEnviando(true);
    try {
      const creado = await api.crearEstudiante(form);
      setMensaje({ tipo: 'ok', texto: `Estudiante registrado (id ${creado.id})` });
      setForm({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: e.message });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      {(['cedula', 'nombre', 'correo', 'celular', 'materia'] as const).map((k) => (
        <View key={k}>
          <Text style={s.label}>{k}</Text>
          <TextInput
            style={s.input}
            value={form[k]}
            onChangeText={(v) => set(k, v)}
            autoCapitalize="none"
          />
        </View>
      ))}
      <Button title={enviando ? 'Enviando...' : 'Registrar'} onPress={registrar} disabled={enviando} />
      {mensaje && (
        <Text style={[s.msg, mensaje.tipo === 'ok' ? s.ok : s.err]}>{mensaje.texto}</Text>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, gap: 4 },
  label: { fontWeight: '600', textTransform: 'capitalize' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, marginBottom: 8 },
  msg: { marginTop: 12, padding: 10, borderRadius: 6, textAlign: 'center' },
  ok: { backgroundColor: '#d4edda', color: '#155724' },
  err: { backgroundColor: '#f8d7da', color: '#721c24' }
});