import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
      <Stack.Screen name="scan_entry" options={{ presentation: 'modal' }} />
      <Stack.Screen name="allocation" />
      <Stack.Screen name="timer" />
      <Stack.Screen name="payment" />
      <Stack.Screen name="scan_exit" options={{ presentation: 'modal' }} />
    </Stack>
  );
}