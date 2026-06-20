/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeftRight, 
  UserCheck, 
  Calendar, 
  HelpCircle, 
  ArrowRight, 
  UserPlus, 
  Clock, 
  AlertCircle, 
  CheckCircle 
} from 'lucide-react';
import { TradeRequest, User } from '../types';

interface TradesScreenProps {
  user: User;
  trades: TradeRequest[];
  onAcceptTrade: (tradeId: string, receiverId: string, name: string) => void;
}

export default function TradesScreen({
  user,
  trades,
  onAcceptTrade,
}: TradesScreenProps) {
  const [filter, setFilter] = useState<'all' | 'mine'>('all');
  const [successMsg, setSuccessMsg] = useState('');

  const openTrades = trades.filter(t => t.status === 'open');
  const myTrades = trades.filter(t => t.requesterId === user.id);

  const displayList = filter === 'all' 
    ? openTrades.filter(t => t.requesterId !== user.id) // open trades from other peers
    : myTrades;

  const handleTakeScale = (trade: TradeRequest) => {
    onAcceptTrade(trade.id, user.id, user.name);
    setSuccessMsg(`Você aceitou ajudar ${trade.requesterName}! Turno assumido com sucesso. Ganhou +15 Estrelas!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-5 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
          Mural de Permutas & Trocas
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Sobrecargas de última hora? Ajude seus companheiros de ministério assumindo ou cedendo turnos.
        </p>
      </div>

      {/* Success banner toast */}
      {successMsg && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-350 rounded-2xl text-xs flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Segment controls */}
      <div className="flex border border-slate-100 dark:border-slate-800 bg-slate-110 p-1 rounded-2xl gap-1">
        <button
          onClick={() => setFilter('all')}
          className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-xl h-8 flex items-center justify-center cursor-pointer transition-all ${
            filter === 'all' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-805 dark:text-slate-400'
          }`}
        >
          Trocas Abertas de Membros ({openTrades.filter(t => t.requesterId !== user.id).length})
        </button>
        <button
          onClick={() => setFilter('mine')}
          className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-xl h-8 flex items-center justify-center cursor-pointer transition-all ${
            filter === 'mine' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-805 dark:text-slate-400'
          }`}
        >
          Minhas Solicitações ({myTrades.length})
        </button>
      </div>

      {/* Dynamic listing */}
      <div className="flex flex-col gap-3.5">
        {displayList.length > 0 ? (
          displayList.map((tr) => (
            <div 
              key={tr.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-3xl shadow-sm hover:border-indigo-100 dark:hover:border-indigo-950 transition-all flex flex-col gap-3"
            >
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                    {tr.ministryName}
                  </span>
                  
                  <h3 className="text-sm font-bold text-slate-905 dark:text-white flex items-center gap-1.5">
                    <span>Atribuição: <strong className="text-indigo-600 dark:text-indigo-400">{tr.roleInService}</strong></span>
                  </h3>
                  
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    Autor: <strong className="text-slate-705 dark:text-slate-350">{tr.requesterName}</strong>
                  </p>
                </div>

                <span>
                  {tr.status === 'open' && (
                    <span className="text-[9px] font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-full ring-1 ring-indigo-100 dark:ring-indigo-950">
                      Disponível
                    </span>
                  )}
                  {tr.status === 'accepted' && (
                    <span className="text-[9px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-full ring-1 ring-emerald-100 dark:ring-emerald-950">
                      Assumido
                    </span>
                  )}
                </span>
              </div>

              {/* Justification quote box */}
              {tr.justification && (
                <div className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-850 text-xs italic text-slate-500 dark:text-slate-350 leading-relaxed">
                  "{tr.justification}"
                </div>
              )}

              {/* Specific event schedule coordinates */}
              <div className="flex items-center gap-4 text-xs text-slate-500 font-medium p-1 my-0.5">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{new Date(tr.targetDate).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}</span>
                </div>
                <div className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Domingo</span>
                </div>
              </div>

              {/* Actions */}
              {tr.status === 'open' && tr.requesterId !== user.id && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-850">
                  <button
                    onClick={() => handleTakeScale(tr)}
                    className="w-full h-10 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white rounded-2s font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Assumir Turno de Apoio (+15 ⭐)</span>
                  </button>
                </div>
              )}

              {tr.requesterId === user.id && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-850 text-[10px] font-mono font-medium text-slate-400">
                  {tr.status === 'open' 
                    ? 'Aguardando colega manifestar apoio.' 
                    : `Assumido por: ${tr.receiverName}`}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-2">
            <span className="text-3xl">🧩</span>
            <h4 className="font-display font-medium text-sm text-slate-800 dark:text-white">Nenhum evento registrado</h4>
            <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
              Perfeito! Toda a equipe ministerial está alinhada para os próximos eventos.
            </p>
          </div>
        )}
      </div>

      {/* Gamification Callout warning info bar */}
      <div className="p-4 rounded-2xl bg-amber-50/20 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-950/25 flex gap-2.5 items-start">
        <AlertCircle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-slate-850 dark:text-white block">Instrução Ética Vocati:</span>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Ao se dispor a assumir uma escala, respeite o compromisso. Desistências em menos de 24 horas geram impacto negativo às lideranças ministeriais e deduzem 20 pontos de estrelas.
          </p>
        </div>
      </div>

    </div>
  );
}
