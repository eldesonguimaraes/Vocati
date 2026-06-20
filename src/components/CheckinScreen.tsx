/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, QrCode, Sparkles, Navigation, CheckCircle, ShieldAlert, Wifi, Camera } from 'lucide-react';
import { User } from '../types';

interface CheckinScreenProps {
  user: User;
  onCheckinSuccess: (isLate: boolean) => void;
}

export default function CheckinScreen({
  user,
  onCheckinSuccess,
}: CheckinScreenProps) {
  const [method, setMethod] = useState<'gps' | 'qr'>('gps');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [scannedResult, setScannedResult] = useState('');

  const handleGPSCheckin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      onCheckinSuccess(false); // Success! Adds 10 points
    }, 1200);
  };

  const handleQRScan = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      onCheckinSuccess(false); // Success! Adds 10 points
    }, 1000);
  };

  const handleReset = () => {
    setSuccess(false);
  };

  return (
    <div className="space-y-5 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-905 dark:text-white flex items-center gap-1.5">
          <span>Marcar Presença</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Valide sua pontualidade e acumule estrelas de compromisso direto da igreja de serviço.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="flex border border-slate-100 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-950 p-1 rounded-2xl gap-1">
        <button
          onClick={() => { setMethod('gps'); setSuccess(false); }}
          className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-xl h-8 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            method === 'gps' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Check-in por GPS</span>
        </button>
        <button
          onClick={() => { setMethod('qr'); setSuccess(false); }}
          className={`flex-1 py-1.5 text-center text-xs font-semibold rounded-xl h-8 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            method === 'qr' 
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
          }`}
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>Leitor de QR Code</span>
        </button>
      </div>

      {success ? (
        /* Success State View Card */
        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border-2 border-emerald-550 border-dashed dark:border-emerald-800 p-6 rounded-3xl text-center space-y-4 animate-slide-up">
          <div className="mx-auto w-14 h-14 bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-emerald-900 dark:text-emerald-350">Check-in Concluído!</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Presença física registrada com sucesso às {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}. Muito obrigado por seu compromisso!
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-xl shadow-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>+10 Estrelas creditadas!</span>
          </div>

          <div className="pt-2">
            <button 
              onClick={handleReset}
              className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-350 hover:bg-slate-50 cursor-pointer"
            >
              Simular novamente
            </button>
          </div>
        </div>
      ) : (
        /* Active Simulation Layout depending on methods selected */
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-3xl shadow-sm space-y-5">
          {method === 'gps' ? (
            /* GPS METHOD PANEL */
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col gap-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono text-[9px] uppercase tracking-wider block">Status da Conexão</span>
                  <div className="flex items-center gap-1 text-emerald-500 font-mono font-bold text-[10px]">
                    <Wifi className="w-3 h-3 animate-ping" />
                    <span>SINAL EXCELENTE</span>
                  </div>
                </div>

                <div className="space-y-1 py-1">
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-350">
                    <span>Área Organizacional:</span>
                    <strong className="text-slate-800 dark:text-white">Vocati Central</strong>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-350">
                    <span>Sua Geocalização:</span>
                    <span className="font-mono text-[10px]">Lat -23.564, Long -46.654</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-350">
                    <span>Validação Proximidade:</span>
                    <strong className="text-indigo-600 dark:text-indigo-400">Dentro (Raio de 15 metros)</strong>
                  </div>
                </div>
              </div>

              <div className="text-center p-3">
                <MapPin className="w-12 h-12 text-indigo-500 mx-auto animate-bounce mb-2" />
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                  Nosso sistema valida que você está nas instalações da igreja para autorizar o faturamento das estrelas de compromisso.
                </p>
              </div>

              <button
                onClick={handleGPSCheckin}
                disabled={loading}
                className="w-full h-12 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white font-semibold text-xs rounded-2s flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-transform cursor-pointer"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <MapPin className="w-4 h-4" />
                    <span>Registrar Presença via GPS (+10 ⭐)</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* QR-CODE SCANNER VIEW LABS */
            <div className="space-y-4">
              <div className="relative aspect-video sm:aspect-[4/3] rounded-24 overflow-hidden bg-slate-900 border border-slate-850 flex flex-col justify-between p-4 flex-none">
                
                {/* Viewfinder borders simulation overlay */}
                <div className="absolute inset-4 border-2 border-slate-500/30 rounded-2xl pointer-events-none"></div>
                <div className="absolute left-1/2 top-12 -translate-x-1/2 w-48 h-48 border-2 border-indigo-400 border-dashed rounded-3xl flex items-center justify-center">
                  <div className="w-40 h-40 border-2 border-emerald-400/50 rounded-2xl animate-pulse flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-slate-650 opacity-40" />
                  </div>
                </div>

                {/* Simulated laser scan lines */}
                <div className="absolute left-4 right-4 h-0.5 bg-indigo-400 top-1/2 -translate-y-1/2 animate-bounce"></div>

                <div className="z-10 bg-slate-950/80 p-2 rounded-xl text-center">
                  <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold block">
                    CÂMERA ATIVA (SIMULADA)
                  </span>
                </div>

                <div className="z-10 flex gap-2 justify-center">
                  <span className="text-[10px] text-slate-400 bg-slate-950/85 px-3 py-1.5 rounded-full font-medium inline-block text-center max-w-xs leading-relaxed">
                    Aponte a câmera para o QR Code projetado no telão de serviços para ler.
                  </span>
                </div>
              </div>

              <button
                onClick={handleQRScan}
                disabled={loading}
                className="w-full h-11 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 text-white font-semibold text-xs rounded-2s flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all cursor-pointer"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Camera className="w-4 h-4" />
                    <span>Capturar QR-Code projetado (+10 ⭐)</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Gamification status footer warning */}
      <div className="p-4 rounded-2xl bg-indigo-50/20 dark:bg-indigo-950/10 border border-indigo-100 dark:border-indigo-950/40 flex gap-2.5 items-start">
        <ShieldAlert className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-slate-850 dark:text-white block">Como funciona as Estrelas pontuais?</span>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Sua presença física é faturada em tempo real ao comprovar conformidade geográfica ou fotométrica (QR Code). Voluntários atrasados faturam metade das estrelas comuns.
          </p>
        </div>
      </div>

    </div>
  );
}
