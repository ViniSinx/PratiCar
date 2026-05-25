import { useState, useEffect } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { MapPin, Search } from "lucide-react-native";
import { Input, Button } from "../../../components/UI";
import { useSetup } from "../../../context/SetupContext";

export default function LocationScreen() {
  const router = useRouter();
  const { data, updateData, nextStep, goToStep } = useSetup();

  useEffect(() => {
    // Garante que está na etapa correta
    const expectedStep = data.role === "STUDENT" ? 3 : 3;
    if (data.step < expectedStep) {
      goToStep(expectedStep);
    }
  }, [data.role, data.step, goToStep]);
  const [cep, setCep] = useState(data.cep || "");
  const [city, setCity] = useState(data.city || "");
  const [state, setState] = useState(data.state || "");

  const formatCEP = (text: string) => {
    const cleaned = text.replace(/\D/g, "");
    if (cleaned.length <= 5) {
      return cleaned;
    }
    return cleaned.slice(0, 5) + "-" + cleaned.slice(5, 8);
  };

  const fetchAddressByCEP = async (cepValue: string) => {
    const cleanedCEP = cepValue.replace(/\D/g, "");
    if (cleanedCEP.length !== 8) return;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanedCEP}/json/`);
      const addressData = await response.json();
      
      if (!addressData.erro) {
        setCity(addressData.localidade || "");
        setState(addressData.uf || "");
      }
    } catch (error) {
      // Silenciosamente falha se não conseguir buscar
    }
  };

  const handleCEPChange = (text: string) => {
    const formatted = formatCEP(text);
    setCep(formatted);
    
    if (formatted.replace(/\D/g, "").length === 8) {
      fetchAddressByCEP(formatted);
    }
  };

  const handleContinue = () => {
    const cleanedCEP = cep.replace(/\D/g, "");
    const trimmedCity = city.trim();
    const trimmedState = state.trim().toUpperCase();

    if (!cleanedCEP || cleanedCEP.length !== 8) {
      Alert.alert("CEP inválido", "Digite um CEP válido.");
      return;
    }
    if (!trimmedCity) {
      Alert.alert("Campo obrigatório", "Preencha a cidade.");
      return;
    }
    if (!trimmedState || trimmedState.length !== 2) {
      Alert.alert("Estado inválido", "Digite a sigla do estado (ex: SP).");
      return;
    }

    updateData({
      cep: cleanedCEP,
      city: trimmedCity,
      state: trimmedState,
    });
    nextStep();
    router.push("/(auth)/setup/review-finish");
  };

  return (
    <ScrollView
      className="flex-1 bg-gray-50"
      contentContainerStyle={{ paddingBottom: 32 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View className="px-6 pt-6">
        <View className="items-center mb-6">
          <View className="w-16 h-16 rounded-full bg-indigo-100 items-center justify-center mb-4">
            <MapPin size={32} color="#6366f1" />
          </View>
          <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Localização
          </Text>
          <Text className="text-base text-gray-600 text-center">
            Informe sua localização para melhor atendimento
          </Text>
        </View>

        <View className="gap-4 mb-6">
          <Input
            label="CEP"
            icon={<Search size={20} color="#6b7280" />}
            value={cep}
            onChangeText={handleCEPChange}
            placeholder="00000-000"
            keyboardType="numeric"
            maxLength={9}
          />

          <Input
            label="Cidade"
            icon={<MapPin size={20} color="#6b7280" />}
            value={city}
            onChangeText={setCity}
            placeholder="Sua cidade"
            autoCapitalize="words"
          />

          <Input
            label="Estado (UF)"
            icon={<MapPin size={20} color="#6b7280" />}
            value={state}
            onChangeText={(text) => setState(text.toUpperCase().slice(0, 2))}
            placeholder="SP"
            autoCapitalize="characters"
            maxLength={2}
          />
        </View>

        <Button onPress={handleContinue} fullWidth>
          Continuar
        </Button>
      </View>
    </ScrollView>
  );
}
