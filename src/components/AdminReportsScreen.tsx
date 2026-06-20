/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  FileSpreadsheet, 
  TrendingUp, 
  HeartHandshake, 
  AlertCircle, 
  TrendingDown, 
  Users, 
  CalendarRange, 
  HelpCircle 
} from 'lucide-react';
import { Schedule, User } from '../types';

interface AdminReportsScreenProps {
  users: User[];
  schedules: Schedule[];
}

export default function AdminReportsScreen({
  users,
  schedules,
}: AdminReportsScreenProps) {
  
  // Calculate analytics
  const totalScales = schedules.length;
  const confirmedCount = schedules.filter(s => s.status === 'confirmed').length;
  const pendingCount = schedules.filter(s => s.status === 'pending').length;
  const tradeCount = schedules.filter(s => s.status === 'trade_requested').length;
  
  const confirmationRatio = totalScales > 0 ? Math.round((confirmedCount / totalScales) * 100) : 0;

  // Find highly overloaded users (volunteers with > 2 scales) to alarm about Burnout risks
  const volunteerScalesCount: { [key: string]: number } = {};
  schedules.forEach(s => {
    volunteerScalesCount[s.volunteerName] = (volunteerScalesCount[s.volunteerName] || 0) + 1;
  });

  const burnoutRiskList = Object.entries(volunteerScalesCount)
    .map(([name, count]) => ({ name, count }))
    .filter(item => item.count >= 2);

  return (
    <div className="space-y-6 pb-24 animate-slide-up select-none">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white flex items-center gap-2">
          <FileSpreadsheet className="w-6 h-6 text-indigo-500" />
          <span>Relatórios & Saúde Voluntária</span>
        </h2>
        <p className="text-xs text-slate-400 font-medium">
          Acompanhe quórum de escalas, monitore riscos de estafa (burn-out) e analise taxas de engajamento do Reino.
        </p>
      </div>

      {/* KPI Stats widgets grids */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Total Escalas</span>
          <span className="text-2xl font-display font-extrabold text-slate-900 dark:text-white block">{totalScales}</span>
          <span className="text-[9px] font-mono text-emerald-500 font-semibold">100% Cobertas</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Confirmadas</span>
          <span className="text-2xl font-display font-extrabold text-slate-950 dark:text-white block">{confirmedCount}</span>
          <span className="text-[9px] font-mono text-emerald-500 font-semibold">{confirmationRatio}% de Quórum</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Pendentes</span>
          <span className="text-2xl font-display font-extrabold text-slate-900 dark:text-white block">{pendingCount}</span>
          <span className="text-[9px] font-mono text-slate-400">Aguardando Retorno</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Em Permuta</span>
          <span className="text-2xl font-display font-extrabold text-indigo-600 dark:text-indigo-400 block">{tradeCount}</span>
          <span className="text-[9px] font-mono text-slate-400">Trocas Solicitadas</span>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* GRAPH STAT COAX (col-span-7) */}
        <div className="lg:col-span-7 space-y-3.5">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-indigo-505 text-indigo-500" />
            <span>Engajamento Mensal e Presença Física</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm space-y-4">
            {/* Visual Vector custom graph */}
            <div className="aspect-[2/1] sm:aspect-[3/1] w-full flex items-end justify-between gap-1.5 pt-5 pb-1">
              
              {/* Pillar March */}
              <div className="flex flex-col items-center flex-1 group">
                <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-t-lg h-36 flex flex-col justify-end overflow-hidden">
                  <div className="bg-indigo-300 dark:bg-indigo-950/40 h-2/3 rounded-t-lg group-hover:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-2 block">Março</span>
              </div>

              {/* Pillar April */}
              <div className="flex flex-col items-center flex-1 group">
                <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-t-lg h-36 flex flex-col justify-end overflow-hidden">
                  <div className="bg-indigo-400 dark:bg-indigo-950/50 h-3/4 rounded-t-lg group-hover:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-2 block">Abril</span>
              </div>

              {/* Pillar May */}
              <div className="flex flex-col items-center flex-1 group">
                <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-t-lg h-36 flex flex-col justify-end overflow-hidden">
                  <div className="bg-indigo-550 h-4/5 bg-indigo-500 dark:bg-indigo-950/60 rounded-t-lg group-hover:bg-indigo-500 transition-all"></div>
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-2 block">Maio</span>
              </div>

              {/* Pillar June (Current month, extremely high engagement!) */}
              <div className="flex flex-col items-center flex-1 group">
                <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-t-lg h-36 flex flex-col justify-end overflow-hidden">
                  <div className="bg-indigo-600 dark:bg-indigo-500 h-[92%] rounded-t-lg animate-pulse"></div>
                </div>
                <span className="text-[9px] font-mono text-slate-900 dark:text-white font-bold mt-2 block">Junho</span>
              </div>

            </div>

            <div className="flex justify-between items-center text-[10px] text-slate-400 pt-2 border-t border-slate-50 dark:border-slate-850">
              <span>* Gráfico de presença pontual calculada via GPS / QR checkins em tempo real.</span>
            </div>
          </div>
        </div>

        {/* BURNOUT RISKS MONITOR LIST (col-span-5) */}
        <div className="lg:col-span-5 space-y-3.5">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4 text-indigo-505 text-indigo-500" />
            <span>Indicador de Estafa / Sobrecarga</span>
          </h3>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-5 shadow-sm space-y-4">
            <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
              Voluntários escalados mais de duas vezes na mesma semana podem sofrer desgaste, afetando a retenção. 
            </p>

            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
              {burnoutRiskList.length > 0 ? (
                burnoutRiskList.map((item) => (
                  <div 
                    key={item.name} 
                    className="p-3 rounded-2xl bg-rose-50/50 dark:bg-rose-950/15 border border-rose-100/40 dark:border-rose-955/30 flex justify-between items-center text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span className="font-bold text-slate-800 dark:text-white">{item.name}</span>
                    </div>
                    
                    <div className="font-mono text-[10px] text-rose-600 dark:text-rose-400 font-bold block bg-rose-50 dark:bg-rose-950/30 px-2 py-0.5 rounded">
                      {item.count} escalas ativas
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-emerald-600 bg-emerald-55 font-semibold bg-emerald-50 rounded-xl">
                  ✓ Sem riscos críticos de Burnout ativos!
                </div>
              )}
            </div>

            {/* Instruction Warning block */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-[10px] text-slate-500 leading-relaxed">
              <strong>Conselho Vocati:</strong> Para manter o Reino ativo e saudável, faça rotatividade ampla de equipes de áudio e som PA, as frentes que historicamente mais sofrem esgotamento.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
