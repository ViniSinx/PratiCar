
// Enums for Views to handle internal routing
export enum View {
  // Auth
  AUTH_LOGIN = 'AUTH_LOGIN',
  
  // Student Flows
  STUDENT_DASHBOARD = 'STUDENT_DASHBOARD',
  STUDENT_THEORY = 'STUDENT_THEORY',
  STUDENT_BOOKING = 'STUDENT_BOOKING', // Marketplace
  STUDENT_SCHEDULE = 'STUDENT_SCHEDULE', // "Minhas Aulas" (Manager)
  STUDENT_PROGRESS = 'STUDENT_PROGRESS', // New: "Minha Evolução" (LADV Digital)
  STUDENT_MATCH_STATUS = 'STUDENT_MATCH_STATUS',
  STUDENT_PAYMENTS = 'STUDENT_PAYMENTS',
  STUDENT_PROFILE = 'STUDENT_PROFILE',
  STUDENT_INBOX = 'STUDENT_INBOX', // New: Chat List
  STUDENT_CHAT = 'STUDENT_CHAT',   // New: Individual Chat
  STUDENT_HELP = 'STUDENT_HELP',   // New: Help Center
  
  // Instructor Flows
  INSTRUCTOR_DASHBOARD = 'INSTRUCTOR_DASHBOARD',
  INSTRUCTOR_SERVICES = 'INSTRUCTOR_SERVICES', // "Menu" manager
  INSTRUCTOR_SCHEDULE = 'INSTRUCTOR_SCHEDULE', // Operating Hours
  INSTRUCTOR_EARNINGS = 'INSTRUCTOR_EARNINGS',
  INSTRUCTOR_PROFILE = 'INSTRUCTOR_PROFILE',
  INSTRUCTOR_FINANCE = 'INSTRUCTOR_FINANCE', // New: Financial Dashboard

  // Admin Flows
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  ADMIN_USERS = 'ADMIN_USERS',
  ADMIN_APPROVALS = 'ADMIN_APPROVALS',
  ADMIN_FINANCE = 'ADMIN_FINANCE',
  ADMIN_SETTINGS = 'ADMIN_SETTINGS',
}

export enum UserRole {
  STUDENT = 'STUDENT',
  INSTRUCTOR = 'INSTRUCTOR',
  ADMIN = 'ADMIN', // New Role
}

export type ProviderType = 'INDEPENDENT' | 'SCHOOL';

// Training Categories
export type TrainingCategory = 'INITIAL' | 'PARKING' | 'TRAFFIC' | 'DEFENSIVE' | 'ROAD' | 'NIGHT';

// Onboarding Types
export type LicenseStatus = 'FIRST_LICENSE' | 'ALREADY_LICENSED';
export type LearningGoal = 'CATEGORY_A' | 'CATEGORY_B' | 'CATEGORY_AB' | 'LOSE_FEAR' | 'PRACTICE' | 'ADD_CATEGORY';

export interface StudentProfile {
  licenseStatus: LicenseStatus;
  goal: LearningGoal;
  // Campos de Gamificação e Progresso
  xp?: number; // Pontos de experiência
  level?: number; // Nível atual do aluno
  mandatoryHoursDone?: number; // Meta: 2
  extraHoursDone?: number; // Meta: 3
  competencies?: Competency[]; // Competências avaliadas pelo instrutor
}

// Competência avaliada pelo instrutor
export interface Competency {
  id: string;
  name: string;
  score: number; // 0 a 100
  level: 'WEAK' | 'OK' | 'EXCELLENT'; // Calculado no front ou salvo
  status?: 'WEAK' | 'GOOD' | 'EXCELLENT'; // Mantido para compatibilidade
  category: TrainingCategory; // Categoria de treino associada
}

// Progresso do aluno com novas regras 2025/2026
export interface StudentProgress {
  mandatoryHoursDone: number; // Meta: 2 aulas obrigatórias
  extraHoursDone: number; // Meta recomendada: 3 aulas extras
  competencies: Competency[]; // Competências avaliadas pelo instrutor
  lastUpdated?: string; // Data da última atualização
}

// Interfaces
/** Status de aprovação: PENDING = em análise, APPROVED = aprovado, REJECTED = rejeitado. */
export type UserApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface UserDocuments {
  cnhUrl: string;
  carDocUrl: string;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  providerType?: ProviderType; // For instructors
  studentProfile?: StudentProfile; // For students
  email: string;
  avatarUrl?: string;
  balance: number;
  /** Para instrutores: fluxo de aprovação. Alunos costumam ser APPROVED. */
  status?: UserApprovalStatus;
  /** Documentos do instrutor (CNH, documento do carro). */
  documents?: UserDocuments;
  phone?: string;
  address?: {
    city: string;
    state: string;
    zipCode: string;
  };
  vehicle?: {
    model: string;
    plate: string;
    transmission: 'MANUAL' | 'AUTO';
  };
}

export interface SignUpParams {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  providerType?: ProviderType;
  studentProfile?: StudentProfile;
  phone?: string;
  address?: {
    city: string;
    state: string;
    zipCode: string;
  };
  vehicle?: {
    model: string;
    plate: string;
    transmission: 'MANUAL' | 'AUTO';
  };
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (params: SignUpParams) => Promise<void>;
  signOut: () => void;
  isLoading: boolean;
}

export interface OperatingHour {
  day: string;
  isOpen: boolean;
  start: string;
  end: string;
}

export type ProductType = 'PRACTICAL' | 'THEORY' | 'SIMULATOR' | 'PACKAGE';

export interface ServiceItem {
  id: string;
  type: ProductType;
  name: string;
  description?: string;
  price: number;
  quantity?: number; // For packages or hours
  discountPercentage?: number;
}

export interface InstructorProfile {
  id: string;
  isAgendaActive: boolean; // "Loja Aberta/Fechada"
  basePrice: number;
  displacementFee: number;
  surgeMultiplier: number;
  // Merged packages into services list for flexibility
  services: ServiceItem[]; 
  operatingHours: OperatingHour[]; 
}

export interface TheoryModule {
  id: string;
  title: string;
  progress: number; // 0-100
  category: string;
  isPremium?: boolean;
  isLocked?: boolean;
}

export interface PriceBreakdown {
  basePrice: number;
  surgeMultiplier: number; // 1.0 to 2.0
  locationFee: number;
  packageDiscount: number; // 0 to 1 (percentage)
  total: number;
}

export interface PackageOption {
  id: string;
  name: string;
  quantity: number;
  price: number;
  discountPercentage: number;
}

export interface Provider {
  id: string;
  name: string;
  type: ProviderType;
  rating: number;
  reviewCount: number;
  distance: number;
  avatarUrl: string;
  vehicle?: string; // Only for independent
  bio?: string; // New field
  basePrice: number; // Single lesson price
  packages: PackageOption[];
  nextSlots: string[];
  badges: string[]; // New field for attributes like 'Paciente', 'Automático'
  specialties: TrainingCategory[]; // Especialidades do instrutor
}

export interface BookingRequest {
  id: string;
  studentName: string;
  studentAvatarUrl?: string;
  pickupLocation: string;
  category: 'A' | 'B' | 'AB';
  date: string;
  time: string;
  durationMin: number;
  priceDetails: PriceBreakdown;
  type: 'SINGLE' | 'PACKAGE'; // New field for Order Manager
  packageName?: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED';
}

export interface ClassSession {
  id: string;
  instructorName: string;
  instructorAvatar: string;
  dateDay: string; // "12"
  dateMonth: string; // "FEV"
  weekday: string; // "Quarta"
  time: string; // "14:00"
  type: string; // "Aula Prática" or "Pacote..."
  status: 'CONFIRMED' | 'PENDING' | 'COMPLETED' | 'CANCELLED';
  rating?: number;
}

export interface Transaction {
  id: string;
  description: string;
  date: string;
  amountGross: number; // Valor total da aula
  amountNet: number;   // Valor recebido pelo instrutor (descontada a taxa)
  type: 'LESSON' | 'WITHDRAWAL';
  status: 'COMPLETED' | 'PROCESSING';
}

// Chat Interfaces
export interface Message {
  id: string;
  text: string;
  sender: 'ME' | 'OTHER' | 'SYSTEM';
  timestamp: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline?: boolean;
}

// Admin Interfaces
export interface ApprovalRequest {
  id: string;
  name: string;
  type: ProviderType;
  date: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  documents: string[]; // Mock list of docs
}
