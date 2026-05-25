import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  COMPLETED_LESSONS: "@theory_completed_lessons",
  FAVORITE_LESSONS: "@theory_favorite_lessons",
  LESSON_NOTES: "@theory_lesson_notes",
};

interface TheoryState {
  completedLessons: string[];
  favoriteLessons: string[];
  lessonNotes: Record<string, string>;
}

interface TheoryContextValue extends TheoryState {
  toggleComplete: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  saveNote: (id: string, text: string) => Promise<void>;
  getProgress: () => { completed: number; total: number; percentage: number };
  isLoading: boolean;
}

const defaultState: TheoryState = {
  completedLessons: [],
  favoriteLessons: [],
  lessonNotes: {},
};

const TheoryContext = createContext<TheoryContextValue | null>(null);

export function TheoryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<TheoryState>(defaultState);
  const [isLoading, setIsLoading] = useState(true);

  const loadPersistedData = useCallback(async () => {
    try {
      const [completed, favorites, notes] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_LESSONS),
        AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_LESSONS),
        AsyncStorage.getItem(STORAGE_KEYS.LESSON_NOTES),
      ]);

      setState({
        completedLessons: completed ? JSON.parse(completed) : [],
        favoriteLessons: favorites ? JSON.parse(favorites) : [],
        lessonNotes: notes ? JSON.parse(notes) : {},
      });
    } catch (error) {
      console.warn("Erro ao carregar dados de teoria:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPersistedData();
  }, [loadPersistedData]);

  const toggleComplete = useCallback(async (id: string) => {
    setState((prev) => {
      const isCompleted = prev.completedLessons.includes(id);
      const completedLessons = isCompleted
        ? prev.completedLessons.filter((lid) => lid !== id)
        : [...prev.completedLessons, id];
      AsyncStorage.setItem(
        STORAGE_KEYS.COMPLETED_LESSONS,
        JSON.stringify(completedLessons)
      );
      return { ...prev, completedLessons };
    });
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    setState((prev) => {
      const isFavorite = prev.favoriteLessons.includes(id);
      const favoriteLessons = isFavorite
        ? prev.favoriteLessons.filter((lid) => lid !== id)
        : [...prev.favoriteLessons, id];
      AsyncStorage.setItem(
        STORAGE_KEYS.FAVORITE_LESSONS,
        JSON.stringify(favoriteLessons)
      );
      return { ...prev, favoriteLessons };
    });
  }, []);

  const saveNote = useCallback(async (id: string, text: string) => {
    setState((prev) => {
      const lessonNotes = { ...prev.lessonNotes, [id]: text };
      AsyncStorage.setItem(
        STORAGE_KEYS.LESSON_NOTES,
        JSON.stringify(lessonNotes)
      );
      return { ...prev, lessonNotes };
    });
  }, []);

  const getProgress = useCallback(() => {
    const { theoryModules } = require("../utils/theoryData") as {
      theoryModules: { lessons: unknown[] }[];
    };
    const total = theoryModules.reduce(
      (acc: number, m: { lessons: unknown[] }) => acc + m.lessons.length,
      0
    );
    const completed = state.completedLessons.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  }, [state.completedLessons.length]);

  const value: TheoryContextValue = {
    ...state,
    toggleComplete,
    toggleFavorite,
    saveNote,
    getProgress,
    isLoading,
  };

  return (
    <TheoryContext.Provider value={value}>{children}</TheoryContext.Provider>
  );
}

export function useTheory() {
  const ctx = useContext(TheoryContext);
  if (!ctx) {
    throw new Error("useTheory deve ser usado dentro de TheoryProvider");
  }
  return ctx;
}
