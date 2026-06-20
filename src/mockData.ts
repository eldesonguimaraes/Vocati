import { 
  Church, 
  User, 
  UserIndisponibility, 
  Ministry, 
  Schedule, 
  TradeRequest, 
  Achievement, 
  StarEvent, 
  Announcement, 
  ChatMessage, 
  Devotional 
} from './types';

// Static keys for localStorage
const KEYS = {
  CHURCHES: 'vocati_churches',
  USERS: 'vocati_users',
  ACTIVE_USER_ID: 'vocati_active_user_id',
  INDISPONIBILITIES: 'vocati_indisponibilities',
  MINISTRIES: 'vocati_ministries',
  SCHEDULES: 'vocati_schedules',
  TRADES: 'vocati_trades',
  ACHIEVEMENTS: 'vocati_achievements',
  STAR_EVENTS: 'vocati_star_events',
  ANNOUNCEMENTS: 'vocati_announcements',
  CHAT_MESSAGES: 'vocati_chat_messages',
  DEVOTIONALS: 'vocati_devotionals',
  CURRENT_CHURCH_ID: 'vocati_current_church_id',
};

// Initial static seed data
const INITIAL_CHURCHES: Church[] = [
  {
    id: 'c-1',
    name: 'Vocati Central',
    slug: 'igreja-central',
    cnpj: '12.345.678/0001-99',
    logoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces',
    planId: 'kingdom',
    status: 'active',
    createdAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'c-2',
    name: 'Vocati Litoral',
    slug: 'igreja-litoral',
    cnpj: '87.654.321/0001-11',
    logoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces',
    planId: 'growth',
    status: 'active',
    createdAt: '2026-02-15T12:00:00Z',
  },
  {
    id: 'c-3',
    name: 'Vocati Interior',
    slug: 'igreja-interior',
    cnpj: '55.666.777/0001-22',
    logoUrl: null,
    planId: 'starter',
    status: 'trialing',
    createdAt: '2026-05-20T16:00:00Z',
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 'u-voluntario',
    churchId: 'c-1',
    name: 'Mateus Oliveira',
    email: 'voluntario@vocati.com',
    phone: '(11) 98765-4321',
    role: 'voluntario',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    skills: ['vocal', 'teclado', 'midia'],
    starsCount: 140,
    patente: 'Ministro Bronze',
    preferences: { notifyEmail: true, notifyWhatsapp: true, notifyPush: true },
    createdAt: '2026-02-01T08:00:00Z'
  },
  {
    id: 'u-lider',
    churchId: 'c-1',
    name: 'Milena Costa (Líder)',
    email: 'lider@vocati.com',
    phone: '(11) 97777-6666',
    role: 'lider',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    skills: ['gestao', 'comunicacao', 'vocal'],
    starsCount: 380,
    patente: 'Ministro Prata',
    preferences: { notifyEmail: true, notifyWhatsapp: true, notifyPush: true },
    createdAt: '2026-01-15T09:00:00Z'
  },
  {
    id: 'u-admin',
    churchId: 'c-1',
    name: 'Eldeson Guimarães (Admin)',
    email: 'admin@vocati.com',
    phone: '(11) 98888-9999',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    skills: ['gestao', 'lideranca', 'tecnologia'],
    starsCount: 520,
    patente: 'Ministro Ouro',
    preferences: { notifyEmail: true, notifyWhatsapp: true, notifyPush: true },
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'u-superadmin',
    churchId: 'c-1',
    name: 'Renata Silva (Super Admin)',
    email: 'superadmin@vocati.com',
    phone: '(11) 99999-8888',
    role: 'superadmin',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    skills: ['estrategia', 'admin', 'auditoria'],
    starsCount: 999,
    patente: 'Sacerdote Imperial',
    preferences: { notifyEmail: true, notifyWhatsapp: true, notifyPush: true },
    createdAt: '2026-01-01T00:00:00Z'
  }
];

const INITIAL_MINISTRIES: Ministry[] = [
  {
    id: 'm-kids',
    churchId: 'c-1',
    name: 'Ministério Infantil (Kids)',
    description: 'Ensino da Palavra de forma lúdica e acolhedora para crianças de 2 a 10 anos.',
    leaderId: 'u-lider',
    leaderName: 'Milena Costa',
    color: '#EC4899', // Pink
    rolesRequired: ['Professor Principal', 'Professor Auxiliar', 'Acolhimento Infantil'],
    isActive: true,
    createdAt: '2026-01-12T14:00:00Z'
  },
  {
    id: 'm-musica',
    churchId: 'c-1',
    name: 'Ministério de Louvor',
    description: 'Adoração através de canções, arranjos e instrumentos no culto de adoração.',
    leaderId: 'u-lider',
    leaderName: 'Milena Costa',
    color: '#6366F1', // Indigo Indigo
    rolesRequired: ['Dirigente', 'Vocal', 'Guitarra', 'Violão', 'Teclado', 'Bateria', 'Baixo'],
    isActive: true,
    createdAt: '2026-01-10T09:00:00Z'
  },
  {
    id: 'm-midia',
    churchId: 'c-1',
    name: 'Mídia & Som PA',
    description: 'Controle de projeção, transmissão, câmeras, fotografia e equalização de áudio.',
    leaderId: 'u-admin',
    leaderName: 'Eldeson Guimarães',
    color: '#10B981', // Emerald
    rolesRequired: ['Operador de Som PA', 'Operador de Luz', 'Projeção / Computador', 'Fotógrafo'],
    isActive: true,
    createdAt: '2026-01-15T15:00:00Z'
  }
];

const INITIAL_SCHEDULES: Schedule[] = [
  {
    id: 'sc-1',
    churchId: 'c-1',
    ministryId: 'm-musica',
    ministryName: 'Ministério de Louvor',
    volunteerId: 'u-voluntario',
    volunteerName: 'Mateus Oliveira',
    roleInService: 'Teclado',
    date: '2026-06-07', // Tomorrow (based on system date 2026-06-06)
    timeStart: '08:30',
    timeEnd: '11:30',
    status: 'pending',
    notes: 'Traga as cifras ensaiadas da música Santo Espírito de Deus. Camisa azul escura.',
    createdAt: '2026-06-01T10:00:00Z'
  },
  {
    id: 'sc-2',
    churchId: 'c-1',
    ministryId: 'm-kids',
    ministryName: 'Ministério Infantil (Kids)',
    volunteerId: 'u-voluntario',
    volunteerName: 'Mateus Oliveira',
    roleInService: 'Professor Auxiliar',
    date: '2026-06-14', // Next Sunday
    timeStart: '18:00',
    timeEnd: '20:30',
    status: 'confirmed',
    notes: 'Trabalharemos a parábola do Filho Pródigo. Atividades lúdicas de pintura já estão na sala.',
    createdAt: '2026-06-01T11:00:00Z'
  },
  {
    id: 'sc-3',
    churchId: 'c-1',
    ministryId: 'm-midia',
    ministryName: 'Mídia & Som PA',
    volunteerId: 'u-lider',
    volunteerName: 'Milena Costa',
    roleInService: 'Fotógrafo',
    date: '2026-06-07',
    timeStart: '18:00',
    timeEnd: '21:00',
    status: 'confirmed',
    notes: 'Cobrir o batismo e registrar momentos dos membros no hall de entrada.',
    createdAt: '2026-06-02T09:00:00Z'
  }
];

const INITIAL_TRADES: TradeRequest[] = [
  {
    id: 'tr-1',
    churchId: 'c-1',
    scheduleId: 'sc-1', // Volunteer wants to trade keyboard next Sunday morning
    requesterId: 'u-voluntario',
    requesterName: 'Mateus Oliveira',
    receiverId: null,
    receiverName: null,
    targetDate: '2026-06-07',
    ministryName: 'Ministério de Louvor',
    roleInService: 'Teclado',
    status: 'open',
    justification: 'Infelizmente estarei em viagem a trabalho programada no domingo de manhã.',
    createdAt: '2026-06-05T14:00:00Z'
  }
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ac-1',
    title: 'Servo Fiel',
    description: 'Confirme e execute com integridade 5 escalas consecutivas sem atrasos.',
    iconName: 'ShieldCheck',
    starsReward: 50,
    unlockedAt: '2026-04-12T11:00:00Z'
  },
  {
    id: 'ac-2',
    title: 'Parceiro Kids',
    description: 'Auxilie no Ministério Infantil Kids por no mínimo 3 ocasiões.',
    iconName: 'Heart',
    starsReward: 30,
    unlockedAt: null
  },
  {
    id: 'ac-3',
    title: 'Pontualidade de Elite',
    description: 'Chegue com pelo menos 15 minutos de antecedência (via GPS check-in) por 3 cultos.',
    iconName: 'Clock',
    starsReward: 40,
    unlockedAt: null
  },
  {
    id: 'ac-4',
    title: 'Sentinela da Comunidade',
    description: 'Ajude um colega assumindo uma troca de turno em cima da hora.',
    iconName: 'ArrowLeftRight',
    starsReward: 60,
    unlockedAt: '2026-05-30T10:00:00Z'
  }
];

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'an-1',
    churchId: 'c-1',
    title: 'Almoço Coletivo de Voluntários',
    content: 'Próxima comunhão unificada de todas as equipes será no dia 14/06 às 12h no auditório social. Hambúrgueres gourmet liberados! Confirme sua participação no grupo.',
    authorId: 'u-admin',
    authorName: 'Eldeson Guimarães',
    priority: 'high',
    createdAt: '2026-06-05T18:00:00Z'
  },
  {
    id: 'an-2',
    churchId: 'c-1',
    title: 'Novo Manual Técnico de Som',
    content: 'O novo guia rápido de equalização do console digital do púlpito foi disponibilizado na sala de controle e no portal do voluntário. Por favor, revisem os novos limites e configurações de decibéis.',
    authorId: 'u-admin',
    authorName: 'Eldeson Guimarães',
    priority: 'medium',
    createdAt: '2026-06-04T12:00:00Z'
  }
];

const INITIAL_DEVOTIONALS: Devotional[] = [
  {
    id: 'dev-1',
    churchId: 'c-1',
    title: 'A Nobreza de Servir sem Vaidade',
    content: `## Servir é a Expressão Máxima do Amor

"Porque o Filho do homem também não veio para ser servido, mas para servir e dar a sua vida em resgate de muitos." - **Marcos 10:45**

No voluntariado da igreja local, é fácil sermos levados pela rotina técnica. O som bem ajustado, o teclado impecável ou a atividade perfeita com as crianças. Contudo, o que atrai os olhos de Deus não é primariamente a nossa habilidade técnica, mas sim a disposição humilde do nosso coração.

### Três Pilares da Entrega Verdadeira:
1. **Intenção Pura:** Busque a glória de Deus e o bem das pessoas, sem expectativas de holofote.
2. **Humildade Prática:** Esteja disposto a assumir tarefas invisíveis com o mesmo sorriso que serve sob as luzes do púlpito.
3. **Consistência Dedicada:** Servir com pontualidade e dedicação é um ato de adoração que expressa amor nos pequenos detalhes.

Que hoje você sirva lembrando que cada nota afinada, cada fralda trocada, cada fotograma capturado ou cada sorriso na recepção é uma oração física direcionada ao Altíssimo.

*Tenha uma excelente semana de serviço!*`,
    author: 'Pastora Aline Costa',
    publishedDate: '2026-06-06',
    readCount: 22,
    hasRead: false
  },
  {
    id: 'dev-2',
    churchId: 'c-1',
    title: 'Mantendo o Foco Diante da Fadiga',
    content: `## Recarregando as Forças no Lugar Secreto

"Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias: correrão, e não se cansarão; caminharão, e não se fatigarão." - **Isaías 40:31**

Líderes e voluntários ativos frequentemente sofrem com cansaço espiritual ou físico. Quando a escala parece pesada, lembre-se: não fomos chamados para dar o que não temos. Nosso fôlego de serviço deve brotar do nosso relacionamento íntimo com o Pai no lugar secreto de oração.

Se você está cansado hoje, aproveite este momento para descansar. Converse com seu líder da equipe se precisar de um intervalo. O Reino de Deus quer sua saúde em primeiro lugar, pois voluntários saudáveis geram vidas transformadas.`,
    author: 'Pastor Marcos',
    publishedDate: '2026-06-01',
    readCount: 45,
    hasRead: true
  }
];

const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'ch-1',
    churchId: 'c-1',
    ministryId: 'm-musica',
    senderId: 'u-lider',
    senderName: 'Milena Costa',
    senderAvatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    messageText: 'Gente, conseguiram olhar o repertório para domingo de manhã? O Mateus postou que precisa trocar a escala do teclado, alguém consegue cobrir?',
    createdAt: '2026-06-05T15:30:00Z'
  },
  {
    id: 'ch-2',
    churchId: 'c-1',
    ministryId: 'm-musica',
    senderId: 'u-voluntario',
    senderName: 'Mateus Oliveira',
    senderAvatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    messageText: 'Isso! Peço imensas desculpas, mas realmente tive esse chamado urgente de trabalho. Se alguém puder assumir o turno fico imensamente grato!',
    createdAt: '2026-06-05T15:35:00Z'
  }
];

const INITIAL_INDISPONIBILITIES: UserIndisponibility[] = [
  {
    id: 'ind-1',
    userId: 'u-voluntario',
    startDate: '2026-07-10',
    endDate: '2026-07-25',
    reason: 'Férias em família fora do estado.',
    createdAt: '2026-06-01T12:00:00Z'
  }
];

// Helper to check and initialize state
export function initMockDatabase() {
  if (!localStorage.getItem(KEYS.CHURCHES)) {
    localStorage.setItem(KEYS.CHURCHES, JSON.stringify(INITIAL_CHURCHES));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem(KEYS.ACTIVE_USER_ID)) {
    localStorage.setItem(KEYS.ACTIVE_USER_ID, 'u-voluntario');
  }
  if (!localStorage.getItem(KEYS.CURRENT_CHURCH_ID)) {
    localStorage.setItem(KEYS.CURRENT_CHURCH_ID, 'c-1');
  }
  if (!localStorage.getItem(KEYS.MINISTRIES)) {
    localStorage.setItem(KEYS.MINISTRIES, JSON.stringify(INITIAL_MINISTRIES));
  }
  if (!localStorage.getItem(KEYS.SCHEDULES)) {
    localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(INITIAL_SCHEDULES));
  }
  if (!localStorage.getItem(KEYS.TRADES)) {
    localStorage.setItem(KEYS.TRADES, JSON.stringify(INITIAL_TRADES));
  }
  if (!localStorage.getItem(KEYS.ACHIEVEMENTS)) {
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(INITIAL_ACHIEVEMENTS));
  }
  if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
  }
  if (!localStorage.getItem(KEYS.DEVOTIONALS)) {
    localStorage.setItem(KEYS.DEVOTIONALS, JSON.stringify(INITIAL_DEVOTIONALS));
  }
  if (!localStorage.getItem(KEYS.CHAT_MESSAGES)) {
    localStorage.setItem(KEYS.CHAT_MESSAGES, JSON.stringify(INITIAL_CHAT_MESSAGES));
  }
  if (!localStorage.getItem(KEYS.INDISPONIBILITIES)) {
    localStorage.setItem(KEYS.INDISPONIBILITIES, JSON.stringify(INITIAL_INDISPONIBILITIES));
  }
  if (!localStorage.getItem(KEYS.STAR_EVENTS)) {
    localStorage.setItem(KEYS.STAR_EVENTS, JSON.stringify([]));
  }
}

// REST GET / EDIT getters/setters wrappers simulating server response latency wrapping Promise

const delay = (ms = 250) => new Promise(resolve => setTimeout(resolve, ms));

export async function getChurches(): Promise<Church[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.CHURCHES) || '[]');
}

export async function getActiveChurchId(): Promise<string> {
  await delay(10);
  return localStorage.getItem(KEYS.CURRENT_CHURCH_ID) || 'c-1';
}

export async function setActiveChurchId(id: string): Promise<void> {
  await delay(10);
  localStorage.setItem(KEYS.CURRENT_CHURCH_ID, id);
}

export async function getUsers(): Promise<User[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
}

export async function getActiveUser(): Promise<User> {
  await delay();
  const id = localStorage.getItem(KEYS.ACTIVE_USER_ID) || 'u-voluntario';
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const activeUser = users.find(u => u.id === id);
  if (!activeUser) {
    // Fail-safe
    return INITIAL_USERS[0];
  }
  return activeUser;
}

export async function switchActiveUser(userId: string): Promise<User> {
  await delay(100);
  localStorage.setItem(KEYS.ACTIVE_USER_ID, userId);
  const users = await getUsers();
  return users.find(u => u.id === userId) || INITIAL_USERS[0];
}

export async function updateUserProfile(userId: string, updated: Partial<User>): Promise<User> {
  await delay(200);
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const list = users.map(u => {
    if (u.id === userId) {
      return { ...u, ...updated };
    }
    return u;
  });
  localStorage.setItem(KEYS.USERS, JSON.stringify(list));
  return list.find(u => u.id === userId)!;
}

export async function getMinistries(): Promise<Ministry[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.MINISTRIES) || '[]');
}

export async function getSchedules(): Promise<Schedule[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
}

export async function confirmSchedule(scheduleId: string): Promise<Schedule> {
  await delay(200);
  const list: Schedule[] = JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
  let updatedSchedule: Schedule | null = null;
  
  const newList = list.map(s => {
    if (s.id === scheduleId) {
      updatedSchedule = { ...s, status: 'confirmed' as const };
      return updatedSchedule;
    }
    return s;
  });
  
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(newList));
  
  // Award +5 points to the volunteer for confirming
  if (updatedSchedule) {
    await awardStars((updatedSchedule as Schedule).volunteerId, 5, 'Confirmação de Escala antecipada');
  }
  
  return updatedSchedule!;
}

export async function declineSchedule(scheduleId: string, reason: string): Promise<Schedule> {
  await delay(200);
  const list: Schedule[] = JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
  let updatedSchedule: Schedule | null = null;
  
  const newList = list.map(s => {
    if (s.id === scheduleId) {
      updatedSchedule = { ...s, status: 'declined' as const, notes: `Recusado: ${reason}` };
      return updatedSchedule;
    }
    return s;
  });
  
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(newList));
  return updatedSchedule!;
}

export async function createSchedule(schedule: Omit<Schedule, 'id' | 'churchId' | 'status' | 'createdAt'>): Promise<Schedule> {
  await delay(250);
  const list: Schedule[] = JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
  const churchId = await getActiveChurchId();
  const newSchedule: Schedule = {
    ...schedule,
    id: `sc-${Math.floor(Math.random() * 10000)}`,
    churchId,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  list.push(newSchedule);
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(list));
  return newSchedule;
}

export async function getTrades(): Promise<TradeRequest[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.TRADES) || '[]');
}

export async function createTradeRequest(scheduleId: string, justification: string): Promise<TradeRequest> {
  await delay(200);
  const schedules: Schedule[] = JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
  const targetSchedule = schedules.find(s => s.id === scheduleId);
  if (!targetSchedule) throw new Error('Escala não encontrada');

  const churchId = await getActiveChurchId();
  const trades: TradeRequest[] = JSON.parse(localStorage.getItem(KEYS.TRADES) || '[]');
  
  const newTrade: TradeRequest = {
    id: `tr-${Math.floor(Math.random() * 10000)}`,
    churchId,
    scheduleId,
    requesterId: targetSchedule.volunteerId,
    requesterName: targetSchedule.volunteerName,
    receiverId: null,
    receiverName: null,
    targetDate: targetSchedule.date,
    ministryName: targetSchedule.ministryName,
    roleInService: targetSchedule.roleInService,
    status: 'open',
    justification,
    createdAt: new Date().toISOString()
  };

  trades.push(newTrade);
  localStorage.setItem(KEYS.TRADES, JSON.stringify(trades));

  // Mark schedule status as trade_requested
  const updatedSchedules = schedules.map(s => {
    if (s.id === scheduleId) {
      return { ...s, status: 'trade_requested' as const };
    }
    return s;
  });
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(updatedSchedules));

  return newTrade;
}

export async function acceptTradeRequest(tradeId: string, receiverId: string, receiverName: string): Promise<TradeRequest> {
  await delay(300);
  const trades: TradeRequest[] = JSON.parse(localStorage.getItem(KEYS.TRADES) || '[]');
  const schedules: Schedule[] = JSON.parse(localStorage.getItem(KEYS.SCHEDULES) || '[]');
  
  const trade = trades.find(t => t.id === tradeId);
  if (!trade) throw new Error('Troca não encontrada');
  
  // Update trade request status
  const updatedTrades = trades.map(t => {
    if (t.id === tradeId) {
      return {
        ...t,
        status: 'accepted' as const,
        receiverId,
        receiverName,
      };
    }
    return t;
  });
  localStorage.setItem(KEYS.TRADES, JSON.stringify(updatedTrades));

  // Re-assign schedule to the receiver
  const updatedSchedules = schedules.map(s => {
    if (s.id === trade.scheduleId) {
      return {
        ...s,
        volunteerId: receiverId,
        volunteerName: receiverName,
        status: 'confirmed' as const, // Autoconfirme upon taking
      };
    }
    return s;
  });
  localStorage.setItem(KEYS.SCHEDULES, JSON.stringify(updatedSchedules));

  // Credit receiver +15 points for picking up a teammate's slack
  await awardStars(receiverId, 15, 'Auxílio de trocas: Assumiu escala de colega');

  return updatedTrades.find(t => t.id === tradeId)!;
}

export async function getAchievements(): Promise<Achievement[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.ACHIEVEMENTS) || '[]');
}

export async function getStarEvents(): Promise<StarEvent[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.STAR_EVENTS) || '[]');
}

export async function getAnnouncements(): Promise<Announcement[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.ANNOUNCEMENTS) || '[]');
}

export async function createAnnouncement(announcement: Omit<Announcement, 'id' | 'churchId' | 'createdAt'>): Promise<Announcement> {
  await delay(200);
  const list: Announcement[] = JSON.parse(localStorage.getItem(KEYS.ANNOUNCEMENTS) || '[]');
  const churchId = await getActiveChurchId();
  const created: Announcement = {
    ...announcement,
    id: `an-${Math.floor(Math.random() * 10000)}`,
    churchId,
    createdAt: new Date().toISOString()
  };
  list.unshift(created);
  localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(list));
  return created;
}

export async function getChatMessages(ministryId: string): Promise<ChatMessage[]> {
  await delay();
  const list: ChatMessage[] = JSON.parse(localStorage.getItem(KEYS.CHAT_MESSAGES) || '[]');
  return list.filter(m => m.ministryId === ministryId);
}

export async function sendChatMessage(ministryId: string, senderId: string, senderName: string, senderAvatarUrl: string | null, messageText: string): Promise<ChatMessage> {
  await delay(100);
  const list: ChatMessage[] = JSON.parse(localStorage.getItem(KEYS.CHAT_MESSAGES) || '[]');
  const churchId = await getActiveChurchId();
  const created: ChatMessage = {
    id: `ch-${Math.floor(Math.random() * 100000)}`,
    churchId,
    ministryId,
    senderId,
    senderName,
    senderAvatarUrl,
    messageText,
    createdAt: new Date().toISOString()
  };
  list.push(created);
  localStorage.setItem(KEYS.CHAT_MESSAGES, JSON.stringify(list));
  return created;
}

export async function getDevotionals(): Promise<Devotional[]> {
  await delay();
  return JSON.parse(localStorage.getItem(KEYS.DEVOTIONALS) || '[]');
}

export async function readDevotional(devotionalId: string, userId: string): Promise<Devotional> {
  await delay(200);
  const list: Devotional[] = JSON.parse(localStorage.getItem(KEYS.DEVOTIONALS) || '[]');
  let targetDev: Devotional | null = null;
  
  const newList = list.map(d => {
    if (d.id === devotionalId) {
      targetDev = { ...d, readCount: d.readCount + 1, hasRead: true };
      return targetDev;
    }
    return d;
  });
  
  localStorage.setItem(KEYS.DEVOTIONALS, JSON.stringify(newList));
  
  // Award +5 points for reading spiritually of the devotional
  await awardStars(userId, 5, `Leitura devocional concluída: ${targetDev?.title}`);
  
  return targetDev!;
}

export async function getIndisponibilities(userId: string): Promise<UserIndisponibility[]> {
  await delay();
  const list: UserIndisponibility[] = JSON.parse(localStorage.getItem(KEYS.INDISPONIBILITIES) || '[]');
  return list.filter(ind => ind.userId === userId);
}

export async function addIndisponibility(userId: string, startDate: string, endDate: string, reason: string): Promise<UserIndisponibility> {
  await delay(200);
  const list: UserIndisponibility[] = JSON.parse(localStorage.getItem(KEYS.INDISPONIBILITIES) || '[]');
  const created: UserIndisponibility = {
    id: `ind-${Math.floor(Math.random() * 10000)}`,
    userId,
    startDate,
    endDate,
    reason,
    createdAt: new Date().toISOString()
  };
  list.push(created);
  localStorage.setItem(KEYS.INDISPONIBILITIES, JSON.stringify(list));
  return created;
}

export async function deleteIndisponibility(indisponibilityId: string): Promise<void> {
  await delay(100);
  const list: UserIndisponibility[] = JSON.parse(localStorage.getItem(KEYS.INDISPONIBILITIES) || '[]');
  const newList = list.filter(item => item.id !== indisponibilityId);
  localStorage.setItem(KEYS.INDISPONIBILITIES, JSON.stringify(newList));
}

export async function recordCheckin(userId: string, isLate: boolean = false): Promise<void> {
  await delay(300);
  const points = isLate ? 5 : 10;
  const reason = isLate ? 'Check-in realizado (Presença física - Atraso leve)' : 'Check-in Realizado pontualmente (+10 Estrelas)';
  await awardStars(userId, points, reason);
}

// Low-level helper to credit user stars count and record in StarEvent log
async function awardStars(userId: string, points: number, reason: string): Promise<void> {
  const users: User[] = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
  const starEvents: StarEvent[] = JSON.parse(localStorage.getItem(KEYS.STAR_EVENTS) || '[]');
  
  const updatedUsers = users.map(u => {
    if (u.id === userId) {
      const newBalance = u.starsCount + points;
      // Recalc badge
      let patente = u.patente;
      if (newBalance >= 500) patente = 'Sacerdote Imperial';
      else if (newBalance >= 400) patente = 'Ministro Diamante';
      else if (newBalance >= 300) patente = 'Ministro Ouro';
      else if (newBalance >= 200) patente = 'Ministro Prata';
      else if (newBalance >= 100) patente = 'Ministro Bronze';
      
      // Also potentially trigger achievement unlock for first check-in
      return {
        ...u,
        starsCount: newBalance,
        patente,
      };
    }
    return u;
  });
  
  localStorage.setItem(KEYS.USERS, JSON.stringify(updatedUsers));
  
  const newEvent: StarEvent = {
    id: `evt-${Math.floor(Math.random() * 100000)}`,
    userId,
    points,
    reason,
    createdAt: new Date().toISOString()
  };
  starEvents.unshift(newEvent);
  localStorage.setItem(KEYS.STAR_EVENTS, JSON.stringify(starEvents));
}

// Setup SaaS pricing plan simulation for Admin Settings
export async function updateSaaSPlan(churchId: string, planId: 'starter' | 'growth' | 'kingdom'): Promise<Church> {
  await delay(200);
  const list: Church[] = JSON.parse(localStorage.getItem(KEYS.CHURCHES) || '[]');
  let updatedChurch: Church | null = null;
  const newList = list.map(c => {
    if (c.id === churchId) {
      updatedChurch = { ...c, planId };
      return updatedChurch;
    }
    return c;
  });
  localStorage.setItem(KEYS.CHURCHES, JSON.stringify(newList));
  return updatedChurch!;
}
