import { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Alert, ActivityIndicator, RefreshControl } from "react-native";
import { router } from "expo-router";
import { Clock, MessageCircle, Star, Calendar, Car, Plus, ChevronRight } from "lucide-react-native";
import { collection, query, where, onSnapshot, getDocs } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useAuth } from "../../../context/auth";
import type { ClassSession } from "../../../types";
import { Button } from "../../../components/UI";

const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];

function parseBookingDate(dateValue: string | { toDate: () => Date }): { dateDay: string; dateMonth: string; weekday: string; time: string } {
  const d = typeof dateValue === "string" ? new Date(dateValue) : dateValue.toDate();
  const day = d.getDate().toString();
  const month = MONTHS[d.getMonth()] ?? "---";
  const weekday = WEEKDAYS[d.getDay()] ?? "";
  const time = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
  return { dateDay: day, dateMonth: month, weekday, time };
}

function getStatusConfig(status: string) {
  switch (status) {
    case "PENDING": return { color: "bg-yellow-50 text-yellow-700 border-yellow-100", text: "Aguardando Confirmação" };
    case "CONFIRMED": return { color: "bg-green-50 text-green-700 border-green-100", text: "Confirmada" };
    case "COMPLETED": return { color: "bg-blue-50 text-blue-700 border-blue-100", text: "Concluída" };
    case "CANCELLED": return { color: "bg-red-50 text-red-700 border-red-100", text: "Cancelada" };
    default: return { color: "bg-gray-50 text-gray-600", text: status };
  }
}

export default function StudentScheduleScreen() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"UPCOMING" | "HISTORY">("UPCOMING");
  const [sessions, setSessions] = useState<ClassSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchSessions = async () => {
    if (!user?.id) return [];
    const q = query(
      collection(db, "bookings"),
      where("studentId", "==", user.id)
    );
    const snap = await getDocs(q);
    const sortedDocs = [...snap.docs].sort((docA, docB) => {
      const a = docA.data().date;
      const b = docB.data().date;
      if (!a || !b) return 0;
      const timeA = typeof a === "string" ? new Date(a).getTime() : (a as { toDate: () => Date }).toDate?.()?.getTime() ?? 0;
      const timeB = typeof b === "string" ? new Date(b).getTime() : (b as { toDate: () => Date }).toDate?.()?.getTime() ?? 0;
      return timeB - timeA;
    });
    return sortedDocs.map((docSnap) => {
      const d = docSnap.data();
      const id = docSnap.id;
      const dateParsed = d.date ? parseBookingDate(d.date as string) : { dateDay: "--", dateMonth: "---", weekday: "--", time: "--:--" };
      return {
        id,
        instructorName: (d.instructorName as string) ?? "",
        instructorAvatar: (d.instructorAvatar as string) ?? "",
        dateDay: dateParsed.dateDay,
        dateMonth: dateParsed.dateMonth,
        weekday: dateParsed.weekday,
        time: dateParsed.time,
        type: "Aula Prática (Cat B)",
        status: (d.status as ClassSession["status"]) ?? "PENDING",
        rating: (d.rating as number) ?? undefined,
      };
    });
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const list = await fetchSessions();
      setSessions(list);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!user?.id) {
      setSessions([]);
      setLoading(false);
      return;
    }
    const q = query(
      collection(db, "bookings"),
      where("studentId", "==", user.id)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const sortedDocs = [...snap.docs].sort((docA, docB) => {
          const a = docA.data().date;
          const b = docB.data().date;
          if (!a || !b) return 0;
          const timeA = typeof a === "string" ? new Date(a).getTime() : (a as { toDate: () => Date }).toDate?.()?.getTime() ?? 0;
          const timeB = typeof b === "string" ? new Date(b).getTime() : (b as { toDate: () => Date }).toDate?.()?.getTime() ?? 0;
          return timeB - timeA;
        });
        const list: ClassSession[] = sortedDocs.map((docSnap) => {
          const d = docSnap.data();
          const id = docSnap.id;
          const dateParsed = d.date ? parseBookingDate(d.date as string) : { dateDay: "--", dateMonth: "---", weekday: "--", time: "--:--" };
          return {
            id,
            instructorName: (d.instructorName as string) ?? "",
            instructorAvatar: (d.instructorAvatar as string) ?? "",
            dateDay: dateParsed.dateDay,
            dateMonth: dateParsed.dateMonth,
            weekday: dateParsed.weekday,
            time: dateParsed.time,
            type: "Aula Prática (Cat B)",
            status: (d.status as ClassSession["status"]) ?? "PENDING",
            rating: (d.rating as number) ?? undefined,
          };
        });
        setSessions(list);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return () => unsub();
  }, [user?.id]);

  const filteredSessions = sessions.filter((s) => {
    if (activeTab === "UPCOMING") return s.status === "CONFIRMED" || s.status === "PENDING";
    return s.status === "COMPLETED" || s.status === "CANCELLED";
  });

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50 items-center justify-center min-h-[200]">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-gray-50 min-h-screen"
      contentContainerStyle={{ padding: 16, paddingBottom: 112 }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View className="bg-gray-200/50 p-1 rounded-xl flex-row mb-6">
        <Pressable onPress={() => setActiveTab("UPCOMING")} className={`flex-1 py-2.5 rounded-lg items-center justify-center ${activeTab === "UPCOMING" ? "bg-white" : ""}`}>
          <Text className={`text-xs font-bold ${activeTab === "UPCOMING" ? "text-gray-900" : "text-gray-500"}`}>Próximas Aulas</Text>
        </Pressable>
        <Pressable onPress={() => setActiveTab("HISTORY")} className={`flex-1 py-2.5 rounded-lg items-center justify-center ${activeTab === "HISTORY" ? "bg-white" : ""}`}>
          <Text className={`text-xs font-bold ${activeTab === "HISTORY" ? "text-gray-900" : "text-gray-500"}`}>Histórico</Text>
        </Pressable>
      </View>

      {filteredSessions.length > 0 ? (
        <View className="gap-4">
          {filteredSessions.map((session) => {
            const status = getStatusConfig(session.status);
            return (
              <View key={session.id} className="bg-white rounded-2xl p-4 border border-gray-100">
                <View className="flex-row gap-4 mb-4">
                  <View className="w-16 h-16 bg-blue-50 rounded-2xl items-center justify-center shrink-0 border border-blue-100">
                    <Text className="text-xs font-bold text-blue-600 uppercase mb-1">{session.dateMonth}</Text>
                    <Text className="text-xl font-extrabold text-blue-900">{session.dateDay}</Text>
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex-row justify-between items-start">
                      <Text className="font-bold text-gray-900 flex-1 pr-2" numberOfLines={1}>{session.instructorName}</Text>
                      <View className={`px-2 py-0.5 rounded-md border ${status.color}`}>
                        <Text className="text-[10px] font-bold uppercase">{status.text}</Text>
                      </View>
                    </View>
                    <Text className="text-xs text-gray-500 font-medium mt-1">{session.type}</Text>
                    <View className="flex-row items-center gap-2 mt-2">
                      <Clock size={14} color="#9ca3af" />
                      <Text className="text-xs font-bold text-gray-600">{session.weekday} • {session.time}</Text>
                    </View>
                  </View>
                </View>
                <View className="flex-row gap-2 pt-3 border-t border-gray-50">
                  {session.status === "CONFIRMED" && (
                    <>
                      <Button
                        variant="ghost"
                        className="flex-1 h-9"
                        onPress={() =>
                          Alert.alert(
                            "Cancelar aula",
                            "Tem certeza? O instrutor será notificado. Em breve: confirmação de cancelamento.",
                            [
                              { text: "Não", style: "cancel" },
                              { text: "Sim, cancelar", style: "destructive" },
                            ]
                          )
                        }
                      >
                        <Text className="text-xs font-bold text-red-500">Cancelar</Text>
                      </Button>
                      <Button variant="outline" onPress={() => router.push(`/(student)/chat/${session.id}`)} className="flex-1 h-9">
                        <View className="flex-row items-center gap-1.5">
                          <MessageCircle size={14} color="#4b5563" />
                          <Text className="text-xs font-bold text-gray-700">Chat</Text>
                        </View>
                      </Button>
                    </>
                  )}
                  {session.status === "COMPLETED" && !session.rating && (
                    <Button
                    fullWidth
                    variant="secondary"
                    className="h-9"
                    onPress={() =>
                      Alert.alert(
                        "Avaliar instrutor",
                        "Em breve você poderá dar estrelas e um comentário para esta aula."
                      )
                    }
                  >
                    <Text className="text-xs font-bold text-gray-900">Avaliar Instrutor</Text>
                  </Button>
                  )}
                  {session.status === "COMPLETED" && session.rating && (
                    <View className="flex-1 flex-row items-center justify-center gap-1 bg-yellow-50 py-2 rounded-lg">
                      <Star size={12} color="#a16207" fill="#a16207" />
                      <Text className="text-xs font-bold text-yellow-600">Avaliado ({session.rating})</Text>
                    </View>
                  )}
                  {session.status === "PENDING" && (
                    <View className="flex-1 py-2">
                      <Text className="text-xs text-gray-400 italic text-center">Aguardando confirmação do instrutor...</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <View className="items-center justify-center py-20 px-6">
          <Pressable onPress={() => router.replace("/(student)/(tabs)/search")} className="items-center justify-center mb-10">
            <View className="w-40 h-40 bg-blue-50 rounded-full items-center justify-center relative">
              <Calendar size={72} color="rgba(59, 130, 246, 0.3)" strokeWidth={1.5} />
              <View className="absolute"><Car size={40} color="#2563eb" /></View>
              <View className="absolute -bottom-2 -right-2 bg-white px-3 py-1 rounded-full border border-gray-100 flex-row items-center gap-1">
                <Plus size={14} color="#22c55e" strokeWidth={3} />
                <Text className="text-[10px] font-bold text-gray-600 uppercase">Agendar</Text>
              </View>
            </View>
          </Pressable>
          <Text className="text-2xl font-extrabold text-gray-900 mb-3 text-center">
            {activeTab === "UPCOMING" ? "Sua agenda está vazia" : "Nenhuma aula concluída"}
          </Text>
          <Text className="text-gray-500 text-sm mb-8 text-center max-w-[260px] font-medium">
            {activeTab === "UPCOMING" ? "Não deixe para depois! Encontre um instrutor agora e fique mais perto da sua CNH." : "Seu histórico de aulas aparecerá aqui. Vamos começar a praticar?"}
          </Text>
          <Button onPress={() => router.replace("/(student)/(tabs)/search")} className="w-full max-w-xs h-14">
            <View className="flex-row items-center gap-1">
              <Text className="text-base font-bold text-white">
                {activeTab === "UPCOMING" ? "Encontrar Instrutor" : "Agendar Primeira Aula"}
              </Text>
              <ChevronRight size={18} color="#fff" />
            </View>
          </Button>
        </View>
      )}
    </ScrollView>
  );
}
