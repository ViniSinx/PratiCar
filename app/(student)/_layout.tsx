import { Stack } from "expo-router";
import { TheoryProvider } from "../../context/TheoryContext";

export default function StudentLayout() {
  return (
    <TheoryProvider>
    <Stack
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="instructor/[id]"
        options={{ title: "Detalhes do Instrutor" }}
      />
      <Stack.Screen
        name="chat/index"
        options={{ title: "Mensagens" }}
      />
      <Stack.Screen name="chat/[id]" options={{ title: "Chat" }} />
      <Stack.Screen name="theory" options={{ headerShown: false }} />
      <Stack.Screen name="progress" options={{ title: "Evolução" }} />
      <Stack.Screen name="payments" options={{ title: "Carteira e Pagamentos" }} />
      <Stack.Screen name="help" options={{ title: "Ajuda e Suporte" }} />
      <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
      <Stack.Screen name="simulation/index" options={{ title: "Simulado Detran" }} />
      <Stack.Screen name="simulation/exam" options={{ title: "Exame", headerShown: false }} />
      <Stack.Screen name="simulation/result" options={{ title: "Resultado", headerShown: false }} />
    </Stack>
    </TheoryProvider>
  );
}
