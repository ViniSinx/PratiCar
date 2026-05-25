import { View, Text, ScrollView, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CheckCircle2, TrendingUp, Star, Calendar, AlertCircle, Zap } from "lucide-react-native";
import { useState, useEffect } from "react";
import { router } from "expo-router";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Button } from "../../components/UI";
import { useAuth } from "../../context/auth";
import type { Competency, ClassSession } from "../../types";

const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

function parseBookingDate(dateValue: string | { toDate: () => Date }): { dateDay: string; dateMonth: string; weekday: string; time: string; fullDate: string } {
  const d = typeof dateValue === "string" ? new Date(dateValue) : dateValue.toDate();
  const day = d.getDate().toString();
  const month = MONTHS[d.getMonth()] ?? "---";
  const weekday = WEEKDAYS[d.getDay()] ?? "";
  const time = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
  const year = d.getFullYear();
  const fullDate = `${day} ${month} ${year} - ${time}`;
  return { dateDay: day, dateMonth: month, weekday, time, fullDate };
}

// Função auxiliar para calcular estrelas (0-5) baseado no score (0-100)
function getStarsFromScore(score: number): number {
  if (score >= 90) return 5;
  if (score >= 75) return 4;
  if (score >= 60) return 3;
  if (score >= 45) return 2;
  if (score >= 30) return 1;
  return 0;
}

// Componente de estrelas
function StarRating({ score }: { score: number }) {
  const stars = getStarsFromScore(score);
  return (
    <View className="flex-row gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={16}
          color={i <= stars ? "#fbbf24" : "#d1d5db"}
          fill={i <= stars ? "#fbbf24" : "transparent"}
        />
      ))}
    </View>
  );
}

// Card de Competência
function CompetencyCard({ competency, onScheduleTraining }: { competency: Competency; onScheduleTraining: () => void }) {
  // Usa level se disponível, caso contrário usa status (compatibilidade)
  // Também considera score < 60 como fraco
  const level = competency.level || (competency.status === "WEAK" ? "WEAK" : competency.status === "EXCELLENT" ? "EXCELLENT" : "OK");
  const isWeak = level === "WEAK" || competency.score < 60;
  const progressColor = isWeak ? "#ef4444" : level === "EXCELLENT" ? "#10b981" : "#3b82f6";

  return (
    <View className="bg-white rounded-2xl border border-gray-100 p-4 mb-3">
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-sm font-bold text-gray-900 mb-1">{competency.name}</Text>
          <StarRating score={competency.score} />
        </View>
        <View className="items-end">
          <Text className="text-lg font-bold text-gray-900">{competency.score}%</Text>
          <Text className={`text-xs font-medium ${
            level === "EXCELLENT" ? "text-emerald-600" :
            level === "OK" ? "text-blue-600" : "text-red-600"
          }`}>
            {level === "EXCELLENT" ? "Excelente" :
             level === "OK" ? "Bom" : "Precisa Melhorar"}
          </Text>
        </View>
      </View>
      <View className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
        <View
          className="h-full rounded-full"
          style={{ width: `${competency.score}%`, backgroundColor: progressColor }}
        />
      </View>
      {isWeak && (
        <TouchableOpacity
          onPress={onScheduleTraining}
          className="mt-2 flex-row items-center justify-center gap-2 bg-red-50 rounded-lg py-2 px-3"
        >
          <Calendar size={14} color="#ef4444" />
          <Text className="text-xs font-bold text-red-600">Agendar Treino</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function ProgressScreen() {
  const { user } = useAuth();
  const [recentSessions, setRecentSessions] = useState<ClassSession[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  
  // Dados do perfil do estudante (com valores padrão para evitar erros)
  const studentProfile = user?.studentProfile;
  const xp = studentProfile?.xp ?? 0;
  const level = studentProfile?.level ?? 1;
  const mandatoryHoursDone = studentProfile?.mandatoryHoursDone ?? 0;
  const extraHoursDone = studentProfile?.extraHoursDone ?? 0;
  const competencies = studentProfile?.competencies ?? [];
  
  // Cálculos dinâmicos
  const nextLevelXp = level * 1000; // XP necessário para o próximo nível
  const xpProgress = xp % 1000; // XP atual no nível atual
  const xpProgressPercent = Math.min(100, (xpProgress / 1000) * 100);
  
  const mandatoryProgress = Math.min(100, (mandatoryHoursDone / 2) * 100);
  const extraProgress = Math.min(100, (extraHoursDone / 3) * 100);
  const totalPracticalProgress = Math.min(100, ((mandatoryHoursDone + extraHoursDone) / 5) * 100);
  const isMandatoryComplete = mandatoryHoursDone >= 2;

  // Buscar últimas aulas concluídas
  useEffect(() => {
    const fetchRecentSessions = async () => {
      if (!user?.id) {
        setRecentSessions([]);
        setLoadingSessions(false);
        return;
      }

      try {
        // Busca todas as aulas concluídas e ordena localmente para evitar problemas de índice
        const q = query(
          collection(db, "bookings"),
          where("studentId", "==", user.id),
          where("status", "==", "COMPLETED")
        );
        
        const snap = await getDocs(q);
        const allSessions: (ClassSession & { _timestamp: number })[] = snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const id = docSnap.id;
          const dateValue = d.date;
          const dateParsed = dateValue ? parseBookingDate(dateValue as string | { toDate: () => Date }) : { 
            dateDay: "--", 
            dateMonth: "---", 
            weekday: "--", 
            time: "--:--",
            fullDate: "--"
          };
          
          // Extrai timestamp para ordenação
          let timestamp = 0;
          if (dateValue) {
            try {
              const dateObj = typeof dateValue === "string" ? new Date(dateValue) : dateValue.toDate();
              timestamp = dateObj.getTime();
            } catch (e) {
              // Ignora erro de parsing de data
            }
          }
          
          return {
            id,
            instructorName: (d.instructorName as string) ?? "",
            instructorAvatar: (d.instructorAvatar as string) ?? "",
            dateDay: dateParsed.dateDay,
            dateMonth: dateParsed.dateMonth,
            weekday: dateParsed.weekday,
            time: dateParsed.time,
            type: (d.type as string) || "Aula Prática",
            status: "COMPLETED" as const,
            rating: (d.rating as number) ?? undefined,
            _timestamp: timestamp, // Para ordenação
          };
        });
        
        // Ordena por data (mais recente primeiro) e pega apenas as 2 primeiras
        const sortedSessions: ClassSession[] = allSessions
          .sort((a, b) => (b._timestamp || 0) - (a._timestamp || 0))
          .slice(0, 2)
          .map(({ _timestamp, ...session }) => session); // Remove _timestamp antes de salvar
        
        setRecentSessions(sortedSessions);
      } catch (error) {
        setRecentSessions([]);
      } finally {
        setLoadingSessions(false);
      }
    };

    fetchRecentSessions();
  }, [user?.id]);

  const handleScheduleTraining = (competency: Competency) => {
    router.push({
      pathname: '/(student)/(tabs)/search',
      params: { category: competency.category }
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-1">Minha Evolução</Text>
          <Text className="text-sm text-gray-500">
            Acompanhe seu progresso e competências avaliadas pelo instrutor.
          </Text>
        </View>

        {/* Card de Nível e XP */}
        <View 
          className="rounded-2xl border border-gray-200 p-5 mb-4 shadow-sm"
          style={{ backgroundColor: '#6366f1' }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center gap-3">
              <View className="w-12 h-12 rounded-xl items-center justify-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <Zap size={24} color="#ffffff" />
              </View>
              <View>
                <Text className="text-sm font-medium uppercase" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Nível</Text>
                <Text className="text-3xl font-bold text-white">{level}</Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="text-sm font-medium" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>XP Total</Text>
              <Text className="text-2xl font-bold text-white">{xp.toLocaleString()}</Text>
            </View>
          </View>
          <View>
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-xs font-medium" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                Progresso para Nível {level + 1}
              </Text>
              <Text className="text-xs font-bold text-white">
                {xpProgress.toLocaleString()} / 1.000 XP
              </Text>
            </View>
            <View className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
              <View
                className="h-full rounded-full"
                style={{ width: `${xpProgressPercent}%`, backgroundColor: '#ffffff' }}
              />
            </View>
          </View>
        </View>

        {/* Card de Carga Horária (Lei) */}
        <View className="bg-white rounded-2xl border border-gray-200 p-5 mb-4 shadow-sm">
          <View className="flex-row items-center gap-3 mb-3">
            <View className="w-10 h-10 rounded-xl bg-blue-100 items-center justify-center">
              {isMandatoryComplete ? (
                <CheckCircle2 size={20} color="#3b82f6" />
              ) : (
                <AlertCircle size={20} color="#3b82f6" />
              )}
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-gray-700 uppercase">Aulas Obrigatórias</Text>
              <Text className="text-xs text-gray-500">Requisito Legal (Lei 2025/2026)</Text>
            </View>
          </View>
          <View className="mb-3">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-bold text-gray-900">
                {mandatoryHoursDone} / 2
              </Text>
              <View className="flex-row items-center gap-2">
                {isMandatoryComplete ? (
                  <>
                    <CheckCircle2 size={16} color="#10b981" />
                    <Text className="text-xs font-bold text-emerald-600">Requisito Legal Cumprido ✅</Text>
                  </>
                ) : (
                  <Text className="text-xs font-bold text-orange-600">Pendente</Text>
                )}
              </View>
            </View>
            <View className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <View
                className="h-full bg-blue-500 rounded-full"
                style={{ width: `${mandatoryProgress}%` }}
              />
            </View>
          </View>
        </View>

        {/* Card de Recomendação (Venda) */}
        <View className="bg-purple-50 rounded-2xl border border-purple-200 p-5 mb-4">
          <View className="flex-row items-center gap-3 mb-3">
            <View className="w-10 h-10 rounded-xl bg-purple-100 items-center justify-center">
              <TrendingUp size={20} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-bold text-gray-700 uppercase">Aulas de Aperfeiçoamento</Text>
              <Text className="text-xs text-gray-600">Recomendado para maior segurança</Text>
            </View>
          </View>
          <View className="mb-3">
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-2xl font-bold text-gray-900">
                {extraHoursDone} / 3
              </Text>
            </View>
            <View className="h-3 bg-purple-100 rounded-full overflow-hidden">
              <View
                className="h-full bg-purple-500 rounded-full"
                style={{ width: `${extraProgress}%` }}
              />
            </View>
          </View>
          <View className="bg-white/80 rounded-xl p-3 mt-2">
            <Text className="text-xs text-gray-700 leading-4">
              <Text className="font-bold">💡 Dica:</Text> Aumente suas chances de aprovação de{" "}
              <Text className="font-bold text-red-600">40%</Text> para{" "}
              <Text className="font-bold text-emerald-600">90%</Text> com aulas extras de aperfeiçoamento.
            </Text>
          </View>
        </View>

        {/* Detalhes das Competências */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900">Competências Adquiridas</Text>
            <Text className="text-xs text-gray-500">Avaliadas pelo instrutor</Text>
          </View>
          <View>
            {competencies.length > 0 ? (
              competencies.map((competency) => (
                <CompetencyCard
                  key={competency.id}
                  competency={competency}
                  onScheduleTraining={() => handleScheduleTraining(competency)}
                />
              ))
            ) : (
              <View className="bg-white rounded-2xl border border-gray-100 p-6 items-center">
                <AlertCircle size={32} color="#9ca3af" />
                <Text className="text-sm text-gray-500 mt-3 text-center">
                  Nenhuma competência avaliada ainda.
                </Text>
                <Text className="text-xs text-gray-400 mt-1 text-center">
                  Seu instrutor avaliará suas competências após as aulas práticas.
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Histórico Resumido */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-900">Últimas Aulas</Text>
            <TouchableOpacity onPress={() => router.push('/(student)/(tabs)/schedule')}>
              <Text className="text-sm font-bold text-blue-600">Ver todas</Text>
            </TouchableOpacity>
          </View>
          {loadingSessions ? (
            <View className="bg-white rounded-2xl border border-gray-100 p-6 items-center">
              <Text className="text-sm text-gray-500">Carregando...</Text>
            </View>
          ) : recentSessions.length > 0 ? (
            <View className="bg-white rounded-2xl border border-gray-100 p-4">
              {recentSessions.map((session, index) => {
                const displayDate = session.dateDay && session.dateMonth && session.time
                  ? `${session.dateDay} ${session.dateMonth} ${new Date().getFullYear()} - ${session.time}`
                  : session.time || "Data não disponível";
                
                return (
                  <View key={session.id}>
                    {index > 0 && <View className="h-px bg-gray-100 my-2" />}
                    <View className="flex-row items-center gap-3">
                      <Calendar size={16} color="#6b7280" />
                      <View className="flex-1">
                        <Text className="text-sm font-medium text-gray-900">
                          {session.type} - {session.instructorName}
                        </Text>
                        <Text className="text-xs text-gray-500">{displayDate}</Text>
                      </View>
                      <View className="bg-emerald-50 rounded-lg px-2 py-1">
                        <Text className="text-xs font-bold text-emerald-600">Concluída</Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : (
            <View className="bg-white rounded-2xl border border-gray-100 p-6 items-center">
              <Calendar size={32} color="#9ca3af" />
              <Text className="text-sm text-gray-500 mt-3 text-center">
                Nenhuma aula concluída ainda.
              </Text>
              <Text className="text-xs text-gray-400 mt-1 text-center">
                Suas aulas concluídas aparecerão aqui.
              </Text>
            </View>
          )}
        </View>

        <Button
          variant="primary"
          fullWidth
          className="h-14"
          onPress={() => router.push('/(student)/(tabs)/search')}
        >
          <Text className="font-bold text-white">Agendar Nova Aula</Text>
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
