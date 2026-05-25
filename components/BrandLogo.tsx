import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  /** Modo compacto para header: apenas o logotipo textual sem ícone nem subtítulo */
  compact?: boolean;
}

export default function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#0066CC]';

  if (compact) {
    return (
      <View className="flex-row items-baseline">
        <Text className={`text-lg font-extrabold tracking-tighter ${textColor}`}>Prati</Text>
        <Text className="text-lg font-extrabold tracking-tighter text-[#FFCC00]">Car</Text>
      </View>
    );
  }

  return (
    <View className="items-center justify-center mb-8">
      {/* Ícone: Volante estilizado / P */}
      <View className="mb-2">
        <Svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0066CC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <Circle cx="12" cy="12" r="10" />
          <Path d="M12 2a10 10 0 0 1 10 10" stroke="#FFCC00" />
          <Circle cx="12" cy="12" r="3" />
          <Path d="M12 15v7" />
          <Path d="M12 2v7" />
          <Path d="M2 12h7" />
          <Path d="M15 12h7" />
        </Svg>
      </View>
      
      {/* Texto da Marca */}
      <View className="flex-row items-baseline">
        <Text className={`text-3xl font-extrabold tracking-tighter ${textColor}`}>
          Prati
        </Text>
        <Text className="text-3xl font-extrabold tracking-tighter text-[#FFCC00]">
          Car
        </Text>
      </View>
      <Text className="text-gray-500 text-xs font-medium tracking-widest uppercase mt-1">
        Aulas de Direção
      </Text>
    </View>
  );
}