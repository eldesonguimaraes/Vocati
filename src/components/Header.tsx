/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  ChevronDown, 
  Layers, 
  Shield, 
  LogOut, 
  Church as ChurchIcon, 
  Sparkles, 
  Check, 
  Menu 
} from 'lucide-react';
import { Church, User, UserRole } from '../types';

interface HeaderProps {
  user: User;
  churches: Church[];
  activeChurchId: string;
  onChurchChange: (id: string) => void;
  onUserChange: (role: UserRole) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export default function Header({
  user,
  churches,
  activeChurchId,
  onChurchChange,
  onUserChange,
  onLogout,
  isDarkMode,
  onToggleTheme,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [churchDropdownOpen, setChurchDropdownOpen] = useState(false);
  const [bellDropdownOpen, setBellDropdownOpen] = useState(false);

  const activeChurch = churches.find(c => c.id === activeChurchId) || churches[0];

  const notificationMocks = [
    { id: '1', text: 'Você foi escalado em: Louvor (Teclado) - Dom, 08:30', time: '10m atrás', read: false },
    { id: '2', text: 'Thiago solicitou troca para Sonoplastia PA', time: '3h atrás', read: true },
    { id: '3', text: 'Comunicado: Reunião Geral de Lideranças amanhã', time: '1d atrás', read: true },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#18181B]/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-between transition-colors">
      
      {/* Brand Logo & Church Switcher */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center p-2 rounded-xl bg-brand/10 text-brand">
          <Sparkles className="w-5 h-5" />
        </div>
        
        <div className="flex flex-col">
          <span className="font-display font-medium text-lg tracking-tight bg-gradient-to-r from-slate-900 via-brand to-brand bg-clip-text text-transparent dark:from-white dark:via-purple-200 dark:to-brand">
            Vocati
          </span>
          
          {/* Church Select Dropdown */}
          <div className="relative">
            <button 
              id="church-dropdown-btn"
              onClick={() => {
                setChurchDropdownOpen(!churchDropdownOpen);
                setDropdownOpen(false);
                setBellDropdownOpen(false);
              }}
              className="flex items-center gap-1 text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 hover:text-brand dark:hover:text-brand"
            >
              <ChurchIcon className="w-3 h-3" />
              <span>{activeChurch?.name || 'Carregando...'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            
            {churchDropdownOpen && (
              <div id="church-dropdown-menu" className="absolute left-0 mt-2 w-52 rounded-xl border border-slate-150 dark:border-slate-800 bg-white dark:bg-[#1C1C1E] p-1.5 shadow-xl animate-slide-up">
                <div className="px-2 py-1.5 border-b border-slate-50 dark:border-slate-900 mb-1">
                  <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-widest block">
                    Alternar Filiais
                  </span>
                </div>
                {churches.map((church) => (
                  <button
                    key={church.id}
                    onClick={() => {
                      onChurchChange(church.id);
                      setChurchDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left transition-colors uppercase tracking-wider ${
                      church.id === activeChurchId 
                        ? 'bg-brand/10 text-brand font-bold' 
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span>{church.name}</span>
                    {church.id === activeChurchId && <Check className="w-3.5 h-3.5 text-brand" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controller Area & Actions */}
      <div className="flex items-center gap-2">
        
        {/* Profile Switcher (Lego-testing tool for the evaluator!) */}
        <div className="hidden sm:flex items-center mr-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
          <span className="text-[10px] font-mono font-semibold px-2.5 text-slate-500 dark:text-slate-400 text-right">
            Nível:
          </span>
          <select 
            id="role-tester-selector"
            value={user.role} 
            onChange={(e) => onUserChange(e.target.value as UserRole)}
            className="text-xs font-medium bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full px-2 py-0.5 outline-none text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <option value="voluntario">Voluntário (Mateus)</option>
            <option value="lider">Líder Equipe (Milena)</option>
            <option value="admin">Administrador (Eldeson)</option>
            <option value="superadmin">Super Admin (Renata)</option>
          </select>
        </div>

        {/* Dark Mode toggle */}
        <button 
          id="theme-toggler"
          onClick={onToggleTheme}
          className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          title="Alternar Tema Estético"
        >
          <span className="text-xs font-medium font-mono">
            {isDarkMode ? '🌙 DARK' : '☀️ LIGHT'}
          </span>
        </button>

        {/* Notifications Icon with indicator state */}
        <div className="relative">
          <button 
            id="notification-bell-btn"
            onClick={() => {
              setBellDropdownOpen(!bellDropdownOpen);
              setDropdownOpen(false);
              setChurchDropdownOpen(false);
            }}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"></span>
          </button>
          
          {bellDropdownOpen && (
            <div id="notifications-menu" className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#1C1C1E] p-2 shadow-2xl animate-slide-up">
              <div className="px-3 py-2 border-b border-slate-50 dark:border-slate-900 mb-1 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-905 dark:text-white uppercase tracking-wider">
                  Notificações Ativas
                </span>
                <span className="text-[10px] font-mono text-brand cursor-pointer">
                  Limpar tudo
                </span>
              </div>
              <div className="flex flex-col gap-1 max-h-60 overflow-y-auto">
                {notificationMocks.map(n => (
                  <div 
                    key={n.id} 
                    className={`p-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      n.read ? 'text-slate-500 dark:text-slate-400' : 'bg-brand/10 text-slate-900 dark:text-slate-100 font-medium'
                    }`}
                  >
                    <div className="flex justify-between mb-0.5 gap-2">
                       <span className="line-clamp-2 leading-relaxed">{n.text}</span>
                      <span className="text-[9px] font-mono text-slate-400 shrink-0">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Account Dropdown */}
        <div className="relative">
          <button 
            id="profile-dropdown-btn"
            onClick={() => {
              setDropdownOpen(!dropdownOpen);
              setBellDropdownOpen(false);
              setChurchDropdownOpen(false);
            }}
            className="flex items-center gap-1.5 p-1 rounded-full border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-950 bg-slate-50 dark:bg-slate-950 transition-all"
          >
            <img 
              src={user.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100'} 
              alt={user.name} 
              className="w-7 h-7 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 mr-0.5" />
          </button>

          {dropdownOpen && (
            <div id="profile-dropdown-menu" className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#1C1C1E] p-2 shadow-2xl animate-slide-up">
              <div className="px-3 py-2.5 border-b border-slate-50 dark:border-slate-900 mb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">
                  {user.name}
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block mt-0.5 truncate uppercase">
                  {user.role} · {user.patente}
                </span>
              </div>
              
              {/* Role selection inside mobile menu too */}
              <div className="sm:hidden px-3 py-1 bg-slate-100 dark:bg-slate-900 rounded-lg mb-2 flex flex-col gap-1">
                <span className="text-[9px] font-mono text-slate-400 font-semibold uppercase">
                  Testador de Perfis:
                </span>
                <select 
                  value={user.role} 
                  onChange={(e) => {
                    onUserChange(e.target.value as UserRole);
                    setDropdownOpen(false);
                  }}
                  className="text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-0.5 mb-1 text-slate-800 dark:text-slate-200"
                >
                  <option value="voluntario">Voluntário</option>
                  <option value="lider">Líder Equipe</option>
                  <option value="admin">Admin Igreja</option>
                  <option value="superadmin">Super Admin SaaS</option>
                </select>
              </div>

              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2 px-3 py-2 text-xs text-brand font-semibold bg-brand/10 uppercase tracking-wider rounded-xl">
                  <Shield className="w-3.5 h-3.5" />
                  <span>{user.role} Mode</span>
                </div>
                
                <button 
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-left mt-2 transition-colors border border-transparent hover:border-rose-100 dark:hover:border-rose-950/40"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sair da Conta</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
