# ColheFácil

Sistema de marketplace que conecta **produtores rurais** a **consumidores**: o produtor cadastra e publica seus produtos, recebe pedidos e acompanha suas vendas; o consumidor encontra produtos e manifesta interesse neles.

O repositório tem duas partes:

- **App mobile** (raiz): Expo + React Native + TypeScript.
- **API** (`backend/`): Laravel 12 + Sanctum, com SQLite.

## Estrutura

```
sistema_colher_facil/
├── src/app/         # rotas do app (expo-router): entrar, cadastro, produtor/*, consumidor/*, produto/[id]
├── src/api/         # cliente HTTP e tipos espelhados do backend
├── src/components/  # componentes base do design system
├── src/features/    # dados e componentes por funcionalidade
├── src/theme/       # cores, tipografia e medidas
├── design/telas/    # telas de referência
├── backend/         # API Laravel (controllers, models, migrations, routes/api.php)
└── documentacao/    # requisitos funcionais, regras de negócio e casos de uso
```

## Backend

Pré-requisitos: PHP 8.2+, Composer e Node.js com npm.

```bash
cd backend
composer run setup              # instala, cria o .env, gera a APP_KEY e roda as migrations
php artisan migrate:fresh --seed  # cria categorias e tipos de produção usados no app
php artisan serve               # http://localhost:8000 — rotas em /api
```

Rotas principais (`backend/routes/api.php`):

- Sem login: `POST /register`, `POST /login`, `GET /produtos`, `GET /categorias`, `GET /tipos-de-producao`.
- Com token (Sanctum): `GET /user`, `POST /logout`, cadastro de produtos e `GET · POST · PATCH /pedidos`.

## App

Pré-requisitos: Node.js 22 e o app Expo Go no celular (ou um simulador iOS/Android).

```bash
npm install
cp .env.example .env
```

No `.env`, aponte `EXPO_PUBLIC_API_URL` para a API (ex.: `http://localhost:8000/api`). No celular físico, troque `localhost` pelo IP da sua máquina na rede.

```bash
npm start          # abre o Expo; aperte i para iOS ou a para Android
npm run typecheck  # tsc --noEmit
npm run lint       # ESLint + Prettier
```

### Telas

**Produtor:** entrar, cadastro, início, meus produtos, cadastrar produto, pedidos (aceitar, recusar e acompanhar o status), vendas por período e perfil com sair da conta.

**Consumidor:** cadastro, marketplace com busca e categorias, detalhe do produto com "Tenho interesse", interesses (com cancelamento enquanto o pedido é novo) e perfil.

## Documentação

- [Requisitos Funcionais](documentacao/Requisitos_Funcionais_ColheFacil.docx)
- [Regras de Negócio](documentacao/Regras_de_Negocio_ColheFacil.docx)
- [Diagrama de Casos de Uso](documentacao/DiagramaCasoDeUso.pdf)
