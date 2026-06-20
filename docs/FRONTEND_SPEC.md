# Vocati - FRONTEND_SPEC.md

## 1. Visão Geral
**Vocati** (anteriormente VolunteerHub) é uma plataforma SaaS moderna de alta performance focada na gestão completa de voluntários, escalas, ministérios, comunicação interna, gamificação, check-ins de presença e relatórios estratégicos para igrejas e organizações voluntárias.

O design foi concebido com a premissa de **Mobile-First Real**. Sabendo que mais de 90% dos voluntários e líderes utilizam a plataforma no celular durante as atividades, toda a navegação, os fluxos de confirmação de escalas, as solicitações de troca de turno e os check-ins por QR Code foram projetados de forma ergonômica para smartphones de 360px a 412px de largura.

---

## 2. Diretrizes de Arquitetura de Software
Embora estejamos construindo um protótipo estático robusto e mockado de frontend, a arquitetura mimetiza a estrutura planejada para o ambiente Next.js (App Router):

*   **Camada de Visualização (React/TypeScript):** Componentes pequenos, puros, tipados e responsivos utilizando utilitários do Tailwind CSS.
*   **Controle de Estado:**
    *   **Estado Global:** Utiliza hooks de estados locais combinados com gerenciamento simulado para reatividade de login, preferências e sessão.
    *   **Dados e Caching:** Estrutura pronta para React Query (através de mocks e simulação de latência de rede).
*   **Validação de Formulários:** React Hook Form integrada a esquemas de validação de dados estruturados similares ao Zod.
*   **Interações e Animações:** Interações fluidas de toque e transições de página aceleradas por hardware usando Framer Motion ou transições CSS otimizadas.
*   **Persistência Local temporária:** Para garantir a funcionalidade entre recargas de página no ambiente de demonstração, o estado principal é sincronizado com o `localStorage`.

---

## 3. Módulos do Sistema
O Vocati está estruturado em **11 grandes módulos**:

1.  **Módulo de Autenticação & Registro:** Autenticação multiperfil (Super Admin, Admin, Líder, Voluntário) e fluxo de onboard multi-igreja.
2.  **Módulo de Dashboard Dinâmico:** Visão rápida adaptada para o perfil logado, mostrando próximas escalas, anúncios e metas.
3.  **Módulo de Ministérios & Departamentos:** Cadastro e organização operacional de agrupamentos (ex: Ministério Infantil, Som, Mídia, Acolhimento).
4.  **Módulo de Gerenciamento de Voluntários:** Gestão cadastral, habilidades, indisponibilidades e restrições.
5.  **Módulo de Escalas & Calendário:** Planejamento de turnos com geração automatizada ou manual, adaptado para telas de toque.
6.  **Módulo de Troca de Escala (Trading Ledger):** Mecanismo simplificado para solicitação e aceitação de trocas em 3 toques.
7.  **Módulo de Presença & Check-in:** Check-in por QR Code ou lista de chamada com detecção de geolocalização (opcional).
8.  **Módulo de Gamificação & Recompensas (Vocati Stars):** Pontuação baseada em assiduidade, conquistas desbloqueáveis e ranking de milhas sociais.
9.  **Módulo de Comunicação (Anúncios & Chats):** Mural de recados e chat interno para coordenação rápida.
10. **Módulo de Devocionais Semanais:** Conteúdo espiritual distribuído para os voluntários com controle de leitura.
11. **Módulo de Relatórios & Configurações SaaS:** Métricas de engajamento, churn de voluntários, controle de assinaturas e permissões multi-igreja.

---

## 4. Filosofia de Design & Padrões Visuais (Design System)

### 4.1. Cores e Temas
Para garantir uma estética refinada e ultra-profissional baseada em referências como Stripe e Linear, o Vocati usa uma paleta de cores balanceada, de alto contraste de legibilidade e com suporte nativo a Dark Mode.

*   **Tema Light (Padrão):**
    *   `Background Canvas`: Slate Soft Off-White (`#F8FAFC`)
    *   `Surface Cards`: White Rose-Tinted (`#FFFFFF`) con bordes sutiles en gray-100 (`#F1F5F9`)
    *   `Foreground Text Main`: Slate Deep Charcoal (`#0F172A`)
    *   `Foreground Text Secondary`: Slate Medium Gray (`#475569`)
*   **Tema Dark:**
    *   `Background Canvas`: Midnight Gray-Blue (`#0B0F19`)
    *   `Surface Cards`: Dark Charcoal Slate (`#151D30`) con bordes en (`#1E293B`)
    *   `Foreground Text Main`: Ash Soft Gray (`#F1F5F9`)
    *   `Foreground Text Secondary`: Neutral Gray (`#94A3B8`)
*   **Cores de Sotaque (Accents):**
    *   `Brand Primary (Vocati Purple)`: Deep Indigo Violet (`#6366F1`)
    *   `Success (Confirmado)`: Emerald Green (`#10B981`)
    *   `Warning (Pendente/Troca Requested)`: Amber Yellow (`#F59E0B`)
    *   `Danger (Falta/Recusado)`: Rose Red (`#F43F5E`)

### 4.2. Tipografia
*   **Títulos e Headings:** Tipo sem serifa geométrico, moderno (`Geist Sans` ou `Inter`), pesos `700` (Bold) e `600` (SemiBold), com tracking levemente condensado (`tracking-tight`) para otimizar espaço em telas compactas.
*   **Label de Status e Metadados:** Tipografia mono-espaçada discreta (`JetBrains Mono` ou similar Tailwind `font-mono`) com tracking aumentado para dar um toque técnico e elegante em badges de status.

### 4.3. Ergonomia Mobile & Grid
*   **Zona de Toque de Segurança:** Todos os botões interativos possuem no mínimo **48px x 48px** de área de toque de segurança.
*   **Navegação ao Alcance do Polegar (Bottom-Bar):** Botões universais de Dashboard, Escalas, Trocas e Mensagens estão posicionados na barra flutuante inferior para reduzir esforço muscular.
*   **Empty States Acolhedores:** Ilustrações simplificadas, mensagens claras sobre "o que fazer a seguir" e um botão primário de ação de destaque rápido.

---

## 5. Navegação e Fluxos Globais
O fluxo do usuário é projetado para minimizar o "flickering" visual:
1.  **Onboarding:** Login simplificado com suporte a código de acesso rápido (Magic Link simulado) ou senha.
2.  **Dashboard Hub:** A tela redireciona o usuário para sua "próxima ação imediata" (ex.: "Confirmar escala para amanhã").
3.  **Transição Suave:** Modais e gavetas deslizantes (Bottom Sheets) são preferíveis a saltar de tela em tela em celulares, mantendo o contexto visual no topo.
