import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, db, storage } from "../firebaseConfig";
import { deleteUser } from "firebase/auth";
import type { User, UserRole, SignUpParams, ProviderType, StudentProfile } from "../types";
import { UserRole as UserRoleEnum } from "../types";

interface AuthContextValue {
  user: User | null;
  userRole: UserRole | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (params: SignUpParams) => Promise<void>;
  signOut: () => void;
  resetPassword: (email: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  updateProfileImage: (uri: string) => Promise<void>;
  updateUserData: (data: Partial<User>) => Promise<void>;
  updateStudentProgress: (progress: Partial<StudentProfile>) => Promise<void>;
  deleteAccount: () => Promise<void>;
  isLoading: boolean;
  isAuthLoading: boolean;
  isUserDataLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function fetchUserFromFirestore(uid: string): Promise<User | null> {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) return null;

  const data = userSnap.data();
  const rawStatus = data.status as 'PENDING' | 'APPROVED' | 'REJECTED' | undefined;
  const status =
    rawStatus === 'PENDING' || rawStatus === 'REJECTED' ? rawStatus : 'APPROVED';
  return {
    id: uid,
    name: data.name ?? "",
    email: data.email ?? "",
    role: data.role as UserRole,
    balance: data.balance ?? 0,
    avatarUrl: data.avatarUrl,
    providerType: data.providerType as ProviderType | undefined,
    studentProfile: data.studentProfile,
    status,
    documents: data.documents
      ? { cnhUrl: data.documents.cnhUrl ?? '', carDocUrl: data.documents.carDocUrl ?? '' }
      : undefined,
    phone: data.phone,
    address: data.address
      ? {
          city: data.address.city ?? '',
          state: data.address.state ?? '',
          zipCode: data.address.zipCode ?? '',
        }
      : undefined,
    vehicle: data.vehicle
      ? {
          model: data.vehicle.model ?? '',
          plate: data.vehicle.plate ?? '',
          transmission: data.vehicle.transmission === 'MANUAL' || data.vehicle.transmission === 'AUTO'
            ? data.vehicle.transmission
            : 'MANUAL',
        }
      : undefined,
  };
}

function mapFirebaseUser(firebaseUser: FirebaseUser, firestoreUser: User | null): User | null {
  if (!firestoreUser) return null;
  return {
    ...firestoreUser,
    email: firestoreUser.email || firebaseUser.email || "",
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isUserDataLoading, setIsUserDataLoading] = useState(false);

  // isLoading é true se qualquer um dos loadings estiver ativo
  const isLoading = useMemo(() => isAuthLoading || isUserDataLoading, [isAuthLoading, isUserDataLoading]);

  // userRole extraído do user para facilitar acesso
  const userRole = useMemo(() => user?.role ?? null, [user]);

  useEffect(() => {
    let isMounted = true;
    let unsubscribe: (() => void) | null = null;
    let authResolved = false;

    // Timeout de Segurança: Se o Firebase não responder em 8s, libera o app
    const safetyTimeout = setTimeout(() => {
      if (isMounted && !authResolved) {
        console.warn("⚠️ Firebase Auth demorou demais. Forçando liberação do app.");
        setIsAuthLoading(false);
        authResolved = true;
      }
    }, 8000);

    // Função para garantir que o auth loading seja sempre liberado
    const resolveAuthLoading = () => {
      if (isMounted && !authResolved) {
        clearTimeout(safetyTimeout);
        authResolved = true;
        setIsAuthLoading(false);
      }
    };

    try {
      // Verifica se o auth está disponível antes de configurar o listener
      if (!auth) {
        console.error("Firebase Auth não está disponível");
        resolveAuthLoading();
        return;
      }

      console.log("🔐 Configurando listener do Firebase Auth...");

      unsubscribe = onAuthStateChanged(
        auth,
        async (firebaseUser) => {
          console.log("🔐 Firebase Auth state changed:", firebaseUser ? `User: ${firebaseUser.uid}` : "No user");
          
          // Cancela o timeout assim que o Firebase responde
          clearTimeout(safetyTimeout);
          resolveAuthLoading();

          if (!firebaseUser) {
            if (isMounted) {
              setUser(null);
              setIsUserDataLoading(false);
            }
            return;
          }

          // Busca dados do usuário no Firestore
          if (isMounted) {
            setIsUserDataLoading(true);
          }

          try {
            const firestoreUser = await fetchUserFromFirestore(firebaseUser.uid);
            if (isMounted) {
              const mappedUser = mapFirebaseUser(firebaseUser, firestoreUser);
              setUser(mappedUser);
              console.log("✅ Usuário carregado:", mappedUser ? `Role: ${mappedUser.role}` : "Sem dados no Firestore");
            }
          } catch (error) {
            console.error("❌ Erro ao buscar usuário:", error);
            if (isMounted) {
              setUser(null);
            }
          } finally {
            if (isMounted) {
              setIsUserDataLoading(false);
            }
          }
        },
        (error) => {
          // Tratamento de erro do Firebase Auth
          console.error("❌ Erro no Firebase Auth:", error);
          clearTimeout(safetyTimeout);
          if (isMounted) {
            setUser(null);
            setIsAuthLoading(false);
            setIsUserDataLoading(false);
          }
        }
      );
    } catch (error) {
      // Se houver erro ao configurar o listener
      console.error("❌ Erro ao configurar listener do Firebase Auth:", error);
      clearTimeout(safetyTimeout);
      if (isMounted) {
        setUser(null);
        setIsAuthLoading(false);
        setIsUserDataLoading(false);
      }
    }

    return () => {
      isMounted = false;
      clearTimeout(safetyTimeout);
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (e) {
          console.error("Erro ao desinscrever listener:", e);
        }
      }
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    // Regra de Ouro: signIn apenas autentica no Firebase Auth
    // O onAuthStateChanged será a ÚNICA fonte de verdade para hidratar o user
    await signInWithEmailAndPassword(auth, email, password);
    // Não setamos user nem isLoading aqui - o listener cuidará disso
  }, []);

  const signUp = useCallback(async (params: SignUpParams) => {
    const { 
      email, 
      password, 
      name, 
      studentProfile,
      phone,
      address
    } = params;
    
    setIsUserDataLoading(true);
    try {
      // PASSO 1: Criar usuário no Firebase Auth
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ Usuário criado no Firebase Auth:", firebaseUser.uid);

      // PASSO 2: Preparar dados para o Firestore - SEMPRE STUDENT (este app é exclusivo para alunos)
      const userData: any = {
        name,
        email,
        role: UserRoleEnum.STUDENT, // Forçado para STUDENT - este app é exclusivo para alunos
        createdAt: serverTimestamp(),
        balance: 0,
        status: "APPROVED" as const, // Alunos são aprovados automaticamente
      };

      // Adiciona campos opcionais se disponíveis
      if (phone) userData.phone = phone;
      if (address) {
        userData.address = {
          city: address.city,
          state: address.state,
          zipCode: address.zipCode,
        };
      }
      if (studentProfile) {
        userData.studentProfile = studentProfile;
      }

      // PASSO 3: Criar documento no Firestore (ATÔMICO)
      await setDoc(doc(db, "users", firebaseUser.uid), userData);
      console.log("✅ Documento criado no Firestore para:", firebaseUser.uid);

      // PASSO 4: Buscar e atualizar estado local
      const firestoreUser = await fetchUserFromFirestore(firebaseUser.uid);
      const mappedUser = mapFirebaseUser(firebaseUser, firestoreUser);
      setUser(mappedUser);
      
      if (!mappedUser) {
        throw new Error("Falha ao recuperar dados do usuário após cadastro");
      }
      
      console.log("✅ Cadastro concluído com sucesso. Role:", mappedUser.role);
    } catch (error) {
      console.error("❌ Erro no cadastro:", error);
      throw error;
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
      setUser(null);
      return;
    }
    setIsUserDataLoading(true);
    try {
      const firestoreUser = await fetchUserFromFirestore(firebaseUser.uid);
      setUser(mapFirebaseUser(firebaseUser, firestoreUser));
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error);
      // keep current user on error
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const updateProfileImage = useCallback(async (uri: string) => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
      throw new Error("Usuário não autenticado");
    }

    setIsUserDataLoading(true);
    try {
      // Converte URI para blob
      const response = await fetch(uri);
      const blob = await response.blob();
      
      // Upload para Firebase Storage
      const avatarRef = ref(storage, `avatars/${firebaseUser.uid}`);
      await uploadBytes(avatarRef, blob);
      
      // Obter URL de download
      const downloadURL = await getDownloadURL(avatarRef);
      
      // Atualizar no Firestore
      const userRef = doc(db, "users", firebaseUser.uid);
      await updateDoc(userRef, {
        avatarUrl: downloadURL,
        updatedAt: serverTimestamp(),
      });
      
      // Atualizar estado local
      const updatedUser = await fetchUserFromFirestore(firebaseUser.uid);
      if (updatedUser) {
        setUser(mapFirebaseUser(firebaseUser, updatedUser));
      }
    } catch (error) {
      console.error("Erro ao atualizar foto de perfil:", error);
      throw error;
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const updateUserData = useCallback(async (data: Partial<User>) => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
      throw new Error("Usuário não autenticado");
    }

    setIsUserDataLoading(true);
    try {
      const userRef = doc(db, "users", firebaseUser.uid);
      const updateData: any = {
        updatedAt: serverTimestamp(),
      };

      // Mapeia apenas os campos permitidos
      if (data.name !== undefined) updateData.name = data.name;
      if (data.phone !== undefined) updateData.phone = data.phone;
      if (data.address !== undefined) updateData.address = data.address;

      await updateDoc(userRef, updateData);
      
      // Atualizar estado local
      const updatedUser = await fetchUserFromFirestore(firebaseUser.uid);
      if (updatedUser) {
        setUser(mapFirebaseUser(firebaseUser, updatedUser));
      }
    } catch (error) {
      console.error("Erro ao atualizar dados do usuário:", error);
      throw error;
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const updateStudentProgress = useCallback(async (progress: Partial<StudentProfile>) => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
      throw new Error("Usuário não autenticado");
    }

    setIsUserDataLoading(true);
    try {
      const userRef = doc(db, "users", firebaseUser.uid);
      
      // Busca o documento atual para fazer merge correto
      const userSnap = await getDoc(userRef);
      const currentData = userSnap.data();
      const currentStudentProfile = currentData?.studentProfile || {};
      
      // Faz merge no campo studentProfile
      const updatedStudentProfile = {
        ...currentStudentProfile,
        ...progress,
      };
      
      await updateDoc(userRef, {
        studentProfile: updatedStudentProfile,
        updatedAt: serverTimestamp(),
      });
      
      // Atualizar estado local
      const updatedUser = await fetchUserFromFirestore(firebaseUser.uid);
      if (updatedUser) {
        setUser(mapFirebaseUser(firebaseUser, updatedUser));
      }
    } catch (error) {
      console.error("Erro ao atualizar progresso do aluno:", error);
      throw error;
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const deleteAccount = useCallback(async () => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser) {
      throw new Error("Usuário não autenticado");
    }

    setIsUserDataLoading(true);
    try {
      // Marcar como DELETED no Firestore
      const userRef = doc(db, "users", firebaseUser.uid);
      await updateDoc(userRef, {
        status: 'DELETED' as const,
        deletedAt: serverTimestamp(),
      });
      
      // Deletar usuário do Firebase Auth
      await deleteUser(firebaseUser);
      
      // Limpar estado local
      setUser(null);
    } catch (error) {
      console.error("Erro ao excluir conta:", error);
      throw error;
    } finally {
      setIsUserDataLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    if (!auth) throw new Error("Firebase Auth não disponível");
    await sendPasswordResetEmail(auth, email);
  }, []);

  const value = useMemo(
    () => ({ 
      user, 
      userRole,
      signIn, 
      signUp, 
      signOut, 
      resetPassword,
      refreshUser,
      updateProfileImage,
      updateUserData,
      updateStudentProgress,
      deleteAccount,
      isLoading,
      isAuthLoading,
      isUserDataLoading,
    }),
    [user, userRole, signIn, signUp, signOut, resetPassword, refreshUser, updateProfileImage, updateUserData, updateStudentProgress, deleteAccount, isLoading, isAuthLoading, isUserDataLoading]
  );

  // NÃO renderiza children até que o Auth inicialize completamente
  // Isso previne renderizações prematuras que podem causar loops de navegação
  if (isAuthLoading) {
    return null;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
