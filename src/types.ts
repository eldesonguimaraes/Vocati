/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'superadmin' | 'admin' | 'lider' | 'voluntario';

export interface Church {
  id: string;
  name: string;
  slug: string;
  cnpj: string | null;
  logoUrl: string | null;
  planId: 'starter' | 'growth' | 'kingdom';
  status: 'active' | 'suspended' | 'trialing';
  createdAt: string;
}

export interface User {
  id: string;
  churchId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl: string | null;
  skills: string[];
  starsCount: number;
  patente: string;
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
  startDate: string;
  endDate: string;
  reason: string;
  createdAt: string;
}

export interface Ministry {
  id: string;
  churchId: string;
  name: string;
  description: string;
  leaderId: string;
  leaderName: string;
  color: string;
  rolesRequired: string[];
  isActive: boolean;
  createdAt: string;
}

export type ScheduleStatus = 'pending' | 'confirmed' | 'declined' | 'trade_requested';

export interface Schedule {
  id: string;
  churchId: string;
  ministryId: string;
  ministryName: string;
  volunteerId: string;
  volunteerName: string;
  roleInService: string;
  date: string;
  timeStart: string;
  timeEnd: string;
  status: ScheduleStatus;
  notes: string | null;
  createdAt: string;
}

export type TradeStatus = 'open' | 'pending_leader_approval' | 'accepted' | 'declined' | 'canceled';

export interface TradeRequest {
  id: string;
  churchId: string;
  scheduleId: string;
  requesterId: string;
  requesterName: string;
  receiverId: string | null;
  receiverName: string | null;
  targetDate: string;
  ministryName: string;
  roleInService: string;
  status: TradeStatus;
  justification: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  starsReward: number;
  unlockedAt: string | null;
}

export interface StarEvent {
  id: string;
  userId: string;
  points: number;
  reason: string;
  createdAt: string;
}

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
  ministryId: string;
  senderId: string;
  senderName: string;
  senderAvatarUrl: string | null;
  messageText: string;
  createdAt: string;
}

export interface Devotional {
  id: string;
  churchId: string;
  title: string;
  content: string;
  author: string;
  publishedDate: string;
  readCount: number;
  hasRead: boolean;
}
