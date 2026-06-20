/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CalendarDays, 
  Plus, 
  X, 
  Layers, 
  User as UserIcon, 
  Clock, 
  FileEdit, 
  CheckCircle, 
  Filter, 
  Briefcase 
} from 'lucide-react';
import { Ministry, Schedule, User } from '../types';

interface AdminSchedulesScreenProps {
  users: User[];
  ministries: Ministry[];
  schedules: Schedule[];
  onCreateSchedule: (schedule: Omit<Schedule, 'id' | 'churchId' | 'status' | 'createdAt'>) => void;
}

export default function AdminSchedulesScreen({
  users,
  ministries,
  schedules,
  onCreateSchedule,
}: AdminSchedulesScreenProps) {
  const [showDraftModal, setShowDraftModal] = useState(false);
  const [successToast, setSuccessToast] = useState('');

  // Form Fields
  const [selectedMinistryId, setSelectedMinistryId] = useState('m-musica');
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');
  const [roleInService, setRoleInService] = useState('');
  const [date, setDate] = useState('');
  const [timeStart, setTimeStart] = useState('08:30');
  const [timeEnd, setTimeEnd] = useState('11:30');
  const [notes, setNotes] = useState('');

  const currentMinistry = ministries.find(m => m.id === selectedMinistryId) || ministries[0];

  // Smart Pre-filtration: list users with skills aligning with the selected ministry's requirements
  const eligibleVolunteers = users.filter(usr => {
    // If it's the Kids ministry, look for kids/professor skills, etc.
    const isWorship = currentMinistry.id === 'm-musica';
    const isKids = currentMinistry.id === 'm-kids';
    const isMedia = currentMinistry.id === 'm-midia';

    if (isWorship) {
      return usr.skills.some(sk => ['vocal', 'teclado', 'guitarra', 'violão', 'bateria', 'baixo'].includes(sk));
    }
    if (isKids) {
      return usr.skills.some(sk => ['professor', 'kids', 'acolhimento', 'gestao'].includes(sk));
    }
    if (isMedia) {
      return usr.skills.some(sk => ['som', 'iluminacao', 'midia', 'fotofrafo', 'fotógrafo'].includes(sk));
    }
    return true; // fail-safe fallback
  });

  const handleDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVolunteerId || !date || !roleInService) return;

    const volunteer = users.find(u => u.id === selectedVolunteerId);
    if (!volunteer) return;

    onCreateSchedule({
      ministryId: selectedMinistryId,
      ministryName: currentMinistry.name,
      volunteerId: selectedVolunteerId,
      volunteerName: volunteer.name,
      roleInService,
      date,
      timeStart,
      timeEnd,
      notes: notes || null,
    });

    // Reset forms
    setSelectedVolunteerId('');
    setRoleInService('');
    setDate('');
    setNotes('');
    setShowDraftModal(false);

    setSuccessToast(`Nova escala criada para ${volunteer.name}! Notificação WhatsApp/E-mail simulada.`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-indigo-500" />
            <span>Escalador & Planejador Geral</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium font-sans">
            Gere novas convocações ministeriais, preveja conflitos de bloqueio e acompanhe confirmações.
          </p>
        </div>

        <button
          onClick={() => setShowDraftModal(true)}
          className="h-10 px-4 bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Rascunhar Escala de Culto</span>
        </button>
      </div>

      {/* Toast Alert */}
      {successToast && (
        <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-110 text-emerald-800 dark:text-emerald-350 text-xs rounded-2xl flex items-center gap-1.5 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Upcoming Scales Ledger */}
      <div className="space-y-3.5">
        <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
          Histórico e Fluxo de Escalas Ativas da Igreja
        </h3>

        <div className="flex flex-col gap-3">
          {schedules.map((sc) => (
            <div 
              key={sc.id}
              className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-28 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-indigo-100 dark:hover:border-indigo-950 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-400">
                    {sc.ministryName}
                  </span>
                  <span className={`text-[8px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded ${
                    sc.status === 'confirmed' 
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/15' 
                      : sc.status === 'pending'
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/10'
                        : 'bg-amber-50 text-amber-500 dark:bg-amber-950/10'
                  }`}>
                    {sc.status === 'confirmed' ? 'Confirmado' : sc.status === 'pending' ? 'Pendente' : 'Em Troca'}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-950 dark:text-white leading-tight">
                  {sc.volunteerName} - <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{sc.roleInService}</span>
                </h4>

                <div className="text-[10px] text-slate-400 font-medium flex items-center gap-3">
                  <span>Visual: {new Date(sc.date).toLocaleDateString('pt-BR')}</span>
                  <span>Turno: {sc.timeStart} às {sc.timeEnd}</span>
                </div>
              </div>

              {/* Action Simulation Indicator */}
              <div className="text-right sm:self-center">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wide block">ID REGISTRO</span>
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">{sc.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DRAFT SCALE DIALOG ================= */}
      {showDraftModal && (
        <div id="draft-schedule-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm select-none">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
              <span className="font-display font-bold text-sm text-slate-950 dark:text-white flex items-center gap-1.5">
                <FileEdit className="w-4 h-4 text-indigo-500" />
                <span>Rascunhar Escala de Culto</span>
              </span>
              <button onClick={() => setShowDraftModal(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDraftSubmit} className="space-y-3">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Ministério</label>
                  <select 
                    value={selectedMinistryId}
                    onChange={(e) => {
                      setSelectedMinistryId(e.target.value);
                      setSelectedVolunteerId('');
                    }}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl cursor-pointer"
                  >
                    {ministries.map(min => (
                      <option key={min.id} value={min.id}>{min.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Atribuição / Função</label>
                  <select 
                    required
                    value={roleInService}
                    onChange={(e) => setRoleInService(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl cursor-pointer"
                  >
                    <option value="">Selecione a função</option>
                    {currentMinistry.rolesRequired.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Eligible volunteer switcher with warning check logs */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Voluntário Elegível</label>
                  <span className="text-[8px] font-mono text-emerald-600 font-bold uppercase">FILTRADO POR SKILLS</span>
                </div>

                <select 
                  required
                  value={selectedVolunteerId}
                  onChange={(e) => setSelectedVolunteerId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 text-slate-800 dark:text-white rounded-xl cursor-pointer"
                >
                  <option value="">Selecione o membro filtrado</option>
                  {eligibleVolunteers.map(v => (
                    <option key={v.id} value={v.id}>{v.name} ({v.patente})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Data do Culto</label>
                  <input 
                    id="draft-schedule-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-905 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Início Turno</label>
                  <input 
                    id="draft-schedule-start"
                    type="time"
                    value={timeStart}
                    onChange={(e) => setTimeStart(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-905 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Fim Turno</label>
                  <input 
                    id="draft-schedule-end"
                    type="time"
                    value={timeEnd}
                    onChange={(e) => setTimeEnd(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-905 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Recomendações técnicas / Notas (Opcional)</label>
                <textarea 
                  placeholder="ex: Ensaiaremos a música X, venha com camisa preta..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none text-slate-800 dark:text-white min-h-[60px]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowDraftModal(false)}
                  className="w-1/3 py-2 bg-slate-50 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2 bg-indigo-650 text-white hover:bg-indigo-700 font-semibold text-xs rounded-xl"
                >
                  Publicar Escala Oficial
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
