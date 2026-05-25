export interface TheoryQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
  questions: TheoryQuestion[];
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export const theoryModules: Module[] = [
  {
    id: "legislacao",
    title: "Legislação de Trânsito",
    icon: "BookOpen",
    color: "#fbbf24", // Amarelo
    lessons: [
      {
        id: "legislacao-1",
        title: "Habilitação e Categorias",
        duration: "45 min",
        questions: [
          {
            id: "legislacao-1-q1",
            question: "Qual a idade mínima para obter a CNH na categoria B?",
            options: ["16 anos", "18 anos", "21 anos", "25 anos"],
            correctIndex: 1,
          },
          {
            id: "legislacao-1-q2",
            question: "Qual categoria de habilitação permite conduzir motocicletas?",
            options: ["Categoria A", "Categoria B", "Categoria C", "Categoria D"],
            correctIndex: 0,
          },
          {
            id: "legislacao-1-q3",
            question: "A CNH deve ser renovada a cada quantos anos para condutores até 50 anos?",
            options: ["3 anos", "5 anos", "10 anos", "15 anos"],
            correctIndex: 2,
          },
        ],
        content: `# Habilitação e Categorias

## O que é a CNH?

A Carteira Nacional de Habilitação (CNH) é o documento obrigatório para conduzir veículos automotores no Brasil. Ela é emitida pelo Departamento Estadual de Trânsito (DETRAN) de cada estado.

## Categorias de Habilitação

### Categoria A
**Veículos:** Motocicletas, motonetas e ciclomotores.

**Requisitos:**
- Idade mínima: 18 anos
- Aprovação em exame médico e psicológico
- Aprovação em exames teórico e prático

### Categoria B
**Veículos:** Automóveis, caminhonetes e veículos de carga com peso bruto total (PBT) até 3.500 kg.

**Requisitos:**
- Idade mínima: 18 anos
- Aprovação em exames médico, psicológico, teórico e prático
- É a categoria mais procurada pelos condutores

### Categoria C
**Veículos:** Veículos de carga com PBT superior a 3.500 kg, exceto os da categoria D.

**Requisitos:**
- Idade mínima: 18 anos
- Possuir CNH categoria B há pelo menos 1 ano
- Aprovação em exames médico, psicológico, teórico e prático

### Categoria D
**Veículos:** Veículos para transporte de passageiros com capacidade superior a 8 lugares.

**Requisitos:**
- Idade mínima: 21 anos
- Possuir CNH categoria B há pelo menos 2 anos
- Aprovação em exames médico, psicológico, teórico e prático

### Categoria E
**Veículos:** Combinação de veículos com unidade acoplada (carreta ou semirreboque).

**Requisitos:**
- Idade mínima: 21 anos
- Possuir CNH categoria C ou D há pelo menos 1 ano
- Aprovação em exames médico, psicológico, teórico e prático

## Permissão para Dirigir (PPD)

A Permissão para Dirigir é um documento temporário válido por 1 ano, concedido após aprovação nos exames. Durante esse período, o condutor não pode:
- Cometer infrações graves ou gravíssimas
- Cometer 2 infrações médias
- Cometer 1 infração média e 1 leve

Ao final do período, se não houver problemas, a CNH definitiva é emitida.

## Renovação da CNH

A CNH deve ser renovada periodicamente:
- **Até 50 anos:** A cada 10 anos
- **Entre 50 e 70 anos:** A cada 5 anos
- **Acima de 70 anos:** A cada 3 anos

## Pontos Importantes

1. **CNH Provisória:** Não permite dirigir após consumo de álcool (tolerância zero)
2. **Multa por dirigir sem CNH:** Infração gravíssima, multa e apreensão do veículo
3. **CNH Suspensa:** Após atingir 20 pontos em 12 meses, a CNH fica suspensa por 6 meses a 2 anos`
      },
      {
        id: "legislacao-2",
        title: "Infrações e Pontuação",
        duration: "50 min",
        questions: [
          {
            id: "legislacao-2-q1",
            question: "Quantos pontos na CNH resultam em suspensão em 12 meses?",
            options: ["15 pontos", "20 pontos", "25 pontos", "30 pontos"],
            correctIndex: 1,
          },
          {
            id: "legislacao-2-q2",
            question: "Qual classificação de infração atribui 7 pontos?",
            options: ["Leve", "Média", "Grave", "Gravíssima"],
            correctIndex: 3,
          },
          {
            id: "legislacao-2-q3",
            question: "O condutor tem direito a contestar multas em até quantos dias?",
            options: ["15 dias", "20 dias", "30 dias", "45 dias"],
            correctIndex: 2,
          },
        ],
        content: `# Infrações e Pontuação

## Sistema de Pontuação

O sistema de pontuação da CNH funciona da seguinte forma:
- Cada infração possui uma pontuação específica
- Os pontos são acumulados em um período de 12 meses
- Ao atingir 20 pontos, a CNH fica suspensa

## Classificação das Infrações

### Infrações Leves (3 pontos)
- Estacionar em local proibido
- Transitar com farol desregulado
- Usar buzina de forma inadequada
- Não usar cinto de segurança (passageiro)

### Infrações Médias (4 pontos)
- Estacionar em local proibido causando risco
- Transitar em velocidade incompatível com a via
- Não usar cinto de segurança (condutor)
- Transportar crianças sem dispositivo de retenção adequado

### Infrações Graves (5 pontos)
- Ultrapassar pela contramão
- Transitar em velocidade superior à máxima permitida em até 20%
- Dirigir sem atenção ou sem os cuidados indispensáveis à segurança
- Não dar preferência a pedestre na faixa

### Infrações Gravíssimas (7 pontos)
- Dirigir sob influência de álcool ou drogas
- Transitar em velocidade superior à máxima permitida em mais de 50%
- Disputar corrida (racha)
- Recusar-se a fazer teste de alcoolemia

## Penalidades por Pontuação

### 20 pontos em 12 meses
- **Suspensão da CNH** por período de 6 meses a 2 anos
- Necessário fazer curso de reciclagem antes de recuperar a CNH

### 30 pontos em 12 meses
- **Cassação da CNH**
- Necessário refazer todo o processo de habilitação após 2 anos

## Multas e Valores

As multas são atualizadas anualmente e variam conforme a gravidade:
- **Leve:** R$ 88,38
- **Média:** R$ 130,16
- **Grave:** R$ 195,23
- **Gravíssima:** R$ 293,47 (com fator multiplicador pode chegar a R$ 2.934,70)

## Medidas Administrativas

Além das multas e pontos, podem ser aplicadas:
- **Apreensão do veículo:** Em casos de direção sem CNH, CNH suspensa ou cassada
- **Retenção do veículo:** Para regularização de documentação
- **Remoção do veículo:** Quando estacionado em local proibido

## Direitos do Condutor

O condutor tem direito a:
- Contestar multas em até 30 dias
- Apresentar defesa prévia
- Solicitar recurso em até 30 dias após a decisão
- Converter multa em advertência por escrito (primeira infração leve ou média)

## Dicas Importantes

1. **Mantenha-se informado:** Consulte regularmente sua pontuação no site do DETRAN
2. **Respeite as leis:** A melhor forma de evitar pontos é respeitar as normas de trânsito
3. **Curso de reciclagem:** Se necessário, faça o curso para reduzir pontos ou recuperar a CNH`
      },
      {
        id: "legislacao-3",
        title: "Novas Leis de Trânsito 2025/2026",
        duration: "45 min",
        questions: [
          {
            id: "legislacao-3-q1",
            question: "Qual o número mínimo de aulas práticas obrigatórias segundo as novas leis?",
            options: ["5 aulas", "10 aulas", "2 aulas", "20 aulas"],
            correctIndex: 2,
          },
          {
            id: "legislacao-3-q2",
            question: "O que substituiu a prova de baliza no exame prático?",
            options: ["Nada, ainda existe", "Estacionamento em Via Pública e Domínio do Veículo", "Apenas estacionamento", "Apenas domínio do veículo"],
            correctIndex: 1,
          },
          {
            id: "legislacao-3-q3",
            question: "É permitido usar carro próprio no exame prático?",
            options: ["Não, apenas carro da autoescola", "Sim, com instrutor credenciado", "Sim, sem instrutor", "Apenas em alguns estados"],
            correctIndex: 1,
          },
          {
            id: "legislacao-3-q4",
            question: "Qual é a principal mudança na avaliação do aluno?",
            options: ["Apenas horas cumpridas", "Competências adquiridas avaliadas pelo instrutor", "Apenas prova teórica", "Apenas prova prática"],
            correctIndex: 1,
          },
        ],
        content: `# Novas Leis de Trânsito 2025/2026

## Introdução

As novas leis de trânsito implementadas em 2025/2026 trouxeram mudanças significativas no processo de habilitação, focando em maior flexibilidade, segurança e avaliação mais precisa das competências do futuro condutor.

## Principais Mudanças

### 1. Redução de Aulas Práticas Obrigatórias

**Antes:** 20 aulas práticas obrigatórias

**Agora:** Apenas **2 aulas práticas obrigatórias** são exigidas por lei.

**Motivo:** A nova legislação reconhece que a qualidade da instrução e a avaliação de competências são mais importantes que a quantidade de horas.

**Recomendação:** Embora apenas 2 aulas sejam obrigatórias, é **altamente recomendado** fazer pelo menos **3 aulas extras de aperfeiçoamento** para garantir maior segurança e aumentar as chances de aprovação no exame prático.

**Estatísticas:**
- Alunos com apenas 2 aulas: ~40% de aprovação
- Alunos com 5 aulas (2 obrigatórias + 3 extras): ~90% de aprovação

### 2. Fim da Obrigatoriedade de CFC Físico

**Antes:** Era obrigatório fazer aulas em uma autoescola física credenciada.

**Agora:** 
- Não é mais obrigatório frequentar um CFC (Centro de Formação de Condutores) físico
- Alunos podem usar plataformas digitais para aulas teóricas
- Aulas práticas podem ser feitas com instrutores credenciados independentes
- Maior flexibilidade na escolha do método de aprendizado

**Benefícios:**
- Redução de custos
- Maior acessibilidade
- Flexibilidade de horários
- Personalização do aprendizado

### 3. Uso de Carro Próprio Permitido

**Antes:** Apenas veículos da autoescola podiam ser usados no exame prático.

**Agora:** 
- É permitido usar **carro próprio** no exame prático
- **Requisito:** Deve ter um **instrutor credenciado** acompanhando
- O veículo deve estar em perfeitas condições e devidamente documentado
- Deve ter duplo comando ou sistema equivalente de segurança

**Vantagens:**
- Familiaridade com o veículo aumenta confiança
- Redução de custos
- Maior conforto durante o exame

**Cuidados:**
- Verificar se o instrutor é credenciado
- Garantir que o veículo está em condições adequadas
- Confirmar documentação em dia

### 4. Fim da Reprovação na Baliza

**Antão:** A prova de baliza era eliminatória. Um erro na baliza significava reprovação imediata.

**Agora:** 
- A prova de baliza **não existe mais** como teste separado
- Substituída por avaliação de **"Estacionamento em Via Pública"**
- Foco em situações reais de trânsito
- Avaliação mais prática e contextualizada

**Novas Competências Avaliadas:**

#### Estacionamento em Via Pública
- Estacionamento paralelo em rua
- Estacionamento perpendicular
- Estacionamento em diagonal
- Manobras em situações reais de trânsito

#### Domínio do Veículo
- Controle de embreagem e freio
- Uso adequado de marchas
- Coordenação de pedais
- Controle de velocidade

**Benefícios:**
- Avaliação mais realista
- Menos estresse para o aluno
- Foco em habilidades práticas do dia a dia
- Redução de reprovações por nervosismo em manobra isolada

### 5. Reteste Gratuito

**Antes:** Cada tentativa de exame prático tinha custo adicional.

**Agora:** 
- **Primeiro reteste é gratuito** se o aluno reprovar
- Incentiva tentativas sem pressão financeira
- Reduz ansiedade do aluno

**Condições:**
- Aplicável apenas ao primeiro reteste
- Deve ser agendado dentro de 30 dias da reprovação
- Apenas para exame prático

### 6. Carro Automático Liberado

**Antes:** Habilitação em carro automático tinha restrições.

**Agora:** 
- **Carro automático totalmente liberado** para todas as categorias
- Não há mais restrições para dirigir carros manuais após habilitação em automático
- Opção válida para todas as categorias (A, B, C, D, E)

**Observação:** 
- Se você tirar habilitação em carro automático, pode dirigir apenas automáticos
- Se tirar em carro manual, pode dirigir ambos (manual e automático)
- Recomenda-se tirar em manual para ter mais opções

### 7. Avaliação por Competências

**Mudança Fundamental:** O progresso não é mais medido apenas por "horas cumpridas", mas sim por **"Competências Adquiridas"** avaliadas pelo instrutor.

**Competências Avaliadas:**

1. **Domínio da Embreagem/Freio**
   - Controle suave de embreagem
   - Uso adequado do freio
   - Coordenação entre pedais

2. **Conversões e Setas**
   - Sinalização adequada
   - Conversões seguras
   - Uso correto de setas

3. **Estacionamento em Via Pública**
   - Estacionamento paralelo
   - Estacionamento perpendicular
   - Manobras em espaços reduzidos

4. **Circulação e Preferenciais**
   - Respeito a preferenciais
   - Circulação adequada
   - Compreensão de regras de trânsito

5. **Comportamento Defensivo**
   - Antecipação de situações
   - Respeito a outros usuários
   - Direção segura e responsável

**Sistema de Avaliação:**
- Cada competência recebe uma **nota de 0 a 100**
- Status: **WEAK** (< 50%), **GOOD** (50-89%), **EXCELLENT** (≥ 90%)
- O instrutor avalia após cada aula
- O aluno pode acompanhar seu progresso em tempo real

**Vantagens:**
- Feedback mais preciso
- Identificação de pontos fracos
- Foco em melhorias específicas
- Avaliação contínua e não apenas no exame final

## Processo de Habilitação Atualizado

### Etapa 1: Aulas Teóricas
- Podem ser feitas online ou presencialmente
- Conteúdo atualizado com novas leis
- Exame teórico mantido

### Etapa 2: Aulas Práticas
- **Mínimo obrigatório:** 2 aulas
- **Recomendado:** 5 aulas (2 obrigatórias + 3 extras)
- Avaliação contínua de competências
- Feedback do instrutor após cada aula

### Etapa 3: Exame Prático
- Foco em situações reais de trânsito
- Avaliação de competências práticas
- Sem prova isolada de baliza
- Reteste gratuito na primeira tentativa

## Dicas para Aprovação

### 1. Faça Aulas Extras
- Não se limite ao mínimo obrigatório
- 3 aulas extras aumentam significativamente suas chances
- Pratique especialmente suas competências mais fracas

### 2. Acompanhe Seu Progresso
- Monitore suas competências regularmente
- Identifique áreas que precisam de melhoria
- Agende treinos focados em competências fracas

### 3. Use Carro Próprio (se possível)
- Familiaridade aumenta confiança
- Reduz ansiedade no exame
- Economia de custos

### 4. Pratique Situações Reais
- Foque em estacionamento em via pública
- Pratique circulação em trânsito real
- Desenvolva comportamento defensivo

### 5. Mantenha Calma
- Reteste gratuito reduz pressão
- Foque em aprender, não apenas passar
- Confie no processo de avaliação contínua

## Impacto das Mudanças

### Para Alunos
- ✅ Redução de custos
- ✅ Maior flexibilidade
- ✅ Avaliação mais justa
- ✅ Menos pressão no exame
- ✅ Feedback contínuo

### Para Instrutores
- ✅ Maior responsabilidade na avaliação
- ✅ Foco em qualidade sobre quantidade
- ✅ Relacionamento mais próximo com aluno
- ✅ Avaliação mais precisa

### Para o Trânsito
- ✅ Condutores melhor preparados
- ✅ Foco em competências práticas
- ✅ Redução de acidentes
- ✅ Melhor formação de condutores

## Conclusão

As novas leis de trânsito 2025/2026 representam uma modernização importante do processo de habilitação, focando em qualidade, flexibilidade e avaliação precisa de competências. Embora o mínimo obrigatório seja de apenas 2 aulas, é altamente recomendado fazer aulas extras para garantir segurança e aumentar as chances de aprovação.

O sistema de avaliação por competências permite um acompanhamento mais preciso do progresso e identifica áreas que precisam de melhoria, resultando em condutores melhor preparados e mais seguros no trânsito.`
      },
      {
        id: "legislacao-4",
        title: "Sinalização Vertical e Horizontal",
        duration: "40 min",
        questions: [
          {
            id: "legislacao-3-q1",
            question: "Qual cor caracteriza as placas de advertência?",
            options: ["Branca com borda vermelha", "Amarela com borda preta", "Azul", "Verde"],
            correctIndex: 1,
          },
          {
            id: "legislacao-3-q2",
            question: "O que indica uma linha contínua no pavimento?",
            options: ["Permite ultrapassagem", "Não pode ser ultrapassada", "Área de estacionamento", "Faixa de pedestres"],
            correctIndex: 1,
          },
          {
            id: "legislacao-3-q3",
            question: "Qual sinalização tem maior prioridade na hierarquia?",
            options: ["Sinalização vertical", "Sinalização horizontal", "Sinalização do agente de trânsito", "Sinalização semafórica"],
            correctIndex: 2,
          },
        ],
        content: `# Sinalização Vertical e Horizontal

## Importância da Sinalização

A sinalização de trânsito é fundamental para garantir a segurança e organização do tráfego. Ela orienta condutores e pedestres sobre regras, perigos e direções.

## Sinalização Vertical

São placas fixadas em postes ou estruturas ao lado da via.

### Placas de Regulamentação
**Cor:** Branca com borda vermelha

**Função:** Estabelecem obrigações, proibições ou restrições.

**Exemplos:**
- **PARE:** Obriga parada obrigatória
- **DÊ A PREFERÊNCIA:** Obriga ceder passagem
- **PROIBIDO ESTACIONAR:** Proíbe estacionamento
- **VELOCIDADE MÁXIMA:** Limita velocidade
- **PROIBIDO VIRAR À DIREITA:** Proíbe manobra específica

### Placas de Advertência
**Cor:** Amarela com borda preta

**Função:** Alertam sobre condições perigosas ou situações especiais.

**Exemplos:**
- **CURVA PERIGOSA:** Adverte sobre curva à frente
- **ATENÇÃO PEDESTRES:** Alerta sobre travessia de pedestres
- **OBRA NA PISTA:** Adverte sobre obras
- **ANIMAIS NA PISTA:** Alerta sobre possível presença de animais

### Placas de Indicação
**Cor:** Azul, verde ou branca

**Função:** Fornecem informações úteis sobre localização, direções e serviços.

**Exemplos:**
- **HOSPITAL:** Indica localização de hospital
- **POSTO DE COMBUSTÍVEL:** Indica posto próximo
- **SENTIDO ÚNICO:** Indica direção da via
- **CIDADE:** Indica entrada em cidade

### Placas Educativas
**Cor:** Branca com texto preto

**Função:** Educam e orientam sobre comportamento adequado.

**Exemplos:**
- **USE O CINTO DE SEGURANÇA**
- **RESPEITE O LIMITE DE VELOCIDADE**
- **NÃO USE CELULAR AO DIRIGIR**

## Sinalização Horizontal

São marcas pintadas no pavimento da via.

### Faixas de Separação
- **Linha contínua:** Não pode ser ultrapassada
- **Linha tracejada:** Permite ultrapassagem quando seguro
- **Linha dupla:** Uma contínua e uma tracejada - só pode ultrapassar pelo lado tracejado

### Faixas de Tráfego
- **Faixas brancas:** Separam fluxos no mesmo sentido
- **Faixas amarelas:** Separam fluxos em sentidos opostos

### Faixa de Pedestres
- **Zebrada:** Indica travessia de pedestres
- Obrigatório dar preferência ao pedestre na faixa

### Outras Marcações
- **Setas direcionais:** Indicam direções permitidas
- **Parada de ônibus:** Área reservada para transporte público
- **Box de retenção:** Área para motocicletas nos semáforos

## Sinais de Trânsito

### Semáforo
- **Vermelho:** Parada obrigatória
- **Amarelo:** Atenção, prepare-se para parar
- **Verde:** Siga com segurança

### Sinalização de Obras
- **Cones:** Delimitam área de obra
- **Cavaletes:** Alertam sobre obstáculos
- **Sinalizadores:** Indicam desvios

## Hierarquia da Sinalização

1. **Sinalização do agente de trânsito** (maior prioridade)
2. **Sinalização semafórica**
3. **Sinalização vertical**
4. **Sinalização horizontal**

## Regras Importantes

1. **Respeite sempre a sinalização:** Mesmo que pareça desnecessária
2. **Observe com antecedência:** Leia as placas antes de chegar nelas
3. **Em caso de conflito:** Siga a sinalização mais restritiva
4. **Manutenção:** Placas danificadas ou ilegíveis devem ser reportadas ao órgão responsável

## Dicas para o Exame

- Memorize as cores e formatos das placas
- Entenda o significado de cada tipo de sinalização
- Pratique identificação rápida de placas
- Preste atenção nas marcações horizontais durante a direção`
      }
    ]
  },
  {
    id: "direcao-defensiva",
    title: "Direção Defensiva",
    icon: "Shield",
    color: "#3b82f6", // Azul
    lessons: [
      {
        id: "direcao-1",
        title: "Os 5 Elementos da Direção Defensiva",
        duration: "55 min",
        questions: [
          {
            id: "direcao-1-q1",
            question: "Quais são os 5 elementos da direção defensiva?",
            options: ["Atenção, Velocidade, Freio, Farol, Buzina", "Conhecimento, Atenção, Previsão, Decisão, Habilidade", "CTB, Multa, Pontos, CNH, DETRAN", "Pneu, Motor, Freio, Farol, Cinto"],
            correctIndex: 1,
          },
          {
            id: "direcao-1-q2",
            question: "O que significa 'Previsão' na direção defensiva?",
            options: ["Antecipar situações de risco e preparar-se", "Dirigir em velocidade constante", "Usar sempre o cinto de segurança", "Respeitar a sinalização"],
            correctIndex: 0,
          },
          {
            id: "direcao-1-q3",
            question: "Qual elemento fornece a base teórica para a direção defensiva?",
            options: ["Atenção", "Previsão", "Conhecimento", "Habilidade"],
            correctIndex: 2,
          },
        ],
        content: `# Os 5 Elementos da Direção Defensiva

## O que é Direção Defensiva?

Direção Defensiva é a forma de dirigir que permite ao condutor reconhecer antecipadamente situações de perigo e prever o que pode acontecer com ele, com seus passageiros, com o veículo e com os outros usuários da via.

## Os 5 Elementos Fundamentais

### 1. Conhecimento
**Definição:** Ter conhecimento sobre as leis de trânsito, funcionamento do veículo e técnicas de direção.

**O que inclui:**
- Conhecimento do Código de Trânsito Brasileiro (CTB)
- Funcionamento básico do veículo
- Técnicas de direção segura
- Reconhecimento de situações de risco
- Sinalização de trânsito

**Importância:** O conhecimento é a base para todas as outras habilidades. Sem ele, não é possível praticar direção defensiva adequadamente.

### 2. Atenção
**Definição:** Manter atenção constante ao trânsito, observando tudo ao redor do veículo.

**O que inclui:**
- Observar 360 graus ao redor do veículo
- Verificar retrovisores constantemente
- Observar comportamento de outros condutores
- Prestar atenção a pedestres e ciclistas
- Estar alerta a mudanças nas condições da via

**Técnicas:**
- **Varredura visual:** Olhar constantemente em todas as direções
- **Olhar distante:** Verificar o que está à frente com antecedência
- **Pontos cegos:** Sempre verificar antes de mudar de faixa

### 3. Previsão
**Definição:** Antecipar situações de risco e preparar-se para elas.

**O que inclui:**
- Prever ações de outros condutores
- Antecipar mudanças nas condições da via
- Preparar-se para situações inesperadas
- Considerar possíveis erros de outros usuários
- Planejar manobras com antecedência

**Exemplos:**
- Reduzir velocidade ao ver pedestres próximos à via
- Manter distância segura do veículo à frente
- Preparar-se para frear ao ver sinal amarelo

### 4. Decisão
**Definição:** Tomar decisões rápidas e corretas em situações de risco.

**O que inclui:**
- Escolher a melhor ação em cada situação
- Decidir rapidamente quando necessário
- Avaliar riscos e benefícios
- Escolher entre diferentes opções de ação
- Manter a calma sob pressão

**Processo de Decisão:**
1. Identificar o problema
2. Avaliar as opções disponíveis
3. Escolher a melhor ação
4. Executar a decisão
5. Avaliar o resultado

### 5. Habilidade
**Definição:** Ter capacidade técnica para executar as manobras necessárias.

**O que inclui:**
- Controle preciso do veículo
- Execução correta de manobras
- Domínio de técnicas de direção
- Capacidade de reagir rapidamente
- Coordenação motora adequada

**Desenvolvimento:**
- Prática constante
- Treinamento adequado
- Manutenção das habilidades
- Atualização de conhecimentos

## Integração dos Elementos

Os 5 elementos trabalham juntos de forma integrada:

1. **Conhecimento** fornece a base teórica
2. **Atenção** permite observar o ambiente
3. **Previsão** antecipa situações de risco
4. **Decisão** escolhe a melhor ação
5. **Habilidade** executa a ação escolhida

## Benefícios da Direção Defensiva

- **Redução de acidentes:** Previne a maioria dos acidentes de trânsito
- **Economia:** Reduz consumo de combustível e desgaste do veículo
- **Segurança:** Protege você, seus passageiros e outros usuários da via
- **Tranquilidade:** Reduz estresse e ansiedade ao dirigir
- **Responsabilidade:** Demonstra respeito pela vida e pelo trânsito

## Aplicação Prática

### Antes de Dirigir
- Verificar condições do veículo
- Ajustar assento e retrovisores
- Usar cinto de segurança
- Verificar documentação

### Durante a Direção
- Manter atenção constante
- Observar sinalização
- Respeitar limites de velocidade
- Manter distância segura
- Ser cortês com outros condutores

### Em Situações de Risco
- Manter a calma
- Avaliar a situação rapidamente
- Tomar decisão adequada
- Executar manobra com habilidade
- Verificar resultado da ação

## Conclusão

A direção defensiva não é apenas uma técnica, mas uma filosofia de direção que prioriza a segurança acima de tudo. Dominar os 5 elementos é essencial para ser um condutor seguro e responsável.`
      },
      {
        id: "direcao-2",
        title: "Condições Adversas",
        duration: "45 min",
        questions: [
          {
            id: "direcao-2-q1",
            question: "Em neblina, qual tipo de farol deve ser usado?",
            options: ["Faróis altos", "Faróis baixos", "Faróis de neblina apenas", "Nenhum farol"],
            correctIndex: 1,
          },
          {
            id: "direcao-2-q2",
            question: "Qual condição adversa pode causar aquaplanagem?",
            options: ["Vento forte", "Chuva", "Neblina", "Granizo"],
            correctIndex: 1,
          },
          {
            id: "direcao-2-q3",
            question: "O que NÃO deve ser feito em pista escorregadia?",
            options: ["Reduzir velocidade", "Evitar freadas bruscas", "Acelerar para sair rápido", "Aumentar distância de segurança"],
            correctIndex: 2,
          },
        ],
        content: `# Condições Adversas

## O que são Condições Adversas?

Condições adversas são situações que dificultam a direção e aumentam os riscos de acidentes. Elas podem ser relacionadas ao tempo, à via, ao veículo ou ao condutor.

## Tipos de Condições Adversas

### 1. Condições Adversas de Tempo

#### Chuva
**Riscos:**
- Redução da visibilidade
- Pista escorregadia
- Aquaplanagem (hidroplanagem)
- Maior distância de frenagem

**Precauções:**
- Reduzir velocidade
- Aumentar distância do veículo à frente
- Ligar faróis baixos
- Evitar freadas bruscas
- Verificar funcionamento dos limpadores de para-brisa

#### Neblina ou Névoa
**Riscos:**
- Visibilidade muito reduzida
- Dificuldade em ver outros veículos
- Dificuldade em ver a sinalização

**Precauções:**
- Reduzir velocidade significativamente
- Usar faróis baixos (nunca faróis altos)
- Usar faróis de neblina se disponível
- Aumentar distância de segurança
- Parar em local seguro se necessário

#### Vento Forte
**Riscos:**
- Desvio da trajetória do veículo
- Dificuldade de controle
- Objetos voando na via

**Precauções:**
- Reduzir velocidade
- Segurar o volante com firmeza
- Manter distância de veículos grandes
- Evitar ultrapassagens

#### Granizo
**Riscos:**
- Redução de visibilidade
- Pista escorregadia
- Danos ao veículo

**Precauções:**
- Parar em local seguro se possível
- Reduzir velocidade
- Ligar faróis
- Manter distância

### 2. Condições Adversas da Via

#### Pista Escorregadia
**Causas:**
- Óleo na pista
- Areia ou terra
- Folhas molhadas
- Pista molhada

**Precauções:**
- Reduzir velocidade
- Evitar freadas bruscas
- Evitar mudanças bruscas de direção
- Aumentar distância de segurança

#### Buracos e Irregularidades
**Riscos:**
- Danos ao veículo
- Perda de controle
- Desgaste dos pneus

**Precauções:**
- Reduzir velocidade
- Observar a pista com antecedência
- Desviar com cuidado se seguro
- Manter pneus em bom estado

#### Obras na Via
**Riscos:**
- Redução de faixas
- Mudanças de trajetória
- Presença de trabalhadores
- Sinalização temporária

**Precauções:**
- Reduzir velocidade
- Observar sinalização
- Respeitar limites de velocidade
- Ter atenção redobrada

#### Curvas Perigosas
**Riscos:**
- Redução de visibilidade
- Força centrífuga
- Perda de controle

**Precauções:**
- Reduzir velocidade antes da curva
- Não frear durante a curva
- Manter velocidade constante
- Observar sinalização

### 3. Condições Adversas do Veículo

#### Pneus em Mau Estado
**Riscos:**
- Perda de aderência
- Maior distância de frenagem
- Possibilidade de estouro

**Precauções:**
- Verificar regularmente
- Manter calibragem adequada
- Trocar quando necessário
- Verificar profundidade do sulco

#### Freios Defeituosos
**Riscos:**
- Falha na frenagem
- Maior distância de parada
- Perda de controle

**Precauções:**
- Manutenção preventiva
- Testar freios regularmente
- Verificar fluido de freio
- Não dirigir com freios defeituosos

#### Iluminação Deficiente
**Riscos:**
- Redução de visibilidade
- Dificuldade em ser visto
- Acidentes noturnos

**Precauções:**
- Verificar faróis regularmente
- Manter lâmpadas funcionando
- Usar faróis adequadamente
- Limpar faróis quando sujos

### 4. Condições Adversas do Condutor

#### Cansaço ou Sono
**Riscos:**
- Redução de atenção
- Tempo de reação aumentado
- Possibilidade de adormecer

**Precauções:**
- Descansar antes de dirigir
- Parar para descansar se necessário
- Não dirigir após muitas horas
- Reconhecer sinais de cansaço

#### Uso de Álcool ou Drogas
**Riscos:**
- Redução de capacidade
- Tempo de reação aumentado
- Perda de julgamento
- Multa e suspensão da CNH

**Precauções:**
- Nunca dirigir após consumir álcool
- Não usar drogas antes de dirigir
- Usar transporte alternativo
- Ser responsável

#### Distrações
**Riscos:**
- Redução de atenção
- Não observar perigos
- Acidentes evitáveis

**Precauções:**
- Não usar celular
- Não comer enquanto dirige
- Não se distrair com passageiros
- Manter foco na direção

## Regra Geral para Condições Adversas

Quando encontrar condições adversas:
1. **Reduza a velocidade**
2. **Aumente a distância de segurança**
3. **Aumente a atenção**
4. **Use os equipamentos adequados**
5. **Se necessário, pare em local seguro**

## Dicas Importantes

- **Prevenção:** Verifique condições antes de viajar
- **Informação:** Consulte previsão do tempo
- **Manutenção:** Mantenha veículo em bom estado
- **Responsabilidade:** Não dirija em condições inadequadas
- **Segurança:** Priorize sempre a segurança`
      },
      {
        id: "direcao-3",
        title: "Regra dos Dois Segundos",
        duration: "30 min",
        questions: [
          {
            id: "direcao-3-q1",
            question: "Para que serve a regra dos dois segundos?",
            options: ["Calcular velocidade máxima", "Manter distância segura do veículo à frente", "Calcular consumo de combustível", "Medir tempo de viagem"],
            correctIndex: 1,
          },
          {
            id: "direcao-3-q2",
            question: "Em chuva, quantos segundos de distância são recomendados?",
            options: ["2 segundos", "3 segundos", "4 segundos", "6 segundos"],
            correctIndex: 2,
          },
          {
            id: "direcao-3-q3",
            question: "Por que dois segundos são recomendados?",
            options: ["É o tempo médio de reação do condutor", "É a distância de frenagem mínima", "Combina tempo de reação e margem de segurança", "É uma convenção internacional"],
            correctIndex: 2,
          },
        ],
        content: `# Regra dos Dois Segundos

## O que é a Regra dos Dois Segundos?

A Regra dos Dois Segundos é uma técnica simples e eficaz para manter uma distância segura do veículo à frente, ajudando a prevenir colisões traseiras.

## Como Funciona?

A regra estabelece que você deve manter uma distância equivalente a pelo menos 2 segundos de viagem do veículo à frente.

## Como Calcular?

### Método Prático

1. **Escolha um ponto de referência fixo** na via (placa, poste, árvore, etc.)
2. **Quando o veículo à frente passar pelo ponto**, comece a contar: "um mil e um, um mil e dois"
3. **Se você passar pelo mesmo ponto antes de terminar a contagem**, está muito próximo
4. **Se passar após terminar a contagem**, está em distância segura

### Exemplo Visual

\`\`\`
Veículo à frente passa pela placa → Você começa a contar
"um mil e um" (1 segundo)
"um mil e dois" (2 segundos)
Você passa pela placa → Distância segura!
\`\`\`

## Por que Dois Segundos?

- **Tempo de reação:** Leva cerca de 1 segundo para perceber um perigo e começar a reagir
- **Tempo de frenagem:** Leva tempo para o veículo parar completamente
- **Margem de segurança:** O segundo segundo oferece uma margem de segurança

## Quando Aumentar a Distância?

A distância deve ser aumentada em situações como:

### Condições Adversas
- **Chuva:** Aumentar para 4 segundos
- **Neblina:** Aumentar para 4-6 segundos
- **Pista molhada:** Aumentar para 4 segundos
- **Neve ou gelo:** Aumentar para 6-8 segundos

### Velocidade Alta
- Em velocidades acima de 80 km/h, considere aumentar para 3 segundos

### Veículo Carregado
- Quando o veículo está carregado, aumenta a distância de frenagem

### Condições do Veículo
- Freios em mau estado
- Pneus desgastados
- Carga pesada

## Distância Mínima por Velocidade

Embora a regra dos 2 segundos seja universal, aqui estão distâncias aproximadas:

- **30 km/h:** ~17 metros
- **50 km/h:** ~28 metros
- **60 km/h:** ~33 metros
- **80 km/h:** ~44 metros
- **100 km/h:** ~56 metros
- **120 km/h:** ~67 metros

**Lembre-se:** Essas são distâncias mínimas. Em condições adversas, aumente significativamente.

## Benefícios da Regra

### Segurança
- Previne colisões traseiras
- Dá tempo para reagir a imprevistos
- Reduz risco de acidentes em cadeia

### Conforto
- Reduz necessidade de frear bruscamente
- Permite direção mais suave
- Reduz estresse

### Economia
- Reduz consumo de combustível
- Reduz desgaste de freios e pneus
- Evita acidentes e custos associados

## Erros Comuns

### ❌ Seguir Muito Próximo
- Não dá tempo de reação
- Aumenta risco de colisão
- Estressa outros condutores

### ❌ Confiar Apenas na Visão
- Distância visual pode enganar
- Use a regra dos 2 segundos sempre

### ❌ Ignorar Condições Adversas
- Em chuva, a distância deve ser maior
- Não mantenha apenas 2 segundos em todas as situações

## Aplicação Prática

### Em Trânsito Normal
- Mantenha 2 segundos de distância
- Conte regularmente para verificar
- Ajuste conforme necessário

### Em Trânsito Intenso
- Pode ser difícil manter 2 segundos
- Mantenha o máximo possível
- Esteja preparado para frear

### Em Estradas
- Mais fácil manter distância adequada
- Use a regra constantemente
- Aumente em condições adversas

## Dicas para o Exame Prático

- **Demonstre conhecimento:** Mencione a regra se perguntado
- **Pratique:** Use a regra durante as aulas práticas
- **Observe:** Veja se o examinador verifica sua distância
- **Seja consistente:** Mantenha distância adequada sempre

## Conclusão

A Regra dos Dois Segundos é uma ferramenta simples mas poderosa para manter a segurança no trânsito. Pratique-a sempre e ajuste conforme as condições. Sua segurança e a dos outros dependem disso!`
      }
    ]
  },
  {
    id: "primeiros-socorros",
    title: "Primeiros Socorros",
    icon: "Heart",
    color: "#ef4444", // Vermelho
    lessons: [
      {
        id: "socorros-1",
        title: "Sinalização do Local",
        duration: "35 min",
        questions: [
          {
            id: "socorros-1-q1",
            question: "Qual a distância mínima para o triângulo em rodovia?",
            options: ["30 metros", "50 metros", "60 metros", "100 metros"],
            correctIndex: 2,
          },
          {
            id: "socorros-1-q2",
            question: "Qual equipamento é obrigatório para sinalização em acidentes?",
            options: ["Colete refletivo", "Triângulo de sinalização", "Lanterna", "Fita adesiva"],
            correctIndex: 1,
          },
          {
            id: "socorros-1-q3",
            question: "Em via urbana, qual a distância do triângulo ao veículo?",
            options: ["15 metros", "30 metros", "45 metros", "60 metros"],
            correctIndex: 1,
          },
        ],
        content: `# Sinalização do Local do Acidente

## Importância da Sinalização

A sinalização adequada do local de um acidente é fundamental para:
- Prevenir novos acidentes
- Proteger vítimas e socorristas
- Facilitar a chegada dos socorros
- Manter o tráfego organizado

## Sequência de Ações

### 1. Parar em Local Seguro
- Pare o veículo em local seguro, fora da pista
- Desligue o motor
- Acione o freio de mão
- Mantenha as luzes de emergência ligadas

### 2. Proteger o Local
**Objetivo:** Evitar que outros veículos causem novos acidentes.

**Ações:**
- Coloque o triângulo de sinalização a pelo menos 30 metros do veículo
- Em rodovias, aumente para 60 metros
- Use galhos de árvore ou outros objetos se não tiver triângulo
- Mantenha-se visível usando colete refletivo se disponível

### 3. Sinalização com Triângulo

#### Posicionamento
- **Via urbana:** 30 metros antes do acidente
- **Rodovia:** 60 metros antes do acidente
- **Curvas ou lombadas:** Antes da curva ou lombada
- **À noite:** Use também lanternas ou faróis

#### Como Posicionar
1. Caminhe pela lateral da via (nunca pelo meio)
2. Coloque o triângulo visível para quem vem atrás
3. Volte caminhando pela lateral
4. Nunca dê as costas para o tráfego

### 4. Iluminação Adequada

#### Durante o Dia
- Triângulo de sinalização
- Pisca-alerta do veículo
- Faróis baixos ligados

#### Durante a Noite
- Triângulo de sinalização
- Pisca-alerta
- Faróis baixos e altos alternados
- Lanternas se disponíveis
- Coletes refletivos

### 5. Sinalização com Veículos

#### Posicionamento do Veículo
- **Paralelo à via:** Se possível, pare paralelo à pista
- **Fora da pista:** Sempre fora da área de tráfego
- **Visibilidade:** Posicione onde seja bem visível

#### Uso de Luzes
- **Pisca-alerta:** Sempre ligado
- **Faróis:** Mantenha ligados
- **Faróis de neblina:** Use se disponível e necessário

## Distâncias de Segurança

### Em Via Urbana
- Triângulo: 30 metros
- Distância mínima para parar: 50 metros

### Em Rodovia
- Triângulo: 60 metros
- Distância mínima para parar: 100 metros

### Em Curvas
- Coloque o triângulo ANTES da curva
- Aumente a distância se necessário
- Considere visibilidade reduzida

## Materiais de Sinalização

### Obrigatórios
- **Triângulo de sinalização:** Obrigatório em todos os veículos
- **Pisca-alerta:** Equipamento obrigatório

### Recomendados
- **Colete refletivo:** Recomendado para uso noturno
- **Lanternas:** Úteis em situações de baixa visibilidade
- **Fitas refletivas:** Podem ser usadas como alternativa

## Sinalização de Múltiplos Veículos

Se houver múltiplos veículos envolvidos:
- Sinalize cada veículo
- Coloque triângulos em ambos os lados se necessário
- Mantenha distância entre os veículos sinalizados

## Cuidados Importantes

### ⚠️ Nunca Faça
- Não pare no meio da pista
- Não sinalize apenas com o braço
- Não confie apenas no pisca-alerta
- Não se exponha desnecessariamente ao tráfego

### ✅ Sempre Faça
- Pare em local seguro
- Use triângulo de sinalização
- Mantenha distância adequada
- Seja visível para outros condutores

## Situações Especiais

### Em Túneis
- Sinalize antes da entrada do túnel
- Use todas as luzes disponíveis
- Seja extremamente cuidadoso

### Em Pontes
- Sinalize adequadamente
- Considere vento forte
- Mantenha distância segura

### Em Obras
- Respeite sinalização de obras
- Adicione sua própria sinalização se necessário
- Coordene com trabalhadores se presente

## Legislação

### Artigo 178 do CTB
Estabelece a obrigatoriedade de sinalização adequada em caso de acidente ou pane.

### Penalidades
- Multa por não sinalizar adequadamente
- Responsabilidade em caso de novos acidentes
- Possível responsabilidade criminal

## Dicas para o Exame

- **Conheça as distâncias:** 30m urbana, 60m rodovia
- **Demonstre conhecimento:** Mencione o triângulo
- **Seja específico:** Saiba quando aumentar distâncias
- **Pratique:** Entenda o posicionamento correto

## Conclusão

A sinalização adequada do local de acidente é uma responsabilidade legal e moral. Ela protege vítimas, socorristas e outros usuários da via. Sempre sinalize adequadamente!`
      },
      {
        id: "socorros-2",
        title: "Verificação dos Sinais Vitais",
        duration: "40 min",
        questions: [
          {
            id: "socorros-2-q1",
            question: "O que significa a sequência ABC em primeiros socorros?",
            options: ["Automóvel, Buzina, Cinto", "Airway, Breathing, Circulation", "Alerta, Bombeiros, Chama", "Atendimento, Básico, Completo"],
            correctIndex: 1,
          },
          {
            id: "socorros-2-q2",
            question: "Qual número deve ser ligado para socorro médico em emergências?",
            options: ["190", "192", "193", "911"],
            correctIndex: 1,
          },
          {
            id: "socorros-2-q3",
            question: "Onde verificar o pulso carotídeo?",
            options: ["No punho", "No pescoço", "No tornozelo", "No braço"],
            correctIndex: 1,
          },
        ],
        content: `# Verificação dos Sinais Vitais

## O que são Sinais Vitais?

Sinais vitais são indicadores básicos das funções essenciais do corpo humano. Em situações de emergência, sua verificação ajuda a avaliar o estado da vítima e determinar a urgência do atendimento.

## Os 4 Sinais Vitais Principais

### 1. Consciência
**O que verificar:** Se a vítima está consciente ou inconsciente.

**Como verificar:**
- Fale com a vítima: "Você está bem? Pode me ouvir?"
- Toque levemente nos ombros
- Observe se há resposta verbal ou movimento
- Verifique se os olhos estão abertos

**Classificação:**
- **Consciente:** Responde a estímulos
- **Inconsciente:** Não responde a estímulos
- **Semi-consciente:** Responde parcialmente

**Importância:** Vítimas inconscientes precisam de atendimento imediato.

### 2. Respiração
**O que verificar:** Se a vítima está respirando normalmente.

**Como verificar:**
- Observe o movimento do peito
- Coloque o ouvido próximo ao nariz/boca
- Sinta o ar saindo
- Conte as respirações por minuto (normal: 12-20)

**Sinais de Problema:**
- Respiração muito rápida (>20/min)
- Respiração muito lenta (<12/min)
- Respiração irregular
- Ausência de respiração

**Importância:** Sem respiração, a vítima pode morrer em minutos.

### 3. Pulso
**O que verificar:** Batimentos cardíacos da vítima.

**Como verificar:**
- Coloque dois dedos (não o polegar) no pulso
- Localize na artéria radial (pulso) ou carótida (pescoço)
- Conte os batimentos por 15 segundos e multiplique por 4
- Normal: 60-100 batimentos por minuto

**Locais para Verificar:**
- **Pulso radial:** No punho, lado do polegar
- **Pulso carotídeo:** No pescoço, ao lado da traqueia

**Sinais de Problema:**
- Muito rápido (>100/min) - taquicardia
- Muito lento (<60/min) - bradicardia
- Irregular
- Ausente

**Importância:** Indica função cardíaca e circulação sanguínea.

### 4. Temperatura Corporal
**O que verificar:** Temperatura do corpo da vítima.

**Como verificar:**
- Toque na testa ou pescoço
- Observe se está quente ou frio
- Verifique se há suor excessivo
- Normal: aproximadamente 36-37°C

**Sinais de Problema:**
- Muito quente (febre)
- Muito frio (hipotermia)
- Suor excessivo
- Pele pálida

**Importância:** Indica estado geral de saúde e possível infecção ou choque.

## Sequência de Verificação (ABC)

### A - Airway (Via Aérea)
**Verificar:** Se a via aérea está livre.

**Como:**
- Observe se há objetos na boca
- Verifique se a língua não está obstruindo
- Incline a cabeça levemente para trás se necessário
- **NÃO mova se houver suspeita de lesão na coluna**

### B - Breathing (Respiração)
**Verificar:** Se a vítima está respirando.

**Como:**
- Observe movimento do peito
- Sinta o ar
- Ouça sons respiratórios
- Conte as respirações

### C - Circulation (Circulação)
**Verificar:** Se há circulação sanguínea.

**Como:**
- Verifique o pulso
- Observe cor da pele
- Verifique temperatura
- Procure por sangramentos

## Sinais de Emergência

### Sinais que Requerem Atendimento Imediato
- Inconsciência
- Ausência de respiração
- Ausência de pulso
- Sangramento intenso
- Convulsões
- Dor no peito
- Dificuldade respiratória

### Sinais de Choque
- Pele pálida e fria
- Pulso rápido e fraco
- Respiração rápida
- Suor excessivo
- Confusão mental
- Perda de consciência

## O que Fazer Após Verificação

### Se a Vítima Está Consciente
1. Mantenha-a calma
2. Não a mova desnecessariamente
3. Verifique se há lesões visíveis
4. Chame socorro (SAMU 192)
5. Aguarde instruções

### Se a Vítima Está Inconsciente
1. Verifique respiração e pulso
2. Se não respirar, inicie RCP (se treinado)
3. Chame socorro imediatamente (SAMU 192)
4. Não deixe a vítima sozinha
5. Mantenha-a aquecida

## Limitações Importantes

### ⚠️ O que NÃO Fazer
- Não mova vítimas com suspeita de lesão na coluna
- Não dê água ou comida a vítimas inconscientes
- Não remova objetos perfurantes
- Não faça torniquetes (exceto em casos extremos)
- Não tente técnicas avançadas sem treinamento

### ✅ O que Fazer
- Manter vítima calma
- Proteger do frio/calor
- Chamar socorro profissional
- Não deixar vítima sozinha
- Seguir instruções do SAMU

## Chamando o Socorro

### SAMU - 192
Ao ligar, informe:
1. Local exato do acidente
2. Tipo de acidente
3. Número de vítimas
4. Estado das vítimas (consciente/inconsciente)
5. Se há riscos no local
6. Seu nome e telefone

### Não Desligue
- Aguarde instruções
- Siga orientações do atendente
- Mantenha a linha aberta

## Dicas para o Exame

- **Conheça a sequência ABC:** Airway, Breathing, Circulation
- **Saiba os valores normais:** Respiração 12-20, Pulso 60-100
- **Entenda limitações:** Não faça o que não sabe
- **Priorize:** Consciência e respiração são mais importantes

## Conclusão

A verificação dos sinais vitais é fundamental em situações de emergência. Ela ajuda a avaliar a gravidade da situação e determinar as ações necessárias. Lembre-se: sempre chame o socorro profissional (SAMU 192) e siga suas instruções!`
      },
      {
        id: "socorros-3",
        title: "Omissão de Socorro (Art. 135)",
        duration: "30 min",
        questions: [
          {
            id: "socorros-3-q1",
            question: "O que configura omissão de socorro?",
            options: ["Não saber primeiros socorros", "Deixar de prestar assistência quando possível sem risco pessoal", "Chamar o SAMU", "Sinalizar o local"],
            correctIndex: 1,
          },
          {
            id: "socorros-3-q2",
            question: "Qual artigo do Código Penal trata da omissão de socorro?",
            options: ["Art. 130", "Art. 135", "Art. 140", "Art. 150"],
            correctIndex: 1,
          },
          {
            id: "socorros-3-q3",
            question: "O condutor NÃO comete omissão de socorro se:",
            options: ["Chamar socorro quando não pode ajudar diretamente", "Passar direto pelo acidente", "Não sinalizar o local", "Abandonar a vítima"],
            correctIndex: 0,
          },
        ],
        content: `# Omissão de Socorro (Art. 135)

## O que é Omissão de Socorro?

A omissão de socorro é o crime de deixar de prestar assistência a uma vítima de acidente ou situação de perigo quando se tem condições de fazê-lo.

## Artigo 135 do Código Penal

### Texto Legal

"Deixar de prestar assistência, quando possível fazê-lo sem risco pessoal, à criança abandonada ou extraviada, ou à pessoa inválida ou ferida, ao desastre ou àquela que, por qualquer motivo, encontre-se em grave e iminente perigo; ou não pedir, nesses casos, o socorro da autoridade pública:

Pena - detenção, de 1 (um) a 6 (seis) meses, ou multa."

### Elementos do Crime

1. **Vítima em situação de perigo:** Criança abandonada, pessoa inválida, ferida, ou em grave perigo
2. **Possibilidade de prestar socorro:** Deve ser possível ajudar sem risco pessoal
3. **Omissão:** Deixar de prestar assistência ou não chamar socorro

## Quando é Obrigatório Prestar Socorro?

### Situações que Obrigam
- Acidentes de trânsito
- Pessoas feridas na via
- Crianças abandonadas
- Pessoas em perigo iminente
- Desastres naturais

### Quando NÃO é Obrigatório
- Quando há risco pessoal significativo
- Quando não há condições de ajudar
- Quando a vítima já está sendo socorrida adequadamente

## Formas de Prestar Socorro

### 1. Assistência Direta
- Prestar primeiros socorros básicos
- Remover vítima do perigo imediato
- Proteger o local do acidente
- Manter vítima calma e aquecida

### 2. Chamar Socorro
- Ligar para SAMU (192)
- Ligar para Polícia (190)
- Ligar para Bombeiros (193)
- Informar localização exata

### 3. Sinalização
- Sinalizar o local do acidente
- Proteger vítimas e socorristas
- Facilitar chegada dos socorros

## O que Constitui Omissão de Socorro?

### ❌ Ações que Configuram Crime
- Passar direto pelo local do acidente
- Não parar para verificar se há vítimas
- Não chamar socorro quando necessário
- Abandonar vítima após prestar socorro inicial
- Não sinalizar o local adequadamente

### ✅ Ações que NÃO Configuram Crime
- Chamar socorro quando não pode ajudar diretamente
- Não se aproximar quando há risco pessoal
- Deixar vítima após chegada dos socorros profissionais
- Não fazer técnicas avançadas sem treinamento

## Responsabilidades do Condutor

### Em Caso de Acidente
1. **Parar imediatamente** em local seguro
2. **Sinalizar o local** adequadamente
3. **Verificar se há vítimas**
4. **Prestar socorro** se possível
5. **Chamar socorro** (SAMU 192)
6. **Não abandonar** a vítima até chegada do socorro

### Se Não Puder Ajudar Diretamente
- **Chame socorro imediatamente**
- **Sinalize o local** se possível
- **Informe outros condutores** se seguro
- **Não abandone** sem chamar socorro

## Penalidades

### Criminal
- **Detenção:** 1 a 6 meses
- **Multa:** Valor determinado pelo juiz
- **Registro criminal:** Pode afetar CNH e outros documentos

### Administrativa (Trânsito)
- **Multa:** Infração gravíssima
- **Pontos:** 7 pontos na CNH
- **Suspensão:** Pode resultar em suspensão da CNH

## Exceções e Limitações

### Quando NÃO Há Obrigação
- **Risco pessoal significativo:** Incêndio, explosão, violência
- **Impossibilidade física:** Não consegue ajudar
- **Falta de conhecimento:** Não sabe como ajudar (mas deve chamar socorro)
- **Vítima já socorrida:** Outros já estão ajudando adequadamente

### Responsabilidade Limitada
- Não é obrigatório fazer técnicas avançadas
- Não é obrigatório se expor a riscos extremos
- É obrigatório chamar socorro sempre que possível

## Boas Práticas

### ✅ Sempre Faça
- Pare em acidentes (se seguro)
- Sinalize o local
- Verifique vítimas
- Chame socorro (SAMU 192)
- Mantenha vítima calma
- Não mova vítimas com lesão na coluna
- Aguarde socorro profissional

### ❌ Nunca Faça
- Passar direto pelo acidente
- Não chamar socorro
- Abandonar vítima
- Mover vítima desnecessariamente
- Fazer técnicas sem conhecimento
- Interferir no trabalho dos socorristas

## Situações Especiais

### Acidente com Múltiplas Vítimas
- Priorize vítimas mais graves
- Chame socorro imediatamente
- Organize ajuda se possível
- Não abandone nenhuma vítima

### Acidente em Local Perigoso
- Sinalize antes de se aproximar
- Avalie riscos antes de ajudar
- Chame socorro imediatamente
- Não se exponha desnecessariamente

### Vítima Inconsciente
- Verifique respiração e pulso
- Chame socorro imediatamente
- Não deixe vítima sozinha
- Mantenha vítima aquecida

## Dicas para o Exame

- **Conheça o artigo:** Art. 135 do Código Penal
- **Entenda a obrigação:** Prestar socorro ou chamar socorro
- **Saiba as exceções:** Risco pessoal, impossibilidade
- **Compreenda penalidades:** Criminal e administrativa

## Conclusão

A omissão de socorro é crime e infração de trânsito. Todo condutor tem a obrigação legal e moral de prestar socorro ou chamar socorro quando encontrar vítimas de acidente. Lembre-se: mesmo que não possa ajudar diretamente, sempre chame o SAMU (192)!`
      }
    ]
  },
  {
    id: "meio-ambiente",
    title: "Meio Ambiente e Cidadania",
    icon: "Leaf",
    color: "#10b981", // Verde
    lessons: [
      {
        id: "ambiente-1",
        title: "Poluição Sonora e do Ar",
        duration: "40 min",
        questions: [
          {
            id: "ambiente-1-q1",
            question: "Qual é o principal gás responsável pelo efeito estufa emitido por veículos?",
            options: ["Monóxido de Carbono (CO)", "Dióxido de Carbono (CO2)", "Oxigênio (O2)", "Nitrogênio (N2)"],
            correctIndex: 1,
          },
          {
            id: "ambiente-1-q2",
            question: "Qual atitude do condutor ajuda a reduzir a poluição?",
            options: ["Acelerações bruscas", "Manter o motor ligado em paradas longas", "Manutenção regular do veículo", "Usar buzina excessivamente"],
            correctIndex: 2,
          },
          {
            id: "ambiente-1-q3",
            question: "Qual poluente reduz a capacidade de transporte de oxigênio no sangue?",
            options: ["CO2", "NOx", "Monóxido de Carbono (CO)", "Material particulado"],
            correctIndex: 2,
          },
        ],
        content: `# Poluição Sonora e do Ar

## Impacto Ambiental do Trânsito

O trânsito é uma das principais fontes de poluição ambiental nas cidades, afetando a qualidade do ar, a saúde pública e o meio ambiente.

## Poluição Sonora

### O que é Poluição Sonora?

Poluição sonora é o excesso de ruído que causa desconforto, prejudica a saúde e o meio ambiente.

### Fontes no Trânsito
- Motores de veículos
- Buzinas excessivas
- Escape sem silenciador
- Música alta nos veículos
- Freios barulhentos
- Pneus em contato com o asfalto

### Efeitos na Saúde
- **Estresse:** Aumento do cortisol
- **Perda auditiva:** Exposição prolongada
- **Distúrbios do sono:** Dificuldade para dormir
- **Hipertensão:** Pressão arterial elevada
- **Irritabilidade:** Mudanças de humor
- **Redução de concentração:** Dificuldade de foco

### Efeitos no Meio Ambiente
- Perturbação da fauna silvestre
- Alteração de comportamento animal
- Interferência na comunicação animal
- Estresse em plantas (em níveis extremos)

### Limites Legais
- **Zona residencial:** Máximo 50 decibéis durante o dia
- **Zona comercial:** Máximo 65 decibéis durante o dia
- **Zona industrial:** Máximo 70 decibéis durante o dia
- **À noite:** Redução de 10 decibéis em todas as zonas

### Como Reduzir
- Manter veículo em bom estado
- Não usar buzina desnecessariamente
- Evitar música alta
- Usar escape adequado
- Respeitar horários de silêncio
- Manter velocidade adequada

## Poluição do Ar

### O que é Poluição do Ar?

Poluição do ar é a presença de substâncias nocivas na atmosfera que prejudicam a saúde e o meio ambiente.

### Principais Poluentes Veiculares

#### Monóxido de Carbono (CO)
- **Fonte:** Combustão incompleta
- **Efeito:** Reduz capacidade de transporte de oxigênio
- **Risco:** Mortal em concentrações altas

#### Dióxido de Carbono (CO2)
- **Fonte:** Combustão completa
- **Efeito:** Principal gás do efeito estufa
- **Risco:** Aquecimento global

#### Óxidos de Nitrogênio (NOx)
- **Fonte:** Alta temperatura de combustão
- **Efeito:** Forma smog e chuva ácida
- **Risco:** Problemas respiratórios

#### Material Particulado (MP)
- **Fonte:** Combustão e desgaste
- **Efeito:** Penetra nos pulmões
- **Risco:** Doenças respiratórias e cardiovasculares

#### Hidrocarbonetos (HC)
- **Fonte:** Evaporação e combustão
- **Efeito:** Forma ozônio ao nível do solo
- **Risco:** Irritação respiratória

### Efeitos na Saúde
- **Problemas respiratórios:** Asma, bronquite
- **Doenças cardiovasculares:** Infarto, AVC
- **Câncer:** Pulmão, principalmente
- **Alergias:** Piora de sintomas
- **Desenvolvimento infantil:** Afeta crescimento

### Efeitos no Meio Ambiente
- **Efeito estufa:** Aquecimento global
- **Chuva ácida:** Danifica vegetação e construções
- **Smog:** Reduz visibilidade e qualidade do ar
- **Destruição da camada de ozônio:** Aumenta radiação UV

## Medidas de Controle

### Inspeção Veicular
- Verificação periódica de emissões
- Manutenção adequada do veículo
- Troca de filtros regularmente
- Uso de combustível adequado

### Tecnologias
- **Catalisadores:** Reduzem emissões
- **Injeção eletrônica:** Melhora combustão
- **Veículos híbridos:** Reduzem consumo
- **Veículos elétricos:** Eliminam emissões locais

### Comportamento do Condutor
- Manter veículo em bom estado
- Evitar acelerações bruscas
- Manter velocidade constante
- Desligar motor em paradas longas
- Usar transporte público quando possível
- Compartilhar veículo (carona)

## Legislação

### Código de Trânsito Brasileiro
- **Art. 227:** Proíbe uso de buzina de forma prolongada
- **Art. 231:** Estabelece normas sobre poluição
- Multas por excesso de ruído
- Multas por emissão excessiva de poluentes

### Resoluções do CONAMA
- Padrões de qualidade do ar
- Limites de emissão veicular
- Programas de inspeção veicular

## Responsabilidade do Condutor

### Obrigações
- Manter veículo em condições adequadas
- Fazer inspeção veicular quando exigida
- Não usar buzina desnecessariamente
- Não modificar escape para aumentar ruído
- Usar combustível adequado
- Fazer manutenção preventiva

### Boas Práticas
- **Manutenção regular:** Reduz emissões
- **Direção suave:** Economiza combustível
- **Compartilhamento:** Reduz número de veículos
- **Transporte público:** Alternativa sustentável
- **Caminhadas:** Para trajetos curtos

## Dicas para Reduzir Impacto

### Manutenção
- Trocar filtros regularmente
- Calibrar pneus adequadamente
- Fazer alinhamento e balanceamento
- Usar óleo adequado
- Verificar sistema de escape

### Direção
- Acelerar suavemente
- Manter velocidade constante
- Antecipar paradas
- Desligar motor em paradas longas
- Planejar rotas eficientes

### Alternativas
- Usar transporte público
- Caminhar para trajetos curtos
- Usar bicicleta quando possível
- Compartilhar veículo
- Trabalhar de casa quando possível

## Dicas para o Exame

- **Conheça os poluentes:** CO, CO2, NOx, MP, HC
- **Entenda os efeitos:** Saúde e meio ambiente
- **Saiba as medidas:** Manutenção e comportamento
- **Compreenda responsabilidades:** Legais e morais

## Conclusão

A poluição sonora e do ar causada pelo trânsito tem impactos significativos na saúde e no meio ambiente. Como condutores, temos a responsabilidade de reduzir nosso impacto através de manutenção adequada, direção consciente e uso de alternativas sustentáveis quando possível.`
      },
      {
        id: "ambiente-2",
        title: "Convívio Social no Trânsito",
        duration: "35 min",
        questions: [
          {
            id: "ambiente-2-q1",
            question: "Qual distância mínima deve ser mantida ao ultrapassar ciclistas?",
            options: ["0,5 metro", "1 metro", "1,5 metro", "2 metros"],
            correctIndex: 2,
          },
          {
            id: "ambiente-2-q2",
            question: "Quem tem prioridade na faixa de pedestres?",
            options: ["Os veículos", "Os pedestres", "O trânsito mais rápido", "Quem chegou primeiro"],
            correctIndex: 1,
          },
          {
            id: "ambiente-2-q3",
            question: "Qual atitude ajuda a evitar violência no trânsito?",
            options: ["Retaliar provocações", "Manter a calma e não reagir", "Usar buzina agressivamente", "Fazer gestos ofensivos"],
            correctIndex: 1,
          },
        ],
        content: `# Convívio Social no Trânsito

## O que é Convívio Social?

Convívio social no trânsito refere-se à forma como nos relacionamos com outros usuários da via, respeitando direitos, cumprindo deveres e mantendo harmonia no espaço público compartilhado.

## Princípios do Convívio Social

### 1. Respeito
**Base de todo convívio social.**

- Respeitar outros condutores
- Respeitar pedestres
- Respeitar ciclistas
- Respeitar idosos e pessoas com deficiência
- Respeitar sinalização e leis

### 2. Tolerância
**Aceitar diferenças e imperfeições.**

- Ser paciente com erros alheios
- Não reagir agressivamente
- Entender que todos podem errar
- Manter calma em situações difíceis

### 3. Solidariedade
**Ajudar quando necessário.**

- Ajudar em acidentes
- Dar passagem quando apropriado
- Auxiliar condutores com problemas
- Ser cortês e prestativo

### 4. Responsabilidade
**Assumir consequências dos próprios atos.**

- Respeitar leis de trânsito
- Não causar riscos aos outros
- Manter veículo em bom estado
- Ser exemplo positivo

## Relacionamento com Outros Usuários

### Com Pedestres
**Prioridade:** Pedestres sempre têm prioridade na faixa.

**Boas práticas:**
- Parar na faixa de pedestres
- Respeitar semáforo de pedestres
- Não bloquear calçadas
- Ser paciente com idosos e crianças
- Reduzir velocidade próximo a escolas

**Erros comuns:**
- Não parar na faixa
- Acelerar quando vê pedestre
- Estacionar em calçadas
- Não respeitar semáforo

### Com Ciclistas
**Direitos:** Ciclistas têm direito à via.

**Boas práticas:**
- Manter distância segura (1,5m mínimo)
- Não ultrapassar em local perigoso
- Respeitar ciclovias e ciclofaixas
- Ser paciente com ciclistas
- Verificar antes de abrir portas

**Erros comuns:**
- Ultrapassar muito próximo
- Não respeitar distância mínima
- Bloquear ciclovias
- Não verificar antes de abrir portas

### Com Motociclistas
**Vulnerabilidade:** Motociclistas são mais vulneráveis.

**Boas práticas:**
- Verificar pontos cegos constantemente
- Dar espaço adequado
- Sinalizar mudanças de direção
- Respeitar espaço de motociclistas
- Não cortar frente de motos

**Erros comuns:**
- Não verificar pontos cegos
- Mudar de faixa sem verificar
- Cortar frente de motos
- Não respeitar espaço

### Com Outros Condutores
**Igualdade:** Todos têm os mesmos direitos.

**Boas práticas:**
- Ser cortês e educado
- Dar passagem quando apropriado
- Não bloquear trânsito
- Respeitar filas
- Sinalizar adequadamente

**Erros comuns:**
- Fechar outros veículos
- Não dar passagem
- Bloquear cruzamentos
- Estacionar em local proibido

## Situações Especiais

### Idosos
- Ser paciente e respeitoso
- Dar tempo para atravessar
- Não buzinar impacientemente
- Ajudar quando necessário

### Pessoas com Deficiência
- Respeitar vagas reservadas
- Não estacionar em rampas
- Ser paciente e respeitoso
- Ajudar quando solicitado

### Crianças
- Reduzir velocidade próximo a escolas
- Ser extremamente cuidadoso
- Respeitar transporte escolar
- Não buzinar próximo a crianças

### Animais na Via
- Reduzir velocidade
- Não buzinar (pode assustar)
- Aguardar passagem segura
- Ajudar se possível e seguro

## Violência no Trânsito

### O que é?
Agressões físicas ou verbais no trânsito, geralmente resultantes de conflitos entre condutores.

### Causas Comuns
- Estresse
- Impaciência
- Falta de respeito
- Competitividade excessiva
- Falta de educação

### Como Evitar
- **Mantenha a calma:** Não reaja a provocações
- **Seja educado:** Peça desculpas por erros
- **Evite conflitos:** Não retalie agressões
- **Respire fundo:** Controle emoções
- **Pense nas consequências:** Não vale a pena

### O que Fazer se Vítima
- Não reagir agressivamente
- Anotar placa do veículo
- Chamar polícia se necessário
- Buscar testemunhas
- Registrar ocorrência

## Educação no Trânsito

### Papel do Condutor
- Ser exemplo positivo
- Educar filhos sobre trânsito
- Respeitar sempre as leis
- Corrigir erros próprios

### Papel da Sociedade
- Campanhas educativas
- Fiscalização adequada
- Punição de infrações
- Reconhecimento de bons condutores

## Boas Práticas

### ✅ Sempre Faça
- Seja cortês e educado
- Respeite todos os usuários
- Peça desculpas por erros
- Ajude quando possível
- Mantenha a calma
- Sinalize adequadamente
- Respeite filas e preferências

### ❌ Nunca Faça
- Seja agressivo ou violento
- Retalie provocações
- Desrespeite outros usuários
- Bloqueie trânsito desnecessariamente
- Use buzina de forma agressiva
- Faça gestos ofensivos
- Cause riscos aos outros

## Benefícios do Bom Convívio

### Para Você
- Menos estresse
- Menos conflitos
- Mais segurança
- Melhor experiência de direção

### Para Todos
- Trânsito mais fluido
- Menos acidentes
- Ambiente mais agradável
- Cidade mais segura

## Dicas para o Exame

- **Entenda princípios:** Respeito, tolerância, solidariedade
- **Conheça direitos:** De todos os usuários da via
- **Saiba boas práticas:** Com cada tipo de usuário
- **Compreenda responsabilidades:** Legais e morais

## Conclusão

O convívio social no trânsito é fundamental para um trânsito seguro e harmonioso. Respeitar, ser tolerante, solidário e responsável são atitudes que beneficiam a todos. Lembre-se: o trânsito é um espaço compartilhado, e todos temos o direito de utilizá-lo com segurança e respeito!`
      }
    ]
  },
  {
    id: "mecanica",
    title: "Mecânica Básica",
    icon: "Wrench",
    color: "#8b5cf6", // Roxo
    lessons: [
      {
        id: "mecanica-1",
        title: "Painel de Instrumentos",
        duration: "40 min",
        questions: [
          {
            id: "mecanica-1-q1",
            question: "O que indica a luz vermelha de óleo acesa?",
            options: ["Nível de óleo adequado", "Pressão de óleo baixa ou nível baixo", "Óleo precisa ser trocado em breve", "Motor aquecido"],
            correctIndex: 1,
          },
          {
            id: "mecanica-1-q2",
            question: "O que fazer se a luz de temperatura acender?",
            options: ["Continuar dirigindo", "Parar imediatamente e desligar o motor", "Acelerar para esfriar o motor", "Desligar o ar condicionado"],
            correctIndex: 1,
          },
          {
            id: "mecanica-1-q3",
            question: "O tacômetro indica:",
            options: ["Velocidade do veículo", "Rotações por minuto do motor", "Temperatura do motor", "Nível de combustível"],
            correctIndex: 1,
          },
        ],
        content: `# Painel de Instrumentos

## Importância do Painel

O painel de instrumentos é a interface entre o condutor e o veículo. Ele fornece informações essenciais sobre o funcionamento do veículo e alerta sobre possíveis problemas.

## Indicadores Principais

### Velocímetro
**Função:** Mostra a velocidade atual do veículo.

**Unidade:** Quilômetros por hora (km/h) ou milhas por hora (mph).

**Importância:**
- Controlar velocidade dentro dos limites
- Evitar multas por excesso de velocidade
- Manter segurança

**Uso:**
- Observe constantemente
- Mantenha velocidade adequada à via
- Respeite limites de velocidade

### Tacômetro
**Função:** Mostra rotações por minuto (RPM) do motor.

**Unidade:** RPM (rotações por minuto).

**Zonas:**
- **Zona verde:** RPM normal de funcionamento
- **Zona amarela:** RPM elevado, atenção
- **Zona vermelha:** RPM muito alto, risco de dano

**Importância:**
- Evitar sobrecarga do motor
- Economizar combustível
- Prolongar vida útil do motor

**Uso:**
- Mantenha RPM em zona adequada
- Evite zona vermelha
- Troque marcha no momento certo

### Medidor de Combustível
**Função:** Indica quantidade de combustível no tanque.

**Indicadores:**
- **F (Full):** Tanque cheio
- **E (Empty):** Tanque vazio
- **Marcas intermediárias:** 1/4, 1/2, 3/4

**Importância:**
- Evitar ficar sem combustível
- Planejar abastecimento
- Evitar danos à bomba de combustível

**Uso:**
- Verifique regularmente
- Abasteça antes de chegar no reserva
- Não deixe tanque muito vazio

### Medidor de Temperatura
**Função:** Mostra temperatura do motor/água do radiador.

**Indicadores:**
- **Frio (C - Cold):** Motor frio
- **Normal:** Zona intermediária
- **Quente (H - Hot):** Motor superaquecido

**Importância:**
- Detectar superaquecimento
- Evitar danos ao motor
- Manter funcionamento adequado

**Uso:**
- Observe durante a direção
- Se indicar superaquecimento, pare imediatamente
- Verifique nível de água/fluido regularmente

## Luzes de Alerta

### Luz de Óleo do Motor
**Cor:** Vermelha ou amarela.

**Significado:** Pressão de óleo baixa ou nível de óleo baixo.

**O que fazer:**
- Parar imediatamente
- Desligar motor
- Verificar nível de óleo
- Não continuar dirigindo até resolver

### Luz de Temperatura
**Cor:** Vermelha.

**Significado:** Motor superaquecido.

**O que fazer:**
- Parar imediatamente
- Desligar motor
- Aguardar esfriar
- Verificar nível de água/fluido
- Não abrir radiador quente

### Luz de Bateria
**Cor:** Vermelha ou amarela.

**Significado:** Problema no sistema de carga da bateria.

**O que fazer:**
- Verificar alternador
- Verificar bateria
- Não desligar motor desnecessariamente
- Levar para verificação

### Luz de Freio
**Cor:** Vermelha.

**Significado:** Problema no sistema de freios ou freio de mão acionado.

**O que fazer:**
- Verificar se freio de mão está solto
- Se não resolver, verificar sistema de freios
- Não dirigir com problema nos freios

### Luz de ABS
**Cor:** Amarela.

**Significado:** Problema no sistema ABS (Anti-lock Braking System).

**O que fazer:**
- Freios ainda funcionam normalmente
- Levar para verificação
- Dirigir com mais cuidado

### Luz de Airbag
**Cor:** Amarela ou vermelha.

**Significado:** Problema no sistema de airbag.

**O que fazer:**
- Levar para verificação
- Sistema de segurança comprometido

### Luz de Pneu
**Cor:** Amarela.

**Significado:** Pressão de pneu baixa.

**O que fazer:**
- Verificar pressão dos pneus
- Calibrar adequadamente
- Verificar possível furo

## Outros Indicadores

### Odômetro
**Função:** Mostra quilometragem total do veículo.

**Uso:**
- Controle de manutenção
- Planejamento de trocas
- Histórico do veículo

### Odômetro Parcial
**Função:** Mostra distância percorrida desde último reset.

**Uso:**
- Medir distâncias específicas
- Calcular consumo de combustível
- Planejar viagens

### Indicador de Marcha
**Função:** Mostra marcha atual (em veículos automáticos).

**Posições:**
- **P (Park):** Estacionamento
- **R (Reverse):** Ré
- **N (Neutral):** Neutro
- **D (Drive):** Condução normal
- **S (Sport):** Modo esportivo (alguns veículos)
- **L (Low):** Marcha reduzida

## Verificações Diárias

### Antes de Dirigir
- Verificar todas as luzes de alerta
- Verificar nível de combustível
- Verificar temperatura do motor
- Verificar pressão dos pneus (visual)

### Durante a Direção
- Observar velocímetro constantemente
- Verificar temperatura periodicamente
- Observar luzes de alerta
- Verificar nível de combustível

### Após Dirigir
- Verificar se todas as luzes apagaram
- Observar se há vazamentos
- Verificar funcionamento geral

## Dicas Importantes

### ⚠️ Atenção
- Luzes vermelhas geralmente indicam problema sério
- Pare imediatamente se luz vermelha acender
- Não ignore luzes de alerta
- Consulte manual do veículo para significados específicos

### ✅ Boas Práticas
- Conheça todos os indicadores do seu veículo
- Consulte manual do proprietário
- Faça verificações regulares
- Mantenha painel limpo e visível

## Dicas para o Exame

- **Conheça indicadores principais:** Velocímetro, tacômetro, combustível, temperatura
- **Entenda luzes de alerta:** Especialmente vermelhas
- **Saiba o que fazer:** Em caso de problemas
- **Demonstre conhecimento:** Se perguntado sobre painel

## Conclusão

O painel de instrumentos é essencial para dirigir com segurança. Conhecer e entender todos os indicadores e luzes de alerta ajuda a prevenir problemas e manter o veículo em bom estado. Sempre observe o painel e responda adequadamente aos alertas!`
      },
      {
        id: "mecanica-2",
        title: "Sistema de Arrefecimento",
        duration: "35 min",
        questions: [
          {
            id: "mecanica-2-q1",
            question: "Por que NUNCA se deve abrir o radiador com o motor quente?",
            options: ["Pode vazar óleo", "Pode causar queimaduras graves", "O líquido evapora rápido", "Danifica o termostato"],
            correctIndex: 1,
          },
          {
            id: "mecanica-2-q2",
            question: "Qual componente circula o líquido de arrefecimento pelo sistema?",
            options: ["Radiador", "Bomba d'água", "Termostato", "Ventilador"],
            correctIndex: 1,
          },
          {
            id: "mecanica-2-q3",
            question: "Qual a temperatura ideal de funcionamento do motor?",
            options: ["40-60°C", "80-100°C", "120-140°C", "160-180°C"],
            correctIndex: 1,
          },
        ],
        content: `# Sistema de Arrefecimento

## Função do Sistema

O sistema de arrefecimento mantém o motor na temperatura ideal de funcionamento, evitando superaquecimento que pode causar danos graves.

## Por que o Motor Esquenta?

Durante a combustão, o motor gera muito calor. Sem sistema de arrefecimento, a temperatura pode ultrapassar 200°C, causando:
- Danos aos componentes
- Perda de potência
- Consumo excessivo de combustível
- Possível fundição do motor

## Componentes Principais

### Radiador
**Função:** Dissipa o calor do líquido de arrefecimento.

**Como funciona:**
- Líquido quente passa pelo radiador
- Ar passa entre as aletas
- Calor é transferido para o ar
- Líquido esfria e retorna ao motor

**Manutenção:**
- Verificar vazamentos
- Limpar externamente periodicamente
- Verificar entupimentos

### Bomba d'Água
**Função:** Circula o líquido de arrefecimento pelo sistema.

**Como funciona:**
- Impulsiona líquido através do sistema
- Mantém circulação constante
- Acionada por correia do motor

**Manutenção:**
- Verificar funcionamento
- Trocar quando necessário
- Verificar correia de acionamento

### Termostato
**Função:** Controla temperatura do motor abrindo e fechando.

**Como funciona:**
- Fechado quando motor está frio
- Abre quando motor aquece
- Mantém temperatura ideal

**Manutenção:**
- Verificar funcionamento
- Trocar periodicamente
- Não remover (causa problemas)

### Ventilador
**Função:** Força passagem de ar pelo radiador quando necessário.

**Tipos:**
- **Mecânico:** Acionado por correia
- **Elétrico:** Acionado por sensor de temperatura

**Manutenção:**
- Verificar funcionamento
- Limpar periodicamente
- Verificar sensores (elétrico)

### Vaso de Expansão
**Função:** Armazena líquido excedente e permite expansão.

**Importância:**
- Evita transbordamento
- Permite expansão do líquido
- Facilita verificação de nível

**Manutenção:**
- Verificar nível regularmente
- Verificar vazamentos
- Manter tampa em bom estado

### Mangueiras
**Função:** Conectam componentes do sistema.

**Manutenção:**
- Verificar rachaduras
- Verificar vazamentos
- Trocar quando necessário
- Verificar abraçadeiras

## Líquido de Arrefecimento

### Tipos
- **Água:** Básica, mas não ideal
- **Água + Aditivo:** Melhor opção
- **Líquido específico:** Ideal para veículos modernos

### Funções
- Absorver calor do motor
- Transferir calor para o radiador
- Prevenir corrosão
- Prevenir congelamento (em climas frios)
- Elevar ponto de ebulição

### Verificação de Nível
- **Quando:** Com motor frio
- **Onde:** Vaso de expansão ou radiador
- **Nível:** Entre mínimo e máximo
- **Frequência:** Semanalmente

## Temperatura Ideal

### Temperatura Normal
- **Funcionamento:** Entre 80°C e 100°C
- **Indicador:** Zona intermediária no painel
- **Variação:** Depende do veículo

### Sinais de Problema
- **Superaquecimento:** Indicador no vermelho
- **Vapor saindo:** Vazamento ou superaquecimento
- **Consumo excessivo:** Termostato com problema
- **Aquecimento lento:** Termostato travado aberto

## Problemas Comuns

### Superaquecimento
**Causas:**
- Nível de líquido baixo
- Vazamento no sistema
- Termostato com problema
- Ventilador não funciona
- Radiador entupido

**O que fazer:**
1. Parar imediatamente
2. Desligar motor
3. Aguardar esfriar (não abrir radiador quente!)
4. Verificar nível de líquido
5. Adicionar líquido se necessário
6. Levar para verificação

### Vazamento
**Sinais:**
- Líquido no chão
- Nível baixando constantemente
- Cheiro doce no ar
- Vapor saindo

**O que fazer:**
- Identificar origem do vazamento
- Reparar ou trocar componente
- Não dirigir com vazamento significativo

### Ar no Sistema
**Sinais:**
- Superaquecimento intermitente
- Barulhos estranhos
- Desempenho irregular

**Solução:**
- Purgar sistema de ar
- Verificar vazamentos
- Completar nível adequadamente

## Manutenção Preventiva

### Verificações Regulares
- **Nível de líquido:** Semanalmente
- **Vazamentos:** Semanalmente
- **Estado das mangueiras:** Mensalmente
- **Funcionamento do ventilador:** Mensalmente

### Trocas Periódicas
- **Líquido de arrefecimento:** A cada 2 anos ou conforme manual
- **Termostato:** Quando necessário
- **Mangueiras:** Quando apresentarem desgaste
- **Bomba d'água:** Quando necessário

### Limpeza
- **Radiador externo:** Semestralmente
- **Sistema interno:** Quando trocar líquido

## Dicas Importantes

### ⚠️ Cuidados
- **Nunca abra radiador quente:** Pode causar queimaduras graves
- **Use líquido adequado:** Consulte manual do veículo
- **Não use apenas água:** Pode causar corrosão
- **Não ignore superaquecimento:** Pode causar danos graves

### ✅ Boas Práticas
- Verifique nível regularmente
- Use líquido de qualidade
- Faça manutenção preventiva
- Observe indicador de temperatura
- Mantenha sistema limpo

## Dicas para o Exame

- **Conheça componentes:** Radiador, bomba, termostato, ventilador
- **Entenda função:** Manter temperatura ideal
- **Saiba problemas:** Superaquecimento, vazamentos
- **Compreenda manutenção:** Verificações e trocas

## Conclusão

O sistema de arrefecimento é essencial para o funcionamento adequado do motor. Manter o sistema em bom estado através de verificações regulares e manutenção preventiva evita problemas graves e prolonga a vida útil do veículo. Sempre observe o indicador de temperatura e responda adequadamente a qualquer sinal de problema!`
      },
      {
        id: "mecanica-3",
        title: "Troca de Pneus",
        duration: "30 min",
        questions: [
          {
            id: "mecanica-3-q1",
            question: "Em que ordem deve ser feita a troca de pneu?",
            options: ["Levantar o carro, depois soltar parafusos", "Soltar parafusos antes de levantar o carro", "Remover pneu, depois soltar parafusos", "Não importa a ordem"],
            correctIndex: 1,
          },
          {
            id: "mecanica-3-q2",
            question: "Qual a profundidade mínima legal da banda de rodagem?",
            options: ["1,0 mm", "1,6 mm", "2,0 mm", "2,5 mm"],
            correctIndex: 1,
          },
          {
            id: "mecanica-3-q3",
            question: "Qual a velocidade máxima recomendada com estepe donut?",
            options: ["60 km/h", "80 km/h", "100 km/h", "120 km/h"],
            correctIndex: 1,
          },
        ],
        content: `# Troca de Pneus

## Quando Trocar um Pneu?

### Situações de Emergência
- Pneu furado
- Pneu estourado
- Perda súbita de pressão
- Danos visíveis graves

### Situações Preventivas
- Desgaste excessivo
- Rachaduras ou cortes
- Bolhas na lateral
- Idade do pneu (geralmente 5-6 anos)

## Verificação de Desgaste

### Indicador de Desgaste (TWI)
**O que é:** Marcas na banda de rodagem que indicam quando o pneu está no limite.

**Localização:** Pequenas elevações no sulco do pneu.

**Quando trocar:** Quando a banda de rodagem está no mesmo nível do indicador.

### Profundidade Mínima
- **Legal:** 1,6mm de profundidade
- **Recomendado:** Trocar antes de chegar no limite
- **Medição:** Use uma moeda ou medidor específico

### Sinais de Desgaste Irregular
- **Desgaste central:** Pressão excessiva
- **Desgaste nas bordas:** Pressão baixa
- **Desgaste em um lado:** Problema de alinhamento
- **Desgaste irregular:** Problema de balanceamento

## Preparação para Troca

### Local Seguro
- **Parar em local plano:** Evitar inclinações
- **Fora da pista:** Sempre fora da área de tráfego
- **Bem iluminado:** Se possível, durante o dia
- **Sinalizar adequadamente:** Triângulo e pisca-alerta

### Materiais Necessários
- **Estepe:** Verificar se está em bom estado
- **Macaco:** Para levantar o veículo
- **Chave de roda:** Para soltar/tighten parafusos
- **Triângulo:** Para sinalização
- **Luvas:** Para proteção (opcional)

### Verificações Antes
- **Estepe:** Verificar pressão e estado
- **Ferramentas:** Verificar se estão presentes
- **Local:** Verificar se é seguro
- **Sinalização:** Colocar triângulo

## Passo a Passo da Troca

### 1. Preparar o Veículo
- Estacionar em local seguro e plano
- Acionar freio de mão
- Colocar primeira marcha (ou P no automático)
- Desligar motor
- Sinalizar local (triângulo)

### 2. Soltar Parafusos (Antes de Levantar)
- **Importante:** Soltar parafusos ANTES de levantar o veículo
- Usar chave de roda
- Soltar no sentido anti-horário
- Não remover completamente ainda
- Apenas afrouxar

### 3. Posicionar Macaco
- **Local correto:** Pontos específicos do chassi (consulte manual)
- **Nunca:** Sob partes plásticas ou frágeis
- **Verificar:** Macaco estável e nivelado
- **Cuidado:** Posicionamento incorreto pode danificar veículo

### 4. Levantar o Veículo
- Levantar até pneu sair do chão
- Não levantar mais que necessário
- Verificar estabilidade do macaco
- **Nunca:** Colocar partes do corpo sob veículo levantado

### 5. Remover Pneu Furado
- Remover parafusos completamente
- Retirar pneu com cuidado
- Colocar em local seguro
- Não deixar no meio da via

### 6. Instalar Estepe
- Alinhar furos do estepe com parafusos
- Colocar estepe no lugar
- Inserir parafusos manualmente primeiro
- Apertar com mão até ficar firme

### 7. Abaixar e Apertar
- Abaixar veículo cuidadosamente
- Remover macaco
- Apertar parafusos em estrela (cruz)
- Apertar bem, mas sem exagero
- Verificar se está firme

### 8. Guardar e Verificar
- Guardar pneu furado
- Guardar ferramentas
- Verificar pressão do estepe
- Retirar sinalização
- Dirigir com cuidado (estepe tem limitações)

## Segurança Durante a Troca

### ⚠️ Cuidados Importantes
- **Nunca:** Colocar partes do corpo sob veículo levantado
- **Sempre:** Usar macaco adequado ao peso do veículo
- **Verificar:** Estabilidade antes de trabalhar
- **Sinalizar:** Sempre sinalizar adequadamente
- **Local:** Sempre fora da pista

### ✅ Boas Práticas
- Trabalhar em local seguro
- Usar luvas se disponíveis
- Verificar ferramentas antes
- Seguir sequência correta
- Verificar após troca

## Limitações do Estepe

### Estepe Normal
- **Velocidade máxima:** Geralmente 80 km/h
- **Distância máxima:** Verificar manual do veículo
- **Temporário:** Trocar por pneu normal o quanto antes

### Estepe "Donut" (Pneu de Emergência)
- **Velocidade máxima:** Geralmente 80 km/h
- **Distância máxima:** Geralmente 80 km
- **Temporário:** Trocar imediatamente

### Pneu Run-Flat
- Permite continuar dirigindo mesmo furado
- Velocidade reduzida
- Distância limitada
- Trocar o quanto antes

## Manutenção do Estepe

### Verificações Regulares
- **Pressão:** Mensalmente
- **Estado:** Verificar rachaduras
- **Validade:** Pneus envelhecem mesmo sem uso

### Quando Trocar Estepe
- Se estiver muito antigo
- Se apresentar rachaduras
- Se perder pressão constantemente
- Se não estiver em condições de uso

## Dicas Importantes

### Antes de Viajar
- Verificar pressão de todos os pneus
- Verificar estado do estepe
- Verificar ferramentas
- Verificar macaco

### Durante a Viagem
- Verificar pneus periodicamente
- Observar comportamento do veículo
- Parar se notar algo estranho

### Após Troca
- Trocar estepe por pneu normal o quanto antes
- Verificar alinhamento se necessário
- Verificar balanceamento
- Reparar ou trocar pneu furado

## Dicas para o Exame

- **Conheça sequência:** Soltar antes de levantar
- **Entenda segurança:** Nunca sob veículo levantado
- **Saiba limitações:** Do estepe
- **Compreenda manutenção:** Verificações regulares

## Conclusão

Saber trocar um pneu é uma habilidade essencial para todo condutor. Embora seja uma situação indesejada, estar preparado e saber fazer corretamente garante segurança e evita problemas maiores. Lembre-se sempre da segurança e siga os passos corretamente!`
      }
    ]
  }
];
