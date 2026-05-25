import type {
  BookingRequest,
  Transaction,
  InstructorProfile,
  OperatingHour,
} from "../types";

export const MOCK_OPERATING_HOURS: OperatingHour[] = [
  { day: "Seg", isOpen: true, start: "08:00", end: "18:00" },
  { day: "Ter", isOpen: true, start: "08:00", end: "18:00" },
  { day: "Qua", isOpen: true, start: "08:00", end: "18:00" },
  { day: "Qui", isOpen: true, start: "08:00", end: "18:00" },
  { day: "Sex", isOpen: true, start: "08:00", end: "18:00" },
  { day: "Sáb", isOpen: false, start: "09:00", end: "13:00" },
  { day: "Dom", isOpen: false, start: "00:00", end: "00:00" },
];

export const MOCK_INSTRUCTOR_PROFILE: InstructorProfile = {
  id: "inst1",
  isAgendaActive: true,
  basePrice: 85,
  displacementFee: 5,
  surgeMultiplier: 1.2,
  services: [
    {
      id: "p1",
      type: "PACKAGE",
      name: "Pacote Básico",
      quantity: 10,
      price: 800,
      discountPercentage: 5,
    },
    {
      id: "t1",
      type: "THEORY",
      name: "Intensivão Legislação",
      price: 150,
      description: "Curso completo de 10h",
    },
  ],
  operatingHours: MOCK_OPERATING_HOURS,
};

export const MOCK_REQUESTS_INITIAL: BookingRequest[] = [
  {
    id: "req1",
    studentName: "Ana Souza",
    studentAvatarUrl: "https://picsum.photos/200?random=1",
    pickupLocation: "Rua das Palmeiras, 45",
    category: "B",
    date: "Hoje",
    time: "14:00",
    durationMin: 50,
    priceDetails: {
      basePrice: 85,
      surgeMultiplier: 1.2,
      locationFee: 5,
      packageDiscount: 0,
      total: 107,
    },
    type: "SINGLE",
    status: "PENDING",
  },
  {
    id: "req2",
    studentName: "João Pedro",
    studentAvatarUrl: "https://picsum.photos/200?random=2",
    pickupLocation: "Av. Brasil, 1000",
    category: "A",
    date: "Amanhã",
    time: "09:00",
    durationMin: 50,
    priceDetails: {
      basePrice: 85,
      surgeMultiplier: 1.0,
      locationFee: 0,
      packageDiscount: 0,
      total: 850,
    },
    type: "PACKAGE",
    packageName: "Pacote Básico (10 aulas)",
    status: "PENDING",
  },
];

export interface UpcomingClass {
  id: string;
  student: string;
  time: string;
  date: string;
  location: string;
  category: string;
}

export const MOCK_UPCOMING_CLASSES: UpcomingClass[] = [
  {
    id: "up1",
    student: "Marcos Silva",
    time: "16:00",
    date: "Hoje",
    location: "Estacionamento Shopping",
    category: "B",
  },
  {
    id: "up2",
    student: "Julia Lima",
    time: "17:00",
    date: "Hoje",
    location: "Rua 15 de Novembro",
    category: "A",
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    description: "Aula Avulsa - Ana Souza",
    date: "Hoje, 10:00",
    amountGross: 90,
    amountNet: 72,
    type: "LESSON",
    status: "COMPLETED",
  },
  {
    id: "t2",
    description: "Pacote Básico - Pedro H.",
    date: "Ontem",
    amountGross: 800,
    amountNet: 680,
    type: "LESSON",
    status: "COMPLETED",
  },
  {
    id: "t3",
    description: "Saque PIX",
    date: "20 FEV",
    amountGross: 1200,
    amountNet: 1200,
    type: "WITHDRAWAL",
    status: "COMPLETED",
  },
  {
    id: "t4",
    description: "Aula Avulsa - Maria C.",
    date: "19 FEV",
    amountGross: 90,
    amountNet: 72,
    type: "LESSON",
    status: "COMPLETED",
  },
];

export const MOCK_FINANCE_CHART_DATA = [40, 65, 30, 80, 55, 90, 45];
export const MOCK_FINANCE_CHART_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"];
export const MOCK_TOTAL_BALANCE = 1250;
