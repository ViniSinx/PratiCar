import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function AuthWelcomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-white px-8">
      <Text className="mb-2 text-4xl font-bold text-gray-900">PratiCar</Text>
      <Text className="mb-12 text-center text-base text-gray-600">
        Aprenda a dirigir com segurança
      </Text>
      <View className="w-full max-w-xs gap-3">
        <TouchableOpacity
          onPress={() => router.push("/(auth)/login")}
          className="items-center rounded-xl bg-blue-600 py-3.5 active:opacity-90"
          activeOpacity={0.9}
        >
          <Text className="text-base font-semibold text-white">Entrar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/(auth)/register")}
          className="items-center rounded-xl border border-gray-300 bg-white py-3.5 active:opacity-90"
          activeOpacity={0.9}
        >
          <Text className="text-base font-semibold text-gray-800">Registar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
