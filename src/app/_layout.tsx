import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StoreProvider } from '../lib/store';
import { useTheme } from '../ui/theme';

export default function Layout() {
  const t = useTheme();
  return (
    <StoreProvider>
      <StatusBar style={t.dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: t.bg }, headerTintColor: t.ink, headerShadowVisible: false,
          headerBackTitle: 'Retour', contentStyle: { backgroundColor: t.bg },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false, title: 'Screw Map Console' }} />
        <Stack.Screen name="console/[id]" options={{ title: '' }} />
        <Stack.Screen name="guide/[id]" options={{ title: '' }} />
        <Stack.Screen name="vis/[id]" options={{ title: 'Carte des vis' }} />
      </Stack>
    </StoreProvider>
  );
}
