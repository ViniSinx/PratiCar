import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Home, BookOpen, Calendar, User, MapPin } from 'lucide-react-native';
import { View as ViewEnum, UserRole } from '../types';

// --- Button ---
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
  onPress?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  isLoading,
  fullWidth = false,
  className = '',
  disabled,
  onPress,
}) => {
  const baseStyle =
    'h-12 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 active:opacity-90 disabled:opacity-50';
  const variants = {
    primary: 'bg-blue-600 text-white',
    secondary: 'bg-yellow-400 text-gray-900',
    outline: 'border-2 border-gray-200 bg-transparent text-gray-700',
    danger: 'bg-red-500 text-white',
    ghost: 'bg-transparent text-gray-600',
  };

  const spinnerColor = variant === 'primary' || variant === 'danger' ? '#fff' : '#374151';
  const textColorMap = { primary: 'text-white', secondary: 'text-gray-900', outline: 'text-gray-700', danger: 'text-white', ghost: 'text-gray-600' } as const;
  const textColor = textColorMap[variant];

  return (
    <Pressable
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={isLoading ?? disabled}
      onPress={onPress}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : typeof children === 'string' ? (
        <Text className={`font-semibold text-sm ${textColor}`}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  );
};

// --- Input ---
interface InputProps extends Omit<TextInputProps, 'onChange'> {
  label?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onChangeText?: (text: string) => void;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  icon,
  className = '',
  style,
  onChangeText,
  ...props
}) => {
  return (
    <View className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <Text className="text-xs font-bold text-gray-500 ml-1 uppercase tracking-wide">
          {label}
        </Text>
      )}
      <View className="relative flex flex-row items-center">
        {icon && (
          <View className="absolute left-4 z-10 flex items-center justify-center">
            {icon}
          </View>
        )}
        <TextInput
          className={`w-full h-14 px-4 bg-gray-50 border-2 border-transparent rounded-2xl text-base text-gray-900 placeholder-gray-400 ${icon ? 'pl-12' : 'pl-4'}`}
          placeholderTextColor="#9ca3af"
          onChangeText={onChangeText}
          {...props}
        />
      </View>
    </View>
  );
};

// --- Card ---
export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
}> = ({ children, className = '', onPress }) => {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      className={`bg-white p-4 rounded-2xl border border-gray-100 ${onPress ? 'active:opacity-95' : ''} ${className}`}
    >
      {children}
    </Wrapper>
  );
};

// --- Badge ---
const badgeBg: Record<string, string> = {
  blue: 'bg-blue-50 border border-blue-100',
  green: 'bg-green-50 border border-green-100',
  gray: 'bg-gray-100 border border-gray-200',
  yellow: 'bg-yellow-50 border border-yellow-100',
  red: 'bg-red-50 border border-red-100',
};
const badgeText: Record<string, string> = {
  blue: 'text-blue-700',
  green: 'text-green-700',
  gray: 'text-gray-600',
  yellow: 'text-yellow-700',
  red: 'text-red-700',
};

export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: 'blue' | 'green' | 'gray' | 'yellow' | 'red';
}> = ({ children, variant = 'gray' }) => (
  <View className={`px-2 py-1 rounded-md flex items-center justify-center self-start ${badgeBg[variant]}`}>
    <Text className={`text-[10px] font-bold uppercase tracking-wide ${badgeText[variant]}`}>
      {children}
    </Text>
  </View>
);

// --- Segmented Control ---
export const SegmentedControl: React.FC<{
  options: { value: string; label: string }[];
  value: string;
  onChange: (val: string) => void;
}> = ({ options, value, onChange }) => {
  const handlePress = (val: string) => {
    onChange(val);
  };

  // Estilo de sombra manual para evitar bug do NativeWind + Navigation
  const activeShadowStyle = {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  };

  return (
    <View className="bg-gray-100 p-1 rounded-xl w-full">
      <View className="flex-row w-full">
        {options.map((opt) => (
          <Pressable
            key={opt.value}
            onPress={() => handlePress(opt.value)}
            // Adicionado 'flex-1' para preencher espaço igual e removido min-w fixo
            className={`flex-1 py-2 px-3 rounded-lg flex items-center justify-center ${
              value === opt.value ? 'bg-white' : ''
            }`}
            style={value === opt.value ? activeShadowStyle : undefined}
          >
            <Text
              className={`text-xs font-bold text-center ${
                value === opt.value ? 'text-gray-900' : 'text-gray-500'
              }`}
              numberOfLines={1}
            >
              {opt.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

// --- Switch ---
export const Switch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
}> = ({ checked, onChange }) => (
  <Pressable
    onPress={() => onChange(!checked)}
    className={`w-12 h-7 rounded-full ${checked ? 'bg-green-500' : 'bg-gray-300'} justify-center`}
  >
    <View
      className={`absolute w-5 h-5 bg-white rounded-full shadow-sm ${checked ? 'left-6' : 'left-1'}`}
      style={{ top: 4 }}
    />
  </Pressable>
);

// --- Stat Card ---
export const StatCard: React.FC<{
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
}> = ({ label, value, icon, trend }) => (
  <View className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-row items-center justify-between">
    <View className="flex flex-col justify-center flex-1">
      <Text className="text-xs text-gray-400 font-bold uppercase mb-1">{label}</Text>
      <Text className="text-xl font-extrabold text-gray-900">{value}</Text>
      {trend && <Text className="text-[10px] font-bold text-green-600 mt-1">{trend}</Text>}
    </View>
    <View className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shrink-0">
      {icon}
    </View>
  </View>
);

// --- Map Placeholder ---
export const MapPlaceholder: React.FC<{ className?: string }> = ({ className = '' }) => (
  <View className={`bg-blue-50 rounded-2xl flex items-center justify-center overflow-hidden ${className}`}>
    <View className="flex flex-col items-center gap-2 py-8">
      <MapPin size={32} color="#93c5fd" />
      <Text className="text-xs font-bold uppercase tracking-widest text-blue-300">Mapa</Text>
    </View>
  </View>
);

// --- Progress Card ---
export const ProgressCard: React.FC<{
  title: string;
  subtitle: string;
  progress: number;
  icon: React.ReactNode;
  color?: string;
  onPress?: () => void;
}> = ({ title, subtitle, progress, icon, color = 'bg-blue-500', onPress }) => {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      className={`bg-white p-5 rounded-3xl border border-gray-100 flex flex-row items-center gap-4 ${onPress ? 'active:opacity-95' : ''}`}
    >
      <View className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${color}`}>
        {icon}
      </View>
      <View className="flex-1 min-w-0">
        <View className="flex flex-row justify-between items-center mb-1">
          <Text className="font-bold text-gray-900 flex-1 pr-2" numberOfLines={1}>
            {title}
          </Text>
          <Text className="text-xs font-bold text-gray-400 shrink-0">{progress}%</Text>
        </View>
        <Text className="text-xs text-gray-500 font-medium mb-2" numberOfLines={1}>
          {subtitle}
        </Text>
        <View className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <View className={`h-full rounded-full ${color}`} style={{ width: `${progress}%` }} />
        </View>
      </View>
    </Wrapper>
  );
};

// --- Header ---
export const Header: React.FC<{
  title: React.ReactNode;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}> = ({ title, onBack, rightAction }) => (
  <View className="bg-white border-b border-gray-100 px-4 h-16 flex flex-row items-center justify-between">
    <View className="flex flex-row items-center gap-3 flex-1 min-w-0">
      {onBack && (
        <Pressable
          onPress={onBack}
          className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0"
        >
          <ChevronLeft size={20} strokeWidth={2.5} color="#4b5563" />
        </Pressable>
      )}
      {typeof title === 'string' ? (
        <Text className="font-bold text-lg text-gray-900 flex-1" numberOfLines={1}>
          {title}
        </Text>
      ) : (
        <View className="flex-1">{title}</View>
      )}
    </View>
    {rightAction && <View className="pl-2">{rightAction}</View>}
  </View>
);

// --- Bottom Navigation ---
export const BottomNav: React.FC<{
  activeView: ViewEnum;
  onNavigate: (view: ViewEnum) => void;
}> = ({ activeView, onNavigate }) => {
  const navItems = [
    { view: ViewEnum.STUDENT_DASHBOARD, icon: Home, label: 'Início' },
    { view: ViewEnum.STUDENT_THEORY, icon: BookOpen, label: 'Teórico' },
    { view: ViewEnum.STUDENT_SCHEDULE, icon: Calendar, label: 'Aulas' },
    { view: ViewEnum.STUDENT_PROFILE, icon: User, label: 'Perfil' },
  ];

  return (
    <SafeAreaView edges={['bottom']} className="bg-white border-t border-gray-100 px-6 py-2">
      <View className="flex flex-row justify-between items-center">
        {navItems.map((item) => {
          const isActive = activeView === item.view;
          const Icon = item.icon;
          return (
            <Pressable
              key={item.view}
              onPress={() => onNavigate(item.view)}
              className={`flex flex-col items-center gap-1 p-2 ${isActive ? 'opacity-100' : 'opacity-70'}`}
            >
              <Icon size={24} color={isActive ? '#2563eb' : '#9ca3af'} strokeWidth={2} />
              <Text
                className={`text-[10px] font-bold text-center ${
                  isActive ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

// --- Auth Layout ---
export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <SafeAreaView className="flex-1 w-full bg-white" edges={['top', 'bottom']}>
    <View className="flex-1 w-full bg-white text-gray-900 flex flex-col items-center justify-center p-6 relative">
      <View className="absolute top-0 left-0 w-full h-[40%] bg-blue-50" />
      <View className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-yellow-400 opacity-10 rounded-full" />
      <View className="w-full max-w-sm z-10">{children}</View>
    </View>
  </SafeAreaView>
);

// --- App Layout ---
export const AppLayout: React.FC<{
  children: React.ReactNode;
  role: UserRole;
  currentView: ViewEnum;
  onNavigate: (view: ViewEnum) => void;
}> = ({ children, role, currentView, onNavigate }) => {
  const hiddenNavViews = [
    ViewEnum.STUDENT_CHAT,
    ViewEnum.STUDENT_PROFILE,
    ViewEnum.STUDENT_INBOX,
    ViewEnum.STUDENT_HELP,
  ];

  const showBottomNav = role === UserRole.STUDENT && !hiddenNavViews.includes(currentView);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <ScrollView
        className="flex-1 bg-gray-50"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: showBottomNav ? 80 : 0 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
      {showBottomNav && <BottomNav activeView={currentView} onNavigate={onNavigate} />}
    </SafeAreaView>
  );
};

// --- PlaceholderScreen (Em Construção) ---
export const PlaceholderScreen: React.FC<{ title: string }> = ({ title }) => (
  <View className="flex-1 bg-gray-50 items-center justify-center px-8">
    <Text className="text-xl font-bold text-gray-900 text-center mb-2">{title}</Text>
    <Text className="text-sm text-gray-500 text-center">Em construção</Text>
  </View>
);
