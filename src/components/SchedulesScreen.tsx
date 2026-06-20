/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, Check, AlertCircle, ArrowLeftRight, UserCheck, ShieldClose, Hourglass } from 'lucide-react';
import { Schedule, User } from '../types';

interface SchedulesScreenProps {
  user: User;
  schedules: Schedule[];
}

export default function SchedulesScreen({
  user,
  schedules,
}: SchedulesScreenProps) {
  const [filter, setFilter] = useState<'future' | 'past'>('future');

  const mySchedules = schedules.filter(s => s.volunteerId === user.id);

  // Grouping schedules by date
  const isFuture = (dateStr: string) => {
    const today = new Date('2026-06-06'); // static baseline reference
    const checkDate = new Date(dateStr);
    return checkDate >= today;
  };

  const filteredSchedules = mySchedules.filter(s => {
    if (filter === 'future') return isFuture(s.date) && s.status !== 'declined';
    return !isFuture(s.date) || s.status === 'declined';
  }).sort((a,b) => {
    if (filter === 'future') return new Date(a.date).getTime() - new Date(b.date).getTime();
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="space-y-5 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
          Sua Agenda de Serviços
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Acompanhe suas convocações e ministre com integridade e amor.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex border border-slate-100 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-950/40 p-1 rounded-2xl gap-1">
        <button
          onClick={() => setFilter('future')}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-xl transition-all h-8 flex items-center justify-center cursor-pointer ${
            filter === 'future' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Próximas Escalas ({mySchedules.filter(s => isFuture(s.date) && s.status !== 'declined').length})
        </button>
        <button
          onClick={() => setFilter('past')}
          className={`flex-1 py-2 text-center text-xs font-semibold rounded-xl transition-all h-8 flex items-center justify-center cursor-pointer ${
            filter === 'past' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Histórico e Dispensas
        </button>
      </div>

      {/* Grid List */}
      <div className="flex flex-col gap-3">
        {filteredSchedules.length > 0 ? (
          filteredSchedules.map((s) => {
            const dateParsed = new Date(s.date).toLocaleDateString('pt-BR', { 
              weekday: 'long', 
              day: 'numeric', 
              month: 'long', 
              year: 'numeric' 
            });

            return (
              <div 
                key={s.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-850 hover:border-indigo-200 dark:hover:border-indigo-900 transition-colors shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                      {s.ministryName}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Papel: <strong className="text-indigo-600 dark:text-indigo-400">{s.roleInService}</strong>
                    </h3>
                  </div>

                  {/* Status Indicator Badges */}
                  <span>
                    {s.status === 'confirmed' && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-full">
                        <UserCheck className="w-3 h-3" />
                        <span>Confirmado</span>
                      </span>
                    )}
                    {s.status === 'pending' && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/20 rounded-full">
                        <Hourglass className="w-3 h-3" />
                        <span>Pendente</span>
                      </span>
                    )}
                    {s.status === 'trade_requested' && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 px-2 py-0.5 bg-amber-50 dark:bg-amber-950/20 rounded-full">
                        <ArrowLeftRight className="w-3 h-3" />
                        <span>Em Permuta</span>
                      </span>
                    )}
                    {s.status === 'declined' && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider text-rose-500 px-2 py-0.5 bg-rose-50 dark:bg-rose-950/20 rounded-full">
                        <ShieldClose className="w-3 h-3" />
                        <span>Dispensado</span>
                      </span>
                    )}
                  </span>
                </div>

                {/* Date / Hours Timeline */}
                <div className="flex gap-4 p-2.5 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-850/50">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-350 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span className="capitalize">{dateParsed}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-350 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{s.timeStart} - {s.timeEnd}</span>
                  </div>
                </div>

                {/* Leader Note Context */}
                {s.notes && (
                  <div className="text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 dark:border-slate-850 pt-2 shrink-0">
                    <span className="font-semibold block text-slate-405 text-[9px] uppercase tracking-wide">Diretiva do Líder:</span>
                    <span className="italic">"{s.notes}"</span>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
            <span className="text-3xl">📅</span>
            <h4 className="font-display font-medium text-sm text-slate-800 dark:text-white">Nenhum evento registrado</h4>
            <p className="text-[11px] text-slate-400 max-w-xs mx-auto">Não há convocações gravadas para o escopo selecionado.</p>
          </div>
        )}
      </div>

    </div>
  );
}
