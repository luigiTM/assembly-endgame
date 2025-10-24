# Assembly: Endgame

Jogo de adivinhação de palavras inspirado no clássico Forca (Hangman), com uma temática única de linguagens de programação.

## 🎮 Sobre o Jogo

**Assembly: Endgame** é um jogo onde você precisa adivinhar palavras em português para salvar o mundo da programação moderna! A cada erro, uma linguagem de programação é eliminada, começando com as mais modernas, até restar apenas Assembly.

### Como Jogar

- Você tem **8 tentativas** para adivinhar a palavra
- Clique nas letras do teclado virtual ou use seu teclado físico
- A cada letra errada, uma linguagem de programação é eliminada:
  1. HTML
  2. CSS
  3. JavaScript
  4. React
  5. TypeScript
  6. Node.js
  7. Python
  8. Ruby
  9. Assembly (game over!)
- **Ganhe** adivinhando todas as letras antes de perder todas as linguagens
- **Perca** se errar 8 vezes e o Assembly for a única linguagem restante

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- pnpm (ou npm/yarn)

### Instalação

```bash
# Instalar dependências
pnpm install
```

### Executar em Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev
```

O jogo estará disponível em `http://localhost:5173`

### Build para Produção

```bash
# Criar build de produção
pnpm build

# Visualizar build localmente
pnpm preview
```

## 🛠️ Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **react-confetti** - Efeito de confetes na vitória
- **clsx** - Gerenciamento de classes CSS

## 📁 Estrutura do Projeto

```
src/
├── components/        # Componentes React
│   ├── Banner.tsx    # Banner de status do jogo
│   ├── Header.tsx    # Cabeçalho com título e instruções
│   ├── Keyboard.tsx  # Teclado virtual interativo
│   ├── Language.tsx  # Chip de linguagem de programação
│   └── Word.tsx      # Exibição da palavra com lacunas
├── data/             # Dados do jogo
│   ├── farewell.ts   # Mensagens de despedida das linguagens
│   ├── languages.ts  # Lista de linguagens com cores
│   └── words.ts      # Banco de palavras em português
└── App.tsx           # Componente principal com lógica do jogo
```

## 🎨 Features

- ✅ Teclado visual com suporte a caracteres especiais (Ç)
- ✅ Feedback visual de letras corretas e incorretas
- ✅ Animação de confetes ao vencer
- ✅ Mensagens de despedida criativas para cada linguagem eliminada
- ✅ Design responsivo e moderno
- ✅ Banco com mais de 500 palavras em português

## 📝 Scripts Disponíveis

```bash
pnpm dev      # Inicia servidor de desenvolvimento
pnpm build    # Cria build de produção
pnpm preview  # Visualiza build de produção localmente
pnpm lint     # Executa linter ESLint
```

## 🎯 Objetivo Educacional

Este projeto demonstra conceitos de:

- Gerenciamento de estado com React Hooks (`useState`)
- Componentização e composição em React
- TypeScript para tipagem segura
- Manipulação de arrays e strings
- Lógica de jogo e validações
- Integração de bibliotecas externas

---

**Divirta-se e salve o mundo da programação do Assembly! 💻🎮**
