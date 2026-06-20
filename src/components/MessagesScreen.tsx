/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Megaphone, 
  MessageSquare, 
  Send, 
  Users, 
  AlertTriangle, 
  Paperclip, 
  Smile, 
  Sparkles, 
  ChevronDown 
} from 'lucide-react';
import { Announcement, ChatMessage, Ministry, User } from '../types';
import { getChatMessages, sendChatMessage } from '../mockData';

interface MessagesScreenProps {
  user: User;
  announcements: Announcement[];
  ministries: Ministry[];
}

export default function MessagesScreen({
  user,
  announcements,
  ministries,
}: MessagesScreenProps) {
  const [selectedMinistryId, setSelectedMinistryId] = useState('m-musica');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [typedText, setTypedText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load chat messages dynamically based on selected ministry
  const fetchGroupMessages = async () => {
    setChatLoading(true);
    try {
      const msgs = await getChatMessages(selectedMinistryId);
      setChatMessages(msgs);
    } catch (e) {
      console.error(e);
    } finally {
      setChatLoading(false);
    }
  };

  useEffect(() => {
    fetchGroupMessages();
  }, [selectedMinistryId]);

  useEffect(() => {
    // Scroll chat content on update
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedText.trim()) return;

    const textToInsert = typedText;
    setTypedText('');

    try {
      const newMessage = await sendChatMessage(
        selectedMinistryId,
        user.id,
        user.name,
        user.avatarUrl,
        textToInsert
      );
      setChatMessages(prev => [...prev, newMessage]);
    } catch (e) {
      console.error(e);
    }
  };

  const currentMinistry = ministries.find(m => m.id === selectedMinistryId) || ministries[0];

  return (
    <div className="space-y-6 pb-24 animate-slide-up">
      {/* Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
          Comunicação Unificada
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Acompanhe circulares oficiais e converse com seu departamento em tempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* OFFICIAL ANNOUNCEMENTS WALL (col-span-4) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Megaphone className="w-4 h-4 text-indigo-500" />
            <span>Mural Oficial de Liderança</span>
          </h3>

          <div className="flex flex-col gap-3">
            {announcements.map((ann) => (
              <div 
                key={ann.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-850 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono font-semibold text-indigo-650 dark:text-indigo-400">
                      Igreja Central · {ann.authorName}
                    </span>
                    <h4 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">
                      {ann.title}
                    </h4>
                  </div>
                  
                  {ann.priority === 'high' && (
                    <span className="bg-rose-50 text-rose-600 text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0">
                      Urgente
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {ann.content}
                </p>

                <div className="text-[9px] font-mono text-slate-400 font-medium flex justify-between pt-1 border-t border-slate-50 dark:border-slate-850">
                  <span>Autorizado por: Pastor sênior</span>
                  <span>{new Date(ann.createdAt).toLocaleDateString('pt-BR')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM DEPARTMENTS CHAT (col-span-8) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              <span>Canais de Comunicação de Equipes</span>
            </h3>

            {/* Ministry channel selector */}
            <div className="relative inline-flex items-center">
              <select
                id="chat-ministry-selector"
                value={selectedMinistryId}
                onChange={(e) => setSelectedMinistryId(e.target.value)}
                className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold rounded-xl px-3 py-1.5 outline-none border border-transparent hover:border-slate-200 cursor-pointer"
              >
                {ministries.map(min => (
                  <option key={min.id} value={min.id}>💬 Canal: {min.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* CHAT THREAD PORT */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-3xl h-[380px] flex flex-col justify-between overflow-hidden">
            
            {/* Thread header logo */}
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-2 border-b border-slate-200/50 dark:border-slate-850 flex items-center justify-between text-xs font-medium">
              <div className="flex items-center gap-2">
                <span 
                  className="w-2.5 h-2.5 rounded-full shrink-0" 
                  style={{ backgroundColor: currentMinistry?.color || '#cbd5e1' }}
                />
                <span className="font-bold text-slate-900 dark:text-white leading-none">
                  {currentMinistry?.name}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                Líder: {currentMinistry?.leaderName}
              </span>
            </div>

            {/* MESSAGE CONTAINER SCROLLER */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scroll-smooth">
              {chatLoading ? (
                <div className="h-full flex items-center justify-center">
                  <span className="w-5 h-5 border-2 border-slate-305 border-t-indigo-650 rounded-full animate-spin"></span>
                </div>
              ) : chatMessages.length > 0 ? (
                chatMessages.map((msg) => {
                  const isMe = msg.senderId === user.id;
                  return (
                    <div 
                      key={msg.id}
                      className={`flex gap-2.5 max-w-[85%] ${
                        isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                      }`}
                    >
                      {/* Avatar */}
                      {!isMe && (
                        <img 
                          src={msg.senderAvatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100'} 
                          alt={msg.senderName} 
                          className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5"
                          referrerPolicy="no-referrer"
                        />
                      )}

                      {/* Bubble */}
                      <div className="space-y-0.5">
                        {!isMe && (
                          <span className="text-[9px] font-mono text-slate-400 font-bold block ml-2">
                            {msg.senderName}
                          </span>
                        )}
                        <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          isMe 
                            ? 'bg-indigo-600 text-white rounded-tr-none' 
                            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-850'
                        }`}>
                          <span>{msg.messageText}</span>
                        </div>
                        <span className={`text-[8px] font-mono text-slate-400 block ${isMe ? 'text-right mr-1' : 'ml-2'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="h-full flex flex-col justify-center items-center text-center p-6 space-y-1">
                  <span className="text-2xl">🌱</span>
                  <span className="text-xs font-bold text-slate-400">Canal Silencioso</span>
                  <p className="text-[10px] text-slate-400">Nenhuma mensagem postada hoje no canal do ministério.</p>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* SEND MESSAGE CHAT BAR */}
            <form onSubmit={handleSend} className="bg-white dark:bg-slate-900 p-2 border-t border-slate-200/50 dark:border-slate-850 flex items-center gap-1.5">
              <button 
                type="button" 
                onClick={() => alert('Anexo de arquivos técnicos simulado!')}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              
              <input 
                id="chat-message-input"
                type="text"
                placeholder="Digite as instruções ou dúvidas críticas..."
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-950 px-3.5 py-1.5 text-xs rounded-2xl outline-none text-slate-800 dark:text-white border border-slate-200 focus:border-indigo-500"
              />

              <button 
                type="button" 
                onClick={() => setTypedText(prev => prev + ' 🙌')}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Smile className="w-4 h-4" />
              </button>

              <button 
                type="submit"
                disabled={!typedText.trim()}
                className="p-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-white shrink-0 disabled:opacity-40 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        </div>

      </div>

    </div>
  );
}
