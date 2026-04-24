import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#1f6feb' }}>
      <Tabs.Screen name="index" options={{ title: 'consulta' }} />
      <Tabs.Screen name="registrar" options={{ title: 'reg. estud' }} />
      <Tabs.Screen name="notas" options={{ title: 'reg. nota' }} />
    </Tabs>
  );
}