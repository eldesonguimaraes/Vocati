# Vocati - ROUTES.md

Este documento define todas as rotas da aplicação Vocati, incluindo a hierarquia de layouts, os guards de autenticação simulados e as permissões exigidas por cada perfil.

---

## 1. Tabela Geral de Rotas e Permissões

| Rota | Tipo | Layout | Guard (Acesso) | Permissão Mínima | Descrição |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/login` | Public | Auth | Guest Only | Nenhuma | Entrada na plataforma |
| `/register`| Public | Auth | Guest Only | Nenhuma | Cadastro de nova igreja / SaaS Onboard |
| `/recover` | Public | Auth | Guest Only | Nenhuma | Recuperação de credenciais |
| | | | | | |
| `/portal/dashboard` | App | Portal | Authenticated | Voluntário | Visão consolidada para o usuário |
| `/portal/schedules` | App | Portal | Authenticated | Voluntário | Gestão e visualização de escalas |
| `/portal/trades` | App | Portal | Authenticated | Voluntário | Solicitação/Aceitação de trocas de turno |
| `/portal/checkin` | App | Portal | Authenticated | Voluntário | Tela de check-in rápido (QR / Geoloc) |
| `/portal/ministries` | App | Portal | Authenticated | Voluntário (Visualizar) | Listagem e detalhes de equipes |
| `/portal/gamification`| App | Portal | Authenticated | Voluntário | Ranking de estrelas, conquistas e prêmios |
| `/portal/messages` | App | Portal | Authenticated | Voluntário | Recados da liderança e chat das equipes |
| `/portal/devotionals`| App | Portal | Authenticated | Voluntário | Acesso às leituras e devocionais diários |
| `/portal/profile` | App | Portal | Authenticated | Voluntário | Gestão do perfil e indisponibilidades |
| | | | | | |
| `/admin/dashboard` | Admin | Management | Authenticated | Líder | Métricas gerenciais, controle de escalas |
| `/admin/users` | Admin | Management | Authenticated | Líder | Gestão de perfis e atribuição de papéis |
| `/admin/schedules/create` | Admin | Management| Authenticated | Líder | Planejador de escalas de ministério |
| `/admin/reports` | Admin | Management | Authenticated | Líder | Dashboard de dados, churn e horas voluntárias |
| `/admin/settings` | Admin | Management | Authenticated | Administrador | Configurações SaaS, planos e multi-igreja |

---

## 2. Tipos de Layouts

### 2.1. Layout de Autenticação (`AuthLayout`)
*   **Aplica-se a:** `/login`, `/register`, `/recover`
*   **Estrutura Visual:** Minimalista com foco mobile centralizado. Apresenta o branding Vocati, tipografia refinada e cards sem distrações de navegação extensa.
*   **Funcionalidades:** Gerenciamento de persistência de credenciais, botões de ação com alta área de clique.

### 2.2. Layout Principal de Usuário (`PortalLayout`)
*   **Aplica-se a:** Todas as rotas sob `/portal/*`
*   **Especificidade Mobile:**
    *   **Barra de Navegação Inferior (Bottom Nav Bar):** Fixada na base da tela, agrupando os 5 caminhos mais comuns: Dashboard, Escalas, Trocas, Ranking e Perfil.
    *   **Área Superior (Top Header):** Apresenta notificações (sininho com bolinha vermelha reativa) e seletor rápido de igreja (para perfis multi-igreja).
*   **Especificidade Desktop:**
    *   **Menu Lateral Retrátil (Sidebar):** Transforma-se em um menu esquerdo sutil com estrutura minimalista (estilo Notion/Linear).

### 2.3. Layout de Administração (`ManagementLayout`)
*   **Aplica-se a:** Todas as rotas sob `/admin/*`
*   **Estrutura:** Layout tipo dashboard de alta densidade de informação (estilo Stripe Dashboard/Asana), com visualizadores estatísticos, tabelas interativas (que viram cards expansíveis no mobile) e filtros refinados.

---

## 3. Guards e Controle de Acesso (Simulação)

No frontend do Vocati, o fluxo de guards é executado de forma síncrona interceptando as rotas através do gerenciador de estado da aplicação:

```typescript
type Role = 'voluntario' | 'lider' | 'admin' | 'superadmin';

interface UserSession {
  isAuthenticated: boolean;
  role: Role;
  churchId: string;
}
```

*   **Guest Only Guard:** Se o usuário possui `isAuthenticated === true`, ao tentar acessar `/login` ou `/register`, ele é redirecionado automaticamente para `/portal/dashboard`.
*   **Role-Based Guard (RBAC):** Se o usuário tenta acessar rotas sob do prefixo `/admin/*` e o seu perfil `role` é `'voluntario'`, a interface acorda e renderiza uma tela estilizada de erro `403 - Não Autorizado`, convidando o voluntário a retornar ao painel do portal do voluntário.
