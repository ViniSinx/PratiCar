import { View, Text, ScrollView, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Trophy, XCircle, CheckCircle2, RotateCcw, Home, AlertCircle } from "lucide-react-native";
import { Button } from "../../../components/UI";

interface WrongQuestion {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  options: string[];
}

export default function ResultScreen() {
  const params = useLocalSearchParams();
  
  const score = parseInt(params.score as string) || 0;
  const correctAnswers = parseInt(params.correctAnswers as string) || 0;
  const totalQuestions = parseInt(params.totalQuestions as string) || 30;
  const isApproved = params.isApproved === "true";
  const wrongQuestionsData = params.wrongQuestionsData 
    ? JSON.parse(params.wrongQuestionsData as string) as WrongQuestion[]
    : [];

  const percentage = score;
  const wrongCount = totalQuestions - correctAnswers;

  // Calcular ângulo para o gráfico circular
  const circumference = 2 * Math.PI * 45; // raio 45
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
    >
      {/* Header com Resultado */}
      <View className={`rounded-[2rem] p-6 mb-6 overflow-hidden ${
        isApproved ? "bg-green-500" : "bg-red-500"
      }`}>
        <View
          className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"
          style={{ opacity: 0.5 }}
        />
        <View className="items-center relative z-10">
          <View className={`w-20 h-20 rounded-full items-center justify-center mb-4 ${
            isApproved ? "bg-green-400" : "bg-red-400"
          }`}>
            {isApproved ? (
              <Trophy size={40} color="#fff" />
            ) : (
              <XCircle size={40} color="#fff" />
            )}
          </View>
          
          <Text className={`text-3xl font-bold mb-2 ${
            isApproved ? "text-white" : "text-white"
          }`}>
            {isApproved ? "APROVADO!" : "REPROVADO"}
          </Text>
          
          <Text className={`text-base mb-4 ${
            isApproved ? "text-green-50" : "text-red-50"
          }`}>
            {isApproved
              ? "Parabéns! Você atingiu a nota mínima."
              : "Você precisa acertar pelo menos 70% para ser aprovado."}
          </Text>

          {/* Gráfico Circular Simples */}
          <View className="relative w-36 h-36 mb-4 items-center justify-center">
            {/* Círculo externo de fundo */}
            <View 
              className="absolute w-36 h-36 rounded-full border-[10px]"
              style={{ 
                borderColor: 'rgba(255,255,255,0.3)',
              }}
            />
            {/* Círculo interno com porcentagem */}
            <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center">
              <Text className="text-5xl font-bold text-white">{percentage}</Text>
              <Text className="text-lg text-white/90 font-semibold">%</Text>
            </View>
            {/* Informação abaixo */}
            <View className="mt-2 items-center">
              <Text className="text-base text-white/90 font-semibold">
                {correctAnswers} de {totalQuestions}
              </Text>
              <Text className="text-sm text-white/80">
                questões corretas
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Estatísticas */}
      <View className="bg-white rounded-2xl p-6 mb-6 border border-gray-100">
        <Text className="text-lg font-bold text-gray-900 mb-4">
          Estatísticas do Exame
        </Text>
        
        <View className="gap-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 bg-green-100 rounded-xl items-center justify-center">
                <CheckCircle2 size={20} color="#10b981" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Acertos</Text>
                <Text className="text-lg font-bold text-gray-900">
                  {correctAnswers} questões
                </Text>
              </View>
            </View>
            <Text className="text-2xl font-bold text-green-600">
              {correctAnswers}
            </Text>
          </View>

          <View className="h-px bg-gray-200" />

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 bg-red-100 rounded-xl items-center justify-center">
                <XCircle size={20} color="#ef4444" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Erros</Text>
                <Text className="text-lg font-bold text-gray-900">
                  {wrongCount} questões
                </Text>
              </View>
            </View>
            <Text className="text-2xl font-bold text-red-600">
              {wrongCount}
            </Text>
          </View>

          <View className="h-px bg-gray-200" />

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center">
                <AlertCircle size={20} color="#2563eb" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Nota Final</Text>
                <Text className="text-lg font-bold text-gray-900">
                  {percentage}%
                </Text>
              </View>
            </View>
            <Text className={`text-2xl font-bold ${
              isApproved ? "text-green-600" : "text-red-600"
            }`}>
              {percentage}%
            </Text>
          </View>
        </View>
      </View>

      {/* Questões Erradas */}
      {wrongQuestionsData.length > 0 && (
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Questões que Você Errou
          </Text>
          
          <View className="gap-4">
            {wrongQuestionsData.map((item, index) => (
              <View
                key={index}
                className="bg-white rounded-2xl p-5 border border-gray-100"
              >
                <View className="flex-row items-start gap-3 mb-3">
                  <View className="w-8 h-8 bg-red-100 rounded-lg items-center justify-center shrink-0">
                    <XCircle size={16} color="#ef4444" />
                  </View>
                  <Text className="flex-1 text-base font-bold text-gray-900 leading-5">
                    {item.question}
                  </Text>
                </View>

                <View className="gap-2 ml-11">
                  <View className="bg-red-50 rounded-xl p-3 border border-red-200">
                    <Text className="text-xs font-bold text-red-700 mb-1">
                      Sua Resposta (Errada)
                    </Text>
                    <Text className="text-sm text-red-900">
                      {item.userAnswer}
                    </Text>
                  </View>

                  <View className="bg-green-50 rounded-xl p-3 border border-green-200">
                    <Text className="text-xs font-bold text-green-700 mb-1">
                      Resposta Correta
                    </Text>
                    <Text className="text-sm text-green-900 font-semibold">
                      {item.correctAnswer}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Mensagem de Motivação */}
      {!isApproved && (
        <View className="bg-blue-50 rounded-2xl p-5 mb-6 border border-blue-100">
          <View className="flex-row items-start gap-3">
            <AlertCircle size={24} color="#2563eb" />
            <View className="flex-1">
              <Text className="text-blue-900 font-bold text-base mb-2">
                Continue Estudando!
              </Text>
              <Text className="text-blue-800 text-sm leading-5">
                Você está no caminho certo! Revise os módulos teóricos e tente novamente. 
                Com dedicação, você conseguirá!
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Botões de Ação */}
      <View className="gap-3">
        <Button
          variant="primary"
          fullWidth
          className="h-14"
          onPress={() => router.replace("/(student)/simulation/exam")}
        >
          <View className="flex-row items-center gap-2">
            <RotateCcw size={20} color="#fff" />
            <Text className="text-lg font-bold text-white">
              Refazer Simulado
            </Text>
          </View>
        </Button>

        <Button
          variant="secondary"
          fullWidth
          className="h-14"
          onPress={() => router.replace("/(student)/(tabs)/dashboard")}
        >
          <View className="flex-row items-center gap-2">
            <Home size={20} color="#1f2937" />
            <Text className="text-lg font-bold text-gray-900">
              Voltar ao Início
            </Text>
          </View>
        </Button>
      </View>
    </ScrollView>
  );
}
