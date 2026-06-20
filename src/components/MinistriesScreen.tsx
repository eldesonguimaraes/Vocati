/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Users, PhoneCall, Check, MessageSquare, ExternalLink, CalendarRange, UserPlus } from 'lucide-react';
import { Ministry, User } from '../types';

interface MinistriesScreenProps {
  ministries: Ministry[];
  user: User;
}

export default function MinistriesScreen({
  ministries,
  user,
}: MinistriesScreenProps) {

  const handleWhatsAppRedirect = (leaderName: string) => {
    // Simulated redirect
    alert(`Redirecionando para conversa no WhatsApp de ${leaderName} para alinhar escalas!`);
  };

  return (
    <div className="space-y-5 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white">
          Guia de Departamentos & Ministérios
        </h2>
        <p className="text-xs text-slate-400 font-medium">
          Confira as frentes ativas na igreja local, suas lideranças reguladoras e links oficiais de contato.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ministries.map((min) => (
          <div 
            key={min.id}
            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm space-y-4 hover:border-indigo-200 hover:dark:border-indigo-950 transition-all flex flex-col justify-between"
          >
            {/* Header branding color */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span 
                  className="w-3 h-3 rounded-full shrink-0" 
                  style={{ backgroundColor: min.color }}
                />
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-none">
                  {min.name}
                </h3>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                {min.description}
              </p>
            </div>

            {/* List skills/roles required by ministry */}
            <div className="space-y-1.5 border-t border-slate-50 dark:border-slate-850 pt-3">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                Funções & Atribuições Clínicas
              </span>
              <div className="flex flex-wrap gap-1">
                {min.rolesRequired.map((role) => {
                  const hasSkillEnrolled = user.skills.some(sk => role.toLowerCase().includes(sk));
                  return (
                    <span 
                      key={role} 
                      className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                        hasSkillEnrolled 
                          ? 'bg-indigo-50 text-indigo-750 dark:bg-indigo-950/25 dark:text-indigo-400 border border-indigo-100/30' 
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-950 dark:text-slate-400'
                      }`}
                    >
                      {role} {hasSkillEnrolled && '✓'}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Contact leader action bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-slate-50 dark:border-slate-850 pt-3.5 mt-2">
              <div className="space-y-0.5 text-xs">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Líder Responsável</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{min.leaderName}</span>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-1.5 w-full sm:w-auto">
                <button
                  onClick={() => handleWhatsAppRedirect(min.leaderName)}
                  className="flex-1 sm:flex-none py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-mono font-bold flex items-center justify-center gap-1 shadows-sm cursor-pointer transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chamar WhatsApp</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
