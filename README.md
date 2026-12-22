# Botão de tema claro e escuro

![Modo claro com Sol e nuvens à esquerda. Modo escuro com Lua e estrelas à direita.](./previa.webp)

Um botão React + TypeScript. O Sol e a Lua deslizam em 560 ms enquanto o fundo da página muda de cor em 700 ms. As cinco imagens são locais.

## Testar

Com Node.js 22.12+ e npm, rode `npm ci` e `npm run dev`. Abra o endereço local exibido no terminal. A página mostra só o botão. `npm run build` verifica os tipos e gera a versão estática em `dist/`.

Use clique, toque, Enter ou Espaço. Se o sistema estiver com movimento reduzido, as cores mudam sem deslocar os astros. Para testar o deslize mesmo assim, acrescente `?animar=1` ao endereço.

## Usar em outro projeto React com Vite

Copie o conteúdo de [`src/`](./src) para `src/tema/` no seu projeto. Em `src/App.tsx`:

```tsx
import { BotaoTema } from './tema/BotaoTema'

export default function App() {
  return <BotaoTema />
}
```

O componente roda no navegador e já importa o CSS e as imagens. Ele define `data-tema="light"` ou `data-tema="dark"` em `<html>`, lê a preferência do sistema e salva a escolha em `localStorage` na chave `rian.tema`. Se o armazenamento estiver bloqueado, a troca continua funcionando até a página ser recarregada.

O fundo e o texto são aplicados em `<html>`. Mantenha o fundo do `body` transparente. Em superfícies opacas, use `background-color: var(--tema-fundo)` e `transition: background-color var(--tempo-tema, 0s)`. Para restaurar o tema antes da primeira pintura, copie também o script do `<head>` de [`index.html`](./index.html).

[Créditos das imagens](./src/astro/CREDITOS.txt)
