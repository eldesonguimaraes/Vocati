/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  initMockDatabase, 
  getChurches, 
  getActiveChurchId, 
  setActiveChurchId, 
  getUsers, 
  getActiveUser, 
  switchActiveUser, 
  getSchedules, 
  getTrades, 
  getAchievements, 
  getStarEvents, 
  getAnnouncements, 
  getDevotionals, 
  getMinistries, 
  confirmSchedule, 
  declineSchedule, 
  createSchedule, 
  createTradeRequest, 
  acceptTradeRequest, 
  readDevotional, 
  recordCheckin, 
  updateSaaSPlan,
  updateUserProfile 
} from './mockData';
import { Church, User, Schedule, TradeRequest, Achievement, StarEvent, Announcement, Devotional, Ministry, UserRole } from './types';

// Importing all modularized screens
import Header from './components/Header';
import BottomNavigation from './components/BottomNavigation';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import DashboardScreen from './components/DashboardScreen';
import SchedulesScreen from './components/SchedulesScreen';
import TradesScreen from './components/TradesScreen';
import CheckinScreen from './components/CheckinScreen';
import GamificationScreen from './components/GamificationScreen';
import MessagesScreen from './components/MessagesScreen';
import DevotionalsScreen from './components/DevotionalsScreen';
import ProfileScreen from './components/ProfileScreen';
import MinistriesScreen from './components/MinistriesScreen';
import AdminUsersScreen from './components/AdminUsersScreen';
import AdminSchedulesScreen from './components/AdminSchedulesScreen';
import AdminReportsScreen from './components/AdminReportsScreen';
import AdminSettingsScreen from './components/AdminSettingsScreen';

import { 
  Building2, 
  Users, 
  TrendingUp, 
  Settings, 
  Megaphone, 
  AlertTriangle, 
  HelpCircle, 
  FileSpreadsheet, 
  CalendarDays 
} from 'lucide-react';

export default function App() {
  const [initDone, setInitDone] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true); // Default logged-in since shortcut profile picks are super convenient
  const [showRegister, setShowRegister] = useState(false);

  // Core Data State
  const [user, setUser] = useState<User | null>(null);
  const [churches, setChurches] = useState<Church[]>([]);
  const [activeChurchId, setActiveChurchId] = useState('c-1');
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [trades, setTrades] = useState<TradeRequest[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [starEvents, setStarEvents] = useState<StarEvent[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [devotionals, setDevotionals] = useState<Devotional[]>([]);
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [allUsersList, setAllUsersList] = useState<User[]>([]);

  // Layout states
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize DB on mount
  useEffect(() => {
    initMockDatabase();
    setInitDone(true);
    fetchData();

    // Check system preference dark mode or saved theme
    const savedTheme = localStorage.getItem('vocati_theme');
    const isSystemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && isSystemDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const fetchData = async () => {
    try {
      const activeChurch = await getActiveChurchId();
      setActiveChurchId(activeChurch);

      const chList = await getChurches();
      setChurches(chList);

      const activeUsr = await getActiveUser();
      setUser(activeUsr);

      const listUsers = await getUsers();
      setAllUsersList(listUsers);

      const sList = await getSchedules();
      setSchedules(sList);

      const tList = await getTrades();
      setTrades(tList);

      const aList = await getAchievements();
      setAchievements(aList);

      const eList = await getStarEvents();
      // Filter starEvents belonging to active user
      setStarEvents(eList.filter(evt => evt.userId === activeUsr.id));

      const annList = await getAnnouncements();
      setAnnouncements(annList);

      const devList = await getDevotionals();
      setDevotionals(devList);

      const minList = await getMinistries();
      setMinistries(minList);
    } catch (e) {
      console.error('Falha carregamento mock DB:', e);
    }
  };

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('vocati_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('vocati_theme', 'light');
    }
  };

  // Actions handlers
  const handleChurchChange = async (churchId: string) => {
    await setActiveChurchId(churchId);
    setActiveChurchId(churchId);
    await fetchData();
  };

  const handleUserChange = async (role: UserRole) => {
    let targetId = 'u-voluntario';
    if (role === 'lider') targetId = 'u-lider';
    else if (role === 'admin') targetId = 'u-admin';
    else if (role === 'superadmin') targetId = 'u-superadmin';

    const switched = await switchActiveUser(targetId);
    setUser(switched);
    
    // Auto-routes context tabs
    if (role === 'admin' || role === 'superadmin') {
      setCurrentTab('admin_dashboard');
    } else {
      setCurrentTab('dashboard');
    }
    await fetchData();
  };

  const handleLoginSuccess = async (role: UserRole) => {
    await handleUserChange(role);
    setLoggedIn(true);
    setShowRegister(false);
  };

  const handleRegisterSuccess = async (role: UserRole) => {
    await handleUserChange(role);
    setLoggedIn(true);
    setShowRegister(false);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setShowRegister(false);
  };

  // Schedules Confirm / Decline / Trade
  const handleConfirmSchedule = async (id: string) => {
    await confirmSchedule(id);
    await fetchData();
  };

  const handleDeclineSchedule = async (id: string, reason: string) => {
    await declineSchedule(id, reason);
    await fetchData();
  };

  const handleOpenTradeRequest = async (id: string, justification: string) => {
    await createTradeRequest(id, justification);
    await fetchData();
    setCurrentTab('trades'); // Redirects to visual ledger
  };

  const handleAcceptTradeRequest = async (tradeId: string, receiverId: string, receiverName: string) => {
    await acceptTradeRequest(tradeId, receiverId, receiverName);
    await fetchData();
  };

  // Admin actions
  const handleUpdateSaaSPlan = async (planId: 'starter' | 'growth' | 'kingdom') => {
    await updateSaaSPlan(activeChurchId, planId);
    await fetchData();
  };

  const handleUpdateUserRole = async (userId: string, role: UserRole) => {
    await updateUserProfile(userId, { role });
    await fetchData();
  };

  const handleAddUser = async (newUsr: Omit<User, 'id' | 'starsCount' | 'patente' | 'createdAt'>) => {
    const listUsers: User[] = JSON.parse(localStorage.getItem('vocati_users') || '[]');
    const finalized: User = {
      ...newUsr,
      id: `u-${Math.floor(Math.random() * 10000)}`,
      starsCount: 0,
      patente: 'Ministro Bronze',
      createdAt: new Date().toISOString()
    };
    listUsers.push(finalized);
    localStorage.setItem('vocati_users', JSON.stringify(listUsers));
    await fetchData();
  };

  const handleCreateNewSchedule = async (sch: Omit<Schedule, 'id' | 'churchId' | 'status' | 'createdAt'>) => {
    await createSchedule(sch);
    await fetchData();
  };

  const handleCheckinSuccess = async (isLate: boolean) => {
    if (user) {
      await recordCheckin(user.id, isLate);
      await fetchData();
    }
  };

  const handleReadDevotional = async (devotionalId: string) => {
    if (user) {
      await readDevotional(devotionalId, user.id);
      await fetchData();
    }
  };

  if (!initDone || !user) {
    return (
      <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex flex-col justify-center items-center gap-3 select-none">
        <span className="w-8 h-8 border-3 border-brand border-t-transparent rounded-full animate-spin"></span>
        <span className="text-xs font-semibold text-slate-500 block font-mono">Iniciando Banco de Dados Mocado de Vocati...</span>
      </div>
    );
  }

  // Entrance authorization gates checks
  if (!loggedIn) {
    if (showRegister) {
      return (
        <RegisterScreen 
          onRegisterSuccess={handleRegisterSuccess} 
          onGoToLogin={() => setShowRegister(false)} 
        />
      );
    }
    return (
      <LoginScreen 
        onLoginSuccess={handleLoginSuccess}
        onGoToRegister={() => setShowRegister(true)}
      />
    );
  }

  const activeChurch = churches.find(c => c.id === activeChurchId) || churches[0];

  return (
    <div className={`min-h-screen bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-slate-100 flex flex-col transition-colors pb-10`}>
      {/* Decorative indicator showing mock state to the evaluator */}
      <div className="bg-gradient-to-r from-teal-500 to-indigo-600 text-slate-950 px-4 py-1.5 text-center text-[10px] font-mono font-semibold tracking-wider flex items-center justify-center gap-2 select-none shadow">
        <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-[8px] font-bold">MOCKED PLATFORM</span>
        <span>Aperte os atalhos rápidos do menu de perfil para alternar e avaliar as visões de Voluntário, Líder e Admin!</span>
      </div>

      {/* Navigation Header */}
      <Header 
        user={user}
        churches={churches}
        activeChurchId={activeChurchId}
        onChurchChange={handleChurchChange}
        onUserChange={handleUserChange}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Container Wrapper */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        
        {/* ================= VOLUNTARIO SCENARIOS ================= */}
        {currentTab === 'dashboard' && (
          <DashboardScreen 
            user={user}
            schedules={schedules}
            announcements={announcements}
            starEvents={starEvents}
            onConfirmSchedule={handleConfirmSchedule}
            onDeclineSchedule={handleDeclineSchedule}
            onOpenTradeRequest={handleOpenTradeRequest}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'schedules' && (
          <SchedulesScreen 
            user={user}
            schedules={schedules}
          />
        )}

        {currentTab === 'trades' && (
          <TradesScreen 
            user={user}
            trades={trades}
            onAcceptTrade={handleAcceptTradeRequest}
          />
        )}

        {currentTab === 'checkin' && (
          <CheckinScreen 
            user={user}
            onCheckinSuccess={handleCheckinSuccess}
          />
        )}

        {currentTab === 'gamification' && (
          <GamificationScreen 
            user={user}
            achievements={achievements}
          />
        )}

        {currentTab === 'messages' && (
          <MessagesScreen 
            user={user}
            announcements={announcements}
            ministries={ministries}
          />
        )}

        {currentTab === 'devotionals' && (
          <DevotionalsScreen 
            user={user}
            devotionals={devotionals}
            onReadDevotional={handleReadDevotional}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileScreen 
            user={user}
            onProfileUpdated={fetchData}
          />
        )}

        {currentTab === 'ministries' && (
          <MinistriesScreen 
            ministries={ministries}
            user={user}
          />
        )}

        {/* ================= GESTOR ADMINISTRATIVO / LIDER SCENARIOS ================= */}
        {currentTab === 'admin_dashboard' && (
          <div className="space-y-6 pb-24 animate-slide-up select-none">
            {/* Header statistics */}
            <div>
              <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white">
                Painel Administrativo da Igreja
              </h2>
              <p className="text-xs text-slate-400 font-medium font-sans">
                Acompanhe o painel de KPIs, tome decisões estratégicas e filtre relatórios ministeriais de {activeChurch?.name}.
              </p>
            </div>

            {/* Quick overview of draft and analytics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div 
                onClick={() => setCurrentTab('admin_schedules')}
                className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 hover:border-indigo-400 rounded-3xl shadow-sm cursor-pointer transition-all space-y-2 group"
              >
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-2xl w-fit">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">Planejar Novas Escalas</h4>
                <p className="text-[11px] text-slate-400">Esboce cultos e distribua frentes no teclado, som, kids de forma inteligente.</p>
              </div>

              <div 
                onClick={() => setCurrentTab('admin_users')}
                className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 hover:border-indigo-400 rounded-3xl shadow-sm cursor-pointer transition-all space-y-2 group"
              >
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-2xl w-fit">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">Gerenciar Banco de Habilidades</h4>
                <p className="text-[11px] text-slate-400">Conceda privilégios de líderes de equipes e adicione novos voluntários.</p>
              </div>

              <div 
                onClick={() => setCurrentTab('admin_reports')}
                className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 hover:border-indigo-400 rounded-3xl shadow-sm cursor-pointer transition-all space-y-2 group"
              >
                <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-2xl w-fit">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 transition-colors">Monitorar Quórum e Estafa</h4>
                <p className="text-[11px] text-slate-400">Verifique taxas globais de presença via GPS/QR Code e evite o burnout.</p>
              </div>
            </div>

            {/* Quick pending trades approval view */}
            <div className="p-5 bg-amber-50/25 dark:bg-amber-950/15 border border-amber-100 dark:border-amber-955 rounded-3xl flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-850 dark:text-white block">Auditoria Geral Vocati:</span>
                <p className="text-[11px] text-slate-500 leading-relaxed max-w-2xl leading-relaxed">
                  As permutas de mídias são autogeridas. O membro solicita uma troca, e qualquer colega habilitado pode assumir com 1-tap. Você não precisa atuar manualmente! O software realoca escalas e credita estrelas aos ajudantes de forma totalmente autônoma.
                </p>
              </div>
            </div>

            {/* Quick multi-church SaaS tier limits info */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl flex flex-wrap sm:flex-nowrap justify-between items-center gap-4">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-850 dark:text-white flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-indigo-500" />
                  <span>Configuração de Plano e Multi-Filial</span>
                </h4>
                <p className="text-[11px] text-slate-450 text-slate-400">
                  Sua igreja Vocati está utilizando o plano <strong className="uppercase text-indigo-650 dark:text-indigo-400">{activeChurch?.planId}</strong>.
                </p>
              </div>
              <button 
                onClick={() => setCurrentTab('admin_settings')}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Gerenciar Faturamento SaaS
              </button>
            </div>
          </div>
        )}

        {currentTab === 'admin_users' && (
          <AdminUsersScreen 
            users={allUsersList}
            onUpdateUserRole={handleUpdateUserRole}
            onAddUser={handleAddUser}
          />
        )}

        {currentTab === 'admin_schedules' && (
          <AdminSchedulesScreen 
            users={allUsersList}
            ministries={ministries}
            schedules={schedules}
            onCreateSchedule={handleCreateNewSchedule}
          />
        )}

        {currentTab === 'admin_reports' && (
          <AdminReportsScreen 
            users={allUsersList}
            schedules={schedules}
          />
        )}

        {currentTab === 'admin_settings' && (
          <AdminSettingsScreen 
            church={activeChurch}
            onUpdatePlan={handleUpdateSaaSPlan}
          />
        )}

      </main>

      {/* Layout footer switcher links (profile screen, directory listings) */}
      <div className="bg-slate-100/50 dark:bg-slate-950/20 py-2.5 border-t border-slate-100 dark:border-slate-850/80 mb-16 select-none">
        <div className="max-w-xl mx-auto flex justify-around text-[10px] font-semibold text-slate-550 text-slate-450">
          <button 
            onClick={() => setCurrentTab('profile')} 
            className={`hover:text-indigo-600 cursor-pointer ${currentTab === 'profile' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}`}
          >
            👤 Meu Perfil de Membro
          </button>
          <span>·</span>
          <button 
            onClick={() => setCurrentTab('ministries')} 
            className={`hover:text-indigo-600 cursor-pointer ${currentTab === 'ministries' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}`}
          >
            📋 Guias de Canais & WhatsApp
          </button>
          <span>·</span>
          <button 
            onClick={() => setCurrentTab('devotionals')} 
            className={`hover:text-indigo-600 cursor-pointer ${currentTab === 'devotionals' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}`}
          >
            📖 Leitura Devocional (+5 ⭐)
          </button>
        </div>
      </div>

      {/* Floating Bottom Navigator for smart phone-height thumbs */}
      <BottomNavigation 
        currentTab={currentTab}
        onChangeTab={(tab) => setCurrentTab(tab)}
        userRole={user.role}
      />
    </div>
  );
}
