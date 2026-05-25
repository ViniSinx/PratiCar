import { useEffect } from "react";
import { Redirect } from "expo-router";
import { useSetup } from "../../../context/SetupContext";
import { UserRole } from "../../../types";

/**
 * Tela de seleção de perfil removida.
 * Este app é exclusivo para alunos, então redireciona direto para o formulário de dados básicos.
 */
export default function RoleSelectionScreen() {
  const { updateData } = useSetup();

  useEffect(() => {
    // Garante que o role seja STUDENT (já é o padrão no SetupContext, mas reforçamos aqui)
    updateData({ role: UserRole.STUDENT, step: 0 });
  }, [updateData]);

  // Redireciona direto para a tela de dados básicos
  return <Redirect href="/(auth)/setup/basic-info" />;
}
