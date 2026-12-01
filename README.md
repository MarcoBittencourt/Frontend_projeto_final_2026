# 🐾 Conexão Pet — Front-end

Aplicação web para **adoção responsável de animais**. Ela conecta quem quer anunciar um animal para adoção com pessoas interessadas em adotar, reunindo cadastro de animais, categorias, vacinas, anúncios, solicitações de adoção e um chat entre anunciante e interessado.

Projeto final desenvolvido em **React + Vite**, consumindo uma API REST (back-end separado) com autenticação via **JWT**.

> _Adote. Cuide. Faça a diferença._

---
## 👥 Integrantes

| Nome | GitHub | Contribuição principal |
| ---- | ------ | ---------------------- |
| Alexandre | [@Alexandre13444](https://github.com/Alexandre13444) | Testes e Documentação |
| Gustavo Rodrigues | [@Guxzz0](https://github.com/Guxzz0) | Mensagens e Conversas |
| João Victor | [@joaolindberg](https://github.com/joaolindberg) | Solicitação de adoção |
| José Miguel | [@mcorreiad](https://github.com/mcorreiad) | Anúncios |
| José Rodrigo | [@Rodriguinn](https://github.com/Rodriguinn) | Login e Cadastro |
| Marco Bittencourt | [@MarcoBittencourt](https://github.com/MarcoBittencourt) | Aba de animais e categorias |


## 📑 Sumário

- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#️-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Rotas](#️-rotas)
- [Pré-requisitos](#-pré-requisitos)
- [Como executar](#-como-executar)
- [Variáveis de ambiente](#️-variáveis-de-ambiente)
- [Modos de funcionamento](#-modos-de-funcionamento)
- [Scripts disponíveis](#-scripts-disponíveis)
- [Integração com a API](#-integração-com-a-api)
- [Dados salvos no navegador](#-dados-salvos-no-navegador)
- [Limitações conhecidas](#️-limitações-conhecidas)
- [Autor](#-autor)

## ✨ Funcionalidades

- **Autenticação**: login com e-mail e senha, token JWT salvo no navegador e logout automático quando a API responde `401`.
- **Rotas protegidas**: páginas internas só ficam acessíveis para usuários autenticados; os demais são redirecionados para `/login`.
- **Cadastro de usuário em etapas** (wizard de 3 passos): dados pessoais, endereço e preferências de animais (cachorros, gatos, coelhos, aves ou sem preferência), com validação a cada etapa.
- **Dashboard**: painel com menu lateral e cartões de acesso rápido a todos os módulos.
- **Animais**: CRUD completo com nome, idade, peso, sexo, porte, raça, categoria, descrição e foto, além do **histórico de vacinação** de cada animal (vacina, data de aplicação e data de validade).
- **Categorias**: CRUD de categorias para organizar os animais, sem nomes duplicados.
- **Vacinas**: CRUD do catálogo de vacinas, sem nomes duplicados.
- **Anúncios de adoção**: listagem de todos os anúncios com contadores (total e disponíveis), atualização manual da lista e botão **Solicitar Adoção** (disponível apenas para anúncios com status `DISPONIVEL`).
- **Solicitações de adoção**: abas de solicitações **enviadas** e **recebidas**, com status `PENDENTE`, `APROVADA`, `RECUSADA` e `CANCELADA`. Quem recebe pode **aprovar** ou **recusar**; quem enviou pode **cancelar**.
- **Mensagens**: chat entre *Anunciante* e *Interessado*, com lista de conversas, busca, marcação de mensagens como lidas e atualização automática (polling).

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Interface |
| [React Router DOM 7](https://reactrouter.com/) | Roteamento e rotas protegidas |
| [Vite](https://vite.dev/) | Bundler e servidor de desenvolvimento |
| [ESLint](https://eslint.org/) | Padronização do código (com plugins de React Hooks e React Refresh) |
| CSS puro | Estilização, um arquivo `.css` por página |
| Fetch API | Comunicação com o back-end |

## 📁 Estrutura do projeto

```
Frontend_projeto_final_2026/
├── public/                         # Favicon e ícones
├── src/
│   ├── assets/                     # Imagens
│   ├── components/
│   │   └── RotaProtegida.jsx       # Bloqueia rotas para usuários não logados
│   ├── pages/                      # Uma página + um CSS por módulo
│   │   ├── Login.jsx
│   │   ├── Cadastro.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Animais.jsx
│   │   ├── Categorias.jsx
│   │   ├── Vacinas.jsx
│   │   ├── Anuncios.jsx
│   │   ├── Solicitacoes.jsx
│   │   └── Mensagens.jsx
│   ├── services/                   # Camada de acesso a dados
│   │   ├── api.js                  # apiFetch, login, token, logout e modo local
│   │   ├── animalService.js
│   │   ├── animalVacinaService.js
│   │   ├── anuncioService.js
│   │   ├── CategoriaService.jsx
│   │   ├── mensagemService.js
│   │   ├── solicitacaoAdocaoService.js
│   │   └── vacinaService.js
│   ├── App.jsx                     # Definição das rotas
│   ├── index.css
│   └── main.jsx
├── .env                            # Variáveis de ambiente
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## 🗺️ Rotas

| Rota | Página | Acesso |
| --- | --- | --- |
| `/login` | Login | Público |
| `/cadastro` | Cadastro de usuário | Público |
| `/` | Dashboard | 🔒 Autenticado |
| `/animais` | Animais e histórico de vacinação | 🔒 Autenticado |
| `/anuncios` | Anúncios de adoção | 🔒 Autenticado |
| `/solicitacoes` | Solicitações de adoção | 🔒 Autenticado |
| `/categorias` | Categorias | 🔒 Autenticado |
| `/vacinas` | Vacinas | 🔒 Autenticado |
| `/mensagens` | Mensagens | 🔒 Autenticado |

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org/) 20.19 ou superior (recomendado usar a versão LTS)
- npm (já vem com o Node.js)
- Back-end da aplicação rodando (por padrão em `http://localhost:8081`), a menos que você use o [modo de desenvolvimento local](#-modos-de-funcionamento)

## 🚀 Como executar

```bash
# 1. Clone o repositório
git clone https://github.com/MarcoBittencourt/Frontend_projeto_final_2026.git

# 2. Acesse a pasta do projeto
cd Frontend_projeto_final_2026

# 3. Instale as dependências
npm install

# 4. Configure as variáveis de ambiente (veja a seção abaixo)

# 5. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

## ⚙️ Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto (ou `.env.local`, que tem prioridade sobre o `.env` e não é versionado):

```env
VITE_API_URL=http://localhost:8081
VITE_MODO_DESENVOLVIMENTO=false
```

| Variável | Descrição | Padrão |
| --- | --- | --- |
| `VITE_API_URL` | URL base da API (back-end) | `http://localhost:8081` |
| `VITE_MODO_DESENVOLVIMENTO` | *(opcional)* Quando `true`, login, cadastro e parte das requisições são simuladas no navegador, sem back-end | `false` |
| `VITE_MODO_OFFLINE` | *(opcional)* Quando `true`, o serviço de anúncios usa dados locais no navegador em vez da API | `false` |

> As variáveis `VITE_*` são lidas na inicialização do Vite. Depois de alterá-las, reinicie o `npm run dev`.

## 🔀 Modos de funcionamento

| Modo | Como ativar | Comportamento |
| --- | --- | --- |
| **Integrado à API** | `VITE_MODO_DESENVOLVIMENTO=false` (padrão) | Login via `POST /auth/login` e requisições enviadas ao back-end com o token JWT. |
| **Desenvolvimento local** | `VITE_MODO_DESENVOLVIMENTO=true` | O login e as requisições passam por um *mock* no `localStorage`, com token falso. Útil para testar a interface sem o back-end. Só simula usuários, animais, categorias, vacinas e vacinações. Anúncios, solicitações e mensagens **não** funcionam neste modo. |
| **Anúncios offline** | `VITE_MODO_OFFLINE=true` | Apenas o serviço de anúncios usa o `localStorage`. |

## 📜 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente a build de produção |
| `npm run lint` | Executa o ESLint |

## 🔌 Integração com a API

Endpoints consumidos pelo front-end:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/auth/login` | Autenticação (retorna o token JWT) |
| `GET` | `/anuncios/listaAnuncio` | Lista todos os anúncios |
| `GET` | `/anuncios/meus` | Lista os anúncios do usuário logado |
| `GET` | `/anuncios/{id}` | Busca anúncio por ID |
| `GET` | `/anuncios/animal/{idAnimal}` | Busca anúncio pelo animal |
| `POST` | `/anuncios/cadastrar` | Publica um anúncio |
| `PUT` / `DELETE` | `/anuncios/{id}` | Atualiza / remove um anúncio |
| `POST` | `/solicitacoes/anuncios/{anuncioId}` | Envia uma solicitação de adoção |
| `GET` | `/solicitacoes/enviadas` | Lista solicitações enviadas |
| `GET` | `/solicitacoes/recebidas` | Lista solicitações recebidas |
| `PATCH` | `/solicitacoes/{id}/aprovar` | Aprova uma solicitação |
| `PATCH` | `/solicitacoes/{id}/recusar` | Recusa uma solicitação |
| `PATCH` | `/solicitacoes/{id}/cancelar` | Cancela uma solicitação |
| `GET` / `POST` | `/conversas` | Lista / inicia conversas |
| `GET` / `POST` | `/conversas/{id}/mensagens` | Lista / envia mensagens |
| `PATCH` | `/conversas/{id}/lidas` | Marca mensagens como lidas |

**Autenticação:** as requisições autenticadas enviam `Authorization: Bearer <token>`. Se a API responder `401`, o token é removido e o usuário volta para `/login`.

**Mensagens:** as chamadas de `/conversas` também enviam os cabeçalhos `X-Usuario-Tipo` (`ANUNCIANTE` ou `INTERESSADO`) e `X-Usuario-Id`. Ao abrir a página, o usuário informa seu perfil e número de usuário. Esses dados ficam salvos no navegador.

**Atualização automática do chat:** a lista de conversas é atualizada a cada 8 segundos e as mensagens da conversa aberta a cada 4 segundos.

## 💾 Dados salvos no navegador

| Chave no `localStorage` | Conteúdo |
| --- | --- |
| `token` | Token JWT (ou token falso no modo de desenvolvimento) |
| `conexao_pet_animais` | Animais cadastrados |
| `conexao_pet_categorias` | Categorias |
| `conexao_pet_vacinas` | Catálogo de vacinas |
| `conexao_pet_animal_vacinas` | Histórico de vacinação dos animais |
| `conexao_pet_anuncios` | Anúncios (somente com `VITE_MODO_OFFLINE=true`) |
| `conexao_pet_usuario_tipo` / `conexao_pet_usuario_id` | Identidade usada no chat |
| `dev_usuarios` / `dev_usuario_logado` | Usuários cadastrados e sessão (cadastro e modo de desenvolvimento) |
