import { useEffect } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { CheckCircle, User, Mail, Phone, MapPin, Target } from "lucide-react-native";
import { Card, Button } from "../../../components/UI";
import { useSetup } from "../../../context/SetupContext";
import { useAuth } from "../../../context/auth";
import type { LicenseStatus, LearningGoal } from "../../../types";

const LICENSE_STATUS_LABELS: Record<LicenseStatus, string> = {
  FIRST_LICENSE: "Primeira Habilitação",
  ALREADY_LICENSED: "Já habilitado",
};

const LEARNING_GOAL_LABELS: Record<LearningGoal, string> = {
  CATEGORY_A: "Categoria A",
  CATEGORY_B: "Categoria B",
  CATEGORY_AB: "Categoria AB",
  LOSE_FEAR: "Perder medo",
  PRACTICE: "Praticar",
  ADD_CATEGORY: "Adicionar categoria",
};

const PROVIDER_TYPE_LABELS: Record<string, string> = {
  INDEPENDENT: "Independente",
  SCHOOL: "Autoescola",
};

export default function ReviewFinishScreen() {
  const router = useRouter();
  const { data, goToStep, reset, validateData, prepareSignUpParams } = useSetup();
  const { signUp, isLoading } = useAuth();

  useEffect(() => {
    // Garante que está na última etapa (sempre 4 para STUDENT)
    const expectedStep = 4;
    if (data.step < expectedStep) {
      goToStep(expectedStep);
    }
  }, [data.step, goToStep]);

  const formatPhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
    }
    if (cleaned.length === 11) {
      return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    }
    return phone;
  };

  const formatCEP = (cep: string) => {
    const cleaned = cep.replace(/\D/g, "");
    if (cleaned.length === 8) {
      return cleaned.replace(/(\d{5})(\d{3})/, "$1-$2");
    }
    return cep;
  };

  const handleFinish = async () => {
    try {
      // Validação antes de submeter
      const validationErrors = validateData();
      if (validationErrors.length > 0) {
        const firstError = validationErrors[0];
        Alert.alert("Dados incompletos", firstError.message);
        return;
      }

      // Prepara os parâmetros usando a função consolidada do contexto
      const signUpParams = prepareSignUpParams();
      if (!signUpParams) {
        Alert.alert("Erro", "Não foi possível preparar os dados para cadastro.");
        return;
      }

      // Submete o cadastro (função atômica no auth.tsx)
      await signUp(signUpParams);

      // Limpa o contexto do setup após sucesso
      reset();

      // O auth já deve redirecionar automaticamente devido ao listener no _layout
      // Mas mantemos o redirecionamento explícito como fallback
      // Sempre STUDENT - este app é exclusivo para alunos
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
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ paddingBottom: 32, paddingTop: 8 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="px-6 pt-6">
        <View className="items-center mb-6">
          <View className="w-20 h-20 rounded-full bg-green-100 items-center justify-center mb-4">
            <CheckCircle size={48} color="#10b981" />
          </View>
          <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Revise seus dados
          </Text>
          <Text className="text-base text-gray-600 text-center">
            Confira as informações antes de finalizar
          </Text>
        </View>

        <View className="gap-4 mb-6">
          {/* Dados Pessoais */}
          <Card className="p-5">
            <View className="flex-row items-center gap-3 mb-4">
              <User size={24} color="#6366f1" />
              <Text className="text-lg font-bold text-gray-900">Dados Pessoais</Text>
            </View>
            <View className="gap-3">
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500">Nome</Text>
                <Text className="text-sm font-semibold text-gray-900">{data.name}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-gray-500">Email</Text>
                <Text className="text-sm font-semibold text-gray-900">{data.email}</Text>
              </View>
              {data.phone && (
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">Telefone</Text>
                  <Text className="text-sm font-semibold text-gray-900">
                    {formatPhone(data.phone)}
                  </Text>
                </View>
              )}
            </View>
          </Card>

          {/* Localização */}
          {(data.cep || data.city || data.state) && (
            <Card className="p-5">
              <View className="flex-row items-center gap-3 mb-4">
                <MapPin size={24} color="#6366f1" />
                <Text className="text-lg font-bold text-gray-900">Localização</Text>
              </View>
              <View className="gap-3">
                {data.cep && (
                  <View className="flex-row justify-between">
                    <Text className="text-sm text-gray-500">CEP</Text>
                    <Text className="text-sm font-semibold text-gray-900">
                      {formatCEP(data.cep)}
                    </Text>
                  </View>
                )}
                {data.city && (
                  <View className="flex-row justify-between">
                    <Text className="text-sm text-gray-500">Cidade</Text>
                    <Text className="text-sm font-semibold text-gray-900">{data.city}</Text>
                  </View>
                )}
                {data.state && (
                  <View className="flex-row justify-between">
                    <Text className="text-sm text-gray-500">Estado</Text>
                    <Text className="text-sm font-semibold text-gray-900">{data.state}</Text>
                  </View>
                )}
              </View>
            </Card>
          )}

          {/* Perfil do Estudante */}
          {data.role === "STUDENT" && data.studentProfile && (
            <Card className="p-5">
              <View className="flex-row items-center gap-3 mb-4">
                <Target size={24} color="#6366f1" />
                <Text className="text-lg font-bold text-gray-900">Objetivos</Text>
              </View>
              <View className="gap-3">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">Status da Habilitação</Text>
                  <Text className="text-sm font-semibold text-gray-900">
                    {LICENSE_STATUS_LABELS[data.studentProfile.licenseStatus]}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">Objetivo</Text>
                  <Text className="text-sm font-semibold text-gray-900">
                    {LEARNING_GOAL_LABELS[data.studentProfile.goal]}
                  </Text>
                </View>
              </View>
            </Card>
          )}

        </View>

        <View className="gap-3">
          <Button onPress={handleFinish} fullWidth isLoading={isLoading}>
            {isLoading ? "Criando conta..." : "Concluir Cadastro"}
          </Button>
          <Button
            variant="outline"
            onPress={() => router.back()}
            fullWidth
            disabled={isLoading}
          >
            Voltar e Editar
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
