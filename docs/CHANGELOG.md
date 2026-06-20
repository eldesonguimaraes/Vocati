# Vocati - CHANGELOG.md

Log de controle de alterações, mantendo rastreabilidade do design de produto, contratos de arquitetura e progresso das implementações.

---

## [1.1.0] - 2026-06-06 (Revisão Arquitetural Sistêmica)

### Alteração
*   **Revisão Completa de Consistência:** Identificação e resolução de lacunas nos documentos de screens, components, models, endpoints e requisitos técnicos.

### Motivos / Resolução de Gargalos
*   **Prevenção de Telas Órfãs:** Mapeamento completo em `SCREENS.md` de rotas que estavam faltantes (ex: Perfil, Chat, Devocionais, Configurações SaaS e Ranking), descrevendo com exatidão seus objetivos e fluxos de interação do voluntário.
*   **Prevenção de Componentes Órfãos:** Inclusão de componentes especializados em `COMPONENTS.md` (ex: `RankPlayerRow`, `ChatMessageBubble`, `KpiMetricCard`, `DevotionalPreviewCard`) para sanar ausências de elementos listados em telas.
*   **Exaustividade de Modelos e Endpoints:** Ampliação de `DATA_MODELS.md` e `API_CONTRACT.md` adicionando tipagens e assinaturas de chamadas REST necessárias para chats por ministério, mural de comunicados, indisponibilidades planejadas de usuários, histórico de eventos de pontuação (`StarEvents`) e classificação de ranking.
*   **Aprofundamento de Regras do Backend:** Inclusão de lógicas robustas de validação concorrente (para evitar corrida de aceitação de trocas), regras de geolocalização por fórmula de Haversine em check-ins, e motor de detecção de colisões de escalas em `BACKEND_REQUIREMENTS.md`.

### Arquivos Afetados
*   `/docs/SCREENS.md`
*   `/docs/COMPONENTS.md`
*   `/docs/DATA_MODELS.md`
*   `/docs/API_CONTRACT.md`
*   `/docs/BACKEND_REQUIREMENTS.md`
*   `/docs/FEATURE_REGISTRY.md`
*   `/docs/CHANGELOG.md`

### Impacto Backend
*   **SIM**: Reforça de forma definitiva as premissas, regras de validação por Haversine, travas transacionais de corrida concorrente, chaves de isolamento multi-tenant (`churchId`) e regras de log de estrelas que o time de backend deve necessariamente programar.

---

## [1.0.0] - 2026-06-06 (Data de Inicialização)

### Alteração
*   Criação e modelagem inicial do conjunto de documentos arquiteturais e especificações técnicas de negócio (**Fase 1**).

### Motivo
*   Fornecer ao time de engenharia de software de frontend e backend regras, contratos de dados estáveis e fluxos mobile claros antes do início de qualquer codificação, garantindo 100% de alinhamento e evitando refatoração futura.

### Arquivos Afetados
*   `/metadata.json` (Atualização de nome e descrição do produto)
*   `/docs/FRONTEND_SPEC.md`
*   `/docs/ROUTES.md`
*   `/docs/SCREENS.md`
*   `/docs/COMPONENTS.md`
*   `/docs/DATA_MODELS.md`
*   `/docs/API_CONTRACT.md`
*   `/docs/BACKEND_REQUIREMENTS.md`
*   `/docs/FEATURE_REGISTRY.md`
*   `/docs/CHANGELOG.md`

### Impacto Backend
*   **SIM**: Os documentos criados definem as chaves primárias/estrangeiras, tipos de payloads e padrões de endpoints obrigatórios e exigidos para as transações de dados do sistema Vocati.
