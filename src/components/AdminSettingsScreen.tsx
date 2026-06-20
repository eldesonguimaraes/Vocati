/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings, 
  CreditCard, 
  Check, 
  Sparkles, 
  Building2, 
  Globe2, 
  FileLock2, 
  HelpCircle, 
  BadgeCheck 
} from 'lucide-react';
import { Church } from '../types';

interface AdminSettingsScreenProps {
  church: Church;
  onUpdatePlan: (planId: 'starter' | 'growth' | 'kingdom') => void;
}

export default function AdminSettingsScreen({
  church,
  onUpdatePlan,
}: AdminSettingsScreenProps) {
  const [successMsg, setSuccessMsg] = useState('');
  const [inputCnpj, setInputCnpj] = useState(church.cnpj || '');
  const [inputName, setInputName] = useState(church.name);

  const handleUpgrade = (planId: 'starter' | 'growth' | 'kingdom') => {
    onUpdatePlan(planId);
    setSuccessMsg(`Parabéns! Plano de faturamento atualizado para ${planId.toUpperCase()} com sucesso.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const planFeatures = {
    starter: ['Até 50 Voluntários', '3 Ministérios', 'Suporte por e-mail'],
    growth: ['Voluntários ilimitados', '10 Ministérios', 'Gamificação Stars', 'Suporte WhatsApp 24h'],
    kingdom: ['Multi-igrejas Integradas', 'Ministérios ilimitados', 'Logs de auditoria', 'Gerente Dedicado'],
  };

  return (
    <div className="space-y-6 pb-24 animate-slide-up select-none">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-505 text-indigo-500" />
          <span>Configuração Geral de Filial & SaaS</span>
        </h2>
        <p className="text-xs text-slate-400 font-medium font-sans">
          Gerencie cadastros fiscais, edite domínios de acesso e controle mensalidades licenças SaaS.
        </p>
      </div>

      {/* Success alert toast */}
      {successMsg && (
        <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-950 text-emerald-800 dark:text-emerald-350 text-xs rounded-2xl flex items-center gap-1.5 animate-bounce">
          <BadgeCheck className="w-4 h-4 text-emerald-500" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* EDIT GENERAL INFO TAB (col-span-5) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-indigo-500" />
            <span>Informações Fiscais da Filial</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-3xl space-y-4 shadow-sm">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Nome de exibição</label>
              <input 
                id="settings-church-name-input"
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
                placeholder="Nome da Igreja"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">CNPJ Fiscal</label>
              <input 
                id="settings-church-cnpj-input"
                type="text"
                value={inputCnpj}
                onChange={(e) => setInputCnpj(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl outline-none focus:border-indigo-500 text-slate-800 dark:text-white"
                placeholder="00.000.000/0001-00"
              />
            </div>

            {/* Simulated Domain URL block */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950/60 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-1 text-xs">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Globe2 className="w-3 h-3 text-slate-400" />
                <span>Domínio de Acesso Exclusivo</span>
              </span>
              <p className="text-slate-550 dark:text-slate-400">
                Seus voluntários acessam este espaço diretamente pela URL: 
                <strong className="text-indigo-650 dark:text-indigo-400 block mt-1">igreja-central.vocati.com</strong>
              </p>
            </div>

            <button 
              onClick={() => alert('Alterações do portal da filial guardadas!')}
              className="w-full py-2 bg-indigo-600 text-white font-semibold text-xs rounded-xl cursor-pointer"
            >
              Salvar Alterações
            </button>
          </div>
        </div>

        {/* BILLING MANAGER PRICING TABS (col-span-7) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-indigo-500" />
            <span>Plano de Faturamento e Licença SaaS</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850/60">
              <div className="space-y-0.5">
                <span className="text-[9px] font-mono text-slate-400 uppercase">Licença Ativada</span>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase leading-none">
                    Plano {church.planId}
                  </h4>
                  <span className="bg-emerald-500 text-slate-950 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded">ATIVO</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-slate-400 block uppercase">Próxima Fatura</span>
                <span className="text-xs font-mono font-semibold text-slate-800 dark:text-slate-205">06 de Setembro, 2026</span>
              </div>
            </div>

            {/* Plans Upgrade Choices Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Starter plan */}
              <div className={`p-4 border rounded-28 flex flex-col justify-between gap-4 ${
                church.planId === 'starter' 
                  ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20' 
                  : 'border-slate-200 dark:border-slate-850'
              }`}>
                <div className="space-y-1">
                  <span className="text-xs font-bold block">Starter</span>
                  <span className="text-xs font-mono font-extrabold text-indigo-650 dark:text-indigo-400">R$ 99/mês</span>
                  
                  <div className="space-y-1 pt-2.5">
                    {planFeatures.starter.map(f => (
                      <div key={f} className="flex gap-1 items-center text-[9px] text-slate-500 leading-tight">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {church.planId !== 'starter' ? (
                  <button
                    onClick={() => handleUpgrade('starter')}
                    className="w-full py-1.5 border border-slate-205 hover:bg-slate-50 dark:border-slate-800 text-[10px] font-bold rounded-xl cursor-pointer"
                  >
                    Downgrade
                  </button>
                ) : (
                  <span className="text-[10px] font-mono font-bold text-indigo-600 block text-center mt-2">Plano Atual</span>
                )}
              </div>

              {/* Growth Plan */}
              <div className={`p-4 border rounded-28 flex flex-col justify-between gap-4 relative ${
                church.planId === 'growth' 
                  ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20' 
                  : 'border-slate-200 dark:border-slate-850'
              }`}>
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[7px] font-mono font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">RECOMENDADO</span>
                
                <div className="space-y-1">
                  <span className="text-xs font-bold block">Growth</span>
                  <span className="text-xs font-mono font-extrabold text-indigo-650 dark:text-indigo-400">R$ 199/mês</span>
                  
                  <div className="space-y-1 pt-2.5 font-sans">
                    {planFeatures.growth.map(f => (
                      <div key={f} className="flex gap-1 items-center text-[9px] text-slate-500 leading-tight">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {church.planId !== 'growth' ? (
                  <button
                    onClick={() => handleUpgrade('growth')}
                    className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-xl cursor-pointer"
                  >
                    Upgrade
                  </button>
                ) : (
                  <span className="text-[10px] font-mono font-bold text-indigo-600 block text-center mt-2">Plano Atual</span>
                )}
              </div>

              {/* Kingdom Plan */}
              <div className={`p-4 border rounded-28 flex flex-col justify-between gap-4 ${
                church.planId === 'kingdom' 
                  ? 'border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20' 
                  : 'border-slate-200 dark:border-slate-850'
              }`}>
                <div className="space-y-1">
                  <span className="text-xs font-bold block">Kingdom</span>
                  <span className="text-xs font-mono font-extrabold text-indigo-655 dark:text-indigo-400">R$ 349/mês</span>
                  
                  <div className="space-y-1 pt-2.5">
                    {planFeatures.kingdom.map(f => (
                      <div key={f} className="flex gap-1 items-center text-[9px] text-slate-500 leading-tight">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {church.planId !== 'kingdom' ? (
                  <button
                    onClick={() => handleUpgrade('kingdom')}
                    className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-xl cursor-pointer"
                  >
                    Upgrade
                  </button>
                ) : (
                  <span className="text-[10px] font-mono font-bold text-indigo-600 block text-center mt-2">Plano Atual</span>
                )}
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
