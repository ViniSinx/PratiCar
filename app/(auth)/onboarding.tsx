import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  LayoutAnimation,
  Platform,
  UIManager,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Search,
  CalendarCheck,
  TrendingUp,
  ChevronRight,
} from "lucide-react-native";
import { DecorativeBlob } from "../../components/Decorative";

// Habilita LayoutAnimation no Android
if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const SLIDES = [
  {
    title: "Encontre Instrutores",
    subtitle: "Busque pelos melhores profissionais avaliados perto de você.",
    Icon: Search,
  },
  {
    title: "Agende com Facilidade",
    subtitle:
      "Escolha o horário, o carro e pague com segurança.",
    Icon: CalendarCheck,
  },
  {
    title: "Acompanhe sua Evolução",
    subtitle:
      "Gráficos de progresso e chat direto com seu instrutor.",
    Icon: TrendingUp,
  },
] as const;

const ICON_SIZE = 120;

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const goNext = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (currentSlide < SLIDES.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      router.push("/(auth)/login");
    }
  };

  const skip = () => {
    router.push("/(auth)/login");
  };

  const slide = SLIDES[currentSlide];
  const isLastSlide = currentSlide === SLIDES.length - 1;

  return (
    <View className="flex-1 bg-white">
      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Botão Pular */}
        <View className="flex-row justify-end px-4 pt-2">
          <Pressable
            onPress={skip}
            className="py-2 px-3 rounded-lg active:opacity-70"
            hitSlop={12}
          >
            <Text className="text-base text-gray-500 font-medium">Pular</Text>
          </Pressable>
        </View>

        {/* Área central: ilustração + textos */}
        <View className="flex-1 justify-center items-center px-8">
          <View className="relative items-center justify-center mb-10">
            <DecorativeBlob
              size={200}
              opacity={0.2}
              className="absolute"
            />
            <View className="items-center justify-center">
              <slide.Icon
                size={ICON_SIZE}
                color="#6366f1"
                strokeWidth={1.5}
              />
            </View>
          </View>

          <Text className="text-2xl font-bold text-gray-900 text-center mb-3">
            {slide.title}
          </Text>
          <Text className="text-base text-gray-500 text-center max-w-sm leading-6">
            {slide.subtitle}
          </Text>
        </View>

        {/* Indicadores de página */}
        <View className="flex-row justify-center gap-2 mb-6">
          {SLIDES.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentSlide
                  ? "w-6 bg-indigo-500"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </View>

        {/* Botão principal */}
        <View className="px-6 pb-8">
          <Pressable
            onPress={goNext}
            className="flex-row items-center justify-center gap-2 h-14 rounded-xl bg-indigo-500 active:opacity-90"
          >
            <Text className="text-base font-semibold text-white">
              {isLastSlide ? "Começar Agora" : "Próximo"}
            </Text>
            {!isLastSlide && (
              <ChevronRight size={20} color="#fff" strokeWidth={2.5} />
            )}
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
