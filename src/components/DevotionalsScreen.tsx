/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { BookOpen, Calendar, User as UserIcon, Eye, CheckCircle2, Bookmark, ArrowLeft, Award, Sparkles, X } from 'lucide-react';
import { Devotional, User } from '../types';

interface DevotionalsScreenProps {
  user: User;
  devotionals: Devotional[];
  onReadDevotional: (devotionalId: string) => void;
}

export default function DevotionalsScreen({
  user,
  devotionals,
  onReadDevotional,
}: DevotionalsScreenProps) {
  const [selectedDev, setSelectedDev] = useState<Devotional | null>(null);
  const [celebrateStars, setCelebrateStars] = useState(false);

  const handleOpenDevotional = (dev: Devotional) => {
    setSelectedDev(dev);
  };

  const handleFinishReading = (id: string) => {
    onReadDevotional(id);
    
    // update state in modal so it reacts immediately
    if (selectedDev) {
      setSelectedDev(prev => prev ? { ...prev, hasRead: true, readCount: prev.readCount + 1 } : null);
    }
    
    setCelebrateStars(true);
    setTimeout(() => setCelebrateStars(false), 2000);
  };

  return (
    <div className="space-y-5 pb-24 animate-slide-up">
      {/* Celebration overlay */}
      {celebrateStars && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-900/30 backdrop-blur-sm pointer-events-none">
          <div className="bg-white dark:bg-slate-900 border border-indigo-400 p-6 rounded-3xl text-center shadow-2xl animate-bounce">
            <Sparkles className="w-12 h-12 text-amber-500 mx-auto mb-2 animate-spin" />
            <h4 className="font-display font-bold text-base text-slate-950 dark:text-white">Leitura concluída!</h4>
            <p className="text-xs text-slate-400 mt-1">Sua reflexão espiritual foi creditada. Ganhou +5 estrelas!</p>
          </div>
        </div>
      )}

      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
          Recanto de Devocionais Coletivas
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Edifique-se com estudos rápidos propostos pelos pastores do Reino e fature recompensas.
        </p>
      </div>

      {/* Main List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {devotionals.map((dev) => (
          <div 
            key={dev.id}
            onClick={() => handleOpenDevotional(dev)}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-850 hover:border-indigo-200 dark:hover:border-indigo-950 transition-all flex flex-col justify-between cursor-pointer shadow-sm relative group"
          >
            <div className="space-y-2.5">
              <div className="flex justify-between items-start gap-2">
                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                  dev.hasRead 
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' 
                    : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-400 animate-pulse'
                }`}>
                  {dev.hasRead ? 'Concluído' : 'Pendente (+5 ⭐)'}
                </span>

                <Bookmark className={`w-4 h-4 ${dev.hasRead ? 'text-emerald-500' : 'text-slate-350'}`} />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {dev.title}
                </h3>
                <span className="text-[10px] font-mono text-slate-400">
                  Por: {dev.author}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-400 font-medium pt-3.5 border-t border-slate-50 dark:border-slate-850/50 mt-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{new Date(dev.publishedDate).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                <span>{dev.readCount} leitores</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= READING DRAWER MODAL ================= */}
      {selectedDev && (
        <div id="devotional-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 max-h-[85vh] rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden animate-slide-up">
            
            {/* Header */}
            <div className="flex justify-between items-start pb-3 border-b border-slate-100 dark:border-slate-850 flex-none select-none">
              <button 
                onClick={() => setSelectedDev(null)}
                className="flex items-center gap-1 text-slate-400 hover:text-indigo-600 font-semibold text-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar à lista</span>
              </button>
              <button 
                onClick={() => setSelectedDev(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Scrollable text sheet */}
            <div className="flex-1 overflow-y-auto py-5 space-y-4">
              {/* Heading properties */}
              <div className="space-y-1 bg-slate-50 dark:bg-slate-950/50 p-4.5 rounded-28 border border-slate-100 dark:border-slate-850">
                <span className="text-[10px] font-mono text-indigo-650 dark:text-indigo-400 font-bold uppercase tracking-widest block">Estudo Teológico</span>
                <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 dark:text-white leading-tight">
                  {selectedDev.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2.5 text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-1">
                    <UserIcon className="w-3.5 h-3.5" />
                    <span>Lente: {selectedDev.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(selectedDev.publishedDate).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>

              {/* Text segment */}
              <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans space-y-3 px-1">
                {/* Simulated markdown splits */}
                {selectedDev.content.split('\n\n').map((paragraph, i) => {
                  if (paragraph.startsWith('## ')) {
                    return <h3 key={i} className="font-display font-bold text-base text-slate-950 dark:text-white pt-2">{paragraph.replace('## ', '')}</h3>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h4 key={i} className="font-display font-semibold text-sm text-slate-900 dark:text-indigo-200 pt-1">{paragraph.replace('### ', '')}</h4>;
                  }
                  return <p key={i} className="indent-4">{paragraph}</p>;
                })}
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="border-t border-slate-100 dark:border-slate-850 pt-4 flex items-center justify-between flex-none select-none">
              <span className="text-[10px] font-mono text-slate-400">
                Lido por {selectedDev.readCount} voluntários
              </span>

              {selectedDev.hasRead ? (
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Leitura Concluída! (+5 ⭐ faturadas)</span>
                </div>
              ) : (
                <button
                  onClick={() => handleFinishReading(selectedDev.id)}
                  className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Marcar como lido (+5 ⭐)</span>
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
