# Planejamento do Projeto: StoreFlow (by SetFlow)

* **Produto:** StoreFlow *(SaaS de Gestão de Loja)*
* **Repositório GitHub:** `storeflow-saas`
* **Módulo de Autenticação Reaproveitável:** `setflow-auth`
* **Domínio / Hospedagem:** Definidos nas etapas finais (Onda 6)

---

## 1. Objetivo e Método de Estudo
* **Objetivo:** Estudar programação em JavaScript na prática, construindo o primeiro CRUD e evoluindo até um sistema simples de gestão de loja no modelo **SaaS**.
* **Dinâmica de desenvolvimento:** A IA atua como mentora técnica — explica a arquitetura, descreve funções, lógica e conceitos passo a passo, e eu implemento a maior parte do código.
* **Ambiente:** Desenvolvimento inicial local utilizando a IDE **Antigravity**, versionamento no **GitHub** e banco de dados no **Supabase**.

---

## 2. Stack Tecnológica
* **Linguagem:** JavaScript (ES6+)
* **Backend:** Node.js + **Express** (framework escolhido pela simplicidade para aprender rotas, middlewares e APIs REST)
* **Frontend (Fase Inicial):** HTML, CSS e JavaScript puro (foco na base da linguagem; migração opcional para React + Vite nas ondas finais)
* **Banco de Dados e Autenticação:** Supabase (PostgreSQL + Supabase Auth + Row Level Security)
* **DevOps / CI/CD:** GitHub + GitHub Actions

---

## 3. Requisitos do Sistema

### 3.1 Requisitos Funcionais (RF)
* **RF01 — Autenticação:** Permitir login, logout e validação de sessão de usuários.
* **RF02 — Gestão de Usuários e Perfis:** Cadastrar e gerenciar usuários com papéis distintos (`admin` e `usuario`).
* **RF03 — Gestão de Cadastros (Admin):** Permitir CRUD completo de produtos, fornecedores e clientes.
* **RF04 — Controle de Estoque:** Permitir entrada manual de itens pelo Admin e baixa automática ao fechar vendas, registrando todo o histórico em `movimentacoes_estoque`.
* **RF05 — Pedidos e Vendas (Usuário da Loja):** Permitir criação de pedidos com múltiplos itens, cálculo automático de totais e fechamento de venda com forma de pagamento.
* **RF06 — Dashboard Inicial:** Exibir boas-vindas, volume de vendas, temperatura atual, hora certa em tempo real e calendário.
* **RF07 — Relatórios Gerenciais:** Gerar relatórios de vendas, faturamento, margem de lucro e posição de estoque (com alerta de estoque mínimo).

### 3.2 Requisitos Não Funcionais (RNF)
* **RNF01 — Segurança e Isolamento (SaaS):** Autenticação via Supabase Auth com **Row Level Security (RLS)** obrigatório em todas as tabelas, garantindo isolamento por `loja_id` e controle de permissão por `role`.
* **RNF02 — Modularidade e Reuso (Login):** O módulo `setflow-auth` deve ser desenvolvido de forma desacoplada das regras de negócio da loja, permitindo reaproveitamento direto em projetos futuros da SetFlow.
* **RNF03 — Manutenibilidade:** Código organizado em camadas (rotas, controladores, serviços) com padronização via lint.
* **RNF04 — DevOps e Automação:** Versionamento no GitHub com esteira de CI/CD no GitHub Actions (lint, testes, build e deploy) e segredos gerenciados via variáveis de ambiente (`.env` / GitHub Secrets).
* **RNF05 — Portabilidade:** O sistema deve rodar localmente com configuração mínima na Onda 1 e evoluir para nuvem sem reescrita da base.
* **RNF06 — Usabilidade:** Interface limpa e direta, funcional em navegador desktop.

### 3.3 Diretriz do Módulo `setflow-auth` (Login Reaproveitável)
Para garantir que o sistema de login possa ser copiado ou transformado em pacote para outros projetos no futuro, ele será construído seguindo 3 regras desde a Onda 1:
1. **Isolamento de Pasta:** Toda a lógica ficará em `src/modules/setflow-auth/`, sem importar código de produtos, vendas ou estoque.
2. **Configuração Externa:** Chaves, URLs e segredos virão exclusivamente do `.env`, sem valores fixos no código.
3. **Contrato Padrão (Middleware):** O módulo expõe apenas rotas padrão (`/auth/login`, `/auth/register`, `/auth/logout`) e middlewares de proteção (`requireAuth`, `requireRole`) que qualquer nova rota de qualquer sistema poderá usar.

---

## 4. Estrutura Inicial de Pastas (Onda 1)
```text
storeflow-saas/
├── src/
│   ├── modules/
│   │   └── setflow-auth/    # Login, logout e middlewares reaproveitáveis
│   ├── public/              # Telas HTML, CSS e JS (Login e Dashboard)
│   └── server.js            # Servidor Node.js + Express
├── .env.example             # Modelo de variáveis de ambiente
├── .gitignore
├── package.json
└── PLANEJAMENTO.md
