# Dacta - Sistema de Agendamento de Salas de Reunião

Sistema para gerenciamento e agendamento de salas de reunião, composto por uma API RESTful e uma interface web moderna.

## 🛠️ Tecnologias

### Backend (API)
- **Node.js** com **TypeScript**
- **Fastify** - Framework web
- **Prisma** - ORM para PostgreSQL
- **Zod** - Validação de schemas
- **Vitest** - Testes unitários
- **Biome** - Linter e formatter

### Frontend (Web)
- **React 19** com **TypeScript**
- **Vite** - Build tool
- **TanStack Router** - Roteamento
- **TanStack Query** - Gerenciamento de estado do servidor
- **Tailwind CSS** - Estilização
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 20 ou superior)
- [pnpm](https://pnpm.io/) (gerenciador de pacotes)
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) (para o banco de dados)

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd dacta
```

### 2. Instale as dependências

```bash
# Instalar dependências da API
cd api
pnpm install

# Instalar dependências do Web
cd ../web
pnpm install
```

## 🗄️ Configuração do Banco de Dados

### 1. Inicie o PostgreSQL com Docker

```bash
cd api
docker-compose up -d
```

Isso irá criar um container PostgreSQL com as seguintes configurações:
- **Host:** localhost
- **Porta:** 5432
- **Usuário:** docker
- **Senha:** docker
- **Database:** schedule_db

### 2. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta `api`:

```bash
cd api
```

Crie o arquivo `.env` com o seguinte conteúdo:

```env
DATABASE_URL="postgresql://docker:docker@localhost:5432/schedule_db"
PORT=3333
```

### 3. Execute as migrations do Prisma

```bash
cd api
pnpm db:migrate
```

### 4. Gere o cliente Prisma

```bash
pnpm db:generate
```

## ▶️ Executando o Projeto

### Iniciar a API (Backend)

```bash
cd api
pnpm dev
```

A API estará disponível em: `http://localhost:3333`

### Iniciar o Web (Frontend)

Em outro terminal:

```bash
cd web
pnpm dev
```

A aplicação web estará disponível em: `http://localhost:5173`

## 📜 Scripts Disponíveis

### API

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia o servidor em modo de desenvolvimento |
| `pnpm test` | Executa os testes em modo watch |
| `pnpm test:run` | Executa os testes uma única vez |
| `pnpm db:migrate` | Executa as migrations do banco de dados |
| `pnpm db:generate` | Gera o cliente Prisma |
| `pnpm db:studio` | Abre o Prisma Studio para visualizar o banco |
| `pnpm format` | Formata o código com Biome |

### Web

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Gera o build de produção |
| `pnpm preview` | Visualiza o build de produção |
| `pnpm lint` | Executa o linter |

## 📁 Estrutura do Projeto

```
dacta/
├── api/                          # Backend
│   ├── prisma/                   # Schema e migrations do Prisma
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── generated/            # Cliente Prisma gerado
│   │   ├── http/
│   │   │   └── controllers/      # Controllers HTTP
│   │   ├── lib/                  # Utilitários
│   │   ├── repositories/         # Camada de acesso a dados
│   │   └── use-cases/            # Casos de uso da aplicação
│   ├── docker-compose.yml
│   └── package.json
│
└── web/                          # Frontend
    ├── public/
    ├── src/
    │   ├── components/           # Componentes React
    │   │   └── ui/               # Componentes de UI reutilizáveis
    │   ├── hooks/                # Custom hooks
    │   ├── http/                 # Funções de requisição HTTP
    │   ├── lib/                  # Utilitários
    │   └── routes/               # Rotas da aplicação
    └── package.json
```

## 📊 Modelos de Dados

### Sala de Reunião (MeetingRoom)
- `id` - Identificador único (UUID)
- `name` - Nome da sala (único)
- `capacity` - Capacidade de pessoas

### Agendamento (Booking)
- `id` - Identificador único (UUID)
- `title` - Título do agendamento
- `description` - Descrição (opcional)
- `startedAt` - Data/hora de início
- `endedAt` - Data/hora de término
- `meetingRoomId` - Referência à sala de reunião

## 📖 Documentação da API

Após iniciar o servidor, acesse a documentação Swagger em:

```
http://localhost:3333/docs
```

## 🧪 Testes

Para executar os testes da API:

```bash
cd api
pnpm test        # Modo watch
pnpm test:run    # Executar uma vez
```

## 🐳 Docker

### Iniciar o banco de dados

```bash
cd api
docker-compose up -d
```

### Parar o banco de dados

```bash
docker-compose down
```

### Visualizar logs

```bash
docker-compose logs -f
```

## 📝 Licença

Este projeto está sob a licença ISC.

