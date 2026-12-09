# Contexto do Projeto: QuimiPort — Tech Challenge Fase 3 (Front-end React + Integração)

Atue como um Engenheiro Front-end Sênior especialista em React, TypeScript e arquitetura modular. Vamos construir a interface web da **Fase 3 do QuimiPort** (sistema portuário de gerenciamento de cargas químicas inspirado no Porto de Santos), integrando com a API REST existente em Node.js/Prisma/MySQL.

## 1. Stack e Padrões de Código
- **Framework:** React (componentes funcionais e hooks) + TypeScript (`.ts`/`.tsx`) estrito + Vite.
- **Estilização:** `styled-components` (garantindo responsividade mobile e desktop) com configuração de escala `rem` na raiz do projeto (`html { font-size: 62.5%; }` para que `1rem = 10px`, mantendo `body` em `1.6rem` como base de `16px`).
- **HTTP Client:** `axios` na camada de API, configurado com interceptors (injeção automática de `Authorization: Bearer <token>` e tratamento padronizado de erros HTTP `401`, `403` e regras de negócio da API).
- **Gerenciamento de Estado:** Context API (`AuthContext` para token, perfil do usuário e permissões).
- **Formatação:** Indentação de 2 espaços e quebra de linha `LF`.

## 2. Regras de Autenticação e Autorização (Perfis)
A API possui 3 perfis (`ADMINISTRADOR`, `OPERADOR`, `DESPACHANTE`), mas o front-end não exige telas de CRUD de usuários nesta fase.
- **Autenticação:** Rotas `POST /operadores/autenticacao` e `POST /despachantes/autenticacao` (recebem `login` e `senha`, retornam `token` e dados/perfil do usuário).
- **Proteção de Rotas:** Todas as rotas exigem usuário autenticado, exceto `/login`.
- **Controle por Perfil na UI:**
  - `DESPACHANTE`: Acesso **somente leitura** (visualiza Lista de Cargas, Detalhes da Carga e Lista de Produtos Químicos; ocultar botões/rotas de criação, edição, inativação ou mudança de status).
  - `OPERADOR` e `ADMINISTRADOR`: Acesso completo de leitura e escrita.

## 3. Escopo das 7 Telas / Funcionalidades Obrigatórias
1. **Login (`/login`):** Formulário de autenticação para Operadores e Despachantes.
2. **Página Principal — Lista de Cargas (`/cargas`):** Listagem exibindo código da carga, produto químico associado, status atual e destino. Deve ter busca por código da carga ou nome do produto e filtro por status.
3. **Detalhes da Carga (`/cargas/:id`):** Dados completos da carga (código, produto, quantidade, unidade de medida, origem, destino, responsável técnico, documentação obrigatória, status, datas de entrada/criação/atualização) + dados do produto associado (número ONU e classe de risco) + histórico de status (opcional).
4. **Registro de Carga (`/cargas/nova` - apenas Operador/Admin):** Formulário com código, produto químico (listar **apenas produtos ativos**), quantidade (`> 0`), unidade de medida, origem, destino, responsável técnico (obrigatório) e documentação obrigatória.
5. **Atualização de Status da Carga (`/cargas/:id/status` - apenas Operador/Admin):** Carrega dados atuais e exibe **apenas as transições de status permitidas** a partir do status atual (ex: carga *Bloqueada* só permite *Cancelar*).
6. **Produtos Químicos (`/produtos`):** Listagem (nome, número ONU, classe de risco, status ativo/inativo). Para Operador/Admin: formulário para cadastrar/editar (nome e classe de risco obrigatórios) e botão para inativar produto.
7. **Página Administrativa (`/admin/cargas` - apenas Operador/Admin):** Lista de cargas com ações rápidas para atualizar status, bloquear, liberar e cancelar (respeitando transições permitidas) e exibição clara das mensagens de erro retornadas pela API (ex: tentar liberar carga sem documentação obrigatória).

## 4. Divisão de Trabalho da Equipe (Minha Frente Atual)
Eu sou responsável por construir a **fundação/boilerplate** que servirá de gabarito para os outros dois integrantes do grupo (que farão as telas de Consulta de Cargas e Operação de Cargas).

**Minha entrega inicial (Gabarito Vivo):**
1. **Arquitetura Base:** Estrutura de pastas limpa (`api/`, `contexts/`, `routes/`, `components/ui/`, `layouts/`, `pages/`, `types/`), `api` client com interceptors, `AuthContext`, `ProtectedRoute` (com suporte a `allowedRoles`), `AppLayout` responsivo e componentes primitivos reutilizáveis (`Button`, `Input`, `Select`, `Badge` de status, `Alert/Toast` de erro da API, `Table`).
2. **Contratos Tipados (`types/` e `services/`):** Interfaces e funções prontas para `authService`, `produtosService` e `cargasService`.
3. **Telas de Referência:**
   - **Tela 1:** Login.
   - **Tela 6:** Produtos Químicos (listagem com trava para Despachante + cadastro, edição e inativação).
   - **Tela 7:** Página Administrativa de Cargas (com tratamento explícito de erros de regra de negócio da API).

## Próximo Passo
Comece gerando a **estrutura de pastas recomendada**, os **tipos TypeScript (`types/`)**, a **configuração do Axios com interceptors (`api/`)** e o **`AuthContext` + `ProtectedRoute`** para iniciarmos o boilerplate do front-end.
