/**
 * Schedule service - busca a próxima aula agendada do aluno no Firestore.
 * Usa a coleção `bookings` (mesma usada pela tela de Aulas).
 */

import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

export interface NextLesson {
  id: string;
  date: Date;
  instructorName: string;
  instructorAvatar?: string;
  type?: string;
  status: "CONFIRMED" | "PENDING";
}

function parseDate(dateValue: unknown): Date | null {
  if (!dateValue) return null;
  if (typeof dateValue === "string") return new Date(dateValue);
  if (dateValue && typeof (dateValue as { toDate?: () => Date }).toDate === "function") {
    return (dateValue as { toDate: () => Date }).toDate();
  }
  return null;
}

/**
 * Busca a próxima aula agendada para o aluno.
 * Filtra: studentId, status (CONFIRMED ou PENDING), date >= now.
 * Ordena e filtra em memória para não depender de índice composto.
 */
export async function fetchNextLesson(studentId: string): Promise<NextLesson | null> {
  if (!studentId) return null;

  const now = new Date();

  const q = query(
    collection(db, "bookings"),
    where("studentId", "==", studentId),
    where("status", "in", ["CONFIRMED", "PENDING"])
  );

  try {
    const snap = await getDocs(q);
    if (snap.empty) return null;

    const candidates: NextLesson[] = [];
    for (const docSnap of snap.docs) {
      const d = docSnap.data();
      const date = parseDate(d.date);
      if (!date || date.getTime() < now.getTime()) continue;

      candidates.push({
        id: docSnap.id,
        date,
        instructorName: (d.instructorName as string) ?? "Instrutor",
        instructorAvatar: d.instructorAvatar as string | undefined,
        type: (d.type as string) ?? "Aula Prática",
        status: (d.status as "CONFIRMED" | "PENDING") ?? "PENDING",
      });
    }

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => a.date.getTime() - b.date.getTime());
    return candidates[0];
  } catch (err) {
    console.error("[schedule] Erro ao buscar próxima aula:", err);
    return null;
  }
}

/** Meta obrigatória de aulas práticas (mínimo exigido). */
export const MANDATORY_PRACTICAL_GOAL = 2;

/**
 * Conta as aulas práticas concluídas do aluno (bookings com status COMPLETED).
 * Usado no dashboard para progresso real.
 */
export async function fetchCompletedPracticalLessons(
  studentId: string
): Promise<number> {
  if (!studentId) return 0;
  try {
    const q = query(
      collection(db, "bookings"),
      where("studentId", "==", studentId),
      where("status", "==", "COMPLETED")
    );
    const snap = await getDocs(q);
    return snap.size;
  } catch (err) {
    console.error("[schedule] Erro ao contar aulas concluídas:", err);
    return 0;
  }
}
