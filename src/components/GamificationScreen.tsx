/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Trophy, 
  Award, 
  ShieldCheck, 
  Heart, 
  Clock, 
  ArrowLeftRight, 
  Lock, 
  Sparkles, 
  TrendingUp, 
  Star 
} from 'lucide-react';
import { Achievement, User } from '../types';

interface GamificationScreenProps {
  user: User;
  achievements: Achievement[];
}

export default function GamificationScreen({
  user,
  achievements,
}: GamificationScreenProps) {

  // Dynamic ranking mock lists
  const rankings = [
    { id: 'u-superadmin', name: 'Renata Silva (Super Admin)', stars: 999, patente: 'Sacerdote Imperial', rank: 1, avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100' },
    { id: 'u-admin', name: 'Eldeson Guimarães', stars: 520, patente: 'Ministro Ouro', rank: 2, avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100' },
    { id: 'u-lider', name: 'Milena Costa', stars: 380, patente: 'Ministro Prata', rank: 3, avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100' },
    { id: 'u-voluntario', name: 'Mateus Oliveira (Você)', stars: user.starsCount, patente: user.patente, rank: 4, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100' },
    { id: 'u-thiago', name: 'Thiago Nogueira', stars: 125, patente: 'Ministro Bronze', rank: 5, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100' },
  ];

  // Re-sort mock rank dynamically based on scale confirmation points updates
  const sortedRankings = [...rankings].sort((a,b) => b.stars - a.stars).map((item, idx) => ({ ...item, rank: idx + 1 }));

  // Helper mapping icon names to Lucide elements
  const renderAchievementIcon = (iconName: string, isUnlocked: boolean) => {
    const defaultClasses = `w-5 h-5 ${isUnlocked ? 'text-amber-500' : 'text-slate-400'}`;
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className={defaultClasses} />;
      case 'Heart': return <Heart className={defaultClasses} />;
      case 'Clock': return <Clock className={defaultClasses} />;
      case 'ArrowLeftRight': return <ArrowLeftRight className={defaultClasses} />;
      default: return <Award className={defaultClasses} />;
    }
  };

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-amber-500" />
          <span>Ranking & Conquistas</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium font-sans">
          Veja a classificação geral dos voluntários engajados e desbloqueie recompensas da sua caminhada.
        </p>
      </div>

      {/* Grid containing Ranking and Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEADERBOARD PANEL (Left portion) */}
        <div className="lg:col-span-6 space-y-3.5">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            <span>Quadro de Consistência Semanal</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-4.5 shadow-sm space-y-2">
            {sortedRankings.map((rk) => {
              const isMe = rk.id === 'u-voluntario';
              return (
                <div 
                  key={rk.id} 
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                    isMe 
                      ? 'bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900' 
                      : 'bg-slate-50/50 dark:bg-slate-950/25 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank index indicator */}
                    <span className={`text-xs font-mono font-extrabold w-5 text-center ${
                      rk.rank === 1 ? 'text-amber-500' : rk.rank === 2 ? 'text-slate-400' : rk.rank === 3 ? 'text-amber-800' : 'text-slate-600'
                    }`}>
                      #{rk.rank}
                    </span>

                    {/* Image */}
                    <img 
                      src={rk.avatarUrl} 
                      alt={rk.name} 
                      className="w-8 h-8 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />

                    {/* Names details */}
                    <div className="space-y-0.5">
                      <span className={`text-xs font-bold block ${isMe ? 'text-indigo-900 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        {rk.name}
                      </span>
                      <span className="text-[9px] font-mono font-medium text-slate-400 uppercase block leading-none">
                        {rk.patente}
                      </span>
                    </div>
                  </div>

                  {/* Stars balance badge */}
                  <div className="flex items-center gap-1 font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                    <span>{rk.stars}</span>
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACHIEVEMENTS / MEDALS PANEL (Right portion) */}
        <div className="lg:col-span-6 space-y-3.5">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Award className="w-4 h-4 text-indigo-500" />
            <span>Medalhas & Distintivos Unificados</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.map((ac) => {
              const isUnlocked = ac.unlockedAt !== null;
              return (
                <div 
                  key={ac.id}
                  className={`p-4 border rounded-3xl transition-all flex items-start gap-3.5 ${
                    isUnlocked 
                      ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850 shadow-sm' 
                      : 'bg-slate-100/50 dark:bg-slate-950/40 border-slate-200/40 dark:border-slate-900/60 opacity-70'
                  }`}
                >
                  <div className={`p-2.5 rounded-2xl flex-none ${
                    isUnlocked 
                      ? 'bg-amber-100/65 dark:bg-amber-950/20' 
                      : 'bg-slate-200 dark:bg-slate-900'
                  }`}>
                    {isUnlocked ? renderAchievementIcon(ac.iconName, true) : <Lock className="w-5 h-5 text-slate-400" />}
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {ac.title}
                      </h4>
                      {isUnlocked && (
                        <Sparkles className="w-3 h-3 text-amber-500 shrink-0 animate-bounce" />
                      )}
                    </div>
                    
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                      {ac.description}
                    </p>

                    <div className="flex justify-between items-center text-[9px] font-mono font-semibold pt-1">
                      <span className="text-amber-600 dark:text-amber-400">+{ac.starsReward} Estrelas</span>
                      <span className="text-slate-400">
                        {isUnlocked 
                          ? new Date(ac.unlockedAt!).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }) 
                          : 'Bloqueada'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
