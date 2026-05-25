import { Stack } from "expo-router";

export default function TheoryLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Aulas Teóricas",
        }}
      />
      <Stack.Screen
        name="module/[id]"
        options={{
          title: "Módulo",
        }}
      />
      <Stack.Screen
        name="lesson/[lessonId]"
        options={{
          title: "Aula",
        }}
      />
    </Stack>
  );
}
