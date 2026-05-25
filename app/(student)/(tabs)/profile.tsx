import { useState } from "react";
import { View, Text, ScrollView, Pressable, Image, Alert, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { ChevronRight, User, CreditCard, Bell, HelpCircle, LogOut, Camera, Trophy, Trash2 } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../../../context/auth";
import { Switch } from "../../../components/UI";

function MenuItem({ icon, label, sub, onPress }: { icon: React.ReactNode; label: string; sub?: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center justify-between p-4 active:bg-gray-50">
      <View className="flex-row items-center gap-4">
        <View className="w-10 h-10 rounded-xl bg-gray-50 items-center justify-center">{icon}</View>
        <View>
          <Text className="font-bold text-gray-900">{label}</Text>
          {sub && <Text className="text-xs text-gray-500 font-medium mt-0.5">{sub}</Text>}
        </View>
      </View>
      <ChevronRight size={18} color="#d1d5db" />
    </Pressable>
  );
}

export default function StudentProfileScreen() {
  const { user, signOut, updateProfileImage, deleteAccount, isUserDataLoading } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [uploadingImage, setUploadingImage] = useState(false);

  const handleImagePicker = async () => {
    try {
      // Solicitar permissão
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão necessária", "Precisamos de acesso à sua galeria para alterar a foto.");
        return;
      }

      // Abrir seletor de imagem
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setUploadingImage(true);
        try {
          await updateProfileImage(result.assets[0].uri);
          Alert.alert("Sucesso", "Foto de perfil atualizada!");
        } catch (error: any) {
          Alert.alert("Erro", error.message || "Não foi possível atualizar a foto.");
        } finally {
          setUploadingImage(false);
        }
      }
    } catch (error: any) {
      Alert.alert("Erro", error.message || "Erro ao selecionar imagem.");
      setUploadingImage(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Excluir Conta",
      "Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAccount();
              Alert.alert("Conta excluída", "Sua conta foi excluída com sucesso.");
            } catch (error: any) {
              Alert.alert("Erro", error.message || "Não foi possível excluir a conta.");
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView className="flex-1 bg-gray-50" contentContainerStyle={{ paddingBottom: 48 }} showsVerticalScrollIndicator={false}>
      <View className="bg-white p-6 pb-8 rounded-b-[2.5rem] border-b border-gray-100 items-center">
        <View className="relative mb-4">
          {uploadingImage ? (
            <View className="w-28 h-28 rounded-full border-4 border-white bg-gray-200 items-center justify-center">
              <ActivityIndicator color="#2563eb" />
            </View>
          ) : (
            <Image
              source={user?.avatarUrl ? { uri: user.avatarUrl } : undefined}
              className="w-28 h-28 rounded-full border-4 border-white bg-gray-200"
              resizeMode="cover"
            />
          )}
          <Pressable
            onPress={handleImagePicker}
            disabled={uploadingImage || isUserDataLoading}
            className="absolute bottom-1 right-1 bg-blue-600 w-10 h-10 rounded-full border-4 border-white items-center justify-center active:opacity-80 disabled:opacity-50"
          >
            <Camera size={16} color="#fff" />
          </Pressable>
        </View>
        <Text className="text-2xl font-bold text-gray-900">{user?.name ?? "—"}</Text>
        {user?.email ? (
          <Text className="text-sm text-gray-500 mt-1">{user.email}</Text>
        ) : null}
        {user?.balance != null ? (
          <Text className="text-sm font-semibold text-gray-700 mt-2">
            Saldo: R$ {user.balance.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </Text>
        ) : null}
        <View className="mt-2 flex-row items-center gap-1 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
          <Trophy size={12} color="#1d4ed8" fill="#1d4ed8" />
          <Text className="text-xs font-bold text-blue-700">Nível 3 - Piloto em Formação</Text>
        </View>
      </View>
      <View className="p-4 mt-2 gap-6">
        <View>
          <Text className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Conta</Text>
          <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <MenuItem icon={<User size={20} color="#4b5563" />} label="Dados Pessoais" sub="Nome, CPF, Telefone" onPress={() => router.push("/(student)/edit-profile")} />
            <View className="h-px bg-gray-50 ml-14" />
            <MenuItem icon={<CreditCard size={20} color="#4b5563" />} label="Carteira & Pagamentos" sub="Cartões, Histórico" onPress={() => router.push("/(student)/payments")} />
          </View>
        </View>
        <View>
          <Text className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Aplicativo</Text>
          <View className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center gap-4">
                <View className="w-10 h-10 rounded-xl bg-purple-50 items-center justify-center"><Bell size={20} color="#7c3aed" /></View>
                <Text className="font-bold text-gray-900">Notificações</Text>
              </View>
              <Switch checked={notifications} onChange={setNotifications} />
            </View>
            <View className="h-px bg-gray-50 ml-14" />
            <MenuItem icon={<HelpCircle size={20} color="#4b5563" />} label="Ajuda e Suporte" onPress={() => router.push("/(student)/help")} />
          </View>
        </View>
        <Pressable onPress={() => signOut()} className="w-full bg-white p-4 rounded-2xl border border-red-100 flex-row items-center justify-between active:opacity-95 mb-3">
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-xl bg-red-50 items-center justify-center"><LogOut size={20} color="#dc2626" /></View>
            <Text className="font-bold text-red-600">Sair da Conta</Text>
          </View>
        </Pressable>
        <Pressable onPress={handleDeleteAccount} className="w-full bg-white p-4 rounded-2xl border border-red-200 flex-row items-center justify-between active:opacity-95">
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-xl bg-red-50 items-center justify-center"><Trash2 size={20} color="#dc2626" /></View>
            <Text className="font-bold text-red-600">Excluir Conta</Text>
          </View>
        </Pressable>
        <Text className="text-center text-[10px] font-bold text-gray-300 mt-4">PratiCar v1.0.0</Text>
      </View>
    </ScrollView>
  );
}
