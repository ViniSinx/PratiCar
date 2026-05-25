import { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  BookOpen,
  Shield,
  Heart,
  Leaf,
  Wrench,
  CheckCircle,
  ChevronRight,
  Search,
} from "lucide-react-native";
import { theoryModules, Module, Lesson } from "../../../utils/theoryData";
import { useTheory } from "../../../context/TheoryContext";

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

function parseDurationToMinutes(duration: string): number {
  const hoursMatch = duration.match(/(\d+)\s*h/);
  const minutesMatch = duration.match(/(\d+)\s*min/);

  const hours = hoursMatch ? parseInt(hoursMatch[1]) : 0;
  const minutes = minutesMatch ? parseInt(minutesMatch[1]) : 0;

  return hours * 60 + minutes;
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function lessonMatchesSearch(lesson: Lesson, searchTerm: string): boolean {
  const normalized = normalizeText(searchTerm);
  const titleMatch = normalizeText(lesson.title).includes(normalized);
  const contentMatch = normalizeText(lesson.content).includes(normalized);
  return titleMatch || contentMatch;
}

function moduleMatchesSearch(module: Module, searchTerm: string): boolean {
  const normalized = normalizeText(searchTerm);
  const titleMatch = normalizeText(module.title).includes(normalized);
  const lessonMatch = module.lessons.some((l) => lessonMatchesSearch(l, searchTerm));
  return titleMatch || lessonMatch;
}

export default function TheoryModulesScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const { getProgress, completedLessons } = useTheory();

  const { percentage: progress, completed } = getProgress();

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return theoryModules;
    return theoryModules.filter((m) => moduleMatchesSearch(m, searchQuery));
  }, [searchQuery]);

  const flatLessons = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const results: { lesson: Lesson; module: Module }[] = [];
    theoryModules.forEach((module) => {
      module.lessons.forEach((lesson) => {
        if (lessonMatchesSearch(lesson, searchQuery)) {
          results.push({ lesson, module });
        }
      });
    });
    return results;
  }, [searchQuery]);

  const showFlatList = searchQuery.trim().length > 0;

  const totalMinutes = theoryModules.reduce(
    (acc, module) =>
      acc +
      module.lessons.reduce(
        (sum, lesson) => sum + parseDurationToMinutes(lesson.duration),
        0
      ),
    0
  );
  const totalHours = Math.round(totalMinutes / 60);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Aulas Teóricas
          </Text>
          <Text className="text-sm text-gray-600 mb-4">
            Currículo oficial Detran/CFC. Estude os 5 pilares do exame teórico.
          </Text>

          {/* Campo de Busca */}
          <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-4 py-3 mb-4">
            <Search size={20} color="#9ca3af" />
            <TextInput
              className="flex-1 ml-3 text-base text-gray-900"
              placeholder="Buscar módulos ou aulas..."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
            />
          </View>

          <View className="bg-blue-50 rounded-xl px-4 py-3 border border-blue-100">
            <Text className="text-sm font-bold text-blue-800">
              Carga Horária Total: {totalHours}h
            </Text>
            <Text className="text-xs text-blue-600 mt-1">
              {theoryModules.length} módulos •{" "}
              {theoryModules.reduce((acc, m) => acc + m.lessons.length, 0)} aulas
              {completed > 0 && ` • ${completed} concluídas (${progress}%)`}
            </Text>
          </View>
        </View>

        {showFlatList ? (
          /* Lista plana de aulas (modo busca) */
          <View className="gap-3">
            <Text className="text-lg font-bold text-gray-900 mb-1">
              Aulas encontradas ({flatLessons.length})
            </Text>
            {flatLessons.length === 0 ? (
              <View className="bg-white rounded-2xl p-6 border border-gray-100 items-center">
                <Search size={40} color="#d1d5db" />
                <Text className="text-gray-500 mt-2 text-center">
                  Nenhuma aula encontrada para "{searchQuery}"
                </Text>
                <Text className="text-sm text-gray-400 mt-1">
                  Tente outro termo de busca
                </Text>
              </View>
            ) : (
              flatLessons.map(({ lesson, module }) => {
                const IconComponent = getModuleIcon(module.icon);
                const isCompleted = completedLessons.includes(lesson.id);

                return (
                  <TouchableOpacity
                    key={lesson.id}
                    activeOpacity={0.7}
                    onPress={() =>
                      router.push(`/(student)/theory/lesson/${lesson.id}`)
                    }
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
                  >
                    <View className="p-4">
                      <View className="flex-row items-center gap-4">
                        <View
                          className="w-12 h-12 rounded-xl items-center justify-center"
                          style={{ backgroundColor: `${module.color}20` }}
                        >
                          <IconComponent size={24} color={module.color} />
                        </View>
                        <View className="flex-1 min-w-0">
                          <View
                            className="px-2 py-0.5 rounded-full self-start mb-1"
                            style={{ backgroundColor: `${module.color}15` }}
                          >
                            <Text
                              className="text-xs font-medium"
                              style={{ color: module.color }}
                            >
                              {module.title}
                            </Text>
                          </View>
                          <View className="flex-row items-center gap-2">
                            <Text
                              className="font-semibold text-gray-900 flex-1"
                              numberOfLines={2}
                            >
                              {lesson.title}
                            </Text>
                            {isCompleted && (
                              <CheckCircle size={18} color="#16a34a" />
                            )}
                          </View>
                        </View>
                        <ChevronRight size={20} color="#9ca3af" />
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        ) : (
          /* Lista de Módulos (modo normal) */
          <View className="gap-4">
            {filteredModules.map((module) => {
              const IconComponent = getModuleIcon(module.icon);
              const lessonsCount = module.lessons.length;
              const completedInModule = module.lessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              const moduleProgress =
                lessonsCount > 0
                  ? Math.round((completedInModule / lessonsCount) * 100)
                  : 0;

              return (
                <TouchableOpacity
                  key={module.id}
                  activeOpacity={0.7}
                  onPress={() =>
                    router.push(`/(student)/theory/module/${module.id}`)
                  }
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
                >
                  <View className="p-4">
                    <View className="flex-row items-center gap-4">
                      <View
                        className="w-14 h-14 rounded-2xl items-center justify-center"
                        style={{ backgroundColor: `${module.color}20` }}
                      >
                        <IconComponent size={28} color={module.color} />
                      </View>
                      <View className="flex-1 min-w-0">
                        <View className="flex-row items-center gap-2 mb-1">
                          <Text
                            className="font-bold text-gray-900 flex-1"
                            numberOfLines={1}
                          >
                            {module.title}
                          </Text>
                          {moduleProgress === 100 && (
                            <CheckCircle size={20} color="#16a34a" />
                          )}
                        </View>
                        <Text className="text-sm text-gray-500 mb-2">
                          {lessonsCount}{" "}
                          {lessonsCount === 1 ? "aula" : "aulas"}
                        </Text>
                        <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <View
                            className="h-full rounded-full"
                            style={{
                              width: `${moduleProgress}%`,
                              backgroundColor:
                                moduleProgress === 100
                                  ? "#16a34a"
                                  : module.color,
                            }}
                          />
                        </View>
                        {moduleProgress > 0 && moduleProgress < 100 && (
                          <Text className="text-xs text-gray-400 mt-1">
                            {moduleProgress}% concluído
                          </Text>
                        )}
                      </View>
                      <ChevronRight size={20} color="#9ca3af" />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
