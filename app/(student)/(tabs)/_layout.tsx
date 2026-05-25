import { Tabs } from "expo-router";
import { Home, Search, Calendar, User, Bell } from "lucide-react-native";
import { Pressable } from "react-native";
import BrandLogo from "../../../components/BrandLogo";
import { router } from "expo-router";

const TAB_ACTIVE = "#2563eb";
const TAB_INACTIVE = "#9ca3af";

export default function StudentTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarLabelStyle: { fontSize: 12 },
        tabBarActiveTintColor: TAB_ACTIVE,
        tabBarInactiveTintColor: TAB_INACTIVE,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          headerTitle: () => <BrandLogo variant="light" compact />,
          tabBarLabel: "Início",
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/(student)/chat")}
              className="mr-4 p-2"
            >
              <Bell size={22} color="#374151" />
            </Pressable>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Buscar",
          tabBarLabel: "Buscar",
          tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Aulas",
          tabBarLabel: "Aulas",
          tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarLabel: "Perfil",
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
