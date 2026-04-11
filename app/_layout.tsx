import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0F172A' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="converters/length" />
        <Stack.Screen name="converters/temperature" />
        <Stack.Screen name="converters/currency" />
        <Stack.Screen name="converters/weight" />
      </Stack>
    </SafeAreaProvider>
  );
}
