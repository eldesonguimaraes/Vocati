/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  Shield, 
  Settings2, 
  Calendar, 
  Plus, 
  Trash2, 
  Check, 
  Sparkles, 
  Wrench,
  X 
} from 'lucide-react';
import { User, UserIndisponibility } from '../types';
import { getIndisponibilities, addIndisponibility, deleteIndisponibility, updateUserProfile } from '../mockData';

interface ProfileScreenProps {
  user: User;
  onProfileUpdated: () => void;
}

export default function ProfileScreen({
  user,
  onProfileUpdated,
}: ProfileScreenProps) {
  const [indisponibilities, setIndisponibilities] = useState<UserIndisponibility[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [loading, setLoading] = useState(false);

  // Unavailability state forms
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  // Notifications toggle preferences
  const [notifEmail, setNotifEmail] = useState(user.preferences.notifyEmail);
  const [notifWhatsapp, setNotifWhatsapp] = useState(user.preferences.notifyWhatsapp);
  const [notifPush, setNotifPush] = useState(user.preferences.notifyPush);

  useEffect(() => {
    fetchIndisponibilities();
  }, [user.id]);

  const fetchIndisponibilities = async () => {
    try {
      const list = await getIndisponibilities(user.id);
      setIndisponibilities(list);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    
    setLoading(true);
    try {
      const updatedList = [...user.skills, newSkill.trim().toLowerCase()];
      await updateUserProfile(user.id, { skills: updatedList });
      setNewSkill('');
      onProfileUpdated();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveSkill = async (skillToRemove: string) => {
    setLoading(true);
    try {
      const updatedList = user.skills.filter(s => s !== skillToRemove);
      await updateUserProfile(user.id, { skills: updatedList });
      onProfileUpdated();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddIndisponibility = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason.trim()) return;

    setLoading(true);
    try {
      await addIndisponibility(user.id, startDate, endDate, reason.trim());
      setStartDate('');
      setEndDate('');
      setReason('');
      await fetchIndisponibilities();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIndisponibility = async (id: string) => {
    setLoading(true);
    try {
      await deleteIndisponibility(id);
      await fetchIndisponibilities();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePreference = async (key: 'email' | 'whatsapp' | 'push') => {
    let nextPrefs = { ...user.preferences };
    if (key === 'email') {
      nextPrefs.notifyEmail = !notifEmail;
      setNotifEmail(!notifEmail);
    } else if (key === 'whatsapp') {
      nextPrefs.notifyWhatsapp = !notifWhatsapp;
      setNotifWhatsapp(!notifWhatsapp);
    } else if (key === 'push') {
      nextPrefs.notifyPush = !notifPush;
      setNotifPush(!notifPush);
    }
    await updateUserProfile(user.id, { preferences: nextPrefs });
    onProfileUpdated();
  };

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white">
          Seu Perfil de Membro
        </h2>
        <p className="text-xs text-slate-400 font-medium font-sans">
          Gerencie suas preferências de contato, cadastre habilidades ministeriais e registre indisponibilidades.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: IDENTITY & SKILLS (col-span-12 on Mobile / col-span-5 on Desktop) */}
        <div className="md:col-span-5 space-y-5">
          
          {/* Identity card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-3xl text-center space-y-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-600"></div>

            <img 
              src={user.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150'} 
              alt={user.name} 
              className="w-18 h-18 rounded-full object-cover mx-auto ring-4 ring-slate-50 dark:ring-slate-950 shadow"
              referrerPolicy="no-referrer"
            />

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-base text-slate-850 dark:text-white">
                {user.name}
              </h3>
              <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                {user.patente} · {user.starsCount} ⭐
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-350 text-left border-t border-slate-50 dark:border-slate-850 pt-4 leading-relaxed font-sans">
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>E-mail: {user.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>Telefone: {user.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>Nível Hierárquico: <strong className="capitalize">{user.role}</strong></span>
              </div>
            </div>
          </div>

          {/* Habilidades list & add tag forms */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-3xl space-y-3 shadow-sm">
            <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-indigo-500" />
              <span>Habilidades Cadastradas no Ministério</span>
            </h3>

            <div className="flex flex-wrap gap-1.5 min-h-[40px]">
              {user.skills.map((skill) => (
                <span 
                  key={skill}
                  onClick={() => handleRemoveSkill(skill)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold bg-indigo-50/70 hover:bg-rose-50 hover:text-rose-600 text-indigo-700 dark:bg-indigo-950/25 dark:text-indigo-400 px-3 py-1 rounded-full border border-indigo-100/50 dark:border-indigo-950 transition-colors cursor-pointer"
                  title="Clique para excluir habilidade"
                >
                  <span>{skill}</span>
                  <X className="w-2.5 h-2.5" />
                </span>
              ))}
            </div>

            {/* Input tag append form */}
            <form onSubmit={handleAddSkill} className="flex gap-2">
              <input 
                id="add-skill-input"
                type="text" 
                placeholder="Exemplo: Teclado, Canto"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
              />
              <button 
                type="submit"
                className="p-2 px-3 bg-indigo-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Adicionar
              </button>
            </form>
          </div>

          {/* Preferences triggers card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-4.5 rounded-3xl space-y-3 shadow-sm select-none">
            <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Settings2 className="w-4 h-4 text-indigo-500" />
              <span>Diretivas de Notificação Unificada</span>
            </h3>

            <div className="flex flex-col gap-2.5 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Receber Alertas por E-mail</span>
                <input 
                  type="checkbox" 
                  checked={notifEmail} 
                  onChange={() => handleTogglePreference('email')}
                  className="w-4 h-4 text-indigo-600 accent-indigo-500 rounded cursor-pointer"
                />
              </label>
              
              <label className="flex items-center justify-between cursor-pointer">
                <span>Centralizar atualizações no WhatsApp</span>
                <input 
                  type="checkbox" 
                  checked={notifWhatsapp} 
                  onChange={() => handleTogglePreference('whatsapp')}
                  className="w-4 h-4 text-indigo-600 accent-indigo-500 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span>Notificações Push nativas do browser</span>
                <input 
                  type="checkbox" 
                  checked={notifPush} 
                  onChange={() => handleTogglePreference('push')}
                  className="w-4 h-4 text-indigo-600 accent-indigo-500 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: INDISPONIBILITIES MANAGER (col-span-12 on Mobile / col-span-7 on Desktop) */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-3xl shadow-sm space-y-5">
            
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold flex items-center gap-1.5 text-slate-900 dark:text-white">
                <Calendar className="w-4.5 h-4.5 text-indigo-500" />
                <span>Agenda de Indisponibilidades Ocultas</span>
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Bloqueie com antecedência os intervalos em que você estará viajando ou ausente. Isso impede líderes de escalar você acidentalmente nestes períodos críticos!
              </p>
            </div>

            {/* List of registered periods */}
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {indisponibilities.length > 0 ? (
                indisponibilities.map((ind) => (
                  <div 
                    key={ind.id}
                    className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl flex justify-between items-center text-xs text-slate-700 dark:text-slate-300"
                  >
                    <div className="space-y-1 font-medium select-text">
                      <div className="flex items-center gap-1 font-mono text-[10px] text-rose-500 font-bold block">
                        <span>LANCADO: </span>
                        <span>{new Date(ind.startDate).toLocaleDateString('pt-BR')} até {new Date(ind.endDate).toLocaleDateString('pt-BR')}</span>
                      </div>
                      
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Justificativa: <strong>{ind.reason}</strong>
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteIndisponibility(ind.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-colors cursor-pointer"
                      title="Excluir Indisponibilidade"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center border-2 border-dashed border-slate-100 dark:border-slate-850 rounded-2xl text-[11px] italic text-slate-400">
                  Nenhum período de bloqueio programado. Você está elegível para escalar a qualquer hora.
                </div>
              )}
            </div>

            {/* Add Interruption Registry form */}
            <form onSubmit={handleAddIndisponibility} className="space-y-3.5 border-t border-slate-100 dark:border-slate-850 pt-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                Agendar Novo Período de Bloqueio
              </span>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Estreia ausência</label>
                  <input 
                    id="indisponibility-start"
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-none text-slate-800 dark:text-white"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Retorno do bloqueio</label>
                  <input 
                    id="indisponibility-end"
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl outline-none text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Justificativa oficial aos líderes</label>
                <input 
                  id="indisponibility-reason"
                  type="text"
                  required
                  placeholder="Exemplo: Férias escolares e viagem com a família"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-xl outline-none text-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 dark:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Salvar Bloqueio no Calendário</span>
              </button>
            </form>

          </div>
        </div>

      </div>

    </div>
  );
}
