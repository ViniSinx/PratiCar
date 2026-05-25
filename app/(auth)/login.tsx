import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ActivityIndicator, Image } from "react-native";
import { useRouter } from "expo-router";
import { Eye, EyeOff, Lock, Mail } from "lucide-react-native";
import { useAuth } from "../../context/auth";
import BrandLogo from "../../components/BrandLogo"; // Importando o logo novo

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    
    setIsSigningIn(true);
    try {
      // signIn apenas autentica no Firebase Auth
      // O onAuthStateChanged processará a entrada e atualizará o estado
      await signIn(email, password);
      // O redirecionamento acontece automaticamente pelo _layout.tsx baseado no role
    } catch (error: any) {
      console.error("Erro no login:", error);
      // Tratamento de erros específicos do Firebase
      let errorMessage = "Verifique suas credenciais e tente novamente.";
      if (error.code === "auth/invalid-email") {
        errorMessage = "Email inválido.";
      } else if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        errorMessage = "Email ou senha incorretos.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Erro de conexão. Verifique sua internet.";
      }
      Alert.alert("Falha no login", errorMessage);
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <View className="flex-1 bg-white px-6 justify-center">
      {/* Novo Logo */}
      <BrandLogo />

      {/* Inputs */}
      <View className="gap-4 w-full max-w-sm mx-auto">
        <View className="gap-1.5">
          <Text className="text-sm font-semibold text-gray-700 ml-1">Email</Text>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-3 h-12 focus:border-[#0066CC]">
            <Mail size={20} color="#9ca3af" />
            <TextInput
              className="flex-1 ml-3 text-gray-900 text-base"
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
        </View>

        <View className="gap-1.5">
          <Text className="text-sm font-semibold text-gray-700 ml-1">Senha</Text>
          <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-3 h-12">
            <Lock size={20} color="#9ca3af" />
            <TextInput
              className="flex-1 ml-3 text-gray-900 text-base"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={20} color="#6b7280" /> : <Eye size={20} color="#6b7280" />}
            </Pressable>
          </View>
        </View>

        {/* Botão Esqueci Senha */}
        <Pressable className="self-end" onPress={() => router.push("/(auth)/forgot-password")}>
          <Text className="text-sm font-semibold text-[#0066CC]">Esqueceu a senha?</Text>
        </Pressable>

        {/* Botão Entrar (AZUL DA MARCA) */}
        <Pressable
          onPress={handleLogin}
          disabled={isSigningIn}
          className={`h-14 rounded-xl items-center justify-center mt-2 shadow-sm ${
            isSigningIn ? "bg-[#0052A3]" : "bg-[#0066CC] active:bg-[#0052A3]"
          }`}
        >
          {isSigningIn ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-lg font-bold">Entrar</Text>
          )}
        </Pressable>

        {/* Divisor */}
        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-200" />
          <Text className="mx-4 text-gray-400 text-sm">ou</Text>
          <View className="flex-1 h-px bg-gray-200" />
        </View>

        {/* Link Cadastro (Leva ao Setup) */}
        <View className="flex-row justify-center gap-1">
          <Text className="text-gray-600">Não tem uma conta?</Text>
          <Pressable onPress={() => router.push("/(auth)/setup")}>
            <Text className="text-[#0066CC] font-bold">Cadastre-se</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}