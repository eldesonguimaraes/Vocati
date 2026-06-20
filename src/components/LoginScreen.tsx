/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Mail, Lock, ShieldAlert, ArrowRight, UserCheck } from 'lucide-react';
import { UserRole } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (role: UserRole) => void;
  onGoToRegister: () => void;
}

export default function LoginScreen({
  onLoginSuccess,
  onGoToRegister,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor preencha todos os campos cadastrais.');
      return;
    }
    setError('');
    setLoading(true);

    // Simulate login matches
    setTimeout(() => {
      setLoading(false);
      if (email.includes('admin')) {
        onLoginSuccess('admin');
      } else if (email.includes('lider')) {
        onLoginSuccess('lider');
      } else if (email.includes('superadmin')) {
        onLoginSuccess('superadmin');
      } else {
        onLoginSuccess('voluntario');
      }
    }, 600);
  };

  const handleShortcutLogin = (role: UserRole) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(role);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-bg-light dark:bg-bg-dark p-4 transition-colors">
      <div className="w-full max-w-md mx-auto bg-white dark:bg-[#18181B] border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8 shadow-2xl space-y-6">
        
        {/* Brand visual header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-brand/10 text-brand">
            <Sparkles className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <h1 className="font-display font-medium text-2xl text-slate-950 dark:text-white tracking-tight">
            Seja bem-vindo ao Vocati
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Plataforma SaaS para Organização de Multi-Igrejas, Escalas e Gestão de Voluntariados
          </p>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleManualSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">
              Endereço de E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                id="login-email"
                type="email" 
                placeholder="exemplo@vocati.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl text-xs focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">
                Senha de Acesso
              </label>
              <button 
                type="button"
                onClick={() => alert('Para este protótipo de validação de frontend, use os botões rápidos de 1-tap listados abaixo!')}
                className="text-[10px] font-semibold text-brand hover:underline"
              >
                Esqueci minha senha?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                id="login-password"
                type="password" 
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl text-xs focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/40 text-rose-500 text-xs">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#8c54ff] hover:bg-[#7a49e0] text-white font-medium py-3 px-6 rounded-2xl text-sm shadow-xl shadow-[#8c54ff]/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <span>Entrar no Sistema</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-100 dark:border-slate-800"></span>
          </div>
          <div className="relative flex justify-center text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            <span className="bg-white dark:bg-[#18181B] px-3">Atalhos rápidos (1-Tap!)</span>
          </div>
        </div>

        {/* Roles Quick Access Shortcuts */}
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => handleShortcutLogin('voluntario')}
            className="p-3 text-left bg-slate-50 dark:bg-[#0D0B12]/50 hover:bg-brand/5 dark:hover:bg-brand/10 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/50 hover:border-brand/30 dark:hover:border-brand/40 rounded-2xl transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1 text-slate-400 group-hover:text-brand">
              <UserCheck className="w-4 h-4 text-brand" />
              <span className="text-[9px] font-mono bg-brand/10 text-brand px-1 py-0.5 rounded uppercase font-bold tracking-wider">Rápido</span>
            </div>
            <span className="text-xs font-bold block">Voluntário</span>
            <span className="text-[10px] text-slate-400">Mateus - Tecladista</span>
          </button>

          <button 
            onClick={() => handleShortcutLogin('lider')}
            className="p-3 text-left bg-slate-50 dark:bg-[#0D0B12]/50 hover:bg-brand/5 dark:hover:bg-brand/10 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/50 hover:border-brand/30 dark:hover:border-brand/40 rounded-2xl transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1 text-slate-400 group-hover:text-brand">
              <UserCheck className="w-4 h-4 text-brand" />
              <span className="text-[9px] font-mono bg-brand/10 text-brand px-1 py-0.5 rounded uppercase font-bold tracking-wider">Rápido</span>
            </div>
            <span className="text-xs font-bold block">Líder</span>
            <span className="text-[10px] text-slate-400">Milena - Escalas</span>
          </button>

          <button 
            onClick={() => handleShortcutLogin('admin')}
            className="p-3 text-left bg-slate-50 dark:bg-[#0D0B12]/50 hover:bg-brand/5 dark:hover:bg-brand/10 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/50 hover:border-brand/30 dark:hover:border-brand/40 rounded-2xl transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1 text-slate-400 group-hover:text-brand">
              <UserCheck className="w-4 h-4 text-brand" />
              <span className="text-[9px] font-mono bg-brand/10 text-brand px-1 py-0.5 rounded uppercase font-bold tracking-wider">Rápido</span>
            </div>
            <span className="text-xs font-bold block">Admin</span>
            <span className="text-[10px] text-slate-400">Eldeson - Relatórios</span>
          </button>

          <button 
            onClick={() => handleShortcutLogin('superadmin')}
            className="p-3 text-left bg-slate-50 dark:bg-[#0D0B12]/50 hover:bg-brand/5 dark:hover:bg-brand/10 text-slate-800 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800/50 hover:border-brand/30 dark:hover:border-brand/40 rounded-2xl transition-all group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1 text-slate-400 group-hover:text-brand">
              <UserCheck className="w-4 h-4 text-brand" />
              <span className="text-[9px] font-mono bg-brand/10 text-brand px-1 py-0.5 rounded uppercase font-bold tracking-wider">Rápido</span>
            </div>
            <span className="text-xs font-bold block">Super Admin</span>
            <span className="text-[10px] text-slate-400">Renata - SaaS</span>
          </button>
        </div>

        {/* SaaS Register Redirection Link */}
        <div className="text-center pt-2">
          <button 
            type="button"
            onClick={onGoToRegister}
            className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
          >
            <span>Deseja cadastrar sua igreja? Comece grátis</span>
            <ArrowRight className="w-3 h-3 text-brand" />
          </button>
        </div>

      </div>
    </div>
  );
}
