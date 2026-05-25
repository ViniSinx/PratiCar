import { Stack, useRootNavigationState, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../context/auth";
import { UserRole } from "../types";

// Import global CSS for NativeWind v4
import "../global.css";

// Keep the native splash screen visible until we're ready to hide it
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { user, isLoading, isAuthLoading, isUserDataLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();

  // Hide native splash when auth has finished loading
  useEffect(() => {
    if (!isAuthLoading) {
      SplashScreen.hideAsync().catch(() => {
        // Ignora erros ao esconder splash
      });
    }
  }, [isAuthLoading]);

  // Proteção de Rotas - Lógica Estrita para evitar loops
  useEffect(() => {
    // Verifica se o estado de navegação está pronto antes de tentar navegar
    if (!rootNavigationState?.key) {
      return;
    }

    // CENÁRIO 1: Se isLoading for true -> return (não faz nada)
    if (isLoading || isAuthLoading || isUserDataLoading) {
      return;
    }

    // Obtém o grupo atual baseado no primeiro segmento
    const inAuthGroup = segments[0] === "(auth)";
    const inAppGroup = segments[0] === "(student)";
    
    // Verifica se está na tela de setup
    const secondSegment = segments.length > 1 ? segments[1] : undefined;
    const inSetupGroup = inAuthGroup && secondSegment === "setup";

    // CENÁRIO 2: Não logado -> Redireciona para login se não estiver em (auth)
    if (!user) {
      if (!inAuthGroup) {
        router.replace("/(auth)/login");
      }
      // Se já está em (auth), não faz nada (CENÁRIO 3 - Estável)
      return;
    }

    // Verificações adicionais para usuário logado
    // Se usuário não tem role (cadastro incompleto) -> Redireciona para setup
    if (!user.role) {
      if (!inSetupGroup) {
        router.replace("/(auth)/setup");
      }
      return;
    }

    // Se usuário tem role diferente de STUDENT -> Redireciona para login
    // Este app é exclusivo para alunos
    if (user.role !== UserRole.STUDENT) {
      if (!inAuthGroup) {
        router.replace("/(auth)/login");
      }
      return;
    }

    // CENÁRIO 2: Logado como STUDENT -> Redireciona para dashboard se não estiver em (student)
    if (user && user.role === UserRole.STUDENT) {
      if (!inAppGroup) {
        router.replace("/(student)/(tabs)/dashboard");
      }
      // Se já está em (student), não faz nada (CENÁRIO 3 - Estável)
      return;
    }
  }, [user, segments, isLoading, isAuthLoading, isUserDataLoading, rootNavigationState?.key, router]);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(student)" options={{ headerShown: false }} />
      </Stack>
      {(isLoading || isAuthLoading) && (
        <View 
          style={{ 
            flex: 1, 
            position: "absolute", 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            justifyContent: "center", 
            alignItems: "center", 
            backgroundColor: "white",
            zIndex: 9999
          }}
        >
          <ActivityIndicator size="large" color="#6366f1" />
        </View>
      )}
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootLayoutNav />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
