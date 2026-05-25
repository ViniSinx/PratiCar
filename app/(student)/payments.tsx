import { View, Text, ScrollView, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Wallet, Plus, TrendingUp, TrendingDown, Receipt } from "lucide-react-native";
import { Button } from "../../components/UI";
import { formatCurrency } from "../../utils/format";
import { useAuth } from "../../context/auth";

type TransactionType = "in" | "out";

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  date: string;
}

// Lista vazia conforme requisito - mostrar empty state
const TRANSACTIONS: Transaction[] = [];

export default function PaymentsScreen() {
  const { user } = useAuth();
  // Saldo sempre R$ 0,00 conforme requisito
  const balance = 0;

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-1">Carteira</Text>
          <Text className="text-sm text-gray-500">Saldo disponível e histórico de movimentações.</Text>
        </View>

        <View className="bg-blue-600 rounded-3xl p-6 mb-6 overflow-hidden">
          <View className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
          <View className="flex-row items-center justify-between mb-4">
            <View className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center">
              <Wallet size={24} color="#fff" />
            </View>
            <Text className="text-blue-100 text-xs font-bold uppercase">Saldo Disponível</Text>
          </View>
          <Text className="text-3xl font-extrabold text-white mb-1">{formatCurrency(balance)}</Text>
          <Text className="text-blue-100 text-sm mb-4">Use para pagar aulas com os instrutores</Text>
          <Button
            variant="secondary"
            className="mt-0 h-12"
            onPress={() => Alert.alert("Adicionar Créditos", "Em breve você poderá adicionar créditos por PIX ou cartão.", [{ text: "OK" }])}
          >
            <View className="flex-row items-center gap-2">
              <Plus size={20} color="#1f2937" />
              <Text className="font-bold text-gray-900">Adicionar Créditos</Text>
            </View>
          </Button>
        </View>

        <View className="flex-row mb-4">
          <Text className="text-sm font-bold text-gray-700">Histórico de Transações</Text>
        </View>

        {TRANSACTIONS.length === 0 ? (
          <View className="bg-white rounded-2xl border border-gray-100 p-8 items-center">
            <View className="w-16 h-16 rounded-full bg-gray-100 items-center justify-center mb-4">
              <Receipt size={32} color="#9ca3af" />
            </View>
            <Text className="text-lg font-bold text-gray-900 mb-2">Nenhuma transação ainda</Text>
            <Text className="text-sm text-gray-500 text-center mb-6">
              Quando você fizer pagamentos ou receber créditos, eles aparecerão aqui.
            </Text>
          </View>
        ) : (
          <View className="gap-3">
            {TRANSACTIONS.map((t) => (
              <View
                key={t.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex-row items-center gap-4"
              >
                <View className={`w-10 h-10 rounded-xl items-center justify-center ${t.type === "in" ? "bg-green-100" : "bg-red-50"}`}>
                  {t.type === "in" ? (
                    <TrendingUp size={20} color="#16a34a" />
                  ) : (
                    <TrendingDown size={20} color="#dc2626" />
                  )}
                </View>
                <View className="flex-1 min-w-0">
                  <Text className="font-semibold text-gray-900" numberOfLines={1}>
                    {t.description}
                  </Text>
                  <Text className="text-xs text-gray-500">{t.date}</Text>
                </View>
                <Text className={`font-bold ${t.type === "in" ? "text-green-600" : "text-red-600"}`}>
                  {t.type === "in" ? "+" : "-"}{formatCurrency(t.amount)}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
