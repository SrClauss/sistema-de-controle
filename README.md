# Sistema de Produção - Samba Canção

Sistema completo de controle de produção para fábrica de lingerie modelo Samba Canção.

## 🔐 Credenciais de Acesso

### Painel Administrativo
- **Email:** admin@sambacancao.com
- **Senha:** admin123
- **Acesso:** `/admin/login`

### Funcionárias
Todas as funcionárias utilizam o PIN: **1111**

Funcionárias disponíveis:
- Maria Silva
- Ana Santos
- Joana Oliveira
- Carla Souza

**Acesso:** `/funcionario/login`

## 🚀 Funcionalidades

### Módulo Administrativo
- Dashboard com métricas em tempo real
- Cadastro de cortes de tecido
- Gestão de funcionárias
- Relatórios de produção
- Visualização de estatísticas

### Módulo Funcionária (PWA)
- Login simplificado com PIN
- Lançamento de produção
- Histórico de lançamentos

## 🛠️ Tecnologias

- **Frontend:** React 19 + TypeScript
- **Roteamento:** React Router v7
- **UI Components:** Shadcn/ui v4
- **Estilização:** TailwindCSS v4
- **Ícones:** Phosphor Icons
- **Animações:** Framer Motion
- **Notificações:** Sonner
- **Persistência:** Spark KV Store
- **Gráficos:** Recharts

## 📱 Estrutura do Sistema

### Rotas Públicas
- `/` - Home
- `/admin/login` - Login administrativo
- `/funcionario/login` - Login de funcionárias

### Rotas Administrativas (Protegidas)
- `/admin` - Dashboard principal
- `/admin/cortes/novo` - Cadastro de novos cortes
- `/admin/funcionarias` - Gestão de funcionárias
- `/admin/relatorios` - Relatórios e estatísticas

### Rotas de Funcionárias (Protegidas)
- `/funcionario/lancar` - Lançamento de produção

## 🎨 Design

O sistema utiliza uma paleta de cores moderna e profissional:
- **Primary:** Azul vibrante
- **Accent:** Verde para ações de sucesso
- **Background:** Tons claros e neutros
- **Typography:** Inter, Work Sans e JetBrains Mono

---

## 📄 License For Spark Template Resources 

The Spark Template files and resources from GitHub are licensed under the terms of the MIT license, Copyright GitHub, Inc.

🧹 Just Exploring?
No problem! If you were just checking things out and don't need to keep this code:

- Simply delete your Spark.
- Everything will be cleaned up — no traces left behind.
