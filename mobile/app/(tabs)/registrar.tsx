import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { api } from '../../src/api/client';
import { colors, spacing } from '../../src/theme/tokens';
import Header from '../../src/components/Header';
import Input from '../../src/components/Input';
import Button from '../../src/components/Button';
import Banner from '../../src/components/Banner';
import Card from '../../src/components/Card';

export default function Registrar() {
  const [form, setForm] = useState({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err' | 'info'; texto: string } | null>(null);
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
      setMensaje({ tipo: 'ok', texto: `Estudiante registrado correctamente (id ${creado.id})` });
      setForm({ cedula: '', nombre: '', correo: '', celular: '', materia: '' });
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: e.message });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Header title="Registrar estudiante" subtitle="Completa los datos del nuevo estudiante" />
      <Card>
        <Input label="Cédula" value={form.cedula} onChangeText={(v) => set('cedula', v)} keyboardType="numeric" placeholder="Ej. 1001" />
        <Input label="Nombre" value={form.nombre} onChangeText={(v) => set('nombre', v)} placeholder="Nombre completo" />
        <Input label="Correo" value={form.correo} onChangeText={(v) => set('correo', v)} keyboardType="email-address" autoCapitalize="none" placeholder="correo@ejemplo.com" />
        <Input label="Celular" value={form.celular} onChangeText={(v) => set('celular', v)} keyboardType="phone-pad" placeholder="3000000000" />
        <Input label="Materia" value={form.materia} onChangeText={(v) => set('materia', v)} placeholder="Ej. Matemáticas" />
        <Button title="Registrar estudiante" onPress={registrar} loading={enviando} />
        {mensaje && <Banner tipo={mensaje.tipo} texto={mensaje.texto} />}
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl }
});