# Zenith Fintech Dashboard

Zenith (anteriormente Valora/Zarp) é uma aplicação web moderna que simula um painel completo de uma fintech (banco digital). Construída com as mais recentes tecnologias de front-end, a plataforma tem foco em proporcionar uma experiência de usuário (UX) premium, com transições fluidas, design limpo e micro-interações que simulam um ambiente bancário real.

O dashboard oferece recursos para visualização de saldo multi-moedas, depósitos, recebimentos, transferências, gestão de cartões (físico e virtual) e um simulador de investimentos globais.

---

## 🚀 Funcionalidades Principais

*   **Autenticação Simulada:** Sistema de login/cadastro com criação de bônus automático e persistência de dados.
*   **Gestão de Saldo Multi-Moeda:** Suporte a conversão e visualização de saldos em BRL (Real), USD (Dólar) e EUR (Euro).
*   **Gestão de Cartões Interativa:**
    *   **Cartões Virtuais e Físicos:** Com designs distintos baseados na paleta premium da Zenith.
    *   **Controle de Segurança:** Botões dinâmicos para Bloquear/Desbloquear cartões e Ocultar/Revelar dados confidenciais (CVV, Validade, Número).
    *   **Criação de Cartões:** Geração instantânea de novos cartões virtuais.
    *   **Detalhes e Exclusão:** Modal detalhado com o status da fatura, limite, além de permitir exclusão permanente de cartões da carteira.
*   **Painel de Investimentos:**
    *   Simulador funcional que deduz valores das carteiras BRL/USD e atualiza um painel global de "Total Investido".
    *   Lógica conectada diretamente ao Histórico de Transações.
*   **Depósitos e Recebimentos:** Interfaces que imitam depósitos PIX e recebimentos por chaves aleatórias, com atualizações de saldo instantâneas.
*   **Histórico de Transações:** Listagem de todas as movimentações feitas na conta, com categorização visual (Investimentos, Depósitos, Conversões).
*   **Notificações & Recompensas:** Painéis dinâmicos integrados ao layout (menu do sino e do presente).

---

## 🛠️ Tecnologias Utilizadas

A stack foi escolhida com base nas recomendações mais modernas do ecossistema React/Next:

*   **[Next.js 16.2.5](https://nextjs.org/)** (App Router): O framework de React principal da aplicação, garantindo ótima performance, SSR estático e navegação eficiente via Turbopack.
*   **[React 19](https://react.dev/)**: Componentes base da aplicação utilizando as mais recentes melhorias de UI.
*   **[Tailwind CSS v4](https://tailwindcss.com/)**: Motor de estilização principal, aproveitando o novo compilador do Tailwind 4 para geração sob demanda de classes utilitárias e paleta de cores customizadas.
*   **[Zustand](https://github.com/pmndrs/zustand)**: Gerenciamento de Estado Global. Super leve e altamente performático. Usa o middleware `persist` para salvar as informações bancárias (saldos, histórico, etc) direto no `localStorage` do navegador.
*   **[Framer Motion](https://www.framer.com/motion/)**: Utilizado para animações premium nas aberturas de janelas modais, painéis laterais e micro-interações dos componentes.
*   **[Lucide React](https://lucide.dev/)**: Uma das bibliotecas de ícones mais populares e limpas para interfaces web.

---

## 🎨 Design System e Identidade Visual

O rebranding para **Zenith** abandonou a antiga paleta genérica para usar cores imersivas, baseadas em alto contraste e sensações "Tech":

*   **Zenith Navy (`#0A192F`):** Usado para contrastes de fundo, painéis de navegação e tipografia pesada. Passa segurança e estabilidade.
*   **Zenith Slate (`#8892B0`):** Utilizado em textos auxiliares e legendas, trazendo clareza sem disputar atenção.
*   **Zenith Cyan (`#64FFDA`):** Cor de destaque (accent) vibrante, utilizada para botões de ação principal, badges e ícones indicativos de sucesso.
*   **Zenith Cyan Dark (`#14b8a6`):** Variação de Hover e degradês para manter harmonia na família ciano.

As cores foram cadastradas como Custom Properties do Tailwind 4 no arquivo base `app/globals.css`.

---

## 💻 Estrutura de Diretórios (Destaques)

```text
src/
├── app/                  # Rotas do Next.js (App Router)
│   ├── dashboard/        # O núcleo da aplicação protegida
│   │   ├── cards/        # Rota de gestão de cartões
│   │   ├── convert/      # Rota de câmbio
│   │   ├── history/      # Rota de histórico e extrato
│   │   ├── invest/       # Rota do simulador de investimentos
│   │   ├── layout.tsx    # Layout de navegação lateral (Menu/Topo)
│   │   └── page.tsx      # A página principal do Dashboard (Resumos)
│   ├── login/            # Rota de autenticação
│   ├── register/         # Rota de criação de conta
│   └── globals.css       # Tokens globais e setup do Tailwind 4
├── components/
│   └── ui/               # Componentes reutilizáveis (Modais, Botões, Dropdowns)
└── store/
    └── useAppStore.ts    # Gerenciamento de estado (Zustand + Persist)
```

---

## 🚦 Como Rodar o Projeto

1.  **Pré-requisitos:** Garanta que você tenha o Node.js v20+ instalado.
2.  **Instalar as Dependências:**
    ```bash
    npm install
    ```
3.  **Rodar em Desenvolvimento:**
    ```bash
    npm run dev
    ```
    Isso iniciará o servidor usando o Turbopack. A aplicação estará rodando na porta padrão (normalmente `http://localhost:3000`).

4.  **Gerar Build de Produção:**
    O projeto já foi verificado para compilação estática bem-sucedida. Para gerar:
    ```bash
    npm run build
    npm run start
    ```

---

## 🧪 Testes e Verificações Feitas

*   **Build Check (`Exit Code 0`):** Não há erros de tipagem do TypeScript ou de conflito de compilação durante a exportação de rotas estáticas do Next.js.
*   **Consistência de Estado:** Testes práticos confirmaram que operações de fluxo completo (Criar conta -> Depositar R$ 1000 -> Converter R$ 500 para USD -> Investir os dólares em ETF) refletem corretamente e imediatamente tanto na tela de Resumo quanto no Histórico, e sobrevivem ao fechar e abrir a página (Persistência via LocalStorage).
*   **UI/UX (Responsividade):** Foi verificado que menus sanduíche em resoluções menores funcionam e modais renderizam corretamente com sobreposição `z-index` otimizada.
*   **Codificação de Caracteres:** Problemas de visualização (como caracteres `â€¢` ou espaços errados) que ocorriam com o número dos cartões e senhas foram todos mitigados pelo uso de renderização React pura com entidades UTF-8 corretas.

---

*Desenvolvido como projeto de automação bancária.*
