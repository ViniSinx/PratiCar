# PratiCar — Alunos

Aplicativo mobile para alunos que querem aprender a dirigir ou superar o medo de dirigir. Conecta-os a instrutores independentes verificados via marketplace.

**App complementar (instrutores):** [PratiCar Parceiros](../PraticarApp%20-%20Parceiros/)

## O que o app faz

- Busca e filtra instrutores por localização, preço e tipo de serviço
- Agendamento de aulas com confirmação em tempo real
- Chat direto com o instrutor
- Sistema de progresso gamificado (XP, níveis, competências)
- Módulos de teoria e simulador de exame
- Carteira digital para pagamentos

## Stack

| Camada | Tech |
|--------|------|
| Framework | React Native 0.81.5 + Expo ~54 |
| Linguagem | TypeScript ~5.9 |
| Roteamento | Expo Router (file-based) |
| Estilização | NativeWind v4 (Tailwind CSS) |
| Backend | Firebase (Auth + Firestore + Storage) |
| Animações | React Native Reanimated ~4.1 |

## Setup

**Pré-requisitos:** Node 18+, Expo CLI, conta Firebase com projeto configurado.

```bash
npm install
```

Copie o arquivo de variáveis de ambiente e preencha com as credenciais do seu projeto Firebase:

```bash
cp .env.example .env
```

```bash
npm start          # Expo Dev Server
npm run android    # Android
npm run ios        # iOS
npm run web        # Browser
```

## Estrutura

```
app/
  (auth)/          # Telas de login e registro
  (student)/       # Tabs e fluxos do aluno
    (tabs)/        # Navegação principal
    instructor/    # Perfil e agendamento
    theory/        # Módulos teóricos
    simulation/    # Simulador de exame
  chat/            # Chat individual
components/
  UI.tsx           # Design system (Button, Input, Card, etc.)
  BrandLogo.tsx
  Decorative.tsx
context/
  auth.tsx         # Auth + dados do usuário (Firebase)
types.ts           # Tipos compartilhados
```

## Variáveis de ambiente

Crie um arquivo `.env` na raiz com base no `.env.example`. As credenciais são do projeto Firebase (`praticar-6b774` ou o seu próprio).

## Plataformas

iOS e Android via Expo. Web funcional mas não é o foco principal.
