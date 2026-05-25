import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { ChevronLeft, ChevronRight, Flag, CheckCircle2 } from "lucide-react-native";
import { theoryModules, type TheoryQuestion } from "../../../utils/theoryData";

interface ExamQuestion extends TheoryQuestion {
  userAnswer?: number;
  markedForReview?: boolean;
}

const EXAM_DURATION_MINUTES = 40;
const TOTAL_QUESTIONS = 30;

// Função para coletar todas as questões de todos os módulos
function getAllQuestions(): TheoryQuestion[] {
  const allQuestions: TheoryQuestion[] = [];
  
  theoryModules.forEach((module) => {
    module.lessons.forEach((lesson) => {
      lesson.questions.forEach((question) => {
        allQuestions.push(question);
      });
    });
  });
  
  return allQuestions;
}

// Função para sortear questões aleatoriamente
function shuffleQuestions(questions: TheoryQuestion[], count: number): TheoryQuestion[] {
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export default function ExamScreen() {
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(EXAM_DURATION_MINUTES * 60); // em segundos
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Inicializar questões ao montar
  useEffect(() => {
    const allQuestions = getAllQuestions();
    const selectedQuestions = shuffleQuestions(allQuestions, TOTAL_QUESTIONS);
    setQuestions(selectedQuestions.map(q => ({ ...q, userAnswer: undefined, markedForReview: false })));
    setIsLoading(false);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    // Calcular pontuação
    const correctAnswers = questions.filter(
      (q) => q.userAnswer === q.correctIndex
    ).length;
    
    const score = Math.round((correctAnswers / questions.length) * 100);
    const isApproved = correctAnswers >= 21; // 70% = 21 de 30
    
    // Preparar dados do resultado
    const wrongQuestions = questions
      .filter((q) => q.userAnswer !== undefined && q.userAnswer !== q.correctIndex)
      .map((q) => ({
        question: q.question,
        userAnswer: q.options[q.userAnswer!],
        correctAnswer: q.options[q.correctIndex],
        options: q.options,
      }));

    // Navegar para tela de resultado
    router.replace({
      pathname: "/(student)/simulation/result",
      params: {
        score: score.toString(),
        correctAnswers: correctAnswers.toString(),
        totalQuestions: questions.length.toString(),
        isApproved: isApproved ? "true" : "false",
        wrongQuestionsData: JSON.stringify(wrongQuestions),
      },
    });
  }, [questions, isSubmitting]);

  const handleAnswer = (answerIndex: number) => {
    setQuestions((prev) => {
      const updated = [...prev];
      updated[currentIndex] = {
        ...updated[currentIndex],
        userAnswer: answerIndex,
      };
      return updated;
    });
  };

  const toggleMarkForReview = () => {
    setQuestions((prev) => {
      const updated = [...prev];
      updated[currentIndex] = {
        ...updated[currentIndex],
        markedForReview: !updated[currentIndex].markedForReview,
      };
      return updated;
    });
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => q.userAnswer !== undefined).length;
  const markedCount = questions.filter((q) => q.markedForReview).length;

  if (isLoading) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="text-gray-600 mt-4">Preparando o simulado...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center p-6">
        <Text className="text-lg font-bold text-gray-900 mb-2 text-center">
          Erro ao carregar questões
        </Text>
        <Text className="text-gray-600 text-center mb-6">
          Não foi possível carregar as questões do simulado.
        </Text>
        <Pressable
          onPress={() => router.back()}
          className="bg-blue-600 px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold">Voltar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header com Timer e Progresso */}
      <View className="bg-white border-b border-gray-200 px-4 py-3">
        <View className="flex-row items-center justify-between mb-3">
          <Pressable
            onPress={() => {
              Alert.alert(
                "Sair do Simulado?",
                "Tem certeza que deseja sair? Seu progresso será perdido.",
                [
                  { text: "Cancelar", style: "cancel" },
                  {
                    text: "Sair",
                    style: "destructive",
                    onPress: () => router.back(),
                  },
                ]
              );
            }}
            className="p-2"
          >
            <ChevronLeft size={24} color="#374151" />
          </Pressable>
          
          <View className="flex-row items-center gap-2">
            <View className={`px-3 py-1.5 rounded-lg ${
              timeRemaining < 300 ? "bg-red-100" : "bg-blue-100"
            }`}>
              <Text className={`font-bold text-sm ${
                timeRemaining < 300 ? "text-red-700" : "text-blue-700"
              }`}>
                {formatTime(timeRemaining)}
              </Text>
            </View>
          </View>
        </View>

        {/* Barra de Progresso */}
        <View className="mb-2">
          <View className="flex-row justify-between items-center mb-1">
            <Text className="text-xs font-bold text-gray-500">
              Questão {currentIndex + 1} de {questions.length}
            </Text>
            <Text className="text-xs font-bold text-gray-500">
              {answeredCount} respondidas
            </Text>
          </View>
          <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <View
              className="h-full bg-blue-600 rounded-full"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </View>
        </View>
      </View>

      {/* Questão */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
      >
        <View className="bg-white rounded-2xl p-6 mb-4 border border-gray-100">
          {/* Número da Questão e Marcar para Revisão */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 bg-blue-600 rounded-lg items-center justify-center">
                <Text className="text-white font-bold text-sm">
                  {currentIndex + 1}
                </Text>
              </View>
              {currentQuestion.markedForReview && (
                <View className="flex-row items-center gap-1">
                  <Flag size={16} color="#d97706" fill="#d97706" />
                  <Text className="text-xs font-bold text-amber-600">
                    Revisar
                  </Text>
                </View>
              )}
            </View>
            <Pressable
              onPress={toggleMarkForReview}
              className={`flex-row items-center gap-1 px-3 py-1.5 rounded-lg ${
                currentQuestion.markedForReview
                  ? "bg-amber-100"
                  : "bg-gray-100"
              }`}
            >
              <Flag
                size={16}
                color={currentQuestion.markedForReview ? "#d97706" : "#6b7280"}
                fill={currentQuestion.markedForReview ? "#d97706" : "none"}
              />
              <Text
                className={`text-xs font-bold ${
                  currentQuestion.markedForReview
                    ? "text-amber-700"
                    : "text-gray-600"
                }`}
              >
                {currentQuestion.markedForReview ? "Marcada" : "Marcar"}
              </Text>
            </Pressable>
          </View>

          {/* Texto da Questão */}
          <Text className="text-lg font-bold text-gray-900 mb-6 leading-6">
            {currentQuestion.question}
          </Text>

          {/* Alternativas */}
          <View className="gap-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = currentQuestion.userAnswer === index;
              return (
                <Pressable
                  key={index}
                  onPress={() => handleAnswer(index)}
                  className={`p-4 rounded-xl border-2 ${
                    isSelected
                      ? "bg-blue-50 border-blue-600"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <View className="flex-row items-center gap-3">
                    <View
                      className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                        isSelected
                          ? "border-blue-600 bg-blue-600"
                          : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <View className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </View>
                    <Text
                      className={`flex-1 text-base ${
                        isSelected ? "font-bold text-gray-900" : "text-gray-700"
                      }`}
                    >
                      {option}
                    </Text>
                    {isSelected && (
                      <CheckCircle2 size={20} color="#2563eb" />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Navegação e Finalizar */}
      <View className="bg-white border-t border-gray-200 px-4 py-4">
        <View className="flex-row gap-3 mb-3">
          <Pressable
            onPress={() => goToQuestion(currentIndex - 1)}
            disabled={currentIndex === 0}
            className={`flex-1 py-3 rounded-xl items-center ${
              currentIndex === 0
                ? "bg-gray-100"
                : "bg-gray-200 active:opacity-90"
            }`}
          >
            <View className="flex-row items-center gap-2">
              <ChevronLeft
                size={20}
                color={currentIndex === 0 ? "#9ca3af" : "#374151"}
              />
              <Text
                className={`font-bold ${
                  currentIndex === 0 ? "text-gray-400" : "text-gray-700"
                }`}
              >
                Anterior
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={() => goToQuestion(currentIndex + 1)}
            disabled={currentIndex === questions.length - 1}
            className={`flex-1 py-3 rounded-xl items-center ${
              currentIndex === questions.length - 1
                ? "bg-gray-100"
                : "bg-gray-200 active:opacity-90"
            }`}
          >
            <View className="flex-row items-center gap-2">
              <Text
                className={`font-bold ${
                  currentIndex === questions.length - 1
                    ? "text-gray-400"
                    : "text-gray-700"
                }`}
              >
                Próxima
              </Text>
              <ChevronRight
                size={20}
                color={
                  currentIndex === questions.length - 1
                    ? "#9ca3af"
                    : "#374151"
                }
              />
            </View>
          </Pressable>
        </View>

        <Pressable
          onPress={() => {
            const unanswered = questions.length - answeredCount;
            if (unanswered > 0) {
              Alert.alert(
                "Finalizar Simulado?",
                `Você ainda tem ${unanswered} questão(ões) sem resposta. Deseja finalizar mesmo assim?`,
                [
                  { text: "Cancelar", style: "cancel" },
                  { text: "Finalizar", onPress: handleSubmit },
                ]
              );
            } else {
              Alert.alert(
                "Finalizar Simulado?",
                "Tem certeza que deseja finalizar o simulado?",
                [
                  { text: "Cancelar", style: "cancel" },
                  { text: "Finalizar", onPress: handleSubmit },
                ]
              );
            }
          }}
          disabled={isSubmitting}
          className="bg-blue-600 py-4 rounded-xl items-center active:opacity-90"
        >
          {isSubmitting ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text className="text-white font-bold text-lg">
              Finalizar Simulado
            </Text>
          )}
        </Pressable>

        {/* Grid de Questões */}
        <View className="mt-4 pt-4 border-t border-gray-200">
          <Text className="text-xs font-bold text-gray-500 mb-2">
            Navegação Rápida
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {questions.map((q, index) => {
              const isAnswered = q.userAnswer !== undefined;
              const isCurrent = index === currentIndex;
              const isMarked = q.markedForReview;
              
              return (
                <Pressable
                  key={index}
                  onPress={() => goToQuestion(index)}
                  className={`w-10 h-10 rounded-lg items-center justify-center border-2 ${
                    isCurrent
                      ? "bg-blue-600 border-blue-600"
                      : isAnswered
                      ? "bg-green-100 border-green-300"
                      : "bg-gray-100 border-gray-300"
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      isCurrent
                        ? "text-white"
                        : isAnswered
                        ? "text-green-700"
                        : "text-gray-600"
                    }`}
                  >
                    {index + 1}
                  </Text>
                  {isMarked && (
                    <View className="absolute -top-1 -right-1">
                      <Flag size={10} color="#d97706" fill="#d97706" />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}
