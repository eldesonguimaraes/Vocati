# Vocati - SCREENS.md

Estrutura, objetivos, componentes, campos e fluxos detalhados de **todas** as telas da plataforma Vocati, priorizando a ergonomia e usabilidade prática de **Mobile First**.

---

## 1. Módulo de Autenticação

### 1.1. Tela de Login (`/login`)
*   **Objetivo:** Permitir a entrada rápida e segura, com teclas amplas e preenchimento automático.
*   **Componentes:** Card de credenciais, cabeçalho de marca, atalhos de onboarding.
*   **Campos:**
    *   E-mail (`input[type=email]`)
    *   Senha (`input[type=password]`)
*   **Botões e Ações:**
    *   `Entrar`: Valida campos e encaminha para `/portal/dashboard`.
    *   `Cadastrar Nova Igreja`: Redireciona para `/register`.
    *   `Esqueci minha senha`: Redireciona para `/recover`.
*   **Estados:** *Default*, *Loading* (botão de login com spinner), *Error* (mensagens de e-mail inválido ou senha incorreta).

### 1.2. Tela de Cadastro de Igreja / SaaS (`/register`)
*   **Objetivo:** Capturar informações de novas igrejas interessadas no modelo SaaS.
*   **Componentes:** Onboarding progressivo em 3 etapas (Stepper) para caber perfeitamente no mobile.
*   **Campos:**
    *   *Etapa 1 (Organização):* Nome da Igreja, CNPJ, CEP.
    *   *Etapa 2 (Responsável):* Nome Completo, E-mail, Senha, Celular.
    *   *Etapa 3 (Assinatura):* Seleção do Plano (Cards: *Starter*, *Growth*, *Kingdom*) com simulação de checkout.
*   **Botões e Ações:**
    *   `Avançar` / `Voltar`: Navegação entre as etapas.
    *   `Concluir Cadastro`: Salva dados, realiza o login automático e direciona ao painel Admin.
*   **Estados:** Validação inline de campos em tempo real usando estados reativos de erro.

### 1.3. Recuperação de Senha (`/recover`)
*   **Objetivo:** Redefinir as credenciais de acesso via e-mail.
*   **Campos:** E-mail de cadastro.
*   **Botões:** `Enviar Instruções de Recuperação`.
*   **Estados:** *Success State* com animação de carta enviada e mensagem instruindo a checagem da caixa de entrada ou spam.

---

## 2. Portal do Voluntário (`/portal/*`)

### 2.1. Dashboard do Voluntário (`/portal/dashboard`)
*   **Objetivo:** Central de ações com visibilidade das escalas imediatas e anúncios recentes.
*   **Componentes:**
    *   *Card de Escala Imediata*: Exibe o ministério, papel, escala mais fresca, botões de ação e status.
    *   *Carrossel de Comunicados*: Exibe recados importantes e urgentes da liderança.
    *   *Widget de Progresso:* Exibe estrelas totais acumuladas e a barra de progresso até a próxima patente do voluntário.
*   **Botões e Ações:**
    *   `Confirmar Presença`: Um clique para confirmar a presença física.
    *   `Pedir Dispensa`: Dispara o formulário de ausência.
    *   `Ver Todos os Comunicados`: Redireciona para `/portal/messages`.
*   **Estados:** *Success State* com estouro de confetes ao confirmar e mudança de badge para "Confirmado".

### 2.2. Gestão de Escalas (`/portal/schedules`)
*   **Objetivo:** Visualização do histórico e calendário de escalas de serviço do próprio voluntário.
*   **Componentes:**
    *   `TouchCalendar`: Barra horizontal deslizável de dias/semanas.
    *   *Lista de Cartões de Escala*: Classificados por Data Crescente.
*   **Campos e Informação:** Ministério, Função, Data, Horário e Notas do Líder (ex: "Manual técnico anexo").
*   **Estados:** *Empty State* amigável com um vetor "Nenhuma escala agendada para este mês".

### 2.3. Hub de Trocas de Escala (`/portal/trades`)
*   **Objetivo:** Facilitar a negociação direta de turnos de serviço entre os voluntários habilitados.
*   **Componentes:**
    *   *Abas horizontais:* "Trocas do Grupo" (vagas abertas) e "Minhas Solicitações".
    *   *Filtros rápidos:* Ministérios associados.
*   **Botões e Ações:**
    *   `Solicitar Troca`: Abre modal para escolher qual escala do voluntário deseja disponibilizar e justificá-la.
    *   `Assumir Escala`: Permite adotar o horário de serviço de um colega da mesma equipe.
*   **Estados:** *Success State* mostrando parceria fechada e alerta reativo ao líder responsável.

### 2.4. Central de Check-in Rápido (`/portal/checkin`)
*   **Objetivo:** Validação presencial do voluntário no dia do serviço por QR Code em tempo real ou geolocalização.
*   **Componentes:**
    *   *Leitor de QR Code simulado* integrado à webcam do celular.
    *   *Botão de Check-in Manual por Geolocalização*: Com validação de distância automática.
*   **Botões:** `Escanear Código`, `Marcar via Localização Atual`.
*   **Estados:** *Success-State* informando: "+10 estrelas conquistadas pelo seu serviço!".

### 2.5. Ministérios e Equipes (`/portal/ministries`)
*   **Objetivo:** Visualizar os departamentos do qual o voluntário participa e a listagem de membros integrados.
*   **Componentes:**
    *   *Fichas de Ministérios*: Cards contendo nome, líder do departamento e cor de sotaque.
    *   *Accordion de Membros:* Revela foto, nome, celular para contato rápido (com botão direto de WhatsApp integrado) e sub-funções.
*   **Ações:** `Chamar Líder no WhatsApp`.

### 2.6. Gamificação e Conquistas (`/portal/gamification`)
*   **Objetivo:** Central de engajamento baseada no programa Vocati Stars.
*   **Componentes:**
    *   *Tabela/Lista Deslizante de Ranking:* Apresenta o pódio com melhor pontuação da igreja e a colocação do usuário.
    *   *Grid de Conquistas (Medalhas):* Cards de medalhas coloridas se desbloqueadas ou semi-transparentes se pendentes.
*   **Ações:** Toque na medalha abre uma explicação detalhada dos critérios de pontuação exigidos.

### 2.7. Mensagens, Recados e Chat (`/portal/messages`)
*   **Objetivo:** Canal central de transmissão de recados e chat interno de coordenação rápida por equipe.
*   **Componentes:**
    *   *Mural de Recados Principais:* Banners com prioridade (Alta, Média, Baixa) ordenados por data.
    *   *Chat de Grupo:* Área de conversas em formato de balões de texto rápidos por equipe.
*   **Campos:** Área de digitação rápida (`input[type=text]`) para novas mensagens de chat.
*   **Estados:** *Empty State* de conversas vazias.

### 2.8. Leitor de Devocionais Semanais (`/portal/devotionals`)
*   **Objetivo:** Alimentar a vida devocional e o alinhamento da equipe com textos selecionados.
*   **Componentes:**
    *   *Carrossel de Artigos devocionais*.
    *   *Leitor focado de Markdown*: Com tipografia limpa, confortável para leitura em celular.
*   **Botões:** `Marcar como devocional lida` (concede +5 estrelas).
*   **Estados:** Marcador de lido visível em verde ao terminar de ler um texto.

### 2.9. Perfil do Voluntário (`/portal/profile`)
*   **Objetivo:** Ajuste de preferências e preenchimento de períodos de ausência agendada/indisponibilidade.
*   **Componentes:**
    *   *Formulário Cadastral:* Nome, email, celular, foto de avatar.
    *   *Seletor de Indisponibilidades:* Calendário para bloquear dias futuros em que o voluntário não poderá ser escalado de forma alguma (ex: período de férias ou plantão de trabalho).
*   **Campos:** Data de início, Data de fim, Motivo da indisponibilidade.
*   **Ações:** `Salvar Perfil`, `Adicionar Período de Indisponibilidade`.

---

## 3. Painel Administrativo (`/admin/*`)

### 3.1. Dashboard de Liderança (`/admin/dashboard`)
*   **Objetivo:** Painel analítico consolidador de presença, quórum, vagas em aberto na escala do fim de semana.
*   **Componentes:**
    *   *Contadores de Visitas rápidos (KPI cards)*: Taxa de presença, voluntários ativos, novas escalas.
    *   *Gráfico Recharts de Cobertura de Escala:* Visualizador sutil indicando quão preenchidos estão os times para o próximo serviço da igreja.
    *   *Lista de Alertas Emergenciais:* Notifica se houver falta de voluntários em funções vitais como instrumentistas ou professores do ministério infantil.

### 3.2. Gerenciador de Usuários e Equipes (`/admin/users`)
*   **Objetivo:** Administração e controle de permissões de voluntários, líderes e administradores por igreja.
*   **Componentes:**
    *   *Tabelas dinâmicas de usuários*: Podem ser filtradas por função, status de engajamento e ministério. Em celulares, são transformadas em cartões expansíveis horizontais.
*   **Ações:** `Alterar Perfil do Usuário` (Muda cargo), `Vincular a Ministério`, `Conceder Estrelas Extras` (Bonificação manual).

### 3.3. Planejamento Avançado de Escalas (`/admin/schedules/create`)
*   **Objetivo:** Criação sistemática de escalas de serviço por evento.
*   **Componentes:**
    *   *Stepper de Configuração:* Escolha do Evento (ex: Culto Domingo Noite), Data, Ministério.
    *   *Grade de Atribuição de Pessoas:* Com recomendação automática baseada nas habilidades cadastradas dos voluntários e indicação visual se um voluntário já estiver escalado em outro setor ou tiver marcado indisponibilidade para a data.
*   **Ações:** `Gerar Escala Automaticamente`, `Vincular Voluntário Manualmente`, `Publicar Escala do Fim de Semana` (notifica todos os envolvidos).

### 3.4. Relatórios Estratégicos (`/admin/reports`)
*   **Objetivo:** Avaliar a saúde geral do voluntariado, tendências de assiduidade e possíveis cenários de fadiga de serviço (burnout).
*   **Componentes:**
    *   Gráficos horizontais e de rosca (por Recharts) detalhando as taxas de confirmação por ministério.
    *   Lista de Voluntários em Risco de Burnout (escalados consecutivamente muitas vezes) ou Afastamento (sem nenhuma presença há mais de 45 dias).

### 3.5. Configurações da Igreja e Assinatura SaaS (`/admin/settings`)
*   **Objetivo:** Configuração de metadados organizacionais de filiais, controle do plano de faturamento.
*   **Componentes:**
    *   Formulário de Dados Organizacionais.
    *   *Painel Financeiro (SaaS Panel):* Exibe faturas anteriores, modelo do plano atual e link para upgrade/cancelamento com botão de autoatendimento.
