import { useState } from "react";
import { View, Text, ScrollView, TextInput, Pressable, Alert, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ArrowLeft, Save } from "lucide-react-native";
import { useAuth } from "../../context/auth";
import { Button } from "../../components/UI";

export default function EditProfileScreen() {
  const { user, updateUserData, isUserDataLoading } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [city, setCity] = useState(user?.address?.city ?? "");
  const [state, setState] = useState(user?.address?.state ?? "");
  const [zipCode, setZipCode] = useState(user?.address?.zipCode ?? "");

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Erro", "O nome é obrigatório.");
      return;
    }

    try {
      await updateUserData({
        name: name.trim(),
        phone: phone.trim() || undefined,
        address: city.trim() || state.trim() || zipCode.trim()
          ? {
              city: city.trim(),
              state: state.trim(),
              zipCode: zipCode.trim(),
            }
          : undefined,
      });
      
      Alert.alert("Sucesso", "Dados atualizados com sucesso!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error: any) {
      Alert.alert("Erro", error.message || "Não foi possível atualizar os dados.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <View className="bg-white border-b border-gray-100 px-4 py-3 flex-row items-center">
        <Pressable onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color="#1f2937" />
        </Pressable>
        <Text className="text-lg font-bold text-gray-900 flex-1">Editar Perfil</Text>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6">
          <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Dados Pessoais</Text>
          
          <View className="bg-white rounded-2xl border border-gray-100 p-4 gap-4">
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Nome Completo *</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Seu nome completo"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Telefone</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="(00) 00000-0000"
                keyboardType="phone-pad"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Endereço</Text>
          
          <View className="bg-white rounded-2xl border border-gray-100 p-4 gap-4">
            <View>
              <Text className="text-sm font-semibold text-gray-700 mb-2">Cidade</Text>
              <TextInput
                value={city}
                onChangeText={setCity}
                placeholder="Sua cidade"
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-sm font-semibold text-gray-700 mb-2">Estado</Text>
                <TextInput
                  value={state}
                  onChangeText={setState}
                  placeholder="UF"
                  maxLength={2}
                  autoCapitalize="characters"
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
              </View>

              <View className="flex-1">
                <Text className="text-sm font-semibold text-gray-700 mb-2">CEP</Text>
                <TextInput
                  value={zipCode}
                  onChangeText={setZipCode}
                  placeholder="00000-000"
                  keyboardType="numeric"
                  maxLength={9}
                  className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>
          </View>
        </View>

        <Button
          onPress={handleSave}
          disabled={isUserDataLoading}
          className="h-14"
        >
          {isUserDataLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <View className="flex-row items-center gap-2">
              <Save size={20} color="#fff" />
              <Text className="font-bold text-white text-base">Salvar Alterações</Text>
            </View>
          )}
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
}
