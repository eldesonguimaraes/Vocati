/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  UserPlus, 
  Star, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Shield, 
  UserCog, 
  X, 
  Plus, 
  CheckCircle,
  FileCheck2 
} from 'lucide-react';
import { User, UserRole } from '../types';

interface AdminUsersScreenProps {
  users: User[];
  onUpdateUserRole: (userId: string, role: UserRole) => void;
  onAddUser: (user: Omit<User, 'id' | 'starsCount' | 'patente' | 'createdAt'>) => void;
}

export default function AdminUsersScreen({
  users,
  onUpdateUserRole,
  onAddUser,
}: AdminUsersScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [successToast, setSuccessToast] = useState('');

  // Add new User Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('voluntario');
  const [skills, setSkills] = useState('');

  const filteredUsers = users.filter(u => {
    const sLower = searchTerm.toLowerCase();
    const matchesName = u.name.toLowerCase().includes(sLower);
    const matchesSkill = u.skills.some(sk => sk.toLowerCase().includes(sLower));
    return matchesName || matchesSkill;
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    onAddUser({
      churchId: 'c-1',
      name,
      email,
      phone: phone || '(11) 90000-0000',
      role,
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100', // random default
      skills: skills ? skills.split(',').map(s => s.trim().toLowerCase()) : [],
      preferences: { notifyEmail: true, notifyWhatsapp: true, notifyPush: true }
    });

    // Reset forms
    setName('');
    setEmail('');
    setPhone('');
    setRole('voluntario');
    setSkills('');
    setShowAddModal(false);

    setSuccessToast(`Voluntário ${name} cadastrado com sucesso!`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div>
          <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-indigo-500" />
            <span>Banco Geral de Voluntários</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium">
            Gerencie perfis ministeriais, conceda permissões adicionais e filtre competências.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="h-10 self-start px-4 bg-indigo-600 hover:bg-indigo-750 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Cadastrar Novo Voluntário</span>
        </button>
      </div>

      {/* Success alert banner */}
      {successToast && (
        <div className="p-3.5 bg-emerald-55 text-emerald-80 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950 text-xs rounded-2xl flex items-center gap-1.5 animate-bounce">
          <CheckCircle className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Search Bar filter */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-405 text-slate-450" />
        <input 
          id="admin-search-users"
          type="text"
          placeholder="Pesquisar por nome ou competência técnica (teclado, midi...)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
        />
      </div>

      {/* Database Listing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredUsers.map((u) => (
          <div 
            key={u.id}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-4.5 shadow-sm flex flex-col justify-between hover:border-indigo-100 dark:hover:border-indigo-950 transition-all gap-4"
          >
            <div className="flex gap-3">
              <img 
                src={u.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100'} 
                alt={u.name} 
                className="w-11 h-11 rounded-full object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white truncate block">{u.name}</span>
                  <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                    u.role === 'admin' || u.role === 'superadmin' 
                      ? 'bg-rose-55 bg-rose-50 text-rose-500' 
                      : u.role === 'lider' 
                        ? 'bg-amber-50 text-amber-500' 
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-950 text-slate-400'
                  }`}>
                    {u.role}
                  </span>
                </div>

                <p className="text-[10px] font-mono text-slate-400 leading-none">
                  Patente: <strong className="text-indigo-650 dark:text-indigo-400">{u.patente}</strong> ({u.starsCount} ⭐)
                </p>

                <div className="text-[10px] text-slate-500 leading-none py-1 space-y-0.5">
                  <div className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-400" /> <span className="truncate">{u.email}</span></div>
                  <div className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-400" /> <span>{u.phone}</span></div>
                </div>
              </div>
            </div>

            {/* Specialty tag badges */}
            <div className="space-y-1">
              <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Competências de Ministério</span>
              <div className="flex flex-wrap gap-1 min-h-[20px]">
                {u.skills.length > 0 ? (
                  u.skills.map(sk => (
                    <span 
                      key={sk} 
                      className="text-[9px] font-mono font-semibold bg-indigo-50/50 text-indigo-750 dark:bg-slate-950 dark:text-indigo-400 px-2 py-0.5 rounded"
                    >
                      {sk}
                    </span>
                  ))
                ) : (
                  <span className="text-[9px] font-mono text-slate-400 italic block">Nenhuma cadastrada</span>
                )}
              </div>
            </div>

            {/* Quick role toggles inside card */}
            <div className="border-t border-slate-50 dark:border-slate-850 pt-2.5 flex items-center justify-between text-xs font-semibold gap-1.5">
              <span className="text-slate-450 text-[10px]">Alterar Cargo:</span>
              <select 
                value={u.role}
                onChange={(e) => onUpdateUserRole(u.id, e.target.value as UserRole)}
                className="text-[10px] bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-1.5 cursor-pointer outline-none"
              >
                <option value="voluntario">Voluntário</option>
                <option value="lider">Líder Equipe</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* ================= ADD NEW VOLUNTEER DIALOG ================= */}
      {showAddModal && (
        <div id="add-user-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm select-none">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-2xl w-full max-w-md animate-slide-up space-y-4">
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
              <span className="font-display font-bold text-sm text-slate-950 dark:text-white">Cadastrar Voluntário Manual</span>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 uppercase block">Nome Completo</label>
                <input 
                  id="add-user-name"
                  type="text"
                  required
                  placeholder="Nome do voluntário"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">E-mail Cadastral</label>
                <input 
                  id="add-user-email"
                  type="email"
                  required
                  placeholder="exemplo@igreja.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Telefone Celular</label>
                <input 
                  id="add-user-phone"
                  type="text"
                  placeholder="(11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Cargo Geral</label>
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-101 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl cursor-pointer"
                >
                  <option value="voluntario">Voluntário</option>
                  <option value="lider">Líder Equipe</option>
                  <option value="admin">Administrador Geral</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono font-bold text-slate-400 block uppercase">Competências (Separadas por vírgula)</label>
                <input 
                  id="add-user-skills"
                  type="text"
                  placeholder="ex: vocal, guitarra, som"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white rounded-xl outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="w-1/3 py-2 bg-slate-50 text-xs font-semibold text-slate-650 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2 bg-indigo-650 text-white hover:bg-indigo-700 font-semibold text-xs rounded-xl"
                >
                  Confirmar Cadastro
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
