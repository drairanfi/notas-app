import { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../src/api/client';
import { colors, spacing, radius, typography } from '../../src/theme/tokens';
import Header from '../../src/components/Header';
import Input from '../../src/components/Input';
import Button from '../../src/components/Button';
import Banner from '../../src/components/Banner';
import Card from '../../src/components/Card';

export default function Consulta() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [resultado, setResultado] = useState<any[]>([]);
  const [mensaje, setMensaje] = useState<{ tipo: 'ok' | 'err' | 'info'; texto: string } | null>(null);
  const [cargando, setCargando] = useState(false);

  const consultar = async () => {
    setMensaje(null); setNombre(''); setResultado([]);
    if (!cedula.trim()) { setMensaje({ tipo: 'err', texto: 'Escribe una cédula' }); return; }

    setCargando(true);
    try {
      const est = await api.buscarEstudiante(cedula);
      setNombre(est.nombre);
      try {
        const notas = await api.consultarNotas(cedula);
        setResultado(notas);
        setMensaje({ tipo: 'ok', texto: `${notas.length} materia(s) encontrada(s)` });
      } catch {
        setMensaje({ tipo: 'info', texto: 'Estudiante encontrado pero sin notas registradas todavía.' });
      }
    } catch (e: any) {
      setMensaje({ tipo: 'err', texto: e.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Header title="Consultar notas" subtitle="Busca un estudiante por cédula" />

      <Card>
        <Input label="Cédula" value={cedula} onChangeText={setCedula} keyboardType="numeric" placeholder="Ej. 1234567" />
        <Input label="Nombre" value={nombre} readonly placeholder="Aparece tras consultar" />
        <Button title="Consultar" onPress={consultar} loading={cargando} />
        {mensaje && <Banner tipo={mensaje.tipo} texto={mensaje.texto} />}
      </Card>

      {resultado.map((n, i) => (
        <Card key={i} style={{ marginTop: spacing.md }}>
          <View style={s.cardHead}>
            <Ionicons name="book" size={18} color={colors.primary} />
            <Text style={s.materia}>{n.materia}</Text>
          </View>
          <View style={s.row}>
            <NotaPill label="Nota 1" valor={n.nota1} />
            <NotaPill label="Nota 2" valor={n.nota2} />
            <NotaPill label="Nota 3" valor={n.nota3} />
            <NotaPill label="Nota 4" valor={n.nota4} />
          </View>
          <View style={s.definitiva}>
            <Text style={s.defLabel}>Definitiva</Text>
            <Text style={s.defValue}>{Number(n.definitiva).toFixed(2)}</Text>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

function NotaPill({ label, valor }: { label: string; valor: number }) {
  return (
    <View style={pill.wrap}>
      <Text style={pill.label}>{label}</Text>
      <Text style={pill.value}>{Number(valor).toFixed(1)}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  scroll: { backgroundColor: colors.bg },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.md },
  materia: { ...typography.h2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  definitiva: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: colors.primarySoft, padding: spacing.md, borderRadius: radius.md
  },
  defLabel: { fontWeight: '700', color: colors.primaryDark },
  defValue: { fontSize: 22, fontWeight: '800', color: colors.primaryDark }
});

const pill = StyleSheet.create({
  wrap: {
    flexBasis: '48%',
    backgroundColor: colors.bg,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border
  },
  label: { fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  value: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 2 }
});