import { View, Text, ScrollView } from "react-native";
import { router } from "expo-router";
import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react-native";
import { Button } from "../../../components/UI";

export default function SimulationIndexScreen() {
  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
    >
      {/* Header */}
      <View className="bg-blue-600 rounded-[2rem] p-6 mb-6 overflow-hidden">
        <View
          className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"
          style={{ opacity: 0.5 }}
        />
        <View className="relative z-10">
          <View className="w-16 h-16 bg-white/20 rounded-2xl items-center justify-center mb-4">
            <FileText size={32} color="#fff" />
          </View>
          <Text className="text-3xl font-bold text-white mb-2">
            Simulado Detran
          </Text>
          <Text className="text-blue-100 text-base">
            Teste seus conhecimentos com um exame oficial simulado
          </Text>
        </View>
      </View>

      {/* Instruções */}
      <View className="bg-white rounded-3xl p-6 mb-6 border border-gray-100">
        <Text className="text-xl font-bold text-gray-900 mb-4">
          Instruções do Exame
        </Text>

        <View className="gap-4">
          <View className="flex-row gap-4">
            <View className="w-10 h-10 bg-blue-50 rounded-xl items-center justify-center shrink-0">
              <FileText size={20} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 mb-1">
                30 Questões
              </Text>
              <Text className="text-sm text-gray-600">
                O simulado contém 30 questões selecionadas aleatoriamente de todos os módulos teóricos.
              </Text>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="w-10 h-10 bg-amber-50 rounded-xl items-center justify-center shrink-0">
              <Clock size={20} color="#d97706" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 mb-1">
                40 Minutos
              </Text>
              <Text className="text-sm text-gray-600">
                Você terá 40 minutos para completar o exame. O tempo será exibido durante toda a prova.
              </Text>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="w-10 h-10 bg-green-50 rounded-xl items-center justify-center shrink-0">
              <CheckCircle size={20} color="#10b981" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 mb-1">
                70% para Aprovação
              </Text>
              <Text className="text-sm text-gray-600">
                Você precisa acertar pelo menos 21 questões (70%) para ser aprovado no simulado.
              </Text>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="w-10 h-10 bg-purple-50 rounded-xl items-center justify-center shrink-0">
              <AlertCircle size={20} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 mb-1">
                Navegação Livre
              </Text>
              <Text className="text-sm text-gray-600">
                Você pode navegar entre as questões e revisar suas respostas antes de finalizar.
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Dicas */}
      <View className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-100">
        <Text className="text-amber-800 font-bold text-sm mb-2">
          💡 Dicas para o Exame
        </Text>
        <Text className="text-amber-700 text-xs leading-5">
          • Leia cada questão com atenção antes de responder{"\n"}
          • Gerencie seu tempo adequadamente{"\n"}
          • Revise suas respostas antes de finalizar{"\n"}
          • Mantenha a calma e confie no seu conhecimento
        </Text>
      </View>

      {/* Botão Iniciar */}
      <Button
        variant="primary"
        fullWidth
        className="h-16 shadow-lg"
        onPress={() => router.push("/(student)/simulation/exam")}
      >
        <View className="flex-row items-center gap-3">
          <FileText size={24} color="#fff" />
          <Text className="text-lg font-bold text-white">
            Iniciar Simulado
          </Text>
        </View>
      </Button>
    </ScrollView>
  );
}
