import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, Pressable, Image, TextInput, ActivityIndicator } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Search as SearchIcon, SlidersHorizontal, Star, ShieldCheck, DollarSign, User } from "lucide-react-native";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import type { Provider, TrainingCategory } from "../../../types";
import { Button } from "../../../components/UI";

// Função helper para mapear categoria para nome amigável
function getCategoryDisplayName(category: TrainingCategory): string {
  const categoryMap: Record<TrainingCategory, string> = {
    INITIAL: "Inicial",
    PARKING: "Baliza",
    TRAFFIC: "Trânsito",
    DEFENSIVE: "Defensivo",
    ROAD: "Rodovia",
    NIGHT: "Noturno",
  };
  return categoryMap[category] || category;
}

function mapUserDocToProvider(id: string, data: Record<string, unknown>): Provider {
  const d = data;
  return {
    id,
    name: (d.name as string) ?? "",
    type: (d.providerType === "SCHOOL" ? "SCHOOL" : "INDEPENDENT") as Provider["type"],
    rating: typeof d.rating === "number" ? d.rating : 0,
    reviewCount: typeof d.reviewCount === "number" ? d.reviewCount : 0,
    distance: typeof d.distance === "number" ? d.distance : 0,
    avatarUrl: (d.avatarUrl as string) ?? "",
    vehicle: (d.vehicle as string | undefined) ?? undefined,
    bio: (d.bio as string | undefined) ?? undefined,
    basePrice: typeof d.basePrice === "number" ? d.basePrice : 0,
    packages: Array.isArray(d.packages) ? (d.packages as Provider["packages"]) : [],
    nextSlots: Array.isArray(d.nextSlots) ? (d.nextSlots as string[]) : [],
    badges: Array.isArray(d.badges) ? (d.badges as string[]) : [],
    specialties: Array.isArray(d.specialties) ? (d.specialties as TrainingCategory[]) : [],
  };
}

const FilterChip = ({
  label,
  isActive,
  onPress,
  icon,
}: {
  label: string;
  isActive: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
}) => (
  <Pressable
    onPress={onPress}
    className={`h-9 px-4 rounded-full flex flex-row items-center gap-1.5 border ${
      isActive ? "bg-gray-900 border-gray-900" : "bg-white border-gray-200"
    }`}
  >
    {icon}
    <Text className={`text-xs font-bold ${isActive ? "text-white" : "text-gray-600"}`}>{label}</Text>
  </Pressable>
);

const InstructorCard = ({
  provider,
  onPress,
  isLoading,
}: {
  provider?: Provider;
  onPress?: () => void;
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return (
      <View className="bg-white rounded-[1.25rem] p-5 border border-gray-100 mb-4">
        <View className="flex-row gap-4 mb-4">
          <View className="w-16 h-16 rounded-2xl bg-gray-200 shrink-0" />
          <View className="flex-1 min-w-0 pt-0.5 gap-2">
            <View className="flex-row justify-between items-start">
              <View className="h-5 bg-gray-200 rounded w-32" />
              <View className="h-5 bg-gray-200 rounded w-12" />
            </View>
            <View className="h-3 bg-gray-200 rounded w-24" />
            <View className="flex-row gap-1.5 pt-1">
              <View className="h-5 w-16 bg-gray-200 rounded" />
              <View className="h-5 w-16 bg-gray-200 rounded" />
            </View>
          </View>
        </View>
        <View className="border-t border-gray-50 pt-4 flex-row items-end justify-between">
          <View>
            <View className="h-3 w-16 bg-gray-200 rounded mb-1" />
            <View className="h-6 w-24 bg-gray-200 rounded" />
          </View>
          <View className="flex-row gap-2 pl-2">
            <View className="h-7 w-20 bg-gray-200 rounded-xl" />
            <View className="h-7 w-20 bg-gray-200 rounded-xl" />
          </View>
        </View>
      </View>
    );
  }
  if (!provider) return null;
  return (
    <Pressable
      onPress={onPress}
      className="bg-white rounded-[1.25rem] p-5 border border-gray-100 mb-4 active:opacity-95"
    >
      <View className="flex-row gap-4 mb-4">
        <View className="relative shrink-0">
          {provider.avatarUrl ? (
            <Image
              source={{ uri: provider.avatarUrl }}
              className="w-16 h-16 rounded-2xl bg-gray-100 border border-gray-100"
              resizeMode="cover"
            />
          ) : (
            <View className="w-16 h-16 rounded-2xl bg-gray-100 border border-gray-100 items-center justify-center">
              <User size={24} color="#9ca3af" />
            </View>
          )}
          {provider.type === "SCHOOL" && (
            <View className="absolute -bottom-2 -right-2 bg-blue-500 p-1 rounded-lg border-4 border-white items-center justify-center">
              <ShieldCheck size={12} color="#fff" strokeWidth={3} />
            </View>
          )}
        </View>
        <View className="flex-1 min-w-0 pt-0.5">
          <View className="flex-row justify-between items-center mb-1">
            <Text className="font-bold text-gray-900 text-base flex-1 pr-2" numberOfLines={1}>
              {provider.name}
            </Text>
            <View className="flex-row items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg shrink-0">
              <Star size={12} color="#a16207" fill="#a16207" />
              <Text className="text-xs font-bold text-yellow-700">{provider.rating}</Text>
            </View>
          </View>
          <Text className="text-xs text-gray-500 mb-2.5" numberOfLines={1}>
            {provider.vehicle || "Autoescola"}
          </Text>
          <View className="flex-row gap-1.5 flex-wrap">
            {provider.badges.slice(0, 3).map((badge, i) => (
              <View key={i} className="px-2 py-1 bg-gray-50 rounded-md border border-gray-100">
                <Text className="text-[10px] font-bold text-gray-600 uppercase tracking-wide">{badge}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View className="border-t border-gray-50 pt-4 flex-row items-end justify-between">
        <View>
          <Text className="text-[10px] text-gray-400 uppercase font-bold mb-0.5">A partir de</Text>
          <View className="flex-row items-baseline gap-1">
            <Text className="text-xs font-bold text-gray-400">R$</Text>
            <Text className="text-xl font-extrabold text-gray-900">{provider.basePrice.toFixed(0)}</Text>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="max-w-[60%] pl-2">
          <View className="flex-row gap-2">
            {provider.nextSlots.slice(0, 2).map((slot, idx) => (
              <View key={idx} className="bg-blue-50/80 border border-blue-100/50 px-3 py-2 rounded-xl">
                <Text className="text-[10px] font-bold text-blue-700">{slot}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </Pressable>
  );
};

const PRICE_OPTIONS = [50, 75, 100, 125, 150, 175, 200];

export default function StudentSearchScreen() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [instructors, setInstructors] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(200);
  const [showPriceFilter, setShowPriceFilter] = useState(false);
  
  // Processar parâmetro de categoria da URL
  const categoryParam = params.category as TrainingCategory | undefined;
  
  // Preencher busca automaticamente se houver categoria
  useEffect(() => {
    if (categoryParam) {
      const categoryName = getCategoryDisplayName(categoryParam);
      setSearchQuery(`Foco: ${categoryName}`);
    }
  }, [categoryParam]);


  useEffect(() => {
    let cancelled = false;
    async function fetchInstructors() {
      try {
        const q = query(
          collection(db, "users"),
          where("role", "==", "INSTRUCTOR"),
          where("status", "==", "APPROVED")
        );
        const snapshot = await getDocs(q);
        if (cancelled) return;
        const list: Provider[] = [];
        snapshot.forEach((docSnap) => {
          list.push(mapUserDocToProvider(docSnap.id, docSnap.data() as Record<string, unknown>));
        });
        setInstructors(list);
      } catch (err) {
        if (!cancelled) setInstructors([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchInstructors();
    return () => { cancelled = true; };
  }, []);

  const filteredProviders = instructors.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.vehicle && p.vehicle.toLowerCase().includes(searchQuery.toLowerCase()));
    let matchesChip = true;
    if (activeFilter === "Carro")
      matchesChip =
        p.packages.some((pkg) => pkg.name.includes("B")) ||
        (!!p.vehicle && !p.vehicle.toLowerCase().includes("moto"));
    if (activeFilter === "Moto") matchesChip = !!p.vehicle && p.vehicle.toLowerCase().includes("moto");
    if (activeFilter === "Autoescola") matchesChip = p.type === "SCHOOL";
    if (activeFilter === "Pacotes") matchesChip = p.packages.length > 0;
    if (activeFilter === "Instrutor Mulher") matchesChip = p.badges.includes("Instrutora Mulher");
    if (activeFilter === "Automático")
      matchesChip =
        p.badges.includes("Automático") ||
        (!!p.vehicle && p.vehicle.toLowerCase().includes("automático"));
    const matchesPrice = p.basePrice <= maxPrice;
    
    // Filtrar por categoria se fornecida via URL
    let matchesCategory = true;
    if (categoryParam) {
      matchesCategory = p.specialties?.includes(categoryParam) ?? false;
    }
    
    return matchesSearch && matchesChip && matchesPrice && matchesCategory;
  });

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 112 }}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        <View className="bg-white/95 border-b border-gray-100">
          <View className="p-4 pb-2">
            <View className="flex-row items-center gap-2">
              <View className="flex-1 flex-row items-center bg-gray-100/80 rounded-2xl py-3.5 pl-11 pr-4 border border-gray-100">
                <SearchIcon size={20} color="#9ca3af" style={{ position: "absolute", left: 16 }} />
                <TextInput
                  className="flex-1 text-sm font-medium text-gray-900"
                  placeholder="Buscar instrutores, autoescolas..."
                  placeholderTextColor="#6b7280"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                <Pressable className="p-2 bg-white rounded-xl border border-gray-100">
                  <SlidersHorizontal size={16} color="#4b5563" />
                </Pressable>
              </View>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 16,
              paddingTop: 4,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <FilterChip
              label={maxPrice < 200 ? `Até R$ ${maxPrice}` : "Preço"}
              isActive={maxPrice < 200 || showPriceFilter}
              onPress={() => setShowPriceFilter(!showPriceFilter)}
              icon={<DollarSign size={14} color={maxPrice < 200 || showPriceFilter ? "#fff" : "#4b5563"} />}
            />
            <View className="w-px h-6 bg-gray-200 mx-1" />
            {["Todos", "Carro", "Moto", "Pacotes", "Autoescola", "Instrutor Mulher", "Automático"].map(
              (filter) => (
                <FilterChip
                  key={filter}
                  label={filter}
                  isActive={activeFilter === filter}
                  onPress={() => setActiveFilter(filter)}
                />
              )
            )}
          </ScrollView>
          {showPriceFilter && (
            <View className="px-4 pb-4 border-b border-gray-100 bg-white">
              <View className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <View className="flex-row justify-between items-center mb-4">
                  <Text className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Faixa de Preço
                  </Text>
                  <Text className="text-lg font-extrabold text-gray-900">Até R$ {maxPrice}</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="flex-row gap-2">
                    {PRICE_OPTIONS.map((price) => (
                      <Pressable
                        key={price}
                        onPress={() => setMaxPrice(price)}
                        className={`px-3 py-2 rounded-lg ${
                          maxPrice === price ? "bg-gray-900" : "bg-white border border-gray-200"
                        }`}
                      >
                        <Text
                          className={`text-xs font-bold ${
                            maxPrice === price ? "text-white" : "text-gray-600"
                          }`}
                        >
                          R$ {price}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </View>
          )}
        </View>
        <View className="p-4">
          {categoryParam && (
            <View className="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-3">
              <Text className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1">
                Filtro Ativo
              </Text>
              <Text className="text-sm font-medium text-blue-900">
                Mostrando instrutores especializados em: <Text className="font-bold">{getCategoryDisplayName(categoryParam)}</Text>
              </Text>
            </View>
          )}
          <View className="flex-row justify-between items-center px-1 mb-4">
            <Text className="font-bold text-gray-900 text-sm">Resultados Próximos</Text>
              {!loading && (
              <View className="bg-gray-100 px-2 py-1 rounded-lg">
                <Text className="text-xs font-bold text-gray-500">{filteredProviders.length}</Text>
              </View>
            )}
          </View>
          {loading ? (
            <View className="py-16 items-center justify-center">
              <ActivityIndicator size="large" color="#3b82f6" />
            </View>
          ) : filteredProviders.length === 0 && instructors.length === 0 ? (
            <View className="py-12 px-4 items-center">
              <Text className="text-gray-500 font-medium">Nenhum instrutor encontrado.</Text>
            </View>
          ) : (
            <>
              {filteredProviders.map((provider) => (
                <InstructorCard
                  key={provider.id}
                  provider={provider}
                  onPress={() => router.push(`/(student)/instructor/${provider.id}`)}
                />
              ))}
              {filteredProviders.length === 0 && (
                <View className="py-12 px-4 items-center">
                  <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-4">
                    <SearchIcon size={32} color="#9ca3af" />
                  </View>
                  <Text className="font-bold text-gray-900">Nenhum resultado</Text>
                  <Text className="text-gray-500 text-sm mt-1">Tente mudar os filtros ou a busca.</Text>
                  <View className="flex-row gap-2 mt-4">
                    <Button onPress={() => setActiveFilter("Todos")}>
                      <Text className="text-blue-600 font-bold">Limpar Categorias</Text>
                    </Button>
                    {maxPrice < 200 && (
                      <Button
                        variant="ghost"
                        onPress={() => {
                          setMaxPrice(200);
                          setShowPriceFilter(false);
                        }}
                      >
                        <Text className="text-red-500 font-bold">Remover Limite de Preço</Text>
                      </Button>
                    )}
                  </View>
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
