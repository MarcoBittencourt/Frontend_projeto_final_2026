# 🐾 Conexão Pet — Front-end

Aplicação web para **adoção de animais**, que conecta quem quer anunciar um animal para adoção com pessoas interessadas em adotar. O sistema reúne o cadastro de animais, categorias, vacinas, anúncios de adoção e um chat entre anunciante e interessado.

Projeto final desenvolvido em **React + Vite**, consumindo uma API REST (back-end separado) com autenticação via **JWT**.

---

## ✨ Funcionalidades

- **Autenticação**: login com e-mail e senha, token JWT salvo no navegador e logout automático quando o token expira (resposta `401`).
- **Rotas protegidas**: páginas internas só ficam acessíveis para usuários autenticados; os demais são redirecionados para `/login`.
- **Cadastro de usuário em etapas** (wizard): dados pessoais, endereço e preferências, com validação a cada etapa.
- **Dashboard**: painel com menu lateral e cartões de acesso rápido aos módulos.
- **Animais**: CRUD completo com nome, idade, peso, sexo, porte, raça, categoria, descrição e foto, além do registro de vacinas aplicadas em cada animal.
- **Categorias**: CRUD de categorias para organizar os animais.
- **Vacinas**: CRUD do catálogo de vacinas.
- **Anúncios de adoção**: publicar, editar, remover, listar todos ou apenas os seus, buscar por ID do anúncio ou do animal e filtrar por status (`DISPONIVEL` / `INDISPONIVEL`).
- **Mensagens**: chat entre *Anunciante* e *Interessado*, com lista de conversas, busca, marcação de mensagens como lidas e atualização automática (polling).

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Interface |
| [React Router DOM 7](https://reactrouter.com/) | Roteamento e rotas protegidas |
| [Vite](https://vite.dev/) | Bundler e servidor de desenvolvimento |
| [ESLint](https://eslint.org/) | Padronização do código |
| CSS puro | Estilização por página |
| Fetch API | Comunicação com o back-end |

## 📁 Estrutura do projeto

```
Frontend_projeto_final_2026/
├── public/                     # Favicon e ícones
├── src/
│   ├── assets/                 # Imagens
│   ├── components/
│   │   └── RotaProtegida.jsx   # Bloqueia rotas para usuários não logados
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Cadastro.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Animais.jsx
│   │   ├── Categorias.jsx
│   │   ├── Vacinas.jsx
│   │   ├── Anuncios.jsx
│   │   └── Mensagens.jsx
│   ├── services/               # Camada de acesso a dados
│   │   ├── api.js              # apiFetch, login, token e logout
│   │   ├── animalService.js
│   │   ├── animalVacinaService.js
│   │   ├── anuncioService.js
│   │   ├── CategoriaService.jsx
│   │   ├── mensagemService.js
│   │   └── vacinaService.js
│   ├── App.jsx                 # Definição das rotas
│   └── main.jsx
├── .env                        # Variáveis de ambiente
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
| `/animais` | Animais | 🔒 Autenticado |
| `/anuncios` | Anúncios de adoção | 🔒 Autenticado |
| `/categorias` | Categorias | 🔒 Autenticado |
| `/vacinas` | Vacinas | 🔒 Autenticado |
| `/mensagens` | Mensagens | 🔒 Autenticado |

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- npm (já vem com o Node.js)
- Back-end da aplicação rodando (por padrão em `http://localhost:8080`)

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

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:8080
```

| Variável | Descrição | Padrão |
| --- | --- | --- |
| `VITE_API_URL` | URL base da API (back-end) | `http://localhost:8080` |
| `VITE_MODO_OFFLINE` | *(opcional)* Quando `true`, o serviço de anúncios usa dados locais no navegador em vez da API | `false` |

## 📜 Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção na pasta `dist/` |
| `npm run preview` | Visualiza localmente a build de produção |
| `npm run lint` | Executa o ESLint |

## 🔌 Integração com a API

O front-end consome os seguintes endpoints do back-end:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `POST` | `/auth/login` | Autenticação (retorna o token JWT) |
| `GET` | `/anuncios/listaAnuncio` | Lista todos os anúncios |
| `GET` | `/anuncios/meus` | Lista os anúncios do usuário logado |
| `GET` | `/anuncios/{id}` | Busca anúncio por ID |
| `GET` | `/anuncios/animal/{idAnimal}` | Busca anúncio pelo animal |
| `POST` | `/anuncios/cadastrar` | Publica um anúncio |
| `PUT` / `DELETE` | `/anuncios/{id}` | Atualiza / remove um anúncio |
| `GET` / `POST` | `/conversas` | Lista / inicia conversas |
| `GET` / `POST` | `/conversas/{id}/mensagens` | Lista / envia mensagens |
| `PUT` | `/conversas/{id}/lidas` | Marca mensagens como lidas |

As requisições autenticadas enviam o cabeçalho `Authorization: Bearer <token>`.

> **Observação:** nesta versão, os módulos de **Animais**, **Categorias**, **Vacinas** e **Histórico de vacinação** armazenam os dados no `localStorage` do navegador (chaves com prefixo `conexao_pet_`), e o **Cadastro de usuário** ainda não envia os dados ao back-end.
