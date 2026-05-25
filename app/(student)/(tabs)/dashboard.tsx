import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import {
  User,
  MessageCircle,
  Clock,
  Car,
  GraduationCap,
  ChevronRight,
  Calendar,
  CreditCard,
  History,
  FileText,
} from "lucide-react-native";
import { Button } from "../../../components/UI";
import { useAuth } from "../../../context/auth";
import { useTheory } from "../../../context/TheoryContext";
import {
  fetchNextLesson,
  fetchCompletedPracticalLessons,
  MANDATORY_PRACTICAL_GOAL,
  type NextLesson,
} from "../../../services/schedule";
import { formatDateTime } from "../../../utils/format";

export default function StudentDashboardScreen() {
  const { user } = useAuth();
  const { getProgress, isLoading: theoryLoading } = useTheory();
  const [nextLesson, setNextLesson] = useState<NextLesson | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [practicalDone, setPracticalDone] = useState(0);
  const [loadingPractical, setLoadingPractical] = useState(true);

  const theoryProgress = getProgress();

  const loadNextLesson = useCallback(async () => {
    if (!user?.id) {
      setNextLesson(null);
      setLoadingLesson(false);
      return;
    }
    setLoadingLesson(true);
    try {
      const lesson = await fetchNextLesson(user.id);
      setNextLesson(lesson);
    } catch {
      setNextLesson(null);
    } finally {
      setLoadingLesson(false);
    }
  }, [user?.id]);

  const loadPracticalLessons = useCallback(async () => {
    if (!user?.id) {
      setPracticalDone(0);
      setLoadingPractical(false);
      return;
    }
    setLoadingPractical(true);
    try {
      const count = await fetchCompletedPracticalLessons(user.id);
      setPracticalDone(count);
    } catch {
      setPracticalDone(0);
    } finally {
      setLoadingPractical(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadNextLesson();
  }, [loadNextLesson]);

  useEffect(() => {
    loadPracticalLessons();
  }, [loadPracticalLessons]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([loadNextLesson(), loadPracticalLessons()]);
    setRefreshing(false);
  }, [loadNextLesson, loadPracticalLessons]);

  const firstName = user?.name?.split(" ")[0] ?? "Aluno";

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ padding: 16, paddingBottom: 112 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Card de Boas-vindas */}
      <View className="bg-blue-600 rounded-[2rem] p-6 mb-6 overflow-hidden">
        <View
          className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"
          style={{ opacity: 0.5 }}
        />
        <View className="flex-row justify-between items-start mb-4 relative z-10">
          <View className="flex-row items-center gap-4">
            {user?.avatarUrl ? (
              <Image
                source={{ uri: user.avatarUrl }}
                className="w-14 h-14 rounded-2xl border-2 border-white/20"
                contentFit="cover"
              />
            ) : (
              <View className="w-14 h-14 bg-white/20 rounded-2xl items-center justify-center border border-white/10">
                <User size={28} color="#fff" />
              </View>
            )}
            <View>
              <Text className="text-2xl font-bold text-white tracking-tight">
                Olá, {firstName}!
              </Text>
              <Text className="text-blue-100 text-sm font-medium mt-0.5">
                Pronto para dominar a direção hoje?
              </Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/(student)/chat")}
            className="p-2.5 bg-white/10 rounded-xl relative"
          >
            <MessageCircle size={22} color="#fff" />
            <View className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full" />
          </Pressable>
        </View>

        {/* Próxima Aula ou Empty State */}
        {loadingLesson ? (
          <View className="py-6 items-center relative z-10">
            <ActivityIndicator size="small" color="#fff" />
            <Text className="text-blue-100 text-xs mt-2">Carregando...</Text>
          </View>
        ) : nextLesson ? (
          <View className="bg-white/15 rounded-2xl p-4 border border-white/10 relative z-10">
            <Text className="text-blue-100 text-xs font-bold uppercase tracking-wide mb-2">
              Próxima Aula
            </Text>
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center gap-2">
                <Clock size={20} color="#fff" />
                <Text className="font-bold text-lg text-white">
                  {formatDateTime(nextLesson.date)}
                </Text>
              </View>
              <Pressable
                onPress={() => router.push("/(student)/(tabs)/schedule")}
                className="flex-row items-center gap-1 bg-white/20 px-3 py-2 rounded-xl"
              >
                <Text className="text-xs font-bold text-white">
                  Ver detalhes
                </Text>
                <ChevronRight size={16} color="#fff" />
              </Pressable>
            </View>
            <Text className="text-blue-100 text-sm mt-2">
              {nextLesson.instructorName}
            </Text>
          </View>
        ) : (
          <View className="bg-white/15 rounded-2xl p-4 border border-white/10 relative z-10">
            <Text className="text-white font-medium mb-1">
              Sua evolução depende da prática constante.
            </Text>
            <Pressable
              onPress={() => router.replace("/(student)/(tabs)/search")}
              className="flex-row items-center justify-center gap-2 bg-yellow-400 py-3 px-4 rounded-xl mt-2 active:opacity-90"
            >
              <Calendar size={18} color="#1f2937" />
              <Text className="font-bold text-gray-900">
                Agendar Próxima Aula
              </Text>
            </Pressable>
          </View>
        )}
      </View>

      {/* Seção Seu Progresso - Grid de cards quadrados */}
      <View className="mb-6">
        <Text className="text-lg font-bold text-gray-900 mb-4 px-1">
          Seu Progresso
        </Text>
        <View className="flex-row gap-4">
          {/* Card Aulas Teóricas */}
          <Pressable
            onPress={() => router.push("/(student)/theory")}
            className="flex-1 bg-white rounded-3xl border border-gray-100 overflow-hidden active:opacity-95"
            style={{ aspectRatio: 1 }}
          >
            <View className="flex-1 p-4 justify-between">
              <View className="items-center pt-1">
                <View className="w-14 h-14 rounded-2xl bg-blue-600 items-center justify-center mb-2">
                  <GraduationCap size={28} color="#fff" />
                </View>
                <Text className="font-bold text-gray-900 text-sm text-center" numberOfLines={1}>
                  Aulas Teóricas
                </Text>
              </View>
              <View>
                {theoryLoading ? (
                  <View className="items-center py-1">
                    <ActivityIndicator size="small" color="#2563eb" />
                    <Text className="text-xs text-gray-400 mt-1">Carregando...</Text>
                  </View>
                ) : (
                  <>
                    <Text className="text-xs text-gray-500 font-medium mb-1" numberOfLines={1}>
                      {theoryProgress.completed} de {theoryProgress.total} concluídas
                    </Text>
                    <View className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <View
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${theoryProgress.percentage}%` }}
                      />
                    </View>
                    <Text className="text-xs font-bold text-gray-400 mt-1">
                      {theoryProgress.percentage}%
                    </Text>
                  </>
                )}
              </View>
            </View>
          </Pressable>

          {/* Card Aulas Práticas */}
          <Pressable
            onPress={() => router.push("/(student)/progress")}
            className="flex-1 bg-white rounded-3xl border border-gray-100 overflow-hidden active:opacity-95"
            style={{ aspectRatio: 1 }}
          >
            <View className="flex-1 p-4 justify-between">
              <View className="items-center pt-1">
                <View className="w-14 h-14 rounded-2xl bg-amber-400 items-center justify-center mb-2">
                  <Car size={28} color="#1f2937" />
                </View>
                <Text className="font-bold text-gray-900 text-sm text-center" numberOfLines={1}>
                  Aulas Práticas
                </Text>
              </View>
              <View>
                {loadingPractical ? (
                  <View className="items-center py-1">
                    <ActivityIndicator size="small" color="#f59e0b" />
                    <Text className="text-xs text-gray-400 mt-1">Carregando...</Text>
                  </View>
                ) : (
                  <>
                    <Text className="text-xs text-gray-500 font-medium mb-1" numberOfLines={1}>
                      {practicalDone} de {MANDATORY_PRACTICAL_GOAL} obrigatórias
                    </Text>
                    <View className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <View
                        className="h-full bg-amber-400 rounded-full"
                        style={{
                          width: `${Math.min(100, (practicalDone / MANDATORY_PRACTICAL_GOAL) * 100)}%`,
                        }}
                      />
                    </View>
                    <Text className="text-xs font-bold text-gray-400 mt-1">
                      {Math.min(100, Math.round((practicalDone / MANDATORY_PRACTICAL_GOAL) * 100))}%
                    </Text>
                  </>
                )}
              </View>
            </View>
          </Pressable>
        </View>

        {/* Card Simulado Detran */}
        <View className="mt-4 bg-purple-600 rounded-3xl p-5 border border-purple-500 overflow-hidden">
          <View className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
          <View className="flex-row items-center gap-4 relative z-10">
            <View className="w-14 h-14 bg-white/20 rounded-2xl items-center justify-center">
              <FileText size={28} color="#fff" />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-white mb-1">
                Simulado Detran
              </Text>
              <Text className="text-purple-100 text-sm mb-3">
                Teste seus conhecimentos com um exame oficial simulado
              </Text>
              <Pressable
                onPress={() => router.push("/(student)/simulation")}
                className="flex-row items-center gap-2 bg-white/20 px-4 py-2.5 rounded-xl self-start active:opacity-90"
              >
                <Text className="text-white font-bold text-sm">
                  Iniciar Simulado
                </Text>
                <ChevronRight size={16} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Banner para habilitados - aperfeiçoamento */}
        <View className="mt-4 bg-amber-50 rounded-2xl p-4 border border-amber-100">
          <Text className="text-amber-800 font-bold text-sm mb-1">
            Já é habilitado? Perdeu o medo de dirigir?
          </Text>
          <Text className="text-amber-700 text-xs mb-3">
            Agende aulas avulsas de aperfeiçoamento e recupere sua confiança ao volante.
          </Text>
          <Pressable
            onPress={() => router.replace("/(student)/(tabs)/search")}
            className="flex-row items-center gap-2 self-start"
          >
            <Text className="text-amber-800 font-bold text-sm">Agendar aula avulsa</Text>
            <ChevronRight size={16} color="#b45309" />
          </Pressable>
        </View>
      </View>

      {/* Atalhos rápidos - destaque para agendamento */}
      <View className="gap-4">
        <Button
          variant="secondary"
          fullWidth
          className="shadow-sm h-14"
          onPress={() => router.replace("/(student)/(tabs)/search")}
        >
          <View className="flex-row items-center gap-2">
            <Car size={24} color="#1f2937" />
            <Text className="text-lg font-bold text-gray-900">
              Agendar Nova Aula
            </Text>
          </View>
        </Button>

        <View className="flex-row gap-3">
          <Pressable
            onPress={() => router.push("/(student)/payments")}
            className="flex-1 bg-white rounded-2xl p-4 border border-gray-100 flex-row items-center gap-3 active:opacity-95"
          >
            <View className="w-10 h-10 bg-blue-50 rounded-xl items-center justify-center">
              <CreditCard size={20} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 text-sm">Financeiro</Text>
              <Text className="text-xs text-gray-500">Ver pagamentos</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={() => router.push("/(student)/(tabs)/schedule")}
            className="flex-1 bg-white rounded-2xl p-4 border border-gray-100 flex-row items-center gap-3 active:opacity-95"
          >
            <View className="w-10 h-10 bg-amber-50 rounded-xl items-center justify-center">
              <History size={20} color="#d97706" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900 text-sm">Histórico</Text>
              <Text className="text-xs text-gray-500">Minhas aulas</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
