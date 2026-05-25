import { useState, useEffect } from "react";
import { View, Text, ScrollView, Alert, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { User, Mail, Lock, Phone, Eye, EyeOff } from "lucide-react-native";
import { Input, Button } from "../../../components/UI";
import { useSetup } from "../../../context/SetupContext";
import { UserRole } from "../../../types";

export default function BasicInfoScreen() {
  const router = useRouter();
  const { data, updateData, nextStep, goToStep } = useSetup();

  useEffect(() => {
    // Força role STUDENT se não tiver (este app é exclusivo para alunos)
    if (!data.role || data.role !== UserRole.STUDENT) {
      updateData({ role: UserRole.STUDENT });
    }
    if (data.step < 1) {
      goToStep(1);
    }
  }, [data.role, data.step, goToStep, router, updateData]);

  const [name, setName] = useState(data.name || "");
  const [email, setEmail] = useState(data.email || "");
  const [password, setPassword] = useState(data.password || "");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState(data.phone || "");
  
  // Estados para controlar a visibilidade das senhas
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formatPhone = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 10) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
    }
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  };

  const handleContinue = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.replace(/\D/g, "");

    if (!trimmedName) {
      Alert.alert("Campo obrigatório", "Preencha o nome completo.");
      return;
    }
    if (!trimmedEmail) {
      Alert.alert("Campo obrigatório", "Preencha o email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      Alert.alert("Email inválido", "Digite um email válido.");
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
    if (!trimmedPhone || trimmedPhone.length < 10) {
      Alert.alert("Telefone inválido", "Digite um telefone válido.");
      return;
    }

    updateData({
      name: trimmedName,
      email: trimmedEmail,
      password,
      phone: trimmedPhone,
      role: UserRole.STUDENT, // Garante que é STUDENT
    });
    nextStep();

    // Sempre redireciona para student-goals (este app é exclusivo para alunos)
    router.push("/(auth)/setup/student-goals");
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ paddingBottom: 32 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View className="px-6 pt-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Dados pessoais
        </Text>
        <Text className="text-base text-gray-600 mb-8">
          Preencha suas informações básicas
        </Text>

        <View className="gap-4 mb-6">
          <Input
            label="Nome completo"
            icon={<User size={20} color="#6b7280" />}
            value={name}
            onChangeText={setName}
            placeholder="Seu nome completo"
            autoCapitalize="words"
          />

          <Input
            label="Email"
            icon={<Mail size={20} color="#6b7280" />}
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Telefone"
            icon={<Phone size={20} color="#6b7280" />}
            value={phone}
            onChangeText={(text) => setPhone(formatPhone(text))}
            placeholder="(11) 99999-9999"
            keyboardType="phone-pad"
            maxLength={15}
          />

          <Input
            label="Senha"
            icon={<Lock size={20} color="#6b7280" />}
            value={password}
            onChangeText={setPassword}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            // Passamos o ícone direito como prop (requer suporte no componente UI)
            rightIcon={
              <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={10}>
                {showPassword ? (
                  <EyeOff size={20} color="#6b7280" />
                ) : (
                  <Eye size={20} color="#6b7280" />
                )}
              </Pressable>
            }
          />

          <Input
            label="Confirmar senha"
            icon={<Lock size={20} color="#6b7280" />}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Repita a senha"
            secureTextEntry={!showConfirmPassword} // Corrigido aqui
            autoCapitalize="none"
            autoCorrect={false}
            // Passamos o ícone direito como prop
            rightIcon={
              <Pressable onPress={() => setShowConfirmPassword(!showConfirmPassword)} hitSlop={10}>
                {showConfirmPassword ? (
                  <EyeOff size={20} color="#6b7280" />
                ) : (
                  <Eye size={20} color="#6b7280" />
                )}
              </Pressable>
            }
          />
        </View>

        <Button onPress={handleContinue} fullWidth>
          Continuar
        </Button>
      </View>
    </ScrollView>
  );
}