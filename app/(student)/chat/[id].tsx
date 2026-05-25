import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router";
import { Send, Phone } from "lucide-react-native";
import {
  collection,
  doc,
  addDoc,
  setDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { useAuth } from "../../../context/auth";

interface ChatMessage {
  id: string;
  text: string;
  senderId: string;
  createdAt: Timestamp | null;
  read: boolean;
}

function formatMessageTime(ts: Timestamp | null): string {
  if (!ts) return "";
  const d = ts.toDate();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function MessageBubble({
  item,
  isMe,
}: {
  item: ChatMessage;
  isMe: boolean;
}) {
  return (
    <View className={`flex-row ${isMe ? "justify-end" : "justify-start"} mb-3`}>
      <View
        className={`max-w-[80%] px-4 py-2 rounded-2xl ${
          isMe
            ? "bg-blue-600 rounded-br-none"
            : "bg-gray-200 rounded-bl-none"
        }`}
      >
        <Text className={`text-sm leading-relaxed ${isMe ? "text-white" : "text-gray-900"}`}>
          {item.text}
        </Text>
        <Text
          className={`text-[10px] mt-1 text-right font-medium ${
            isMe ? "text-blue-200" : "text-gray-500"
          }`}
        >
          {formatMessageTime(item.createdAt)}
        </Text>
      </View>
    </View>
  );
}

export default function ChatConversationScreen() {
  const { id: conversationId } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [otherName, setOtherName] = useState<string>("Chat");
  const [loading, setLoading] = useState(true);

  // Carregar nome do outro participante
  useEffect(() => {
    if (!conversationId) {
      setLoading(false);
      return;
    }
    const convRef = doc(db, "conversations", conversationId);
    const unsub = onSnapshot(convRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        const participantData = (data?.participantData as Record<string, { name?: string }>) ?? {};
        const otherUid = (data?.participants as string[] ?? []).find((uid) => uid !== user?.id);
        setOtherName(otherUid && participantData[otherUid]?.name ? participantData[otherUid].name! : "Chat");
      }
      setLoading(false);
    }, () => setLoading(false));
    return () => unsub();
  }, [conversationId, user?.id]);

  // Listener em tempo real das mensagens
  useEffect(() => {
    if (!conversationId) return;
    const messagesRef = collection(db, "conversations", conversationId, "messages");
    const q = query(messagesRef, orderBy("createdAt", "asc"));
    const unsub = onSnapshot(q, (snap) => {
      const list: ChatMessage[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          text: (data.text as string) ?? "",
          senderId: (data.senderId as string) ?? "",
          createdAt: (data.createdAt as Timestamp) ?? null,
          read: (data.read as boolean) ?? false,
        };
      });
      setMessages(list);
    });
    return () => unsub();
  }, [conversationId]);

  const handleSend = useCallback(async () => {
    const trimmed = inputText.trim();
    if (!trimmed || !user || !conversationId) return;
    const convRef = doc(db, "conversations", conversationId);
    const messagesRef = collection(db, "conversations", conversationId, "messages");
    // Participantes: ID da conversa é uid1_uid2 (ordenados); extrair os dois UIDs.
    const parts = conversationId.split("_").filter(Boolean);
    const participants =
      parts.length >= 2 ? parts : [...new Set([user.id, ...parts])];
    try {
      // 1. Gravar a mensagem na subcoleção messages
      await addDoc(messagesRef, {
        text: trimmed,
        senderId: user.id,
        createdAt: serverTimestamp(),
        read: false,
      });
      // 2. Gravar/atualizar o documento pai da conversa (obrigatório para listar no chat/index)
      await setDoc(
        convRef,
        {
          participants,
          lastMessage: trimmed,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setInputText("");
    } catch (e) {
      // Erro silencioso - usuário pode tentar novamente
    }
  }, [inputText, user, conversationId]);

  const renderItem = useCallback(
    ({ item }: { item: ChatMessage }) => (
      <MessageBubble item={item} isMe={item.senderId === user?.id} />
    ),
    [user?.id]
  );

  const keyExtractor = useCallback((item: ChatMessage) => item.id, []);

  if (loading && !otherName) {
    return (
      <>
        <Stack.Screen options={{ title: "Chat" }} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#3b82f6" />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: otherName,
          headerRight: () => (
            <Pressable className="p-2.5 bg-green-50 rounded-full mr-1">
              <Phone size={20} color="#16a34a" />
            </Pressable>
          ),
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 bg-[#ece5dd]"
        keyboardVerticalOffset={100}
      >
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
        />

        <View className="bg-white p-3 border-t border-gray-200 pb-safe">
          <View className="flex-row items-center gap-2">
            <TextInput
              className="flex-1 bg-gray-100 text-gray-900 rounded-full px-5 py-3 text-sm border border-transparent min-h-[44px]"
              placeholder="Digite uma mensagem..."
              placeholderTextColor="#6b7280"
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSend}
              returnKeyType="send"
            />
            <Pressable
              onPress={handleSend}
              disabled={!inputText.trim()}
              className="p-3 bg-blue-600 rounded-full disabled:opacity-50"
            >
              <Send size={20} color="#fff" />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}
