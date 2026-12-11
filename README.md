# Carlos Malaman — Portfolio V2

Portfólio profissional de edição de vídeos, Motion Design e Sound Design construído em **HTML5, CSS3 (mobile-first) e JavaScript Vanilla (ES Modules)** com integração modular ao **Firebase (Authentication + Cloud Firestore)** e painel administrativo em `/admin`.

## Estrutura do Repositório

```text
.
├── DESIGN.md                         # Design system documentado ("The Game-Zine Obi")
├── PRODUCT.md                        # Verdade de produto e posicionamento
├── firebase.json                     # Configuração de deploy de regras e emuladores
├── firestore.rules                   # Regras restritivas por UID em admins/{uid}
├── firestore.indexes.json            # Índices compostos da coleção videos
├── README.md
├── docs/                             # Documentação interna (fora da raiz publicada)
│   ├── SETUP_E_OPERACAO.md           # Passo a passo de Firebase, UID, showreel e deploy
│   ├── manual-admin.md               # Guia de uso do /admin para o editor
│   ├── PLANO_IMPLEMENTACAO_MALAMAN.md
│   ├── INSTRUCOES_ENTREGA_FINAL_MALAMAN.md
│   ├── requisitos.txt
│   └── referencias/
├── tests/                            # Suítes de validação (fora da raiz publicada)
│   ├── smoke-test.mjs                # Smoke tests automatizados + validação de CSP (Node 22 + Chrome CDP)
│   ├── firebase-emulator-test.mjs    # 32 asserções de Firestore Rules + E2E no Emulator Suite
│   └── manual-checklist.md           # Roteiro de aceite manual
└── WebsiteIA/                        # Root Directory publicado na Vercel
    ├── index.html                    # Site público mobile-first (EN padrão / PT selecionável)
    ├── vercel.json                   # Rewrites (/admin) e headers de segurança (CSP, HSTS, Permissions-Policy)
    ├── robots.txt                    # Bloqueio de indexação de /admin
    ├── admin/
    │   └── index.html                # Painel administrativo (/admin)
    ├── css/
    │   ├── style.css                 # Identidade visual pública mobile-first (Game-Zine Obi)
    │   └── admin.css                 # Estilos do painel administrativo
    ├── js/
    │   ├── main.js                   # Orquestração da página pública
    │   ├── config.js                 # Links oficiais, showreel e clientes autorizados
    │   ├── firebase.config.js        # Configuração pública do Firebase Web App
    │   ├── firebase.js               # Inicialização sob demanda do SDK modular
    │   ├── videos.repository.js      # Consultas em tempo real, CRUD e import idempotente
    │   ├── videos.data.js            # Fallback local somente leitura (6 vídeos + 4 Shorts)
    │   ├── video-utils.js            # Whitelist e normalização segura de URLs
    │   ├── player.js                 # Modal acessível 16:9 / 9:16 sob demanda
    │   ├── portfolio.js              # Renderização dos projetos horizontais
    │   ├── shorts.js                 # Carrossel vertical de duas faixas
    │   ├── clients.js                # Seção opcional de canais autorizados
    │   ├── showreel.js               # Showreel silencioso restrito ao Hero (#apresentacao)
    │   ├── navigation.js             # Header, drawer mobile com focus trap e smooth scroll
    │   ├── i18n.js                   # Tradução EN/PT com persistência em localStorage
    │   └── admin/
    │       ├── admin.js              # Orquestração do painel /admin
    │       ├── auth.js               # Firebase Auth + validação admins/{uid}
    │       └── video-form.js         # Formulário, validação e prévia estática
    └── assets/
        ├── images/                   # Imagens otimizadas (profile WebP/PNG, flags, tools, showreel poster)
        └── videos/                   # Versões otimizadas do showreel (MP4/WebM <= 6 MB)
```

## Como Rodar Localmente

> Não abra `index.html` via `file://` (ES Modules exigem HTTP).

Na raiz do repositório:

```bash
node tests/smoke-test.mjs --serve-only
```
Acesse:
- Público: `http://127.0.0.1:4173/`
- Admin: `http://127.0.0.1:4173/admin`

## Executar Testes Automatizados

### 1. Smoke tests públicos, responsividade, CSP, performance e `/admin`
```bash
node tests/smoke-test.mjs
```

### 2. Regras do Firestore (32 asserções) + E2E completo de `/admin` e `/` no Firebase Emulator
(Na raiz do repositório, requer Firebase CLI e Java)
```bash
firebase emulators:exec --only auth,firestore --project demo-malaman-test "node tests/firebase-emulator-test.mjs"
```

## Documentação Operacional
- Setup Firebase, regras, UID, showreel, YTJobs e deploy: [docs/SETUP_E_OPERACAO.md](docs/SETUP_E_OPERACAO.md)
- Manual do editor (`/admin`): [docs/manual-admin.md](docs/manual-admin.md)
