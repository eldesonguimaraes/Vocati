# Vocati - DATA_MODELS.md

Especificação de todos os modelos de dados (estruturas de tipagem e contratos) que o frontend do Vocati requer do backend para assegurar uma estrutura consistente e escalável.

---

## 1. Organização e Igreja (SaaS Context)

```typescript
export interface Church {
  id: string;               // Identificador único (UUID v4)
  name: string;             // Nome corporativo da igreja / filial
  slug: string;             // URL identificadora (ex: 'igreja-central')
  cnpj: string | null;      // CNPJ de registro
  logoUrl: string | null;   // URL da imagem de logo
  planId: 'starter' | 'growth' | 'kingdom'; // Identificação do plano SaaS contratado
  status: 'active' | 'suspended' | 'trialing'; // Estado da assinatura
  createdAt: string;        // ISO 8601 Timestamp
}
```

---

## 2. Usuários, Perfis e Ausências (Access Control)

```typescript
export type UserRole = 'superadmin' | 'admin' | 'lider' | 'voluntario';

export interface User {
  id: string;
  churchId: string;         // Chave estrangeira ligando à igreja
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl: string | null;
  skills: string[];         // Marcadores das habilidades do usuário (ex: 'vocal', 'bateria')
  starsCount: number;       // Quantidade total acumulada de estrelas Vocati
  patente: string;          // Patente de gamificação baseada nas estrelas
  preferences: {
    notifyEmail: boolean;
    notifyWhatsapp: boolean;
    notifyPush: boolean;
  };
  createdAt: string;
}

export interface UserIndisponibility {
  id: string;
  userId: string;
  startDate: string;        // ISO 8601 Data ("YYYY-MM-DD")
  endDate: string;          // ISO 8601 Data ("YYYY-MM-DD")
  reason: string;           // Motivo da dispensa
  createdAt: string;
}
```

---

## 3. Ministérios e Departamentos

```typescript
export interface Ministry {
  id: string;
  churchId: string;
  name: string;             // Nome do departamento (ex: 'Ministério de Música')
  description: string;
  leaderId: string;         // ID do usuário com papel 'lider' ou mais alto
  leaderName: string;       // Nome do líder do departamento
  color: string;            // Código hexadecimal de identidade visual para calendários (#6366F1)
  rolesRequired: string[];  // Lista de papéis comuns necessários (ex: ['Guitarrista', 'Baixista'])
  isActive: boolean;
  createdAt: string;
}
```

---

## 4. Escalas e Turnos (Schedules)

```typescript
export type ScheduleStatus = 'pending' | 'confirmed' | 'declined' | 'trade_requested';

export interface Schedule {
  id: string;
  churchId: string;
  ministryId: string;       // Identificador do ministério vinculador
  ministryName: string;     // Nome redundante/cacheado para reduzir joins
  volunteerId: string;      // ID do voluntário escalado
  volunteerName: string;    // Nome do voluntário
  roleInService: string;    // Papel atribuído (ex: 'Tecladista principal')
  date: string;             // ISO 8601 Data ("YYYY-MM-DD")
  timeStart: string;        // Formato "HH:MM"
  timeEnd: string;          // Formato "HH:MM"
  status: ScheduleStatus;
  notes: string | null;     // Observações específicas do líder (ex: 'Trazer camisa branca')
  createdAt: string;
}
```

---

## 5. Trocas de Turno (Trades System)

```typescript
export type TradeStatus = 'open' | 'pending_leader_approval' | 'accepted' | 'declined' | 'canceled';

export interface TradeRequest {
  id: string;
  churchId: string;
  scheduleId: string;       // ID da escala de origem do solicitante
  requesterId: string;      // ID do voluntário disponibilizando a vaga
  requesterName: string;    // Nome do voluntário solicitante
  receiverId: string | null;// ID do voluntário assumindo (nulo enquanto aberta para o grupo)
  receiverName: string | null;
  targetDate: string;       // Data original da escala a ser trocada
  status: TradeStatus;
  justification: string;    // Nota descrita pelo voluntário
  createdAt: string;
}
```

---

## 6. Gamificação, Rankings e Conquistas (Stars Tracker)

```typescript
export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;         // Nome para ícone Lucide
  starsReward: number;      // Número de estrelas ganhas ao desbloquear
  unlockedAt: string | null;// Data de desbloqueio para exibição reativa (null se bloqueado)
}

export interface StarEvent {
  id: string;
  userId: string;
  points: number;           // Valor ganho/perdido (+10, -5)
  reason: string;           // Motivo visível (ex: 'Check-in antecipado domingo')
  createdAt: string;
}

export interface LeaderboardUser {
  position: number;
  userId: string;
  name: string;
  avatarUrl: string | null;
  patente: string;
  starsCount: number;
}
```

---

## 7. Comunicações, Mural e Mensagens de Equipe

```typescript
export interface Announcement {
  id: string;
  churchId: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  churchId: string;
  ministryId: string;       // Contexto do grupo/chat
  senderId: string;
  senderName: string;
  senderAvatarUrl: string | null;
  messageText: string;
  createdAt: string;        // ISO 8601 Timestamp de auditoria
}
```

---

## 8. Devocionais Semanais

```typescript
export interface Devotional {
  id: string;
  churchId: string;
  title: string;
  content: string;          // Conteúdo em formato Markdown
  author: string;
  publishedDate: string;    // Data programada de publicação
  readCount: number;        // Contador de leituras gerais
  hasRead: boolean;         // Indicador individual
}
```
