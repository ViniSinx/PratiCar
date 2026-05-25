import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { Camera } from "lucide-react-native";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { storage, db } from "../../firebaseConfig";
import { useAuth } from "../../context/auth";
import { BottomWave } from "../../components/Decorative";
import { Switch } from "../../components/UI";

const STEPS = 3;

function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1");
}

function maskPlate(value: string): string {
  const upper = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  if (upper.length <= 3) return upper;
  return upper.slice(0, 3) + "-" + upper.slice(3);
}

export default function InstructorSetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { user, refreshUser } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Etapa 1
  const [cpf, setCpf] = useState("");
  const [bio, setBio] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Etapa 2
  const [carModel, setCarModel] = useState("");
  const [plate, setPlate] = useState("");
  const [color, setColor] = useState("");

  // Etapa 3
  const [cnhUri, setCnhUri] = useState<string | null>(null);
  const [carDocUri, setCarDocUri] = useState<string | null>(null);

  const canProceedStep1 =
    cpf.replace(/\D/g, "").length === 11 &&
    bio.trim().length >= 10 &&
    termsAccepted;

  const canProceedStep2 =
    carModel.trim().length >= 2 &&
    plate.replace(/\D/g, "").length >= 7 &&
    color.trim().length >= 2;

  const canSubmit =
    canProceedStep1 &&
    canProceedStep2 &&
    cnhUri !== null &&
    carDocUri !== null;

  const pickImage = async (setter: (uri: string | null) => void) => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permissão necessária",
        "Permita o acesso à galeria para enviar os documentos."
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
      aspect: [1, 1],
    });
    if (!result.canceled && result.assets[0]) {
      setter(result.assets[0].uri);
    }
  };

  /**
   * Converte uma URI de imagem em um Blob para upload eficiente.
   * Usa fetch + blob() que funciona bem no Expo (Mobile e Web).
   */
  const uriToBlob = async (uri: string): Promise<Blob> => {
    try {
      const response = await fetch(uri);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const blob = await response.blob();
      return blob;
    } catch (error) {
      console.error("Erro ao converter URI para Blob:", error);
      throw new Error(
        `Erro ao converter imagem para Blob: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  };

  const handleSubmit = async () => {
    if (!user?.id || !canSubmit) return;
    setLoading(true);
    try {
      const uid = user.id;

      // Converte URIs para Blobs usando fetch (mais eficiente que Base64)
      const [cnhBlob, carDocBlob] = await Promise.all([
        uriToBlob(cnhUri!),
        uriToBlob(carDocUri!),
      ]);

      const cnhStorageRef = ref(storage, `documents/${uid}/cnh.jpg`);
      const carDocStorageRef = ref(storage, `documents/${uid}/car-doc.jpg`);

      // Usa uploadBytes com Blobs (mais eficiente e compatível com Web)
      const [cnhSnapshot, carDocSnapshot] = await Promise.all([
        uploadBytes(cnhStorageRef, cnhBlob),
        uploadBytes(carDocStorageRef, carDocBlob),
      ]);

      const [cnhUrl, carDocUrl] = await Promise.all([
        getDownloadURL(cnhSnapshot.ref),
        getDownloadURL(carDocSnapshot.ref),
      ]);

      await updateDoc(doc(db, "users", uid), {
        cpf: cpf.replace(/\D/g, ""),
        bio: bio.trim(),
        vehicle: {
          model: carModel.trim(),
          plate: plate.replace(/\D/g, "").replace("-", "").toUpperCase(),
          transmission: "MANUAL" as const, // Valor padrão, pode ser ajustado depois
        },
        documents: { cnhUrl, carDocUrl },
        termsAccepted: true,
        termsAcceptedAt: serverTimestamp(),
        status: "PENDING",
      });

      await refreshUser();
      router.replace("/(instructor)/dashboard");
    } catch (err: any) {
      // Log detalhado do erro com code e message
      console.error("Erro ao enviar documentos:", {
        code: err?.code,
        message: err?.message,
        error: err,
      });
      
      let errorMessage = "Erro ao enviar documentos. Tente novamente.";
      
      // Mensagens de erro mais específicas baseadas no código do Firebase
      if (err?.code === "storage/unauthorized") {
        errorMessage = "Erro de autorização. Verifique as permissões do Firebase Storage.";
      } else if (err?.code === "storage/canceled") {
        errorMessage = "Upload cancelado. Tente novamente.";
      } else if (err?.code === "storage/unknown") {
        errorMessage = "Erro desconhecido ao fazer upload. Verifique sua conexão.";
      } else if (err?.code === "firestore/permission-denied") {
        errorMessage = "Erro de permissão ao salvar dados. Tente novamente.";
      } else if (err?.message) {
        errorMessage = err.message;
      }
      
      Alert.alert("Erro no envio", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = (step / STEPS) * 100;
  const squareSize = (width - 24 * 2 - 16) / 2; // padding horizontal + gap

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: 240,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Barra de progresso */}
        <View className="mb-10">
          <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <View
              className="h-full rounded-full bg-indigo-600"
              style={{ width: `${progressPercent}%` }}
            />
          </View>
        </View>

        {/* Etapa 1: Dados pessoais */}
        {step === 1 && (
          <>
            <Text className="text-3xl font-bold text-gray-900 mb-2">
              Dados e Termos
            </Text>
            <Text className="text-base text-gray-500 mb-8">
              Preencha seus dados e aceite os termos para continuar.
            </Text>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                CPF
              </Text>
              <TextInput
                value={cpf}
                onChangeText={(v) => setCpf(maskCPF(v))}
                placeholder="000.000.000-00"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                maxLength={14}
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-lg text-gray-900"
              />
            </View>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Bio (descrição curta)
              </Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Conte um pouco sobre você para os alunos..."
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={4}
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-base text-gray-900 min-h-[120px]"
                style={{ textAlignVertical: "top" }}
              />
            </View>

            <View className="flex-row items-center justify-between py-4 px-1">
              <Text className="flex-1 text-base text-gray-700 pr-4">
                Li e aceito os{" "}
                <Text className="font-semibold text-indigo-600">
                  Termos de Uso
                </Text>{" "}
                e a{" "}
                <Text className="font-semibold text-indigo-600">
                  Política de Privacidade
                </Text>
              </Text>
              <View style={{ transform: [{ scale: 1.3 }] }}>
                <Switch
                  checked={termsAccepted}
                  onChange={setTermsAccepted}
                />
              </View>
            </View>
          </>
        )}

        {/* Etapa 2: Veículo */}
        {step === 2 && (
          <>
            <Text className="text-3xl font-bold text-gray-900 mb-2">
              Qual seu veículo?
            </Text>
            <Text className="text-base text-gray-500 mb-8">
              Informe os dados do veículo utilizado nas aulas.
            </Text>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Modelo
              </Text>
              <TextInput
                value={carModel}
                onChangeText={setCarModel}
                placeholder="Ex: Onix, HB20..."
                placeholderTextColor="#9ca3af"
                autoCapitalize="words"
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-lg text-gray-900"
              />
            </View>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Placa
              </Text>
              <TextInput
                value={plate}
                onChangeText={(v) => setPlate(maskPlate(v))}
                placeholder="ABC-1234"
                placeholderTextColor="#9ca3af"
                autoCapitalize="characters"
                maxLength={8}
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-lg text-gray-900"
              />
            </View>

            <View className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">
                Cor
              </Text>
              <TextInput
                value={color}
                onChangeText={setColor}
                placeholder="Ex: Prata, Branco..."
                placeholderTextColor="#9ca3af"
                autoCapitalize="words"
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-lg text-gray-900"
              />
            </View>
          </>
        )}

        {/* Etapa 3: Documentos */}
        {step === 3 && (
          <>
            <Text className="text-3xl font-bold text-gray-900 mb-2">
              Documentos
            </Text>
            <Text className="text-base text-gray-500 mb-8">
              Envie fotos legíveis da CNH e do documento do carro.
            </Text>

            <View className="flex-row gap-4 mb-2">
              <Pressable
                onPress={() => pickImage(setCnhUri)}
                className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 overflow-hidden active:opacity-80"
                style={{ width: squareSize, height: squareSize }}
              >
                {cnhUri ? (
                  <Image
                    source={{ uri: cnhUri }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="flex-1 items-center justify-center p-4">
                    <Camera size={40} color="#9ca3af" />
                    <Text className="text-sm font-medium text-gray-500 mt-2 text-center">
                      CNH
                    </Text>
                  </View>
                )}
              </Pressable>

              <Pressable
                onPress={() => pickImage(setCarDocUri)}
                className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 overflow-hidden active:opacity-80"
                style={{ width: squareSize, height: squareSize }}
              >
                {carDocUri ? (
                  <Image
                    source={{ uri: carDocUri }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="flex-1 items-center justify-center p-4">
                    <Camera size={40} color="#9ca3af" />
                    <Text className="text-sm font-medium text-gray-500 mt-2 text-center">
                      CRLV
                    </Text>
                  </View>
                )}
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>

      {/* Rodapé com BottomWave e botões */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          minHeight: 200,
          paddingBottom: insets.bottom + 8,
          paddingTop: 24,
          paddingHorizontal: 24,
        }}
        pointerEvents="box-none"
      >
        <View className="flex-row gap-3">
          {step > 1 && (
            <Pressable
              onPress={() => setStep(step - 1)}
              disabled={loading}
              className="flex-1 items-center justify-center rounded-2xl border-2 border-gray-300 py-4 active:opacity-80"
            >
              <Text className="text-base font-semibold text-gray-700">
                Voltar
              </Text>
            </Pressable>
          )}
          <Pressable
            onPress={
              step < STEPS
                ? () => setStep(step + 1)
                : handleSubmit
            }
            disabled={
              (step === 1 && !canProceedStep1) ||
              (step === 2 && !canProceedStep2) ||
              (step === 3 && (!canSubmit || loading))
            }
            className={`flex-1 items-center justify-center rounded-2xl py-4 ${
              step === 1 && canProceedStep1
                ? "bg-indigo-600"
                : step === 2 && canProceedStep2
                  ? "bg-indigo-600"
                  : step === 3 && canSubmit && !loading
                    ? "bg-indigo-600"
                    : "bg-gray-300"
            } active:opacity-90`}
          >
            {step === 3 && loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text
                className={`text-base font-semibold ${
                  (step === 1 && canProceedStep1) ||
                  (step === 2 && canProceedStep2) ||
                  (step === 3 && canSubmit && !loading)
                    ? "text-white"
                    : "text-gray-500"
                }`}
              >
                {step < STEPS ? "Próximo" : "Finalizar"}
              </Text>
            )}
          </Pressable>
        </View>
        <View style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: -1 }}>
          <BottomWave />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
