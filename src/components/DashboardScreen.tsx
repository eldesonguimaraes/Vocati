/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle, 
  X, 
  Calendar, 
  Clock, 
  Trophy, 
  AlertTriangle, 
  Megaphone, 
  Award, 
  User as UserIcon, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  Coins, 
  MapPin, 
  ArrowLeftRight 
} from 'lucide-react';
import { Schedule, Announcement, StarEvent, User } from '../types';

interface DashboardScreenProps {
  user: User;
  schedules: Schedule[];
  announcements: Announcement[];
  starEvents: StarEvent[];
  onConfirmSchedule: (id: string) => void;
  onDeclineSchedule: (id: string, reason: string) => void;
  onOpenTradeRequest: (id: string, reason: string) => void;
  onNavigateToTab: (tabId: string) => void;
}

export default function DashboardScreen({
  user,
  schedules,
  announcements,
  starEvents,
  onConfirmSchedule,
  onDeclineSchedule,
  onOpenTradeRequest,
  onNavigateToTab,
}: DashboardScreenProps) {
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null);
  const [declineReason, setDeclineReason] = useState('');
  const [tradeReason, setTradeReason] = useState('');
  const [confettiActive, setConfettiActive] = useState(false);

  // Find the closest active upcoming schedule
  const activeSchedules = schedules.filter(s => s.volunteerId === user.id && s.status !== 'declined');
  const pendingSchedule = activeSchedules.find(s => s.status === 'pending');
  const immediateSchedule = pendingSchedule || activeSchedules[0];

  const handleConfirm = (id: string) => {
    onConfirmSchedule(id);
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 2000);
  };

  const handleDeclineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeScheduleId && declineReason) {
      onDeclineSchedule(activeScheduleId, declineReason);
      setShowDeclineModal(false);
      setDeclineReason('');
      setActiveScheduleId(null);
    }
  };

  const handleTradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeScheduleId && tradeReason) {
      onOpenTradeRequest(activeScheduleId, tradeReason);
      setShowTradeModal(false);
      setTradeReason('');
      setActiveScheduleId(null);
    }
  };

  // Metas de Gamification
  const starsNeeded = 500;
  const progressRatio = Math.min((user.starsCount / starsNeeded) * 100, 100);

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Decorative Confetti Banner upon confirming schedule */}
      {confettiActive && (
        <div id="confetti-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-brand/20 backdrop-blur-sm pointer-events-none">
          <div className="bg-white dark:bg-[#1C1C1E] p-6 rounded-3xl border border-brand/50 text-center shadow-2xl animate-bounce">
            <Sparkles className="w-12 h-12 text-amber-500 mx-auto mb-2 animate-spin" />
            <h4 className="font-display font-medium text-lg text-slate-950 dark:text-white">Escala Confirmada!</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Sua presença foi informada à equipe. Você ganhou +5 estrelas!</p>
          </div>
        </div>
      )}

      {/* Greeting Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-medium text-3xl tracking-tight text-slate-900 dark:text-white pb-0.5">
            Olá, {user.name.split(' ')[0]}!
          </h2>
          <p className="text-xs font-normal text-slate-500 dark:text-slate-400">
            Sua liderança deseja uma excelente semana de serviço.
          </p>
        </div>
        <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button 
            onClick={() => onNavigateToTab('checkin')}
            className="flex items-center gap-1.5 px-4 py-2.5 text-[10px] uppercase tracking-wider font-semibold bg-[#8c54ff] hover:bg-[#7a49e0] text-white rounded-xl shadow-lg shadow-[#8c54ff]/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Check-in</span>
          </button>
        </div>
      </div>

      {/* Immediate scale card context callout */}
      {immediateSchedule ? (
        <div className={`p-6 rounded-[2rem] border relative transition-all ${
          immediateSchedule.status === 'confirmed' 
            ? 'bg-emerald-50/40 dark:bg-emerald-950/10 border-emerald-150 dark:border-emerald-900/40' 
            : immediateSchedule.status === 'trade_requested'
              ? 'bg-amber-50/40 dark:bg-amber-950/10 border-amber-150 dark:border-amber-900/40'
              : 'bg-white dark:bg-[#18181B] border-slate-150 dark:border-slate-800 shadow-xl'
        }`}>
          <div className="flex justify-between items-start gap-4 mb-3">
            <div className="space-y-1.5">
              <span className={`text-[9px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${
                immediateSchedule.status === 'confirmed'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                  : immediateSchedule.status === 'trade_requested'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400'
                    : 'bg-brand/10 text-brand font-bold'
              }`}>
                {immediateSchedule.status === 'confirmed' ? 'Confirmado para o serviço' : immediateSchedule.status === 'trade_requested' ? 'Troca solicitada' : 'Aguardando confirmação'}
              </span>
              <h3 className="font-display font-medium text-xl text-slate-955 dark:text-white pt-1">
                {immediateSchedule.ministryName}
              </h3>
              <p className="text-xs font-normal text-slate-500 dark:text-slate-400">
                Atribuição: <strong className="text-brand font-semibold">{immediateSchedule.roleInService}</strong>
              </p>
            </div>
          </div>

          {/* Details list */}
          <div className="grid grid-cols-2 gap-3.5 py-3 border-y border-slate-100 dark:border-slate-850 my-3">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wild block">Data</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {new Date(immediateSchedule.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wild block">Horário</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {immediateSchedule.timeStart} às {immediateSchedule.timeEnd}
                </span>
              </div>
            </div>
          </div>

          {/* Leader Notes */}
          {immediateSchedule.notes && (
            <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-2xl border border-slate-100 dark:border-slate-850 text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              <span className="font-semibold block text-slate-400 mb-0.5 uppercase tracking-wide text-[9px] font-mono">
                Observações de Liderança
              </span>
              <span>{immediateSchedule.notes}</span>
            </div>
          )}

          {/* Dynamic Actions with One-Touch Confirm */}
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            {immediateSchedule.status === 'pending' && (
              <>
                <button 
                  onClick={() => handleConfirm(immediateSchedule.id)}
                  className="flex-1 shrink-0 h-11 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-700 text-white rounded-2s font-semibold text-xs transition-transform active:scale-[0.98] cursor-pointer"
                >
                  Confirmar Escala
                </button>
                <button 
                  onClick={() => {
                    setActiveScheduleId(immediateSchedule.id);
                    setShowDeclineModal(true);
                  }}
                  className="px-4 h-11 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-s font-semibold text-xs hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  Declinar
                </button>
              </>
            )}

            {immediateSchedule.status === 'confirmed' && (
              <button 
                onClick={() => {
                  setActiveScheduleId(immediateSchedule.id);
                  setShowTradeModal(true);
                }}
                className="w-full h-11 bg-brand/5 dark:bg-brand/15 hover:bg-brand/10 text-brand rounded-2s font-semibold text-xs flex items-center justify-center gap-1.5 px-4 border border-brand/20 transition-all cursor-pointer uppercase tracking-wider"
              >
                <ArrowLeftRight className="w-4 h-4 text-brand" />
                <span>Solicitar Permuta (Trocar Escala)</span>
              </button>
            )}

            {immediateSchedule.status === 'trade_requested' && (
              <div className="w-full p-2 text-center text-xs font-medium font-mono text-amber-600 bg-amber-50 dark:bg-amber-950/20 rounded-xl">
                Aguardando voluntários assumirem seu posto no mural de trocas...
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl space-y-2">
          <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="font-display font-medium text-sm text-slate-800 dark:text-white">Nenhuma escala pendente</h3>
          <p className="text-xs text-slate-400">Parabéns! Suas escalas agendadas estão em perfeita ordem.</p>
        </div>
      )}

      {/* High-Contrast Announcement News slider ticker */}
      {announcements.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-brand" />
            <span>Mural de Recados & Avisos Coletivos</span>
          </h3>

          <div className="flex flex-col gap-2">
            {announcements.slice(0, 1).map((ann) => (
              <div 
                key={ann.id}
                onClick={() => onNavigateToTab('messages')}
                className="p-4 rounded-3xl bg-white dark:bg-[#18181B] border border-slate-100 dark:border-slate-800 hover:border-brand/40 dark:hover:border-brand/30 cursor-pointer transition-all flex items-start gap-3"
              >
                <div className={`p-2 rounded-xl text-white ${
                  ann.priority === 'high' ? 'bg-[#8c54ff]' : 'bg-slate-500'
                }`}>
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{ann.title}</span>
                    {ann.priority === 'high' && (
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-brand/10 text-brand font-bold uppercase tracking-wider">URGENTE</span>
                    )}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {ann.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vocati Stars gamified progress widget */}
      <div className="p-6 rounded-[2rem] border border-slate-100 bg-gradient-to-br from-brand/5 via-white to-brand/5 dark:from-[#1C1C1E]/50 dark:via-[#18181B] dark:to-brand/5 space-y-4 shadow-sm dark:border-slate-800">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 p-0.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] uppercase font-bold text-slate-900 dark:text-white tracking-wider font-display">
                Programa Vocati Stars
              </span>
            </div>
            <p className="text-[11px] text-slate-400 dark:text-gray-500">Acumule reputação ajudando seu time e confirmando escalas.</p>
          </div>
          
          <div className="text-right">
            <span className="text-2xl font-display font-bold text-brand block">
              {user.starsCount}
            </span>
            <span className="text-[9px] font-mono text-slate-400 block mt-0.5">ESTRELAS</span>
          </div>
        </div>

        {/* Slidor progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-slate-500">
            <span>Patente: <strong className="text-slate-850 dark:text-white font-sans uppercase tracking-wide">{user.patente}</strong></span>
            <span>{user.starsCount} / {starsNeeded} Estrelas</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-850 rounded-full overflow-hidden">
            <div 
              style={{ width: `${progressRatio}%` }}
              className="h-full bg-gradient-to-r from-brand to-brand-hover rounded-full transition-all duration-500"
            />
          </div>
        </div>

        {/* History points summary timeline */}
        <div className="space-y-2 border-t border-slate-100 dark:border-slate-850 pt-3">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
            Extrato de Estrelas Adquiridas
          </span>
          <div className="flex flex-col gap-1.5 max-h-32 overflow-y-auto pr-1">
            {starEvents.length > 0 ? (
              starEvents.map((evt) => (
                <div key={evt.id} className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-300 font-mono">
                  <span className="truncate max-w-[200px] leading-tight font-sans font-normal text-slate-700 dark:text-slate-300">{evt.reason}</span>
                  <span className="font-bold text-emerald-600 text-right">+{evt.points} ⭐</span>
                </div>
              ))
            ) : (
              <span className="text-[10px] text-slate-400 italic block">Nenhum evento registrado ainda. Complete tarefas para ganhar!</span>
            )}
          </div>
        </div>
      </div>

      {/* QUICK LINK CARD: DEVOTIONALS AND STUDY PORTAL */}
      <div 
        onClick={() => onNavigateToTab('devotionals')}
        className="p-5 border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#18181B] rounded-3xl hover:border-brand/40 hover:dark:border-brand/35 transition-all cursor-pointer flex justify-between items-center"
      >
        <div className="flex items-center gap-3">
          <div className="bg-brand/10 p-2.5 rounded-2xl text-brand">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-slate-950 dark:text-white">Devocionais Coletivas</h4>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Leia a reflexão espiritual e fature +5 Estrelas Vocati</span>
          </div>
        </div>
        <div className="p-1 px-3 bg-brand/10 text-brand rounded-xl text-[10px] font-bold uppercase tracking-wider">
          CONFERIR
        </div>
      </div>

      {/* ================= DECLINE MODAL ================= */}
      {showDeclineModal && (
        <div id="decline-modal" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-[#1C1C1E] border border-slate-100 dark:border-slate-800 rounded-t-3xl sm:rounded-[2rem] p-6 shadow-2xl animate-slide-up space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
              <span className="font-display font-bold text-sm text-slate-950 dark:text-white">Informar Dispensa de Escala</span>
              <button onClick={() => setShowDeclineModal(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDeclineSubmit} className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                A dispensa requer justificativa para ajudar com ajustes emergenciais com o líder. 
                <strong className="text-rose-500 block mt-1">Aviso: Tente pedir a dispensa com no mínimo 48h de antecedência.</strong>
              </p>

              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block font-sans">Motivo Real de Falta</label>
                <select 
                  className="w-full px-3 py-2 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:border-brand"
                  value={declineReason}
                  onChange={(e) => setDeclineReason(e.target.value)}
                  required
                >
                  <option value="">Selecione o motivo mais sincero</option>
                  <option value="Saúde (Gripe, Consulta médica)">Saúde (Gripe, Consulta médica)</option>
                  <option value="Viagem Inevitável de Trabalho">Viagem Inevitável de Trabalho</option>
                  <option value="Compromisso de Família / Pessoal Urgente">Compromisso de Família / Pessoal Urgente</option>
                  <option value="Sobrecarga física (Fadiga extrema)">Sobrecarga física (Fadiga extrema)</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowDeclineModal(false)}
                  className="w-1/3 py-2 text-xs font-semibold text-slate-600 dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-[#1D1D20] rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-grow py-2.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-lg transition-colors cursor-pointer"
                >
                  Confirmar Recusa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= REQUEST TRADE MODAL ================= */}
      {showTradeModal && (
        <div id="trade-modal" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-[#1C1C1E] border border-slate-100 dark:border-slate-800 rounded-t-3xl sm:rounded-[2rem] p-6 shadow-2xl animate-slide-up space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
              <span className="font-display font-bold text-sm text-slate-950 dark:text-white">Solicitar Troca de Turno (Mural de Permutas)</span>
              <button onClick={() => setShowTradeModal(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTradeSubmit} className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Esta ação enviará seu posto ao <strong>Mural de Permutas</strong>. Voluntários com a mesma habilidade receberão convites para assumir e ajudar você.
              </p>

              <div className="space-y-2">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block font-sans">Escreva a Justificativa aos Colegas</label>
                <textarea 
                  required
                  placeholder="Seja franco com seu ministério (ex: estarei em prova de concurso...) para motivá-los a assumir a escala."
                  value={tradeReason}
                  onChange={(e) => setTradeReason(e.target.value)}
                  className="w-full p-3 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-slate-200 dark:border-slate-800 rounded-xl outline-none text-slate-800 dark:text-white focus:border-brand min-h-[80px]"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowTradeModal(false)}
                  className="w-1/3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1D1D20] rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-grow py-2.5 text-xs font-semibold bg-[#8c54ff] hover:bg-[#7a49e0] text-white rounded-xl shadow-lg shadow-[#8c54ff]/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  Postar no Mural
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
