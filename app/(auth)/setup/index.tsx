import { Redirect } from "expo-router";
import { useSetup } from "../../../context/SetupContext";
import { useEffect } from "react";
import { UserRole } from "../../../types";

export default function SetupIndexScreen() {
  const { data, updateData } = useSetup();

  // Força role STUDENT ao entrar no setup (este app é exclusivo para alunos)
  useEffect(() => {
    if (data.role !== UserRole.STUDENT) {
      updateData({ role: UserRole.STUDENT, step: 0 });
    }
  }, [data.role, updateData]);

  // Redireciona para a primeira etapa (dados básicos)
  return <Redirect href="/(auth)/setup/basic-info" />;
}
