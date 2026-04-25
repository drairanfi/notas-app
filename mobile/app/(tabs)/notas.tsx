import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { api } from '../../src/api/client';
import { colors, spacing, radius } from '../../src/theme/tokens';
import Header from '../../src/components/Header';
import Input from '../../src/components/Input';
import Button from '../../src/components/Button';
import Banner from '../../src/components/Banner';
import Card from '../../src/components/Card';

export default function Notas() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [materia, setMateria] = useState('');
  const [n, setN] = useState({ nota1: '', nota2: '', nota3: '', nota4: '' });
  const [definitiva, setDefinitiva] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err' | 'info'; texto: string } | null>(null);
  const [cargando, setCargando] = useState(false);

  const consultar = async () => {
    setMensaje(null); setNombre('');
    if (!cedula.trim()) { setMensaje({ tipo: 'err', texto: 'Escribe una cédula' }); return; }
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
    if (!nombre)         { setMensaje({ tipo: 'err', texto: 'Primero consulta el estudiante' }); return; }
    if (!materia.trim()) { setMensaje({ tipo: 'err', texto: 'Falta la materia' }); return; }
    setCargando(true);
    try {
      await api.guardarNotas({
        cedula, materia,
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
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Header title="Registrar notas" subtitle="Busca el estudiante e ingresa sus 4 notas" />

      <Card>
        <Input label="Cédula" value={cedula} onChangeText={setCedula} keyboardType="numeric" placeholder="Ej. 1001" />
        <Input label="Nombre" value={nombre} readonly placeholder="Aparece tras consultar" />
        <Input label="Materia" value={materia} onChangeText={setMateria} placeholder="Ej. Matemáticas" />
        <Button title="Consultar estudiante" variant="secondary" onPress={consultar} loading={cargando} />
      </Card>

      <Card style={{ marginTop: spacing.md }}>
        <View style={s.grid}>
          {(['nota1', 'nota2', 'nota3', 'nota4'] as const).map((k) => (
            <View key={k} style={{ flexBasis: '48%' }}>
              <Input
                label={k.replace('nota', 'Nota ')}
                value={n[k]}
                onChangeText={(v) => setN({ ...n, [k]: v })}
                keyboardType="numeric"
                placeholder="0.0"
              />
            </View>
          ))}
        </View>

        <View style={s.defBox}>
          <Text style={s.defLabel}>Definitiva</Text>
          <Text style={s.defValue}>{definitiva !== null ? definitiva.toFixed(2) : '—'}</Text>
        </View>

        <View style={s.actions}>
          <Button title="Calcular" variant="secondary" onPress={calcular} style={{ flex: 1 }} />
          <Button title="Guardar" variant="success" onPress={guardar} loading={cargando} style={{ flex: 1 }} />
        </View>

        {mensaje && <Banner tipo={mensaje.tipo} texto={mensaje.texto} />}
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  scroll: { backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  defBox: {
    backgroundColor: colors.primarySoft,
    padding: spacing.lg,
    borderRadius: radius.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md
  },
  defLabel: { fontWeight: '700', color: colors.primaryDark, fontSize: 15 },
  defValue: { fontSize: 28, fontWeight: '800', color: colors.primaryDark },
  actions: { flexDirection: 'row', gap: spacing.md }
});