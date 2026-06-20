/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Building2, UserCircle, CreditCard, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { UserRole } from '../types';

interface RegisterScreenProps {
  onRegisterSuccess: (role: UserRole) => void;
  onGoToLogin: () => void;
}

export default function RegisterScreen({
  onRegisterSuccess,
  onGoToLogin,
}: RegisterScreenProps) {
  const [step, setStep] = useState(1);
  const [churchName, setChurchName] = useState('');
  const [slug, setSlug] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'growth' | 'kingdom'>('growth');
  const [loading, setLoading] = useState(false);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        // Automatically redirects to Admin view upon registration
        onRegisterSuccess('admin');
      }, 800);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const plans = [
    { 
      id: 'starter' as const, 
      name: 'Starter', 
      price: 'R$ 99', 
      desc: 'Até 50 voluntários, 3 ministérios e relatórios básicos.',
      features: ['Até 50 Voluntários', '3 Ministérios', 'Calendário de Escalas', 'Suporte por e-mail']
    },
    { 
      id: 'growth' as const, 
      name: 'Growth', 
      price: 'R$ 199', 
      desc: 'Voluntários ilimitados, 10 ministérios, gamificação e suporte VIP.',
      features: ['Voluntários ilimitados', '10 Ministérios', 'Gamificação (Vocati Stars)', 'Troca de escalas com um toque', 'Suporte WhatsApp 24h'],
      popular: true 
    },
    { 
      id: 'kingdom' as const, 
      name: 'Kingdom', 
      price: 'R$ 349', 
      desc: 'Múltiplas igrejas, integrações ilimitadas e auditorias completas.',
      features: ['Igrejas ilimitadas (Multilocação)', 'Ministérios ilimitados', 'Auditoria completa', 'Nuvem de backup automatizada', 'Gerente de Contas dedicado']
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center bg-bg-light dark:bg-bg-dark p-4 transition-colors">
      <div className="w-full max-w-lg mx-auto bg-white dark:bg-[#18181B] border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8 shadow-2xl space-y-6">
        
        {/* Step indicators */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand animate-pulse-subtle" />
            <span className="font-display font-medium text-base text-slate-850 dark:text-white">
              SaaS Igreja Onboarding
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold bg-brand/10 text-brand px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Etapa {step} de 3
          </span>
        </div>

        {/* Dynamic Forms based on step */}
        <form onSubmit={handleNextStep} className="space-y-4">
          
          {/* STEP 1: Church info */}
          {step === 1 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold flex items-center gap-1.5 text-slate-950 dark:text-white uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-brand" />
                  <span>Sobre sua Organização / Igreja</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Configure o espaço organizacional inicial da igreja.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">Nome da Igreja</label>
                <input 
                  id="register-church-name"
                  type="text" 
                  required
                  placeholder="Igreja Bíblica Vocati Central"
                  value={churchName}
                  onChange={(e) => {
                    setChurchName(e.target.value);
                    setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                  }}
                  className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">Subdomínio (Slug URL)</label>
                <div className="flex items-center bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl px-3 py-2.5">
                  <span className="text-xs text-slate-400 select-none">vocati.com/</span>
                  <input 
                    id="register-church-slug"
                    type="text" 
                    required
                    placeholder="central"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full bg-transparent text-xs outline-none text-brand font-medium pl-0.5"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">CNPJ da Igreja (Opcional)</label>
                <input 
                  id="register-church-cnpj"
                  type="text" 
                  placeholder="00.000.000/0001-00"
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                />
              </div>
            </div>
          )}

          {/* STEP 2: Administrator credentials */}
          {step === 2 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold flex items-center gap-1.5 text-slate-950 dark:text-white uppercase tracking-wider">
                  <UserCircle className="w-4 h-4 text-brand" />
                  <span>Credenciais Administrativas</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Insira as credenciais do pastor ou encarregado sênior do sistema.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">Nome Completo</label>
                <input 
                  id="register-admin-name"
                  type="text" 
                  required
                  placeholder="Pastor Eldeson"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">E-mail para Acesso</label>
                <input 
                  id="register-admin-email"
                  type="email" 
                  required
                  placeholder="eldeson@vocati.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">Telefone Celular</label>
                  <input 
                    id="register-admin-phone"
                    type="tel" 
                    required
                    placeholder="(11) 98888-8888"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest block">Senha</label>
                  <input 
                    id="register-admin-password"
                    type="password" 
                    required
                    placeholder="Mínimo 8 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-gray-50/50 dark:bg-[#0D0B12]/40 border border-gray-100/50 dark:border-white/5 rounded-xl focus:ring-4 focus:ring-purple-500/10 transition-all outline-none text-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Plan Checkout */}
          {step === 3 && (
            <div className="space-y-4 animate-slide-up">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold flex items-center gap-1.5 text-slate-950 dark:text-white uppercase tracking-wider">
                  <CreditCard className="w-4 h-4 text-brand" />
                  <span>Escolha do Plano Licenciado SaaS</span>
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Explore os limites de escalas e escolha o modelo com melhor adequação.</p>
              </div>

              <div className="flex flex-col gap-3">
                {plans.map((p) => (
                  <label 
                    key={p.id}
                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 border rounded-2xl cursor-pointer transition-all ${
                      selectedPlan === p.id 
                        ? 'bg-brand/5 dark:bg-brand/10 border-brand' 
                        : 'bg-white dark:bg-[#0D0B12]/30 border-slate-200 dark:border-slate-800 hover:border-brand/40 dark:hover:border-brand/30'
                    }`}
                  >
                    <div className="flex gap-3">
                      <input 
                        type="radio" 
                        name="saas-plan"
                        value={p.id}
                        checked={selectedPlan === p.id}
                        onChange={() => setSelectedPlan(p.id)}
                        className="mt-1 accent-[#8c54ff]"
                      />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-850 dark:text-white">{p.name}</span>
                          {p.popular && (
                            <span className="text-[8px] font-mono font-bold bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded-full uppercase tracking-wider">POPULAR</span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                    
                    <div className="text-right mt-2 sm:mt-0 pl-7 sm:pl-0">
                      <span className="text-sm font-bold text-brand block">{p.price}</span>
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">/ Mês</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex gap-3 pt-2">
            {step > 1 && (
              <button 
                type="button" 
                onClick={handlePrevStep}
                className="flex items-center justify-center gap-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 hover:dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Voltar</span>
              </button>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="flex-grow flex items-center justify-center gap-2 bg-[#8c54ff] hover:bg-[#7a49e0] text-white font-medium py-3 px-6 rounded-xl text-xs shadow-xl shadow-[#8c54ff]/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>{step === 3 ? 'Ativar Assinatura & Entrar' : 'Continuar'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Back to entry */}
        <div className="text-center pt-2">
          <button 
            type="button"
            onClick={onGoToLogin}
            className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
          >
            <span>Já possui conta cadastrada? Faça login</span>
          </button>
        </div>

      </div>
    </div>
  );
}
