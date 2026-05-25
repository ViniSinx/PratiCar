import React, { useState, useEffect, useCallback } from "react";
import { View, Text, Pressable, Image, ActivityIndicator, FlatList, RefreshControl } from "react-native";
import { User } from "lucide-react-native";
import { router } from "expo-router";
import { collection, query, where, onSnapshot, getDocs, type Timestamp } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useAuth } from "../../../context/auth";
import { formatDate } from "../../../utils/format";

interface ConversationDoc {
  id: string;
  participants: string[];
  participantData: Record<string, { name?: string; avatarUrl?: string }>;
  lastMessage: string;
  updatedAt: Timestamp | null;
}

function formatLastMessageTime(ts: Timestamp | null): string {
  if (!ts) return "";
  const d = ts.toDate();
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
  if (isToday) return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (isYesterday) return "Ontem";
  return formatDate(d, { style: "short" });
}

export default function ChatListScreen() {
  const { user, isLoading: authLoading } = useAuth();
  const [conversations, setConversations] = useState<ConversationDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchConversations = useCallback(async () => {
    if (!user?.id) return [];
    const q = query(
      collection(db, "conversations"),
      where("participants", "array-contains", user.id)
    );
    const snapshot = await getDocs(q);
    const list: ConversationDoc[] = snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        participants: (data.participants as string[]) ?? [],
        participantData: (data.participantData as Record<string, { name?: string; avatarUrl?: string }>) ?? {},
        lastMessage: (data.lastMessage as string) ?? "",
        updatedAt: (data.updatedAt as Timestamp) ?? null,
      };
    });
    list.sort((a, b) => {
      const tA = a.updatedAt?.toMillis() ?? 0;
      const tB = b.updatedAt?.toMillis() ?? 0;
      return tB - tA;
    });
    return list;
  }, [user?.id]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const list = await fetchConversations();
      setConversations(list);
    } finally {
      setRefreshing(false);
    }
  }, [fetchConversations]);

  const renderItem = useCallback(
    ({ item: conv }: { item: ConversationDoc }) => {
      const otherUid = conv.participants.find((uid) => uid !== user?.id);
      const other = otherUid ? conv.participantData[otherUid] : null;
      const name = other?.name ?? "Conversa";
      const avatarUrl = other?.avatarUrl ?? "";
      return (
        <Pressable
          onPress={() => router.push(`/(student)/chat/${conv.id}`)}
          className="flex-row gap-4 p-5 active:bg-gray-100 border-b border-gray-50"
        >
          <View className="relative shrink-0">
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                className="w-14 h-14 rounded-full bg-gray-100 border border-gray-100"
                resizeMode="cover"
              />
            ) : (
              <View className="w-14 h-14 rounded-full bg-gray-100 border border-gray-100 items-center justify-center">
                <User size={20} color="#9ca3af" />
              </View>
            )}
          </View>
          <View className="flex-1 min-w-0">
            <View className="flex-row justify-between items-baseline mb-1">
              <Text className="font-bold text-gray-900 truncate" numberOfLines={1}>
                {name}
              </Text>
              <Text className="text-xs font-bold shrink-0 ml-2 text-gray-400">
                {formatLastMessageTime(conv.updatedAt)}
              </Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text
                className="text-sm truncate flex-1 pr-2 text-gray-500"
                numberOfLines={1}
              >
                {conv.lastMessage || "Sem mensagens"}
              </Text>
            </View>
          </View>
        </Pressable>
      );
    },
    [user?.id]
  );

  const keyExtractor = useCallback((item: ConversationDoc) => item.id, []);

  useEffect(() => {
    if (authLoading || !user?.id) {
      setLoading(false);
      return;
    }

    const userId = user.id;

    const q = query(
      collection(db, "conversations"),
      where("participants", "array-contains", userId)
    );

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: ConversationDoc[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            participants: (data.participants as string[]) ?? [],
            participantData: (data.participantData as Record<string, { name?: string; avatarUrl?: string }>) ?? {},
            lastMessage: (data.lastMessage as string) ?? "",
            updatedAt: (data.updatedAt as Timestamp) ?? null,
          };
        });
        list.sort((a, b) => {
          const tA = a.updatedAt?.toMillis() ?? 0;
          const tB = b.updatedAt?.toMillis() ?? 0;
          return tB - tA;
        });
        setConversations(list);
        setLoading(false);
      },
      (error) => {
        console.error("Erro ao buscar conversas:", error);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [user?.id, authLoading]);

  // Returns condicionais só depois de todos os Hooks
  if (loading) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  if (conversations.length === 0) {
    const userIdDisplay = user?.id ?? "(sem utilizador)";
    return (
      <View className="flex-1 bg-white items-center justify-center p-8">
        <Text className="text-gray-500 font-medium text-center">
          Nenhuma conversa encontrada para o utilizador {userIdDisplay}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <FlatList
        data={conversations}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}
