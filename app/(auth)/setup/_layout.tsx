import { Stack } from "expo-router";
import { View, Text } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { SetupProvider, useSetup } from "../../../context/SetupContext";

function ProgressBar() {
  const { data, getTotalSteps } = useSetup();
  const insets = useSafeAreaInsets();
  const totalSteps = getTotalSteps();
  const currentStep = data.step + 1; // step é 0-indexed, mas mostramos como 1-indexed
  const progress = totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

  // Não mostra progresso na primeira tela (seleção de role)
  if (data.step === 0 && !data.role) {
    return null;
  }

  return (
    <View 
      className="px-6 pb-2 bg-white border-b border-gray-100"
      style={{ paddingTop: Math.max(insets.top, 12) }}
    >
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-sm font-medium text-gray-600">
          Etapa {currentStep} de {totalSteps}
        </Text>
        <Text className="text-sm font-semibold text-indigo-600">
          {Math.round(progress)}%
        </Text>
      </View>
      <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <View
          className="h-full bg-indigo-600 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </View>
    </View>
  );
}

function SetupLayoutContent() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top', 'bottom']}>
      <ProgressBar />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#f9fafb" },
        }}
      />
    </SafeAreaView>
  );
}

export default function SetupLayout() {
  return (
    <SetupProvider>
      <SetupLayoutContent />
    </SetupProvider>
  );
}
