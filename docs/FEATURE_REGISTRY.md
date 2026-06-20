# Vocati - FEATURE_REGISTRY.md

Este documento gerencia e audita o progresso de implementação de cada recurso e módulo do ecossistema do Vocati, assegurando total rastreabilidade.

---

## Tabela de Registro de Funcionalidades

| ID | Módulo | Funcionalidade Detalhada | Frontend Status | Backend API | Banco de Dados |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **F-01** | **Autenticação** | Login por credenciais e Magic Link rápido | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-02** | **Onboarding SaaS** | Cadastro de igreja com seleção de plano de faturamento | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-03** | **Painel de Controle**| Dashboard do Voluntário com cartões responsivos | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-04** | **One-Touch Confirm** | Confirmação instantânea de presença na escala | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-05** | **Sistema de Dispensa**| Recusa de convocação com justificativa obrigatória | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-06** | **Mural de Permutas** | Criação, exclusão e adoção de ofertas de trocas de turno | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-07** | **Check-in Georreferenciado**| Presença validadora por QR Code TOTP ou GPS de celular | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-08** | **Canais de Ministérios**| Visualização das equipes e listagem de membros integrados | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-09** | **Módulo Gamification**| Leaderboard dinâmico e desbloqueio reativo de medalhas | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-10** | **Salas de Conversa** | Mural oficial de anúncios e chat interno de coordenação | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-11** | **Leitor Espiritual**  | Devocionais semanais confortáveis com controle de leitura | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-12** | **Banco de Bloqueios** | Registro de ausências futuras planejadas (Indisponibilidade) | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-13** | **Monitor de Quórum**  | Dashboard administrativo, KPI cards e gráficos Recharts | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-14** | **Criador de Turnos**  | Assistente de escalas inteligentes escalonável por líder | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |
| **F-15** | **Controle Organizacional**| Troca global rápida de seletor de igreja e plano | `MOCK_IMPLEMENTADO` | `PENDENTE` | `PENDENTE` |

---

## Notas de Auditoria de Entrega
Todas as experiências de interface e lógica funcional local de simulação estão registradas sob o status `MOCK_IMPLEMENTADO`. Os dados serão persistidos localmente (`localStorage`), garantindo que qualquer interação do voluntário, líder ou administrador atualize o estado local em tempo real de forma fluida.
