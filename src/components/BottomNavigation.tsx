/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  ArrowLeftRight, 
  Trophy, 
  MessageSquare,
  Users,
  Settings,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { UserRole } from '../types';

interface BottomNavigationProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  userRole: UserRole;
}

export default function BottomNavigation({
  currentTab,
  onChangeTab,
  userRole,
}: BottomNavigationProps) {

  const volunteerTabs = [
    { id: 'dashboard', label: 'Painel', icon: LayoutDashboard },
    { id: 'schedules', label: 'Escalas', icon: CalendarDays },
    { id: 'trades', label: 'Trocas', icon: ArrowLeftRight },
    { id: 'gamification', label: 'Ranking', icon: Trophy },
    { id: 'messages', label: 'Mensagens', icon: MessageSquare },
  ];

  const adminTabs = [
    { id: 'admin_dashboard', label: 'Painel ADM', icon: LayoutDashboard },
    { id: 'admin_schedules', label: 'Criar Escalas', icon: CalendarDays },
    { id: 'admin_users', label: 'Voluntários', icon: Users },
    { id: 'admin_reports', label: 'Quórum', icon: FileSpreadsheet },
    { id: 'admin_settings', label: 'Config SaaS', icon: Settings },
  ];

  const isAdminOrLeader = userRole === 'admin' || userRole === 'lider' || userRole === 'superadmin';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 transition-colors pb-safe">
      
      {/* Mini Toggle inside layout: switch view panel context easily inside bottom layout */}
      {isAdminOrLeader && (
        <div className="flex border-b border-slate-100 dark:border-slate-850 bg-slate-50 dark:bg-[#0D0B12] px-4 py-1.5 justify-around items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
            Visão Geral:
          </span>
          <div className="flex gap-1">
            <button
               onClick={() => onChangeTab('dashboard')}
               className={`px-3 py-1 text-[10px] font-semibold rounded-full transition-all uppercase tracking-wider ${
                 !currentTab.startsWith('admin_') && currentTab !== 'ministries' && currentTab !== 'profile'
                   ? 'bg-brand hover:bg-brand-hover text-white shadow-sm'
                   : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
               }`}
            >
              Portal Voluntário
            </button>
            <button
               onClick={() => onChangeTab('admin_dashboard')}
               className={`px-3 py-1 text-[10px] font-semibold rounded-full transition-all uppercase tracking-wider ${
                 currentTab.startsWith('admin_')
                   ? 'bg-brand hover:bg-brand-hover text-white shadow-sm'
                   : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
               }`}
            >
              Painel Gestor
            </button>
          </div>
        </div>
      )}

      {/* Main Tabs Area */}
      <div className="flex items-center justify-around h-15 px-2 md:max-w-xl md:mx-auto">
        {(currentTab.startsWith('admin_') && isAdminOrLeader ? adminTabs : volunteerTabs).map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id)}
              className="flex flex-col items-center justify-center flex-1 h-full py-1 text-center group select-none relative"
            >
              {isActive && (
                <span className="absolute top-0 w-8 h-1 rounded-full bg-brand" />
              )}
              
              <Icon 
                className={`w-5 h-5 transition-all duration-150 ${
                  isActive 
                    ? 'text-brand scale-110' 
                    : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                }`} 
              />
              
              <span 
                className={`text-[9px] font-medium tracking-tight mt-1 transition-all ${
                  isActive 
                    ? 'text-brand font-semibold' 
                    : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
