import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Image, Alert, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Stack } from "expo-router";
import { doc, getDoc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { Star, ShieldCheck, MessageCircle, User } from "lucide-react-native";
import { db } from "../../../firebaseConfig";
import { useAuth } from "../../../context/auth";
import type { Provider } from "../../../types";
import { Button, Badge } from "../../../components/UI";

function mapUserDocToProvider(id: string, data: Record<string, unknown>): Provider {
  const d = data;
  return {
    id,
    name: (d.name as string) ?? "",
    type: (d.providerType === "SCHOOL" ? "SCHOOL" : "INDEPENDENT") as Provider["type"],
    rating: typeof d.rating === "number" ? d.rating : 0,
    reviewCount: typeof d.reviewCount === "number" ? d.reviewCount : 0,
    distance: typeof d.distance === "number" ? d.distance : 0,
    avatarUrl: (d.avatarUrl as string) ?? "",
    vehicle: (d.vehicle as string | undefined) ?? undefined,
    bio: (d.bio as string | undefined) ?? undefined,
    basePrice: typeof d.basePrice === "number" ? d.basePrice : 0,
    packages: Array.isArray(d.packages) ? (d.packages as Provider["packages"]) : [],
    nextSlots: Array.isArray(d.nextSlots) ? (d.nextSlots as string[]) : [],
    badges: Array.isArray(d.badges) ? (d.badges as string[]) : [],
  };
}

// Default: Amanhã às 10:00 (ISO string for Firestore)
function getDefaultBookingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
}

/** Gera ID único da conversa: uid1_uid2 ordenados alfabeticamente (consistente para ambos os lados) */
function getConversationId(uid1: string, uid2: string): string {
  return [uid1, uid2].sort().join("_");
}

export default function InstructorDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [provider, setProvider] = useState<Provider | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate] = useState<string>(getDefaultBookingDate());
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function fetchInstructor() {
      try {
        const docRef = doc(db, "users", id);
        const docSnap = await getDoc(docRef);
        if (cancelled) return;
        if (docSnap.exists()) {
          setProvider(mapUserDocToProvider(docSnap.id, docSnap.data() as Record<string, unknown>));
        } else {
          setProvider(null);
        }
      } catch {
        if (!cancelled) setProvider(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchInstructor();
    return () => { cancelled = true; };
  }, [id]);

  const handleAgendar = async () => {
    if (!user) {
      Alert.alert("Login necessário", "Faça login para solicitar um agendamento.");
      return;
    }
    if (!provider || !id) return;
    setSubmitting(true);
    try {
      await addDoc(collection(db, "bookings"), {
        studentId: user.id,
        studentName: user.name,
        instructorId: id,
        instructorName: provider.name,
        instructorAvatar: provider.avatarUrl,
        date: selectedDate,
        status: "PENDING",
        price: provider.basePrice,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Sucesso", "Solicitação enviada com sucesso!", [
        { text: "OK", onPress: () => router.replace("/(student)/(tabs)/schedule") },
      ]);
    } catch (e) {
      Alert.alert("Erro", "Não foi possível enviar a solicitação. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEnviarMensagem = async () => {
    if (!user) {
      Alert.alert("Login necessário", "Faça login para enviar mensagens.");
      return;
    }
    if (!provider || !id) return;
    const conversationId = getConversationId(user.id, id);
    const convRef = doc(db, "conversations", conversationId);
    const participants = [user.id, id].sort();
    const participantData = {
      [user.id]: { name: user.name, avatarUrl: user.avatarUrl ?? "" },
      [id]: { name: provider.name, avatarUrl: provider.avatarUrl ?? "" },
    };
    try {
      await setDoc(convRef, {
        participants,
        participantData,
        updatedAt: serverTimestamp(),
      }, { merge: true });
      router.push(`/(student)/chat/${conversationId}`);
    } catch {
      Alert.alert("Erro", "Não foi possível abrir o chat. Tente novamente.");
    }
  };

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: "Detalhes do Instrutor" }} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
        </View>
      </>
    );
  }

  if (!provider) {
    return (
      <>
        <Stack.Screen options={{ title: "Detalhes do Instrutor" }} />
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-gray-500 font-medium">Instrutor não encontrado.</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: "Detalhes do Instrutor" }} />
      <View className="flex-1 bg-gray-50">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
          <View className="bg-white p-6 pb-8 border-b border-gray-100 rounded-b-[2rem]">
            <View className="flex-row gap-5">
              <View className="relative shrink-0">
                {provider.avatarUrl ? (
                  <Image
                    source={{ uri: provider.avatarUrl }}
                    className="w-24 h-24 rounded-3xl bg-gray-200"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="w-24 h-24 rounded-3xl bg-gray-200 items-center justify-center">
                    <User size={32} color="#9ca3af" />
                  </View>
                )}
                {provider.type === "SCHOOL" && (
                  <View className="absolute -bottom-2 -right-2 bg-blue-500 rounded-lg p-1 border-4 border-white">
                    <ShieldCheck size={12} color="#fff" strokeWidth={3} />
                  </View>
                )}
              </View>
              <View className="flex-1 py-1 min-w-0">
                <View className="flex-row justify-between items-start gap-2">
                  <Text className="text-2xl font-bold text-gray-900 flex-1" numberOfLines={1}>
                    {provider.name}
                  </Text>
                  <View className="flex-row items-center gap-1 bg-yellow-50 px-2.5 py-1 rounded-xl border border-yellow-100 shrink-0">
                    <Star size={12} color="#a16207" fill="#a16207" />
                    <Text className="text-xs font-bold text-yellow-700">{provider.rating}</Text>
                  </View>
                </View>
                <Text className="text-sm font-medium text-gray-500 mt-1">
                  {provider.type === "SCHOOL"
                    ? "Autoescola Credenciada"
                    : provider.vehicle ?? "Instrutor"}
                </Text>
                <Text className="text-xs text-gray-500 mt-0.5">
                  {provider.reviewCount} avaliações
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  className="mt-4"
                  contentContainerStyle={{ gap: 8 }}
                >
                  {provider.badges.map((b, i) => (
                    <Badge key={i} variant="gray">
                      {b}
                    </Badge>
                  ))}
                </ScrollView>
              </View>
            </View>

            {provider.bio && (
              <View className="mt-6 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <Text className="text-sm text-gray-600 leading-relaxed">"{provider.bio}"</Text>
              </View>
            )}
          </View>

          {/* Availability */}
          <View className="p-4 mt-2">
            <Text className="font-bold text-gray-900 mb-3 px-1">Próximos horários</Text>
            <View className="flex-row flex-wrap gap-2">
              {provider.nextSlots.map((slot, idx) => (
                <Pressable
                  key={idx}
                  className="bg-blue-50/80 py-2.5 px-3 rounded-xl border border-blue-100/50"
                >
                  <Text className="text-[10px] font-bold text-blue-700">{slot}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Price */}
          <View className="px-4 mt-2">
            <Text className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">
              A partir de
            </Text>
            <View className="flex-row items-baseline gap-1">
              <Text className="text-xs font-bold text-gray-400">R$</Text>
              <Text className="text-2xl font-extrabold text-gray-900">
                {provider.basePrice.toFixed(0)}
              </Text>
              <Text className="text-sm text-gray-500 font-medium">/ aula</Text>
            </View>
          </View>
        </ScrollView>

        {/* Agendar + Mensagem buttons fixed at bottom */}
        <View className="absolute bottom-0 left-0 right-0 bg-white/95 border-t border-gray-100 p-6 pb-10">
          <Text className="text-xs text-gray-500 text-center mb-2">
            Horário padrão: Amanhã às 10:00
          </Text>
          <View className="flex-row gap-3">
            <Pressable
              onPress={handleEnviarMensagem}
              className="flex-1 flex-row items-center justify-center gap-2 h-14 bg-gray-100 rounded-xl border border-gray-200"
            >
              <MessageCircle size={20} color="#374151" />
              <Text className="text-base font-bold text-gray-700">💬 Enviar Mensagem</Text>
            </Pressable>
            <Button
              onPress={handleAgendar}
              className="flex-1 h-14"
              disabled={submitting}
            >
              {submitting ? (
                <View className="flex-row items-center gap-2">
                  <ActivityIndicator size="small" color="#fff" />
                  <Text className="text-lg font-bold text-white">Agendando...</Text>
                </View>
              ) : (
                <Text className="text-lg font-bold text-white">Agendar</Text>
              )}
            </Button>
          </View>
        </View>
      </View>
    </>
  );
}
