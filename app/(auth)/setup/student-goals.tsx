import { useState, useEffect } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Target, Award } from "lucide-react-native";
import { Card, Button, SegmentedControl } from "../../../components/UI";
import { useSetup } from "../../../context/SetupContext";
import type { LicenseStatus, LearningGoal } from "../../../types";

const LICENSE_STATUS_OPTIONS: { value: LicenseStatus; label: string }[] = [
  { value: "FIRST_LICENSE", label: "Primeira Habilitação" },
  { value: "ALREADY_LICENSED", label: "Já habilitado" },
];

const LEARNING_GOAL_OPTIONS: { value: LearningGoal; label: string }[] = [
  { value: "CATEGORY_A", label: "Categoria A" },
  { value: "CATEGORY_B", label: "Categoria B" },
  { value: "CATEGORY_AB", label: "Categoria AB" },
  { value: "LOSE_FEAR", label: "Perder medo" },
  { value: "PRACTICE", label: "Praticar" },
  { value: "ADD_CATEGORY", label: "Adicionar categoria" },
];

export default function StudentGoalsScreen() {
  const router = useRouter();
  const { data, updateData, nextStep, goToStep } = useSetup();
  const [licenseStatus, setLicenseStatus] = useState<LicenseStatus>(
    data.studentProfile?.licenseStatus || "FIRST_LICENSE"
  );
  const [learningGoal, setLearningGoal] = useState<LearningGoal>(
    data.studentProfile?.goal || "CATEGORY_B"
  );

  useEffect(() => {
    // Garante que está na etapa correta (sempre STUDENT - este app é exclusivo para alunos)
    if (data.step < 2) {
      goToStep(2);
    }
  }, [data.step, goToStep]);

  const handleContinue = () => {
    if (!licenseStatus || !learningGoal) {
      Alert.alert("Campos obrigatórios", "Selecione todas as opções.");
      return;
    }

    updateData({
      studentProfile: {
        licenseStatus,
        goal: learningGoal,
      },
    });
    nextStep();
    router.push("/(auth)/setup/location");
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      <View className="px-6 pt-6">
        <View className="items-center mb-6">
          <View className="w-16 h-16 rounded-full bg-indigo-100 items-center justify-center mb-4">
            <Target size={32} color="#6366f1" />
          </View>
          <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Seus objetivos
          </Text>
          <Text className="text-base text-gray-600 text-center">
            Conte-nos sobre suas metas de aprendizado
          </Text>
        </View>

        <View className="gap-6 mb-6">
          <Card className="p-5">
            <View className="flex-row items-center gap-3 mb-4">
              <Award size={24} color="#6366f1" />
              <Text className="text-lg font-bold text-gray-900">
                Status da habilitação
              </Text>
            </View>
            <SegmentedControl
              options={LICENSE_STATUS_OPTIONS}
              value={licenseStatus}
              onChange={(val) => setLicenseStatus(val as LicenseStatus)}
            />
          </Card>

          <Card className="p-5">
            <View className="flex-row items-center gap-3 mb-4">
              <Target size={24} color="#6366f1" />
              <Text className="text-lg font-bold text-gray-900">
                Objetivo de aprendizado
              </Text>
            </View>
            <View className="gap-3">
              {LEARNING_GOAL_OPTIONS.map((option) => (
                <Card
                  key={option.value}
                  onPress={() => setLearningGoal(option.value)}
                  className={`border-2 ${
                    learningGoal === option.value
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <View className="flex-row items-center justify-between">
                    <Text
                      className={`font-semibold ${
                        learningGoal === option.value
                          ? "text-indigo-900"
                          : "text-gray-900"
                      }`}
                    >
                      {option.label}
                    </Text>
                    {learningGoal === option.value && (
                      <View className="w-5 h-5 rounded-full bg-indigo-500 items-center justify-center">
                        <View className="w-2 h-2 rounded-full bg-white" />
                      </View>
                    )}
                  </View>
                </Card>
              ))}
            </View>
          </Card>
        </View>

        <Button onPress={handleContinue} fullWidth>
          Continuar
        </Button>
      </View>
    </ScrollView>
  );
}
