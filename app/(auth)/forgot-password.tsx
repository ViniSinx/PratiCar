import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Mail, ArrowLeft } from "lucide-react-native";
import { useAuth } from "../../context/auth";
import BrandLogo from "../../components/BrandLogo";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSendReset = async () => {
    const trimmed = email.trim();
    if (!trimmed) {
      Alert.alert("Campo obrigatório", "Informe seu email para recuperar a senha.");
      return;
    }
    setIsSending(true);
    setSent(false);
    try {
      await resetPassword(trimmed);
      setSent(true);
    } catch (error: any) {
      console.error("Erro ao enviar email de recuperação:", error);
      let message = "Não foi possível enviar o email. Tente novamente.";
      if (error?.code === "auth/invalid-email") message = "Email inválido.";
      if (error?.code === "auth/user-not-found") message = "Nenhuma conta encontrada com este email.";
      if (error?.code === "auth/too-many-requests") message = "Muitas tentativas. Tente mais tarde.";
      Alert.alert("Falha", message);
    } finally {
      setIsSending(false);
    }
  };

  if (sent) {
    return (
      <View className="flex-1 bg-white px-6 justify-center">
        <BrandLogo />
        <View className="mt-8 max-w-sm mx-auto gap-4">
          <Text className="text-lg text-gray-800 text-center">
            Enviamos um link para <Text className="font-semibold">{email}</Text>. Abra o email e use o link para definir uma nova senha.
          </Text>
          <Pressable
            onPress={() => router.replace("/(auth)/login")}
            className="h-14 rounded-xl items-center justify-center bg-[#0066CC] active:bg-[#0052A3]"
          >
            <Text className="text-white text-lg font-bold">Voltar ao login</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <View className="flex-1 px-6 justify-center">
        <BrandLogo />
        <View className="mt-8 gap-4 w-full max-w-sm mx-auto">
          <Text className="text-gray-700 text-base text-center">
            Digite o email da sua conta. Enviaremos um link para redefinir sua senha.
          </Text>
          <View className="gap-1.5">
            <Text className="text-sm font-semibold text-gray-700 ml-1">Email</Text>
            <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-3 h-12">
              <Mail size={20} color="#9ca3af" />
              <TextInput
                className="flex-1 ml-3 text-gray-900 text-base"
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!isSending}
              />
            </View>
          </View>
          <Pressable
            onPress={handleSendReset}
            disabled={isSending}
            className={`h-14 rounded-xl items-center justify-center mt-2 ${
              isSending ? "bg-[#0052A3]" : "bg-[#0066CC] active:bg-[#0052A3]"
            }`}
          >
            {isSending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white text-lg font-bold">Enviar link</Text>
            )}
          </Pressable>
          <Pressable
            onPress={() => router.back()}
            className="flex-row items-center justify-center gap-2 py-3"
          >
            <ArrowLeft size={20} color="#0066CC" />
            <Text className="text-[#0066CC] font-semibold">Voltar ao login</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
