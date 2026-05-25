import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import {
  CheckCircle2,
  Clock,
  Heart,
  ChevronDown,
  ChevronUp,
  StickyNote,
} from "lucide-react-native";
import { theoryModules, Lesson } from "../../../../utils/theoryData";
import { useTheory } from "../../../../context/TheoryContext";

function findLesson(
  lessonId: string
): { lesson: Lesson; moduleTitle: string; moduleColor: string } | null {
  for (const module of theoryModules) {
    const lesson = module.lessons.find((l) => l.id === lessonId);
    if (lesson) {
      return {
        lesson,
        moduleTitle: module.title,
        moduleColor: module.color,
      };
    }
  }
  return null;
}

function renderTextWithBold(text: string, keyPrefix: string = ""): React.ReactElement {
  const parts: React.ReactNode[] = [];
  const boldRegex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = boldRegex.exec(text)) !== null) {
    // Adiciona texto antes do negrito
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    // Adiciona texto em negrito
    parts.push(
      <Text key={`${keyPrefix}-bold-${key++}`} className="font-bold">
        {match[1]}
      </Text>
    );
    lastIndex = match.index + match[0].length;
  }

  // Adiciona texto restante após o último negrito
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return (
    <Text className="text-base text-gray-700">
      {parts.length > 0 ? parts : text}
    </Text>
  );
}

function formatContent(content: string): React.ReactElement {
  const lines = content.split("\n");
  const elements: React.ReactElement[] = [];
  let currentParagraph: string[] = [];
  let key = 0;

  lines.forEach((line) => {
    const trimmedLine = line.trim();

    if (trimmedLine.startsWith("#")) {
      if (currentParagraph.length > 0) {
        const paragraphText = currentParagraph.join("\n");
        elements.push(
          <View key={key++} className="mb-4">
            {renderTextWithBold(paragraphText, `para-${key}`)}
          </View>
        );
        currentParagraph = [];
      }

      const level = trimmedLine.match(/^#+/)?.[0].length || 1;
      const titleText = trimmedLine.replace(/^#+\s*/, "");

      if (level === 1) {
        elements.push(
          <Text key={key++} className="text-2xl font-bold text-gray-900 mb-4 mt-2">
            {titleText}
          </Text>
        );
      } else if (level === 2) {
        elements.push(
          <Text key={key++} className="text-xl font-bold text-gray-900 mb-3 mt-4">
            {titleText}
          </Text>
        );
      } else {
        elements.push(
          <Text key={key++} className="text-lg font-semibold text-gray-800 mb-2 mt-3">
            {titleText}
          </Text>
        );
      }
    } else if (trimmedLine.startsWith("-") || trimmedLine.startsWith("*")) {
      if (currentParagraph.length > 0) {
        const paragraphText = currentParagraph.join("\n");
        elements.push(
          <View key={key++} className="mb-4">
            {renderTextWithBold(paragraphText, `para-${key}`)}
          </View>
        );
        currentParagraph = [];
      }

      const itemText = trimmedLine.replace(/^[-*]\s*/, "");
      elements.push(
        <View key={key++} className="flex-row mb-2">
          <Text className="text-blue-600 mr-2">•</Text>
          <View className="flex-1">
            {renderTextWithBold(itemText, `item-${key}`)}
          </View>
        </View>
      );
    } else if (trimmedLine === "") {
      if (currentParagraph.length > 0) {
        const paragraphText = currentParagraph.join("\n");
        elements.push(
          <View key={key++} className="mb-4">
            {renderTextWithBold(paragraphText, `para-${key}`)}
          </View>
        );
        currentParagraph = [];
      }
    } else {
      currentParagraph.push(trimmedLine);
    }
  });

  if (currentParagraph.length > 0) {
    const paragraphText = currentParagraph.join("\n");
    elements.push(
      <View key={key++} className="mb-4">
        {renderTextWithBold(paragraphText, `para-${key}`)}
      </View>
    );
  }

  return <View>{elements}</View>;
}

export default function LessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const {
    completedLessons,
    favoriteLessons,
    lessonNotes,
    toggleComplete,
    toggleFavorite,
    saveNote,
  } = useTheory();

  const [notesExpanded, setNotesExpanded] = useState(false);
  const [localNote, setLocalNote] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number | null>>(
    {}
  );
  const [quizFeedback, setQuizFeedback] = useState<
    Record<string, "correct" | "wrong" | null>
  >({});

  const lessonData = lessonId ? findLesson(lessonId) : null;

  const isCompleted = lessonId ? completedLessons.includes(lessonId) : false;
  const isFavorite = lessonId ? favoriteLessons.includes(lessonId) : false;
  const savedNote = lessonId ? lessonNotes[lessonId] ?? "" : "";

  useEffect(() => {
    setLocalNote(savedNote);
  }, [savedNote]);

  const handleMarkComplete = () => {
    if (lessonId) toggleComplete(lessonId);
  };

  const handleToggleFavorite = () => {
    if (lessonId) toggleFavorite(lessonId);
  };

  const handleSaveNote = () => {
    if (lessonId) saveNote(lessonId, localNote);
  };

  const handleQuizAnswer = (questionId: string, optionIndex: number) => {
    if (!lessonData || quizAnswers[questionId] !== undefined) return;
    const question = lessonData.lesson.questions.find((q) => q.id === questionId);
    if (!question) return;

    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    const isCorrect = optionIndex === question.correctIndex;
    setQuizFeedback((prev) => ({
      ...prev,
      [questionId]: isCorrect ? "correct" : "wrong",
    }));
  };

  if (!lessonData) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-lg text-gray-600 text-center">
            Aula não encontrada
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

  const { lesson, moduleTitle, moduleColor } = lessonData;
  const questions = lesson.questions ?? [];

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header com botão de favoritar */}
        <View className="bg-white border-b border-gray-100 px-6 pt-6 pb-4">
          <View className="flex-row items-start justify-between mb-3">
            <View
              className="px-3 py-1 rounded-full"
              style={{ backgroundColor: `${moduleColor}15` }}
            >
              <Text className="text-xs font-semibold" style={{ color: moduleColor }}>
                {moduleTitle}
              </Text>
            </View>
            <TouchableOpacity
              onPress={handleToggleFavorite}
              className="p-2 -mr-2"
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Heart
                size={24}
                color={isFavorite ? "#ef4444" : "#9ca3af"}
                fill={isFavorite ? "#ef4444" : "transparent"}
              />
            </TouchableOpacity>
          </View>
          <Text className="text-2xl font-bold text-gray-900 mb-3">
            {lesson.title}
          </Text>
          <View className="flex-row items-center gap-2">
            <Clock size={16} color="#6b7280" />
            <Text className="text-sm text-gray-600">{lesson.duration}</Text>
            {isCompleted && (
              <>
                <Text className="text-gray-400">•</Text>
                <View className="flex-row items-center gap-1">
                  <CheckCircle2 size={16} color="#16a34a" />
                  <Text className="text-sm text-green-600 font-medium">
                    Concluída
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>

        {/* Conteúdo */}
        <View className="px-6 pt-6">
          {formatContent(lesson.content)}
        </View>

        {/* Bloco de Notas (Accordion) */}
        <View className="px-6 pt-6">
          <Pressable
            onPress={() => setNotesExpanded(!notesExpanded)}
            className="bg-amber-50 border border-amber-200 rounded-xl overflow-hidden"
          >
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center gap-2">
                <StickyNote size={20} color="#b45309" />
                <Text className="font-semibold text-amber-900">
                  Minhas Anotações
                </Text>
                {savedNote ? (
                  <View className="bg-amber-200 px-2 py-0.5 rounded-full">
                    <Text className="text-xs text-amber-900">Salvo</Text>
                  </View>
                ) : null}
              </View>
              {notesExpanded ? (
                <ChevronUp size={20} color="#b45309" />
              ) : (
                <ChevronDown size={20} color="#b45309" />
              )}
            </View>
            {notesExpanded && (
              <View className="border-t border-amber-200 p-4">
                <TextInput
                  className="bg-white border border-amber-200 rounded-lg p-3 text-gray-800 min-h-[100px] text-base"
                  placeholder="Escreva suas anotações sobre esta aula..."
                  placeholderTextColor="#9ca3af"
                  multiline
                  value={localNote}
                  onChangeText={setLocalNote}
                  textAlignVertical="top"
                />
                <TouchableOpacity
                  onPress={handleSaveNote}
                  className="bg-amber-500 mt-3 py-3 rounded-xl items-center"
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold">Salvar Nota</Text>
                </TouchableOpacity>
              </View>
            )}
          </Pressable>
        </View>

        {/* Quiz Rápido */}
        {questions.length > 0 && (
          <View className="px-6 pt-6">
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Quiz da Aula
            </Text>
            <View className="gap-4">
              {questions.map((q) => (
                <View
                  key={q.id}
                  className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm"
                >
                  <Text className="font-semibold text-gray-900 mb-3">
                    {q.question}
                  </Text>
                  <View className="gap-2">
                    {q.options.map((opt, idx) => {
                      const selected = quizAnswers[q.id] === idx;
                      const feedback = quizFeedback[q.id];
                      const isCorrectOption = idx === q.correctIndex;

                      let bgClass = "bg-gray-50 border-gray-200";
                      let borderClass = "border-gray-200";
                      if (feedback) {
                        if (selected) {
                          bgClass =
                            feedback === "correct"
                              ? "bg-green-50 border-green-500"
                              : "bg-red-50 border-red-500";
                          borderClass =
                            feedback === "correct"
                              ? "border-green-500"
                              : "border-red-500";
                        } else if (
                          feedback === "wrong" &&
                          isCorrectOption
                        ) {
                          bgClass = "bg-green-50 border-green-500";
                          borderClass = "border-green-500";
                        }
                      }

                      return (
                        <TouchableOpacity
                          key={idx}
                          onPress={() => handleQuizAnswer(q.id, idx)}
                          disabled={quizAnswers[q.id] !== undefined}
                          className={`p-3 rounded-lg border ${bgClass} ${borderClass}`}
                          activeOpacity={0.7}
                        >
                          <Text
                            className={
                              feedback && selected
                                ? feedback === "correct"
                                  ? "text-green-700 font-medium"
                                  : "text-red-700 font-medium"
                                : "text-gray-700"
                            }
                          >
                            {opt}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  {quizFeedback[q.id] && (
                    <Text
                      className={`mt-2 text-sm font-medium ${
                        quizFeedback[q.id] === "correct"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {quizFeedback[q.id] === "correct"
                        ? "✓ Correto!"
                        : "✗ Resposta incorreta"}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Botão de Conclusão */}
        {!isCompleted ? (
          <View className="px-6 pt-6 pb-8">
            <TouchableOpacity
              onPress={handleMarkComplete}
              className="bg-blue-500 rounded-xl py-4 px-6 items-center shadow-sm"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center gap-2">
                <CheckCircle2 size={20} color="#ffffff" />
                <Text className="text-white font-bold text-lg">
                  Marcar como Concluída
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="px-6 pt-4 pb-8">
            <TouchableOpacity
              onPress={handleMarkComplete}
              className="bg-green-50 border border-green-200 rounded-xl py-4 px-6 items-center"
              activeOpacity={0.8}
            >
              <View className="flex-row items-center gap-2">
                <CheckCircle2 size={20} color="#16a34a" />
                <Text className="text-green-700 font-bold text-lg">
                  Aula Concluída
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.back()}
              className="mt-3 bg-gray-100 rounded-xl py-3 px-6 items-center"
              activeOpacity={0.8}
            >
              <Text className="text-gray-700 font-semibold">
                Voltar para o Módulo
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
