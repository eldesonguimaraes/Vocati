# Vocati - COMPONENTS.md

Especificação dos componentes da interface Vocati para garantir fidelidade visual, consistência de marca, velocidade de renderização e ergonomia sob a filosofia Mobile-First Real.

---

## 1. componentes de Layout e Navegação

### 1.1. Barra de Navegação Inferior (`BottomNavigation`)
*   **Utilidade:** Componente de fixação permanente no rodapé da visualização mobile.
*   **Ícones Utilizados (Lucide):**
    *   Dashboard (`LayoutDashboard`)
    *   Escalas (`CalendarDays`)
    *   Trocas (`ArrowLeftRight`)
    *   Ranking (`Trophy`)
    *   Menu / Perfil (`User`)
*   **Propriedades (Props):**
    ```typescript
    interface BottomNavigationProps {
      activeRoute: string;
      onNavigate: (route: string) => void;
      hasUnreadMessages: boolean; // Mostra Badge vermelho sutil no ícone
    }
    ```
*   **UX Toque:** Área ativa mínima de 48px por item, efeito de escala suave (`scale: 0.95` a `scale: 1`) quando pressionado pelo usuário.

### 1.2. Menu de Navegação Lateral Desktop (`DesktopSidebar`)
*   **Utilidade:** Substitui a navegação inferior em resoluções de tela amplas (`md:flex` em diante).
*   **UX:** Painel lateral sutil com visual cinza escuro/claro, transição de colapso recolhível e suporte a atalhos administrativos na base com base nas permissões.

### 1.3. Barra Superior de Notificações e Sessão (`HeaderNotificationBell`)
*   **Utilidade:** Cabeçalho de navegação.
*   **Componentes Internos:**
    *   Indicador de Igreja e switch rápido (`ChurchDropdownSwitcher`).
    *   Sininho de Notificação com balão de contagem de notificações não lidas.
    *   Menu suspenso com perfil rápido e logout.

---

## 2. Componentes de Cartões e Visualizações (Cards)

### 2.1. Card de Escala Ativa (`ScaleBannerCard`)
*   **Propriedades (Props):**
    ```typescript
    interface ScaleBannerCardProps {
      id: string;
      ministryName: string;
      roleInService: string;
      date: string;
      timeStart: string;
      timeEnd: string;
      status: 'pending' | 'confirmed' | 'declined' | 'trade_requested';
      leaderName: string;
      notes: string | null;
      onConfirm: (id: string) => void;
      onDecline: (id: string, reason: string) => void;
      onTradeRequest: (id: string) => void;
    }
    ```
*   **UX Toque:** O botão primário "Confirmar" foi posicionado estrategicamente na área central-direita para facilitar a confirmação instantânea com um único polegar.

### 2.2. Card de Medalha de Gamificação (`AchievementStarBadge`)
*   **Propriedades (Props):**
    ```typescript
    interface AchievementStarBadgeProps {
      id: string;
      title: string;
      description: string;
      iconName: string; // Nome do ícone Lucide
      starsReward: number;
      isUnlocked: boolean;
      unlockedAt: string | null;
    }
    ```
*   **Comportamento:** Ao clicar no celular, uma gaveta (Drawer) sobe explicando como o usuário desbloqueou a medalha ou dando dicas de como obter a conquista correspondente.

### 2.3. Linha de Ranking (`RankPlayerRow`)
*   **Utilidade:** Linha de lista de classificação na tela de gamificação.
*   **Props:**
    ```typescript
    interface RankPlayerRowProps {
      position: number;
      avatarUrl: string | null;
      name: string;
      patente: string;
      starsCount: number;
      isCurrentUser: boolean; // Destaque ouro de preenchimento para a linha se verdadeira
    }
    ```

### 2.4. Card Devocional de Pré-visualização (`DevotionalPreviewCard`)
*   **Props:**
    ```typescript
    interface DevotionalPreviewCardProps {
      id: string;
      title: string;
      author: string;
      publishedDate: string;
      hasRead: boolean;
      onSelect: (id: string) => void;
    }
    ```

---

## 3. Componentes de Formulários e Interação de Toque

### 3.1. Seletor Multi-Igrejas (`ChurchDropdownSwitcher`)
*   **Utilidade:** Componente de topo que permite alternar o banco visual de dados da igreja atual.
*   **Props:**
    ```typescript
    interface ChurchDropdownProps {
      currentChurchId: string;
      availableChurches: Array<{ id: string; name: string; logoUrl: string | null }>;
      onChangeChurch: (id: string) => void;
    }
    ```

### 3.2. Calendário de Teclado Deslizante (`TouchCalendar`)
*   **Utilidade:** Permite trocar rapidamente a visualização dos dias e semanas em mobile através de deslizamento horizontal dinâmico com o toque de um polegar.

### 3.3. Gaveta de Opções / Alert Modal Adaptável (`AdaptiveAlertModal`)
*   **Utilidade:** Caixa de alteração crítica (como declarar dispensa).
*   **UX:** No desktop renderiza como um modal centralizado de confirmação, no mobile ele é rebaixado e atua como uma gaveta (Bottom Sheet Drawer de tela inteira) que pode ser fechada arrastando para baixo de maneira natural.

---

## 4. Componentes de Mídia, Comunicações e Gráficos

### 4.1. Balão de Chat de Equipe (`ChatMessageBubble`)
*   **Props:**
    ```typescript
    interface ChatMessageBubbleProps {
      id: string;
      senderName: string;
      senderAvatarUrl: string | null;
      messageText: string;
      timestamp: string;
      isSelfSender: boolean; // Alinha balão à direita com cor escura se verdadeiro
    }
    ```

### 4.2. Card de Métrica Administrativa (`KpiMetricCard`)
*   **Props:**
    ```typescript
    interface KpiMetricCardProps {
      title: string;
      value: string | number;
      incrementPercentage: number | null; // ex: +12% em relação à última semana
      iconName: string;
      colorTheme: 'indigo' | 'emerald' | 'amber' | 'rose';
    }
    ```
