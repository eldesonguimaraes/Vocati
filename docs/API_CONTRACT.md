# Vocati - API_CONTRACT.md

Este documento define os contratos de API RESTful esperados pelo frontend do Vocati. Serve como a única fonte da verdade para o time de desenvolvimento do backend.

---

## 1. Módulo de Autenticação & SaaS Onboarding

### 1.1. Autenticação por Usuário (`POST /api/auth/login`)
*   **Permissão Mínima:** Pública (Nenhuma)
*   **Request JSON:**
    ```json
    {
      "email": "user@vocati.com.br",
      "password": "MinhaSenhaSuperSegura123"
    }
    ```
*   **Response (200 OK) JSON:**
    ```json
    {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "user": {
        "id": "u-8927-4182-1234",
        "name": "Eldeson Guimarães",
        "email": "eldesonguimaraes@gmail.com",
        "role": "voluntario",
        "starsCount": 140,
        "patente": "Ministro Bronze",
        "churchId": "c-9012-7481",
        "avatarUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format"
      }
    }
    ```
*   **Erros:**
    *   `401 Unauthorized`: `"E-mail ou senha inválidos."`
    *   `422 Unprocessable Entity`: `"E-mail informado possui formato inválido."`

### 1.2. Registro de Igreja SaaS (`POST /api/auth/register-church`)
*   **Permissão Mínima:** Pública
*   **Request JSON:**
    ```json
    {
      "churchName": "Igreja Vocati Central",
      "adminName": "Pastor Eldeson",
      "email": "eldeson@vocaticentral.org",
      "password": "SenhaDoPastor123!",
      "planId": "growth"
    }
    ```
*   **Response (201 Created) JSON:**
    ```json
    {
      "success": true,
      "churchId": "c-9012-7481",
      "message": "Igreja e Administrador cadastrados com sucesso sob plano Growth."
    }
    ```

---

## 2. Módulo de Escalas (Schedules)

### 2.1. Listagem de Escalas do Voluntário (`GET /api/schedules`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Parâmetros de Query:**
    *   `startDate`: Formato "YYYY-MM-DD" (Opcional)
    *   `endDate`: Formato "YYYY-MM-DD" (Opcional)
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "sc-4091-2384",
        "ministryName": "Ministério Kids",
        "roleInService": "Professor Auxiliar",
        "date": "2026-06-07",
        "timeStart": "09:00",
        "timeEnd": "11:30",
        "status": "pending",
        "notes": "Trabalharemos a parábola da ovelha perdida. Chegar 15 min antes."
      }
    ]
    ```

### 2.2. Confirmação Rápida de Escala (`POST /api/schedules/:id/confirm`)
*   **Permissão Mínima:** Voluntário Autenticado (Dono do turno)
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "scheduleId": "sc-4091-2384",
      "updatedStatus": "confirmed",
      "message": "Presença confirmada com sucesso!"
    }
    ```

### 2.3. Declinação com Justificativa (`POST /api/schedules/:id/decline`)
*   **Permissão Mínima:** Voluntário Autenticado (Dono do turno)
*   **Request JSON:**
    ```json
    {
      "reason": "Viagem corporativa inevitável de última hora."
    }
    ```
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "scheduleId": "sc-4091-2384",
      "updatedStatus": "declined",
      "message": "Recusa informada com sucesso ao líder."
    }
    ```

### 2.4. Criação de Nova Escala (`POST /api/schedules`)
*   **Permissão Mínima:** Líder ou Admin
*   **Request JSON:**
    ```json
    {
      "ministryId": "m-2819-4820",
      "volunteerId": "u-8927-4182-1234",
      "roleInService": "Sonoplasta Auxiliar",
      "date": "2026-06-14",
      "timeStart": "18:00",
      "timeEnd": "21:00",
      "notes": "Fazer calibração acústica prévia."
    }
    ```
*   **Response (211 Created) JSON:**
    ```json
    {
      "success": true,
      "scheduleId": "sc-9281-3948",
      "message": "Nova escala criada e publicada com sucesso."
    }
    ```

---

## 3. Módulo de Troca de Escala (Trades)

### 3.1. Listar Trocas Abertas de Equipes (`GET /api/trades`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "tr-2391-4819",
        "scheduleId": "sc-9102-1928",
        "requesterName": "Thiago Souza",
        "targetDate": "2026-06-14",
        "ministryName": "Sonoplastia",
        "roleInService": "Técnico de Som PA",
        "justification": "Terei prova de concurso público neste período.",
        "createdAt": "2026-06-05T14:22:00Z"
      }
    ]
    ```

### 3.2. Solicitar Abertura de Troca (`POST /api/trades`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Request JSON:**
    ```json
    {
      "scheduleId": "sc-4091-2384",
      "justification": "Problema de saúde na família."
    }
    ```
*   **Response (201 Created) JSON:**
    ```json
    {
      "success": true,
      "tradeId": "tr-9218-3829",
      "message": "Sua escala foi disponibilizada para troca no mural com sucesso."
    }
    ```

### 3.3. Assumir Turno de Colega (`POST /api/trades/:id/accept`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "tradeId": "tr-2391-4819",
      "newVolunteerId": "u-8927-4182-1234",
      "status": "accepted",
      "message": "Parceria concluída! Você assumiu o turno com sucesso."
    }
    ```

---

## 4. Módulo de Check-in Rápido

### 4.1. Registrar Presença QR/GPS (`POST /api/checkin`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Request JSON:**
    ```json
    {
      "latitude": -23.550520,
      "longitude": -46.633308,
      "qrCodeToken": "qr-secret-sunday-service-2026-06"
    }
    ```
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "starsAwarded": 10,
      "streakCount": 4,
      "message": "Check-in realizado! Você conquistou +10 Estrelas Vocati."
    }
    ```

---

## 5. Módulo de Devocionais

### 5.1. Listar Devocionais Atuais (`GET /api/devotionals`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "dev-0918-22",
        "title": "A Alegria de Servir com Sinceridade",
        "content": "# Servir é Amar\n\nNo voluntariado, nossa entrega reflete o amor de Deus...",
        "author": "Pastora Aline",
        "publishedDate": "2026-06-06",
        "hasRead": false
      }
    ]
    ```

### 5.2. Marcar Devocional como Lida (`POST /api/devotionals/:id/read`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "devotionalId": "dev-0918-22",
      "starsAwarded": 5,
      "message": "Devocional concluída! Você conquistou +5 Estrelas Vocati."
    }
    ```

---

## 6. Módulo de Comunicações e Mural (Live Feed)

### 6.1. Listar Comunicados Globais (`GET /api/announcements`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "an-8291-38",
        "title": "Reunião Geral com Almoço Coletivo",
        "content": "No próximo domingo teremos hambúrguer após o culto no auditório principal.",
        "authorName": "Pastor Marcos",
        "priority": "high",
        "createdAt": "2026-06-05T18:00:00Z"
      }
    ]
    ```

### 6.2. Obter Mensagens de Chat por Equipe (`GET /api/messages/:ministryId`)
*   **Permissão Mínima:** Voluntário Membro do Ministério específico
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "ch-2981-22",
        "senderName": "Milena Costa",
        "senderAvatarUrl": "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        "messageText": "Gente, preciso confirmar: quem traz o cabo HDMI extra pro projetor hoje?",
        "createdAt": "2026-06-06T15:30:00Z"
      }
    ]
    ```

### 6.3. Enviar Mensagem de Chat (`POST /api/messages/:ministryId`)
*   **Permissão Mínima:** Voluntário Membro do Ministério específico
*   **Request JSON:**
    ```json
    {
      "messageText": "Pode deixar que eu levo esse cabo HDMI!"
    }
    ```
*   **Response (201 Created) JSON:**
    ```json
    {
      "success": true,
      "messageId": "ch-2981-23",
      "createdAt": "2026-06-06T18:12:00Z"
    }
    ```

---

## 7. Módulo de Gamificação

### 7.1. Listar Classificação / Leaderboard (`GET /api/gamification/ranking`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "position": 1,
        "userId": "u-8927-4182-1234",
        "name": "Eldeson Guimarães",
        "avatarUrl": "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
        "patente": "Ministro Ouro",
        "starsCount": 420
      }
    ]
    ```

---

## 8. Módulo de Indisponibilidades e Perfil

### 8.1. Obter Períodos de Indisponibilidade (`GET /api/profile/indisponibilities`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "ind-2981-48",
        "startDate": "2026-07-10",
        "endDate": "2026-07-25",
        "reason": "Período de férias escolares."
      }
    ]
    ```

### 8.2. Adicionar Indisponibilidade (`POST /api/profile/indisponibilities`)
*   **Permissão Mínima:** Voluntário Autenticado
*   **Request JSON:**
    ```json
    {
      "startDate": "2026-07-10",
      "endDate": "2026-07-25",
      "reason": "Período de férias escolares."
    }
    ```
*   **Response (201 Created) JSON:**
    ```json
    {
      "success": true,
      "indisponibilityId": "ind-2981-48",
      "message": "Indisponibilidade registrada. O sistema bloqueará novas escalas neste período."
    }
    ```

---

## 9. Módulo de Administração de Usuários

### 9.1. Listar Voluntários da Igreja (`GET /api/admin/users`)
*   **Permissão Mínima:** Líder ou Admin
*   **Response (200 OK) JSON:**
    ```json
    [
      {
        "id": "u-2981-4882",
        "name": "Thiago Souza",
        "email": "thiagosouza@email.com",
        "role": "voluntario",
        "starsCount": 180,
        "patente": "Ministro Prata",
        "skills": ["vocal", "violao"]
      }
    ]
    ```

### 9.2. Atualizar Nível de Acesso (`POST /api/admin/users/:id/role`)
*   **Permissão Mínima:** Administrador
*   **Request JSON:**
    ```json
    {
      "role": "lider"
    }
    ```
*   **Response (200 OK) JSON:**
    ```json
    {
      "success": true,
      "userId": "u-2981-4882",
      "newRole": "lider",
      "message": "Papel de permissões atualizado com sucesso."
    }
    ```
