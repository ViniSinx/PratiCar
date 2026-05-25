import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Mail, Lock, User } from "lucide-react-native";
import { useAuth } from "../../context/auth";
import { TopWave } from "../../components/Decorative";
import BrandLogo from "../../components/BrandLogo";
import { UserRole } from "../../types";

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signUp, isLoading } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      Alert.alert("Campo obrigatório", "Preencha o nome completo.");
      return;
    }
    if (!trimmedEmail) {
      Alert.alert("Campo obrigatório", "Preencha o email.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Senha inválida", "A senha deve ter no mínimo 6 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Senhas diferentes", "Senha e confirmar senha não coincidem.");
      return;
    }
    try {
      await signUp({
        email: trimmedEmail,
        password,
        name: trimmedName,
        role: UserRole.STUDENT, // Sempre STUDENT - este app é exclusivo para alunos
      });
      router.replace("/(student)/(tabs)/dashboard");
    } catch (err: unknown) {
      const code =
        err && typeof err === "object" && "code" in err
          ? (err as { code?: string }).code
          : undefined;
      const message =
        code === "auth/email-already-in-use"
          ? "Este email já está em uso. Faça login ou use outro email."
          : code === "auth/weak-password"
            ? "A senha é muito fraca. Use pelo menos 6 caracteres."
            : code === "auth/invalid-email"
              ? "Email inválido."
              : "Não foi possível criar a conta. Tente novamente.";
      Alert.alert("Erro ao cadastrar", message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-100"
    >
      <View className="flex-1">
        <TopWave
          style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 0 }}
        />
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingTop: insets.top + 24 }} className="px-6">
            <View className="mb-8">
              <BrandLogo variant="light" />
            </View>
          </View>

          <View className="mt-4 px-5">
            <View className="rounded-3xl bg-white px-5 py-6 shadow-xl">
              <View className="mb-4">
                <Text className="mb-2 text-sm font-medium text-gray-600">
                  Nome
                </Text>
                <View className="flex-row items-center rounded-xl bg-gray-100 px-3">
                  <User
                    size={20}
                    color="#6b7280"
                    style={{ marginRight: 10 }}
                  />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Seu nome completo"
                    placeholderTextColor="#9ca3af"
                    autoCapitalize="words"
                    className="flex-1 py-3.5 text-base text-gray-900"
                  />
                </View>
              </View>
              <View className="mb-4">
                <Text className="mb-2 text-sm font-medium text-gray-600">
                  Email
                </Text>
                <View className="flex-row items-center rounded-xl bg-gray-100 px-3">
                  <Mail size={20} color="#6b7280" style={{ marginRight: 10 }} />
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="seu@email.com"
                    placeholderTextColor="#9ca3af"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    className="flex-1 py-3.5 text-base text-gray-900"
                  />
                </View>
              </View>
              <View className="mb-4">
                <Text className="mb-2 text-sm font-medium text-gray-600">
                  Senha
                </Text>
                <View className="flex-row items-center rounded-xl bg-gray-100 px-3">
                  <Lock size={20} color="#6b7280" style={{ marginRight: 10 }} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Mínimo 6 caracteres"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry
                    className="flex-1 py-3.5 text-base text-gray-900"
                  />
                </View>
              </View>
              <View className="mb-6">
                <Text className="mb-2 text-sm font-medium text-gray-600">
                  Confirmar senha
                </Text>
                <View className="flex-row items-center rounded-xl bg-gray-100 px-3">
                  <Lock size={20} color="#6b7280" style={{ marginRight: 10 }} />
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="Repita a senha"
                    placeholderTextColor="#9ca3af"
                    secureTextEntry
                    className="flex-1 py-3.5 text-base text-gray-900"
                  />
                </View>
              </View>

              <TouchableOpacity
                onPress={handleRegister}
                disabled={isLoading}
                activeOpacity={0.9}
                className="items-center rounded-xl bg-primary-500 py-3.5 shadow-lg"
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-base font-semibold text-white">
                    Criar conta
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => router.replace("/(auth)/login")}
            className="mt-6 items-center py-2"
          >
            <Text className="text-base text-gray-600">
              Já tem conta?{" "}
              <Text className="font-bold text-primary-600">Entrar</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
