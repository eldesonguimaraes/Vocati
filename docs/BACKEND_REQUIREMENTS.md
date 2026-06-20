# Vocati - BACKEND_REQUIREMENTS.md

Este documento especifica os requisitos de negócio e regras de validação lógica fundamentais para a implementação do backend do Vocati. É o contrato definitivo de integridade técnica da aplicação.

---

## 1. Módulo de Segurança, Tenants e RBAC

### 1.1. Isolamento Multi-Tentant (Igreja Segura)
*   **Regra:** Absolutamente所有的 tabelas de dados dinâmicos (Users, Ministries, Schedules, Trades, Announcements, ChatMessages) devem incluir uma referência estrangeira ao identificador da igreja em questão (`churchId`).
*   **Validação do Middleware:** O backend deve forçar em cada solicitação autenticada com token JWT que a operação de leitura/escrita pertença ao mesmo `churchId` embutido no payload decodificado do token. Isso impede sob qualquer pretexto o vazamento de dados cruzados entre igrejas assinantes da plataforma SaaS.
*   **Status de Entrega:** `PENDENTE`

---

## 2. Módulo de Escalas e Agendamento Inteligente

### 2.1. Motor de Detecção de Conflitos (Conflict Checking Engine)
*   **Contexto:** Ao tentar criar uma escala (`POST /api/schedules`), o backend deve rodar um validador transacional composto pelas seguintes travas de consistência:
    1.  **Indisponibilidade Agendada:** Consultar a tabela `UserIndisponibility` para garantir que a data (`date`) da nova escala não colida com nenhum intervalo bloqueado pelo voluntário.
    2.  **Escala Dupla Simultânea:** Impedir que o voluntário seja escalado em horários coincidentes de serviço na mesma data (Mesmo que em ministérios diferentes).
*   **Resposta em Falha:** Se houver colisão de horário ou indisponibilidade, responder com `422 Unprocessable Entity` informando os detalhes (ex: `"O voluntário Thiago Souza já está escalado no Ministério Kids às 09:00 deste dia."`).
*   **Status de Entrega:** `PENDENTE`

### 2.2. Confirmação Exclusiva (Ownership Guard)
*   **Contexto:** Nas ações `/api/schedules/:id/confirm` e `/api/schedules/:id/decline`, verificar se o `userId` autenticado pelo JWT coincide exatamente com o `volunteerId` registrado no objeto de escala original.
*   **Status de Entrega:** `PENDENTE`

---

## 3. Módulo de Negociações e Trocas de Turnos (Trades)

### 3.1. Concorrência e integridade na Permuta de Postos
*   **Cenário de Corrida (Race Condition):** Se dois voluntários idênticos clicarem simultaneamente para assumir o mesmo turno aberto (`POST /api/trades/:id/accept`):
    *   **Implementação:** O backend deve envelopar a operação em uma transação isolada com nível `SERIALIZABLE` ou lock pessimista de linha (`FOR UPDATE` em SQL) para garantir que apenas o primeiro clique conclua e o segundo receba aviso amigável de conflito de concorrência (`409 Conflict`).
    *   **Gatilho Transacional:** Ao concluir com sucesso uma troca, a escala correspondente em `Schedule` deve ter o campo `volunteerId` e `volunteerName` atualizados automaticamente com os dados do assuminte, e o status da troca deve progredir para `accepted`.
*   **Status de Entrega:** `PENDENTE`

---

## 4. Módulo de Check-in por Geolocalização e QR Code

### 4.1. Validação Antifraude Baseada em Haversine (Geofencing)
*   **Cenário:** O check-in físico (`POST /api/checkin`) exige o envio de coordenadas geográficas (`latitude`/`longitude`).
*   **Regra de Distância:** O backend deve calcular a distância geodésica em metros entre as coordenadas enviadas e as coordenadas geográficas configuradas no perfil da igreja correspondente. A fórmula clássica de **Haversine** deve ser empregada:
    $$d = 2R \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1)\cos(\phi_2)\sin^2\left(\frac{\Delta \lambda}{2}\right)}\right)$$
*   **Validação do Token:** O `qrCodeToken` decifrado deve conter uma chave secreta dinâmica que mude a cada 60 segundos com salt baseado no carimbo de data/hora atual (Estilo TOTP), inviabilizando impressões reutilizadas ou capturas de tela compartilhadas.
*   **Status de Entrega:** `PENDENTE`

---

## 5. Módulo de Recompensas e Gamificação (Vocati Stars)

### 5.1. Log de Auditória de Pontos e Consistência de Saldo
*   **Regra:** Qualquer alteração no saldo de estrelas de um usuário (`starsCount`) deve ser precedida pela persistência correspondente na tabela `StarEvent`. O valor final do saldo em `User.starsCount` deve ser sempre equivalente ao somatório de todas as linhas de crédito e débito gravadas na tabela de auditoria `StarEvent` do usuário correspondente para fins de veracidade de liderança.
*   **Gatilho automático de estrelas:**
    *   Check-in bem-sucedido: `+10` estrelas.
    *   Devocional Lida: `+5` estrelas.
    *   Confirmação de escala feita com antecedência (> 48h antes do evento): `+5` estrelas.
*   **Status de Entrega:** `PENDENTE`
