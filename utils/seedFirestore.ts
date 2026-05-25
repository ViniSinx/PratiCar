import { doc, getDoc, setDoc, collection, writeBatch } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { MOCK_PROVIDERS, MOCK_CLASS_SESSIONS } from "./mockData";
import type { Provider } from "../types";

/**
 * Migra dados do mockData.ts para o Firestore.
 * Usa setDoc com merge para evitar duplicação ao clicar mais de uma vez.
 * Para popular do zero, limpe as coleções users e classes no Firebase Console antes.
 */
export async function seedDatabase(): Promise<{ success: boolean; message: string }> {
  try {
    console.log("[Seed] Iniciando migração de dados para Firestore...");

    // 1. Seed users (instructors from MOCK_PROVIDERS)
    for (const provider of MOCK_PROVIDERS) {
      const userRef = doc(db, "users", provider.id);
      const existing = await getDoc(userRef);

      const userData = mapProviderToUserDoc(provider);
      await setDoc(userRef, userData, { merge: true });

      if (existing.exists()) {
        console.log(`[Seed] Atualizado instrutor: ${provider.name} (${provider.id})`);
      } else {
        console.log(`[Seed] Criado instrutor: ${provider.name} (${provider.id})`);
      }
    }

    // 2. Seed classes (optional)
    const batch = writeBatch(db);
    for (const session of MOCK_CLASS_SESSIONS) {
      const classRef = doc(collection(db, "classes"), session.id);
      batch.set(classRef, session, { merge: true });
    }
    await batch.commit();
    console.log(`[Seed] Salvas ${MOCK_CLASS_SESSIONS.length} aulas na coleção classes.`);

    console.log("[Seed] Migração concluída com sucesso.");
    return { success: true, message: `Banco populado: ${MOCK_PROVIDERS.length} instrutores e ${MOCK_CLASS_SESSIONS.length} aulas.` };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("[Seed] Erro:", msg);
    return { success: false, message: `Erro: ${msg}` };
  }
}

function mapProviderToUserDoc(p: Provider) {
  return {
    name: p.name,
    email: `instrutor-${p.id}@seed.praticar.app`,
    role: "INSTRUCTOR" as const,
    balance: 0,
    status: "APPROVED" as const,
    providerType: p.type,
    avatarUrl: p.avatarUrl,
    vehicle: p.vehicle ?? null,
    bio: p.bio ?? null,
    basePrice: p.basePrice,
    packages: p.packages,
    rating: p.rating,
    reviewCount: p.reviewCount,
    distance: p.distance,
    nextSlots: p.nextSlots,
    badges: p.badges,
    specialties: p.specialties, // Categorias de treino do instrutor
    isSeedInstructor: true, // marcador para identificar dados de seed
  };
}
