# QuimiPort — Front-end (Tech Challenge Fase 3)

Interface web em **React + TypeScript + Vite + Styled Components + Axios** para o sistema portuário de gerenciamento de cargas químicas **QuimiPort** (Porto de Santos).

Este guia foi feito para que qualquer integrante da equipe consiga rodar o backend + front-end localmente e desenvolver suas páginas usando a base já estruturada.

---

## 1. Pré-requisitos

Instale na sua máquina:
- **Node.js** (v20+ ou v22 LTS — inclui `npm`)
- **Docker Desktop** (para subir o backend e o MySQL facilmente)
- **Git**

---

## 2. Como rodar o Backend (API)

O front-end conversa com a API rodando na porta `3000`. Suba o backend **primeiro**:

1. Clone o repositório da API (em outra pasta, fora do front-end):
   ```bash
   git clone https://github.com/Hans-Oliveira/FIAP-quimiport-tech-challenge-API.git
   cd FIAP-quimiport-tech-challenge-API
   ```

2. Suba com Docker Compose (certifique-se de que o Docker Desktop está aberto):
   ```bash
   docker compose up --build
   ```
   *(Se preferir rodar sem Docker usando fallback em memória, rode `npm install`, depois `npx prisma generate` e `npm run start:dev`.)*

3. Confirme que a API está no ar abrindo no navegador:
   - 👉 `http://localhost:3000/docs` (deve abrir o Swagger da API).

---

## 3. Como rodar o Front-end

Em outro terminal, dentro da pasta deste projeto (`FIAP-quimiport-frontend`):

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra no navegador:
   - 👉 `http://localhost:5173`

> **Importante sobre `.env` e CORS:** Não precisa criar arquivo `.env` para rodar localmente. Enquanto `VITE_API_BASE_URL` não estiver definido, o `vite.config.ts` encaminha automaticamente chamadas `/api/*` para `http://localhost:3000/*`, evitando erros de CORS no navegador.

---

## 4. Como entrar no sistema pelo Console (Login temporário)

Enquanto as rotas de autenticação (`/operadores/autenticacao` e `/despachantes/autenticacao`) ainda não estiverem ativas no backend, você pode simular o login direto pelo navegador:

1. Acesse `http://localhost:5173` (vai cair na tela `/login`).
2. Pressione **`F12`** para abrir o DevTools e clique na aba **Console**.
   *(Se o navegador pedir permissão para colar código pela primeira vez, digite `allow pasting` e aperte Enter.)*
3. Cole **um** dos comandos abaixo e pressione **Enter**:

**Entrar como Operador (acesso completo de leitura e escrita):**
```js
localStorage.setItem('@quimiport:token', 'dev-token');
localStorage.setItem('@quimiport:user', JSON.stringify({ id: '1', nome: 'Operador Teste', login: 'operador', perfil: 'OPERADOR' }));
location.href = '/produtos';
```

**Entrar como Despachante (somente leitura — para testar bloqueios de perfil):**
```js
localStorage.setItem('@quimiport:token', 'dev-token');
localStorage.setItem('@quimiport:user', JSON.stringify({ id: '2', nome: 'Despachante Teste', login: 'despachante', perfil: 'DESPACHANTE' }));
location.href = '/cargas';
```

Para trocar de perfil ou sair, clique em **Sair** no canto superior direito da aplicação.

---

## 5. Divisão das Páginas (Onde cada um deve mexer)

As rotas, proteção por perfil e menu de navegação já estão configurados em `src/routes/AppRoutes.tsx` e `src/layouts/AppLayout.tsx`. Cada integrante edita apenas os **2 arquivos** da sua frente em `src/pages/`:

| Frente | Integrante | Arquivos para editar | Rota | Acesso |
| :--- | :--- | :--- | :--- | :--- |
| **Consulta de Cargas** | Integrante A | `src/pages/CargasListPage.tsx` | `/cargas` | Todos os perfis |
| **Consulta de Cargas** | Integrante A | `src/pages/CargaDetailPage.tsx` | `/cargas/:id` | Todos os perfis |
| **Operação de Cargas** | Integrante B | `src/pages/CargaCreatePage.tsx` | `/cargas/nova` | Operador / Admin |
| **Operação de Cargas** | Integrante B | `src/pages/CargaStatusPage.tsx` | `/cargas/:id/status` | Operador / Admin |
| **Fundação + Admin** | Base (Gabarito) | `src/pages/LoginPage.tsx`, `ProdutosPage.tsx`, `AdminCargasPage.tsx` | `/login`, `/produtos`, `/admin/cargas` | Login / Todos / Admin |

> **Não precisa mexer** nas pastas `src/api/`, `src/contexts/`, `src/routes/`, `src/services/`, `src/components/ui/` e `src/styles/`. Tudo já está tipado e pronto para uso.

---

## 6. Guia rápido para desenvolver suas páginas

Use **`src/pages/ProdutosPage.tsx`** como exemplo principal (ela já tem listagem, filtro, formulário, tratamento de erro e verificação de perfil funcionando).

### O que já está pronto para importar:

1. **Chamadas à API (`@/services`):**
   - `cargasService.list(filtros?)` — lista cargas (filtros: `status`, `idProduto`, `codigoCarga`)
   - `cargasService.getById(id)` — busca detalhes de uma carga
   - `cargasService.create(payload)` — registra nova carga
   - `cargasService.updateStatus(id, { status })` — atualiza status aplicando a máquina de estados
   - `cargasService.bloquear(id, motivo?)`, `liberar(id)`, `cancelar(id)`, `validarDocumentacao(id)`
   - `produtosService.list({ apenasAtivos: true })` — busca **apenas produtos ativos** (usar no select da Tela 4!)

2. **Regras de transição de status (`@/types`):**
   - `CARGA_STATUS_TRANSITIONS[carga.statusAtual]` retorna exatamente a lista de próximos status permitidos para a carga atual.

3. **Componentes visuais prontos (`@/components/ui` e `@/components/CargaStatusBadge`):**
   - `Button`, `Input`, `Select`, `Table`, `Badge`, `Alert` e `CargaStatusBadge`.

4. **Erros da API (`@/api/client`):**
   - Sempre use `getApiErrorMessage(err)` dentro do `catch` e exiba no `<Alert variant="error">`.

5. **Permissões do usuário (`@/contexts/AuthContext`):**
   - `const { canWrite, isReadOnly, user } = useAuth();`
   - Use `canWrite` para mostrar/esconder botões de edição/criação na interface.

6. **Estilização com `styled-components` e `rem`:**
   - A raiz do CSS (`src/styles/GlobalStyle.ts`) usa `html { font-size: 62.5%; }`, então **`1rem = 10px`**.
   - Exemplos: `1.4rem` = `14px`, `1.6rem` = `16px`, `2.4rem` = `24px`.

---

## 7. Scripts úteis (rode antes de abrir PR)

```bash
npm run dev        # Roda o projeto em desenvolvimento
npm run typecheck  # Verifica erros de TypeScript (deve passar sem erros)
npm run build      # Gera o build final de produção
```

Padrões do repositório: indentação de **2 espaços** e quebra de linha **`LF`** (já configurados no `.editorconfig`).
