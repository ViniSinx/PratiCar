import type { Provider, Conversation, Message, Transaction, ClassSession, StudentProgress, TrainingCategory } from "../types";

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1", description: "Aula Prática - Carlos Mendes", date: "08 FEV", amountGross: 80, amountNet: 80, type: "LESSON", status: "COMPLETED" },
  { id: "t2", description: "Pacote 5 aulas - Ana Clara", date: "05 FEV", amountGross: 380, amountNet: 380, type: "LESSON", status: "COMPLETED" },
  { id: "t3", description: "Aula Prática - Carlos Mendes", date: "01 FEV", amountGross: 80, amountNet: 80, type: "LESSON", status: "COMPLETED" },
];

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: "1",
    name: "Carlos Mendes",
    type: "INDEPENDENT",
    rating: 4.9,
    reviewCount: 128,
    distance: 1.2,
    avatarUrl: "https://picsum.photos/100/100?random=1",
    vehicle: "Fiat Mobi 2022",
    bio: "Instrutor credenciado há 10 anos. Especialista em alunos com medo de dirigir e preparação intensiva para o exame prático. Paciência é meu sobrenome!",
    basePrice: 80,
    packages: [
      { id: "p1", name: "Pacote Iniciante", quantity: 5, price: 380, discountPercentage: 5 },
      { id: "p2", name: "Pacote Intensivo", quantity: 10, price: 720, discountPercentage: 10 },
    ],
    nextSlots: ["Hoje 14:00", "Hoje 16:00", "Amanhã 09:00"],
    badges: ["Paciente", "Carro Novo"],
    specialties: ["PARKING", "INITIAL"], // Especialista em Baliza e Início
  },
  {
    id: "2",
    name: "Autoescola Via Certa",
    type: "SCHOOL",
    rating: 4.7,
    reviewCount: 540,
    distance: 2.5,
    avatarUrl: "https://picsum.photos/100/100?random=2",
    bio: "Centro de Formação de Condutores referência na região. Contamos com frota renovada, simuladores modernos e uma equipe de instrutores altamente qualificada.",
    basePrice: 95,
    packages: [
      { id: "p3", name: "Curso Completo B", quantity: 20, price: 1700, discountPercentage: 15 },
    ],
    nextSlots: ["Amanhã 08:00", "Amanhã 10:00", "Qui 14:00"],
    badges: ["Credenciado", "Simulador"],
    specialties: ["INITIAL", "PARKING", "TRAFFIC", "DEFENSIVE", "ROAD", "NIGHT"], // Autoescola completa
  },
  {
    id: "3",
    name: "Ana Clara",
    type: "INDEPENDENT",
    rating: 4.8,
    reviewCount: 85,
    distance: 3.0,
    avatarUrl: "https://picsum.photos/100/100?random=3",
    vehicle: "HB20 Automático",
    bio: "Aulas dinâmicas e focadas na prática do dia a dia. Veículo automático para facilitar seu aprendizado inicial. Atendo também em inglês.",
    basePrice: 90,
    packages: [
      { id: "p4", name: "Pacote 10 Aulas", quantity: 10, price: 810, discountPercentage: 10 },
    ],
    nextSlots: ["Hoje 18:00", "Sexta 09:00"],
    badges: ["Instrutora Mulher", "Automático", "Bilíngue"],
    specialties: ["TRAFFIC", "DEFENSIVE"], // Especialista em Trânsito e Defensivo
  },
  {
    id: "4",
    name: "Roberto Dias",
    type: "INDEPENDENT",
    rating: 4.5,
    reviewCount: 42,
    distance: 5.2,
    avatarUrl: "https://picsum.photos/100/100?random=4",
    vehicle: "Onix Plus",
    basePrice: 75,
    packages: [],
    nextSlots: ["Amanhã 11:00", "Amanhã 13:00"],
    badges: ["Preço Baixo"],
    specialties: ["INITIAL", "PARKING", "ROAD"], // Especialista em Início, Baliza e Rodovia
  },
];

export const MOCK_CLASS_SESSIONS: ClassSession[] = [
  { id: "s1", instructorName: "Carlos Mendes", instructorAvatar: "https://picsum.photos/100/100?random=1", dateDay: "24", dateMonth: "FEV", weekday: "Segunda", time: "14:00", type: "Aula Prática (Cat B)", status: "CONFIRMED" },
  { id: "s2", instructorName: "Carlos Mendes", instructorAvatar: "https://picsum.photos/100/100?random=1", dateDay: "26", dateMonth: "FEV", weekday: "Quarta", time: "09:00", type: "Aula Prática (Cat B)", status: "PENDING" },
  { id: "s3", instructorName: "Ana Clara", instructorAvatar: "https://picsum.photos/100/100?random=3", dateDay: "20", dateMonth: "FEV", weekday: "Quinta", time: "10:00", type: "Aula Prática (Cat B)", status: "COMPLETED", rating: 5 },
  { id: "s4", instructorName: "Ana Clara", instructorAvatar: "https://picsum.photos/100/100?random=3", dateDay: "15", dateMonth: "FEV", weekday: "Sexta", time: "16:00", type: "Aula Prática (Cat B)", status: "CANCELLED" },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    participantName: "Carlos Mendes",
    participantAvatar: "https://picsum.photos/100/100?random=1",
    lastMessage: "Estou chegando no local combinado.",
    lastMessageTime: "13:55",
    unreadCount: 1,
    isOnline: true,
  },
  {
    id: "c2",
    participantName: "Ana Clara",
    participantAvatar: "https://picsum.photos/100/100?random=3",
    lastMessage: "Agendamento confirmado para quinta!",
    lastMessageTime: "Ontem",
    unreadCount: 0,
    isOnline: false,
  },
];

export const MOCK_MESSAGES: Message[] = [
  { id: "m1", text: "Agendamento confirmado para 24/FEV às 14:00.", sender: "SYSTEM", timestamp: "09:00" },
  { id: "m2", text: "Olá Carlos, tudo bem? Onde será o encontro?", sender: "ME", timestamp: "13:40" },
  { id: "m3", text: "Oi Gabriel! Tudo certo. Pode me esperar na frente do shopping?", sender: "OTHER", timestamp: "13:45" },
  { id: "m4", text: "Combinado!", sender: "ME", timestamp: "13:46" },
  { id: "m5", text: "Estou chegando no local combinado.", sender: "OTHER", timestamp: "13:55" },
];

// Mock de progresso do aluno com novas regras 2025/2026
export const MOCK_STUDENT_PROGRESS: StudentProgress = {
  mandatoryHoursDone: 2, // Cumpriu o mínimo obrigatório
  extraHoursDone: 1, // Fez 1 aula extra (recomendado: 3)
  competencies: [
    {
      id: "comp-1",
      name: "Domínio da Embreagem/Freio",
      score: 75,
      status: "GOOD",
      level: "OK",
      category: "INITIAL",
    },
    {
      id: "comp-2",
      name: "Conversões e Setas",
      score: 85,
      status: "EXCELLENT",
      level: "EXCELLENT",
      category: "TRAFFIC",
    },
    {
      id: "comp-3",
      name: "Estacionamento em Via Pública",
      score: 45,
      status: "WEAK",
      level: "WEAK",
      category: "PARKING",
    },
    {
      id: "comp-4",
      name: "Circulação e Preferenciais",
      score: 70,
      status: "GOOD",
      level: "OK",
      category: "TRAFFIC",
    },
    {
      id: "comp-5",
      name: "Comportamento Defensivo",
      score: 80,
      status: "GOOD",
      level: "OK",
      category: "DEFENSIVE",
    },
  ],
  lastUpdated: "2026-02-08T10:30:00Z",
};
