# Vocati - Manual de Identidade Visual & Design System

Este documento registra as diretrizes de design, tokens de cores, regras tipográficas e componentes implementados no frontend do **Vocati** (SaaS VolunteerHub) para garantir consistência estética, legibilidade impecável e transições fluidas entre os modos Light e Dark.

---

## 🎨 Paleta de Cores e Tokens Core

A identidade visual do Vocati é construída ao redor de um tom violeta digital de alta vibração, equilibrado por uma escala de cinzas profundos e cantos extremamente curvados para transmitir sofisticação e modernidade.

### 1. Cores Institucionais (Brand Colors)
* **Roxo Primário (Brand Color):** `#8c54ff` ou `#8b54ff`
  * Classe Tailwind: `bg-brand` / `text-brand`
  * Utilização: Botões principais, ícones de foco, menus selecionados e badges de ênfase.
* **Brand Hover:** `#7a49e0`
  * Classe Tailwind: `hover:bg-brand-hover`
* **Variações Translúcidas:**
  * Classe Tailwind: `bg-brand/10 text-brand` / `bg-brand/5`

### 2. Fundos Globais (Canvas Structure)
* **Light Mode:** `#f8f7ff`
  * Classe Tailwind: `bg-bg-light`
* **Dark Mode:** `#09090B` ou `#0D0B12`
  * Classe Tailwind: `bg-bg-dark`

### 3. Painéis e Containers Contidos
* **Light Mode (Cards):** `bg-white` com bordas sutis `border-slate-100` ou `border-slate-150`.
* **Dark Mode (Cards):** `bg-[#18181B]` com bordas escuras `border-slate-800`.
* **Modals e Popups Flutuantes (Dark):** `bg-[#1C1C1E]` para garantir contraste de elevação sobre o fundo global escuro.

### 4. Semântica de Alertas e Status
* **Ativo / Resolvido / Confirmado:**
  * Light: `bg-emerald-100 text-emerald-800`
  * Dark: `bg-emerald-500/20 text-emerald-400`
* **Pendente / Em Troca / Atenção (Âmbar/Violeta):**
  * Light: `bg-amber-100 text-amber-800`
  * Dark: `bg-amber-500/20 text-amber-400`
* **Crítico / Cancelado / Recusado:**
  * Light: `bg-rose-100 text-rose-800`
  * Dark: `bg-rose-950/20 text-rose-400`

---

## ✍️ Tipografia e Hierarquia

* **Família de Fontes Principal:** `Inter`, sans-serif (para UI geral, inputs, subtítulos e textos de leitura).
* **Família Display (Títulos):** `Space Grotesk` ou `Outfit` para dar tom contemporâneo e tecnológico aos cabeçalhos e seções principais.
* **Família Mono (Dados técnicos):** `JetBrains Mono` ou `Fira Code` (aplicado em badges de etapas, counters de reputação, horários de escala e indicadores numéricos).

### Escala Tipográfica Padrão:
1. **Super Headings (Ex: Olá, Usuário!):** `font-display font-medium text-3xl tracking-tight`
2. **Subtítulos e Chamadas Secundárias:** `text-xs font-normal text-slate-500 dark:text-slate-400`
3. **Labels de Formulário (Microtipografia):** `text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500`
4. **Badges e Chips de Status:** `text-[9px] font-semibold uppercase tracking-wider`

---

## 🎛️ Componentes Core e Border-Radius

Para maximizar a suavidade visual da experiência, criamos uma hierarquia rígida de arredondamento de elementos:

* **Modals, Cards Maiores e Painéis de Destaque:** `rounded-[2rem]` ou `rounded-3xl`
* **Inputs, Cards Secundários de Escalas e Alertas:** `rounded-xl` ou `rounded-2xl`
* **Mini Menus, Dropdowns, Badges e Botões Pequenos:** `rounded-lg` ou `rounded-full`

### Botões e Estados Interativos:
* **Botão Primário de Ação:**
  `flex items-center justify-center bg-[#8c54ff] hover:bg-[#7a49e0] text-white rounded-xl shadow-lg shadow-[#8c54ff]/20 transition-all active:scale-[0.98]`
* **Controle Secundário para Filtros / Trocas:**
  `bg-brand/5 dark:bg-brand/15 hover:bg-brand/10 text-brand rounded-xl border border-brand/20 transition-all font-semibold uppercase tracking-wider`

---

## 🌌 Animações e Micro-Interações

Utilizamos transições e micro-animações do Tailwind CSS para dar feedback de toque e carregamento:
1. **Entrada de Telas:** Aplicada a classe `animate-slide-up` para uma entrada suave e fluida do conteúdo.
2. **Status Pulsantes:** `animate-pulse-subtle` em estrelas de destaque ou etapas de onboarding ativas.
3. **Escalonamento ao Pairar (Hover Scale):** `hover:scale-[1.02] active:scale-[0.98]` em botões de conversão e conversação princiapais para sensação tátil e premium.
