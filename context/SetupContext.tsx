import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode } from "react";
import type { UserRole, StudentProfile, ProviderType, SignUpParams } from "../types";
import { UserRole as UserRoleEnum } from "../types";

export interface SetupData {
  // Dados básicos
  role: UserRole | null;
  name: string;
  email: string;
  password: string;
  phone: string;
  
  // Controle de navegação
  step: number;
  
  // Dados específicos de Student
  studentProfile?: StudentProfile;
  
  // Dados específicos de Instructor
  providerType?: ProviderType;
  carModel?: string;
  carPlate?: string;
  transmission?: 'MANUAL' | 'AUTOMATIC';
  
  // Localização
  cep?: string;
  city?: string;
  state?: string;
}

interface ValidationError {
  field: string;
  message: string;
}

interface SetupContextValue {
  data: SetupData;
  updateData: (updates: Partial<SetupData>) => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: number) => void;
  reset: () => void;
  getTotalSteps: () => number;
  validateData: () => ValidationError[];
  prepareSignUpParams: () => SignUpParams | null;
}

const defaultData: SetupData = {
  role: UserRoleEnum.STUDENT, // Sempre STUDENT - este app é exclusivo para alunos
  name: "",
  email: "",
  password: "",
  phone: "",
  step: 0,
};

const SetupContext = createContext<SetupContextValue | null>(null);

export function SetupProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SetupData>(defaultData);

  const updateData = useCallback((updates: Partial<SetupData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  }, []);

  const getTotalSteps = useCallback(() => {
    // Sempre 4 etapas para STUDENT: dados básicos, objetivos estudante, localização, revisão
    return 4;
  }, []);

  const nextStep = useCallback(() => {
    const totalSteps = getTotalSteps();
    setData((prev) => ({
      ...prev,
      step: Math.min(prev.step + 1, totalSteps - 1),
    }));
  }, [getTotalSteps]);

  const previousStep = useCallback(() => {
    setData((prev) => ({
      ...prev,
      step: Math.max(prev.step - 1, 0),
    }));
  }, []);

  const goToStep = useCallback((step: number) => {
    const totalSteps = getTotalSteps();
    setData((prev) => ({
      ...prev,
      step: Math.max(0, Math.min(step, totalSteps - 1)),
    }));
  }, [getTotalSteps]);

  const reset = useCallback(() => {
    setData(defaultData);
  }, []);

  // Validação dos dados antes da submissão
  const validateData = useCallback((): ValidationError[] => {
    const errors: ValidationError[] = [];

    // Validação de campos obrigatórios básicos
    if (!data.name || data.name.trim().length < 3) {
      errors.push({ field: "name", message: "Nome deve ter pelo menos 3 caracteres" });
    }

    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.push({ field: "email", message: "Email inválido" });
    }

    if (!data.password || data.password.length < 6) {
      errors.push({ field: "password", message: "Senha deve ter pelo menos 6 caracteres" });
    }

    // Validação específica para STUDENT
    if (!data.studentProfile) {
      errors.push({ field: "studentProfile", message: "Preencha os dados do perfil estudante" });
    }

    // Validação de localização (opcional, mas se algum campo for preenchido, todos devem estar)
    if (data.cep || data.city || data.state) {
      if (!data.cep || !data.city || !data.state) {
        errors.push({ field: "address", message: "Preencha todos os dados de localização" });
      }
    }

    return errors;
  }, [data]);

  // Prepara os parâmetros para signUp de forma consolidada e validada
  const prepareSignUpParams = useCallback((): SignUpParams | null => {
    // Sempre STUDENT - este app é exclusivo para alunos
    const params: SignUpParams = {
      email: data.email.trim(),
      password: data.password,
      name: data.name.trim(),
      role: UserRoleEnum.STUDENT,
    };

    // Adiciona campos opcionais
    if (data.phone) {
      params.phone = data.phone;
    }

    if (data.studentProfile) {
      params.studentProfile = data.studentProfile;
    }

    if (data.cep && data.city && data.state) {
      params.address = {
        city: data.city,
        state: data.state,
        zipCode: data.cep,
      };
    }

    return params;
  }, [data]);

  const value = useMemo(
    () => ({
      data,
      updateData,
      nextStep,
      previousStep,
      goToStep,
      reset,
      getTotalSteps,
      validateData,
      prepareSignUpParams,
    }),
    [data, updateData, nextStep, previousStep, goToStep, reset, getTotalSteps, validateData, prepareSignUpParams]
  );

  return (
    <SetupContext.Provider value={value}>
      {children}
    </SetupContext.Provider>
  );
}

export function useSetup(): SetupContextValue {
  const ctx = useContext(SetupContext);
  if (!ctx) {
    throw new Error("useSetup must be used within SetupProvider");
  }
  return ctx;
}

// Default export to prevent Expo Router warnings (this file is not a route)
export default SetupProvider;
