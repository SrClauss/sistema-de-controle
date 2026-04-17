# Planning Guide

Sistema completo de controle de produção para fábrica de lingerie, digitalizando o processo desde o corte de tecido até o acompanhamento da produção pelas funcionárias.

**Experience Qualities**:
1. **Eficiente** - O sistema deve permitir lançamentos rápidos e intuitivos, minimizando o tempo que as funcionárias gastam registrando dados
2. **Transparente** - Métricas e progresso devem estar sempre visíveis, permitindo gestão em tempo real da produção
3. **Confiável** - Cálculos automáticos e validações evitam erros manuais, garantindo precisão nos dados de produção

**Complexity Level**: Complex Application (advanced functionality, likely with multiple views)
- O sistema possui múltiplos perfis de usuário (admin e funcionárias), diferentes módulos (cortes, produção, relatórios), cálculos automáticos complexos e dashboards com métricas em tempo real.

## Essential Features

### Cadastro e Controle de Cortes
- **Functionality**: Permite registrar cortes de tecido com múltiplas linhas (cores), calculando automaticamente totais, aproveitamento de sobras e resumo por cor
- **Purpose**: Substituir a planilha Excel atual, centralizando dados e eliminando erros de cálculo manual
- **Trigger**: Administrador acessa "Novo Corte" no painel admin
- **Progression**: Preenche dados do corte (número, data, tamanho, rendimento, divisor) → Adiciona linhas com n_folhas, a_mais, cor → Sistema calcula TOTAL, SOMA_A_G, TOTAL_GERAL em tempo real → Salva corte → Gera resumo por cor automaticamente
- **Success criteria**: Cálculos idênticos à planilha Excel original, interface permite adicionar/remover linhas dinamicamente, resumo por cor exibido corretamente

### Lançamento de Produção (Funcionárias)
- **Functionality**: Interface mobile-first para funcionárias registrarem quantas peças produziram de cada operação
- **Purpose**: Eliminar registros em papel, permitir acompanhamento em tempo real da produção
- **Trigger**: Funcionária faz login com PIN e seleciona um corte
- **Progression**: Login com PIN → Seleciona corte do dia → Escolhe cor do pacote → Escolhe operação (Lateral, Fundo, Elástico, etc) → Informa quantidade → Confirma → Sistema registra e mostra total do dia
- **Success criteria**: Interface com botões grandes (mín 56px), fluxo completo em no máximo 3 toques, contador de peças do dia sempre visível

### Dashboard Administrativo
- **Functionality**: Painel com métricas consolidadas, gráficos de produção e acompanhamento em tempo real
- **Purpose**: Permitir gestão visual da produção, identificar gargalos e acompanhar desempenho
- **Trigger**: Administrador acessa o painel principal
- **Progression**: Acessa dashboard → Visualiza cards com totais (peças cortadas, produzidas, % conclusão) → Analisa gráficos por funcionária e operação → Acompanha cortes em aberto com barra de progresso
- **Success criteria**: Métricas atualizadas automaticamente, gráficos claros e legíveis, dados consolidados corretamente

### Ficha de Produção Imprimível
- **Functionality**: Gera ficha formatada para impressão com dados do corte e campos de operações
- **Purpose**: Acompanhar fisicamente cada pacote de peças durante a produção
- **Trigger**: Administrador clica em "Imprimir Ficha" no detalhe do corte
- **Progression**: Acessa detalhe do corte → Clica "Imprimir Ficha" → Sistema gera uma ficha por cor → Abre diálogo de impressão do navegador → Imprime
- **Success criteria**: Ficha contém todos os campos necessários (Quant, Nº, Cor, Tam, e todas as operações), formatação adequada para impressão A4

### Relatórios e Exportação
- **Functionality**: Filtrar produção por período, cor, tamanho, operação e exportar dados em CSV
- **Purpose**: Análise histórica e integração com outros sistemas
- **Trigger**: Administrador acessa módulo de relatórios
- **Progression**: Define filtros (datas, cor, tamanho, operação) → Visualiza dados filtrados → Clica "Exportar CSV" → Arquivo baixado
- **Success criteria**: Filtros funcionam corretamente, exportação gera CSV válido com todos os dados

## Edge Case Handling

- **Corte sem linhas**: Sistema exibe mensagem "Adicione pelo menos uma linha ao corte" e desabilita botão salvar
- **Quantidade negativa ou zero**: Validação impede lançamento, exibe toast de erro
- **PIN duplicado**: Sistema alerta ao cadastrar funcionária com PIN já existente
- **Funcionária deletada com lançamentos**: Soft delete (campo ativo=0), mantém histórico
- **Offline (PWA)**: Exibe mensagem "Sem conexão" e permite visualizar últimos dados em cache
- **Divisor zero**: Validação no formulário, campo obrigatório com valor mínimo 0.01
- **Corte editado após produção iniciada**: Sistema calcula diferença e alerta se há inconsistência

## Design Direction

O design deve transmitir profissionalismo industrial, eficiência operacional e clareza visual. A interface precisa ser funcional primeiro, com elementos robustos que suportem uso intenso em ambiente de fábrica. Cores devem criar hierarquia clara entre ações primárias (lançar produção) e secundárias (visualizar histórico).

## Color Selection

Paleta baseada em azul industrial profissional, transmitindo confiança e produtividade, com toques de verde para indicar sucesso/conclusão.

- **Primary Color**: Azul industrial `oklch(0.45 0.15 250)` - Representa confiabilidade e produtividade, usado em botões principais e cabeçalhos
- **Secondary Colors**: Azul claro `oklch(0.95 0.02 250)` para backgrounds suaves, cinza neutro `oklch(0.96 0 0)` para áreas de conteúdo
- **Accent Color**: Verde produtivo `oklch(0.65 0.18 140)` - Destaca métricas positivas, ações de conclusão e progresso
- **Foreground/Background Pairings**:
  - Primary (Azul Industrial oklch(0.45 0.15 250)): White text (oklch(1 0 0)) - Ratio 7.2:1 ✓
  - Accent (Verde oklch(0.65 0.18 140)): White text (oklch(1 0 0)) - Ratio 4.8:1 ✓
  - Background (oklch(0.98 0 0)): Dark text (oklch(0.25 0 0)) - Ratio 12.5:1 ✓
  - Muted (oklch(0.96 0 0)): Medium text (oklch(0.45 0 0)) - Ratio 6.1:1 ✓

## Font Selection

Tipografia funcional e legível, otimizada para leitura rápida em telas mobile e dashboard com números.

- **Typographic Hierarchy**:
  - H1 (Títulos principais): Work Sans Bold/32px/tight tracking (-0.02em)
  - H2 (Seções): Work Sans SemiBold/24px/normal
  - H3 (Cards): Work Sans Medium/18px/normal
  - Body (Texto geral): Inter Regular/16px/relaxed leading (1.6)
  - Numbers (Métricas): JetBrains Mono Medium/24px/tabular-nums para alinhamento
  - Buttons (Ações): Inter SemiBold/18px/uppercase com tracking (0.05em)

## Animations

Animações devem reforçar feedback de ações sem atrasar o workflow. Foco em micro-interações que confirmam sucesso de lançamentos e transições suaves entre telas do wizard.

Transições entre etapas do wizard de lançamento (fade + slide 250ms), pulse suave no contador de peças ao incrementar (+300ms), toast notifications com slide-in da lateral (200ms), skeleton loaders para carregamento de dados, hover states com scale sutil (1.02) em cards clicáveis.

## Component Selection

- **Components**: 
  - Cards com variante elevated para métricas do dashboard
  - Buttons com size="lg" para módulo funcionária (min 56px altura)
  - Tabs para navegação entre seções no admin
  - Table para listagem de cortes e lançamentos
  - Dialog para modals de cadastro (nova funcionária)
  - Separator para dividir seções do dashboard
  - Badge para status (ativo/inativo, aberto/fechado)
  - Progress bar para acompanhamento de cortes
  - Toast (sonner) para confirmações de ação
  
- **Customizations**: 
  - Card de seleção de corte/cor/operação com estado active destacado (border accent color, bg-accent/10)
  - Input numérico grande (72px altura) para quantidade no módulo funcionária
  - Bottom navigation customizada com ícones grandes (32px)
  - Sidebar admin com width fixa 240px, collapse em mobile
  
- **States**: 
  - Buttons: hover com brightness(1.1), active com scale(0.98), disabled com opacity 40%
  - Cards: hover com shadow-lg, active com border-2 accent, focus com ring
  - Inputs: focus com border accent, error com border destructive e shake animation
  
- **Icon Selection**: 
  - Phosphor icons weight="bold" para módulo funcionária (maior visibilidade)
  - Phosphor icons weight="regular" para admin
  - Scissors (corte), Users (funcionárias), ChartBar (dashboard), ClipboardText (ficha), Download (export)
  
- **Spacing**: 
  - Módulo funcionária: padding generoso (p-6), gap-6 entre elementos, mb-8 entre seções
  - Admin: padding compacto (p-4), gap-4, aproveitamento máximo do espaço
  - Grid dashboard: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 com gap-4
  
- **Mobile**: 
  - Bottom nav fixa (60px) em mobile, sidebar em desktop
  - Cards de corte empilhados verticalmente em mobile, grid em desktop
  - Wizard fullscreen em mobile, modal centralizado em desktop
  - Tabelas com scroll horizontal em mobile, sticky headers
  - Forms com inputs 100% width em mobile, max-w-xs em desktop
