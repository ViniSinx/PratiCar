import { useState } from "react";
import { View, Text, ScrollView, Pressable, Linking } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { HelpCircle, ChevronDown, Mail, MessageCircle, FileText, ExternalLink } from "lucide-react-native";
import { Card } from "../../components/UI";

const FAQ_ITEMS = [
  {
    id: "1",
    question: "Como agendar uma aula prática?",
    answer: "Na aba Buscar você encontra instrutores e autoescolas. Escolha um, selecione o horário disponível e confirme o agendamento. Você pode conversar com o instrutor pelo chat antes ou depois.",
  },
  {
    id: "2",
    question: "Posso cancelar ou remarcar?",
    answer: "Sim. Em Minhas Aulas, toque na aula e use a opção Cancelar ou entre em contato com o instrutor pelo chat para remarcar. Cancelamentos com menos de 24h podem ter políticas específicas do instrutor.",
  },
  {
    id: "3",
    question: "Como funciona o pagamento?",
    answer: "Você pode adicionar saldo na Carteira e usar para pagar aulas, ou pagar por PIX/cartão no momento do agendamento, conforme a opção do instrutor.",
  },
  {
    id: "4",
    question: "Onde fica meu histórico de aulas?",
    answer: "Em Minhas Aulas, alterne para a aba Histórico para ver todas as aulas concluídas e canceladas. Em Evolução você vê seu progresso em horas e aulas.",
  },
];

const SUPPORT_EMAIL = "suporte@praticarapp.com";
const SUPPORT_PHONE = "5511999999999"; // WhatsApp
const TERMS_URL = "https://praticarapp.com/termos"; // URL dos termos de uso

export default function HelpScreen() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const openEmail = () => Linking.openURL(`mailto:${SUPPORT_EMAIL}`);
  const openWhatsApp = () => Linking.openURL(`https://wa.me/${SUPPORT_PHONE}`);
  const openTerms = () => Linking.openURL(TERMS_URL);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center mb-8">
          <View className="w-20 h-20 rounded-full bg-violet-100 items-center justify-center mb-4">
            <HelpCircle size={40} color="#6d28d9" />
          </View>
          <Text className="text-2xl font-bold text-gray-900 text-center mb-2">
            Ajuda e Suporte
          </Text>
          <Text className="text-base text-gray-500 text-center max-w-xs">
            Dúvidas frequentes e canais de contato.
          </Text>
        </View>

        <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-1">
          Perguntas frequentes
        </Text>
        <View className="gap-3 mb-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <Card key={item.id} className="overflow-hidden p-0">
                <Pressable
                  onPress={() => setExpandedId(isOpen ? null : item.id)}
                  className="p-4 flex-row items-center justify-between"
                >
                  <Text className="font-semibold text-gray-900 flex-1 pr-2" numberOfLines={2}>
                    {item.question}
                  </Text>
                  <View className={`w-8 h-8 rounded-lg items-center justify-center ${isOpen ? "bg-violet-100" : "bg-gray-100"}`}>
                    <ChevronDown size={18} color="#6d28d9" style={{ transform: [{ rotate: isOpen ? "180deg" : "0deg" }] }} />
                  </View>
                </Pressable>
                {isOpen && (
                  <View className="px-4 pb-4 pt-0 border-t border-gray-50">
                    <Text className="text-sm text-gray-600 leading-5">{item.answer}</Text>
                  </View>
                )}
              </Card>
            );
          })}
        </View>

        <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3 px-1">
          Contato
        </Text>
        <View className="gap-3 mb-6">
          <Pressable onPress={openEmail} className="bg-white rounded-2xl border border-gray-100 p-4 flex-row items-center gap-4 active:opacity-90">
            <View className="w-10 h-10 rounded-xl bg-blue-50 items-center justify-center">
              <Mail size={20} color="#2563eb" />
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-gray-900">E-mail</Text>
              <Text className="text-sm text-gray-500">{SUPPORT_EMAIL}</Text>
            </View>
            <ExternalLink size={18} color="#9ca3af" />
          </Pressable>
          <Pressable onPress={openWhatsApp} className="bg-white rounded-2xl border border-gray-100 p-4 flex-row items-center gap-4 active:opacity-90">
            <View className="w-10 h-10 rounded-xl bg-green-50 items-center justify-center">
              <MessageCircle size={20} color="#16a34a" />
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-gray-900">WhatsApp</Text>
              <Text className="text-sm text-gray-500">Fale conosco pelo chat</Text>
            </View>
            <ExternalLink size={18} color="#9ca3af" />
          </Pressable>
        </View>

        <Pressable onPress={openTerms} className="bg-white rounded-2xl border border-gray-100 p-4 flex-row items-center gap-4 active:opacity-90">
          <View className="w-10 h-10 rounded-xl bg-gray-50 items-center justify-center">
            <FileText size={20} color="#6b7280" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-gray-900">Termos de Uso</Text>
            <Text className="text-sm text-gray-500">Política de privacidade e termos</Text>
          </View>
          <ExternalLink size={18} color="#9ca3af" />
        </Pressable>
        <Text className="text-xs text-gray-400 text-center mt-6">PraticarApp • v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
