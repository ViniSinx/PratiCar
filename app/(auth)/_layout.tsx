import { Redirect } from "expo-router";
import { Stack } from "expo-router";
import { useAuth } from "../../context/auth";

export default function AuthLayout() {
  const { user, isLoading } = useAuth();

  // Quando o usuário já está logado, redireciona para a raiz
  // Este app é exclusivo para alunos (STUDENT)
  if (!isLoading && user) {
    return <Redirect href="/" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
