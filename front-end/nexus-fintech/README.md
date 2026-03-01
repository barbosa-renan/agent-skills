# Nexus AI - Angular SPA

Uma aplicação Angular Single Page Application (SPA) para a plataforma Nexus AI — Decisões financeiras movidas por inteligência.

## Visão Geral

Nexus AI é uma plataforma de Inteligência Artificial para o mercado financeiro brasileiro (Fintech B2B). A aplicação utiliza Angular v19+ com roteamento via RouterModule, Bootstrap 5 puro via CDN e componentes standalone.

**Produto:** Nexus AI  
**Tagline:** Decisões financeiras movidas por inteligência  
**Segmento:** Fintech B2B  
**CNPJ Fictício:** 45.678.901/0001-23 (Autorizado pelo Banco Central)

## Características

- ✅ Angular v19+ com componentes standalone
- ✅ Roteamento com lazy loading via `loadComponent`
- ✅ Bootstrap 5.3 via CDN (sem customizações CSS)
- ✅ SPA com transição entre rotas sem recarregamento de página
- ✅ Formulário reativo (ReactiveFormsModule) na página de Contato
- ✅ Layout responsivo apenas com Bootstrap native
- ✅ Sem animações ou efeitos visuais personalizados

## Estrutura do Projeto

```
nexus-fintech/
├── src/
│   ├── app/
│   │   ├── app.component.ts        # Componente raiz
│   │   ├── app.config.ts           # Configuração Angular
│   │   ├── app.routes.ts           # Definição de rotas
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   │   └── home.component.ts
│   │   │   ├── about/
│   │   │   │   └── about.component.ts
│   │   │   └── contact/
│   │   │       └── contact.component.ts
│   │   └── shared/
│   │       └── navbar/
│   │           └── navbar.component.ts
│   ├── index.html                  # HTML com Bootstrap CDN
│   └── main.ts                     # Bootstrap da aplicação
├── angular.json                    # Config Angular CLI
├── tsconfig.json                   # Config TypeScript
├── tsconfig.app.json              # Config TypeScript App
├── tsconfig.spec.json             # Config TypeScript Tests
├── package.json                    # Dependências
└── README.md                       # Este arquivo
```

## Páginas

### 1. Home (/)
- **Jumbotron/Hero** com tagline e descrição
- **Estatísticas** em três cards (R$42B+ em ativos, 99,97% uptime, 2,1ms latência)
- **Grid de Funcionalidades** com 6 cards:
  - 📈 Análise Preditiva
  - 🛡️ Gestão de Riscos
  - ⚡ Execução Automatizada
  - 💬 Assistente Financeiro
  - 🔗 Open Finance Ready
  - 📊 Relatórios em Tempo Real

### 2. Sobre (/about)
- **Seção de Missão** com descripção da empresa e badges de tecnologias
- **Timeline** com marcos de 2021 a 2024
- **Cards do Time** com informações dos 4 co-fundadores

### 3. Contato (/contact)
- **Coluna Esquerda:** Informações de contato (email, endereço, horário, demo)
- **Coluna Direita:** Formulário reativo com:
  - Nome (obrigatório)
  - Cargo (opcional)
  - E-mail (obrigatório, validação de email)
  - Empresa (obrigatória)
  - Segmento (select com 6 opções)
  - Mensagem (opcional)
  - Botão submit com validação
  - Mensagem de sucesso após envio

## Componentes

### AppComponent
- Renderiza a NavbarComponent
- Renderiza o RouterOutlet
- Footer com copyright e CNPJ

### NavbarComponent (Standalone)
- Navbar Bootstrap dark com logo "NexusAI"
- Links de navegação com `routerLink` e `routerLinkActive`
- Botão CTA "Começar agora" (btn-success)
- Responsivo com toggler para mobile

### HomeComponent (Standalone, Lazy Loading)
- Jumbotron com hero text
- Cards de estatísticas
- Grid 3x2 de funcionalidades

### AboutComponent (Standalone, Lazy Loading)
- Seção de missão com badges
- Tabela com timeline
- Grid 4 cards do time com badges de iniciais

### ContactComponent (Standalone, Lazy Loading)
- Layout 2 colunas (info + form)
- Formulário reativo com validações
- Feedback visual de campos inválidos
- Mensagem de sucesso pós-envio

## Instalação e Execução

### 1. Instalar Dependências
```bash
npm install
```

### 2. Servir a Aplicação
```bash
ng serve
# ou
npm start
```

A aplicação estará disponível em `http://localhost:4200`

### 3. Build para Produção
```bash
ng build
# ou
npm run build
```

## Requisitos Técnicos Atendidos

✅ Angular v19+ com standalone components (`standalone: true`)  
✅ `app.routes.ts` com lazy loading via `loadComponent`  
✅ `provideRouter(routes)` no `app.config.ts`  
✅ `RouterOutlet` no AppComponent  
✅ `RouterLink` e `RouterLinkActive` na navbar  
✅ `ReactiveFormsModule` no ContactComponent  
✅ Sem animações ou CSS customizado  
✅ Bootstrap 5.3 apenas via CDN  
✅ Responsivo com grid Bootstrap nativo  
✅ Pronto para rodar com `ng serve`  

## Tecnologias

- **Framework:** Angular v19+
- **Styling:** Bootstrap 5.3 (CDN)
- **Formulários:** ReactiveFormsModule
- **Roteamento:** Router com lazy loading
- **TypeScript:** v5.6+
- **Node.js:** LTS recomendado

## Notas

- Sem Google Fonts externas
- Sem variáveis CSS customizadas
- Sem styles.css customizado
- Cores e tipografia padrão do Bootstrap
- Componentes nativos do Bootstrap (navbar, cards, badges, buttons, forms, alerts)
- Todos os componentes são standalone (Angular v14+)

## Autor

Criado para a Nexus AI Tecnologia Financeira Ltda.

---

**© 2025 Nexus AI. Todos os direitos reservados.**
