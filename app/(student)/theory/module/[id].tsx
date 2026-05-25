import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import {
  BookOpen,
  Shield,
  Heart,
  Leaf,
  Wrench,
  Clock,
  ChevronRight,
  CheckCircle2,
} from "lucide-react-native";
import { theoryModules, Module, Lesson } from "../../../../utils/theoryData";
import { useTheory } from "../../../../context/TheoryContext";

const ICON_MAP: Record<string, any> = {
  BookOpen,
  Shield,
  Heart,
  Leaf,
  Wrench,
};

function getModuleIcon(iconName: string) {
  return ICON_MAP[iconName] || BookOpen;
}

export default function ModuleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { completedLessons: completedLessonIds } = useTheory();
  const module = theoryModules.find((m) => m.id === id);

  const isLessonCompleted = (lessonId: string) =>
    completedLessonIds.includes(lessonId);

  if (!module) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-lg text-gray-600 text-center">
            Módulo não encontrado
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="mt-4 bg-blue-500 px-6 py-3 rounded-xl"
          >
            <Text className="text-white font-semibold">Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const IconComponent = getModuleIcon(module.icon);
  const completedCount = module.lessons.filter((l) => isLessonCompleted(l.id)).length;
  const progress = module.lessons.length > 0 
    ? Math.round((completedCount / module.lessons.length) * 100)
    : 0;

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header do Módulo */}
        <View className="bg-white rounded-2xl p-6 mb-4 border border-gray-100">
          <View className="flex-row items-center gap-4 mb-4">
            <View
              className="w-16 h-16 rounded-2xl items-center justify-center"
              style={{ backgroundColor: `${module.color}20` }}
            >
              <IconComponent size={32} color={module.color} />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900 mb-1">
                {module.title}
              </Text>
              <Text className="text-sm text-gray-500">
                {module.lessons.length} {module.lessons.length === 1 ? "aula" : "aulas"}
              </Text>
            </View>
          </View>
          
          {progress > 0 && (
            <View className="mt-4">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="text-sm font-semibold text-gray-700">
                  Progresso
                </Text>
                <Text className="text-sm text-gray-600">
                  {completedCount}/{module.lessons.length} concluídas
                </Text>
              </View>
              <View className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <View
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: module.color,
                  }}
                />
              </View>
            </View>
          )}
        </View>

        {/* Lista de Aulas */}
        <View className="mb-4">
          <Text className="text-lg font-bold text-gray-900 mb-3">
            Aulas do Módulo
          </Text>
        </View>

        <View className="gap-3">
          {module.lessons.map((lesson, index) => {
            const isCompleted = isLessonCompleted(lesson.id);
            
            return (
              <TouchableOpacity
                key={lesson.id}
                activeOpacity={0.7}
                onPress={() => router.push(`/(student)/theory/lesson/${lesson.id}`)}
                className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm"
              >
                <View className="flex-row items-center gap-4">
                  <View
                    className="w-10 h-10 rounded-xl items-center justify-center"
                    style={{ backgroundColor: `${module.color}15` }}
                  >
                    <Text
                      className="font-bold text-sm"
                      style={{ color: module.color }}
                    >
                      {index + 1}
                    </Text>
                  </View>
                  <View className="flex-1 min-w-0">
                    <View className="flex-row items-center gap-2 mb-1">
                      <Text className="font-semibold text-gray-900 flex-1" numberOfLines={2}>
                        {lesson.title}
                      </Text>
                      {isCompleted && (
                        <CheckCircle2 size={18} color="#16a34a" />
                      )}
                    </View>
                    <View className="flex-row items-center gap-2">
                      <Clock size={14} color="#6b7280" />
                      <Text className="text-xs text-gray-500">
                        {lesson.duration}
                      </Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#9ca3af" />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
