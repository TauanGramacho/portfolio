# Portfólio Tauan Gramacho — Sci-Fi HUD Edition

Página estática pronta para publicação no GitHub Pages, reformulada com interface inspirada em Game / Sci-Fi HUD a partir do modelo *Web Portfolio Design (Community)* no Figma.

## Arquivos principais

- `index.html`: estrutura completa do HUD (tela de entrada responsiva, 6 visões interativas, gaveta mobile deslizante, dock inferior mobile e 4 modais com perspectiva 3D)
- `styles.css`: identidade visual dark crimson (`#000003` + `#E84A4A`), tipografia `Big Shoulders Display`, `Iceland` e `Iceberg`, e arquitetura responsiva desktop + app-shell mobile (`100dvh`, `safe-area-inset`)
- `script.js`: navegação por abas com deep-link por hash (`#inicio`, `#trajetoria`, `#conquistas`, `#projetos`, `#stack`, `#sobre`), logs interativos com atalhos rápidos, filtros de conquistas, carrossel 3D com suporte a swipe touch + explorador interativo de projetos, cópia rápida de e-mail, presets de cores do configurador visual persistentes em `localStorage`, relógios ao vivo e efeitos sonoros em Web Audio API
- `assets/tauan-profile.jpeg`: foto de perfil atualizada
- `assets/curriculo-tauan-gramacho-pt.pdf`: currículo atualizado em português (PT-BR)
- `assets/curriculo-tauan-gramacho-en.pdf`: currículo atualizado em inglês (EN)
- `assets/hud/`: SVGs e ilustrações otimizadas do HUD (~93% mais leves para carregamento rápido em redes móveis)

## Visualizar localmente

Abra com um servidor estático local na raiz do projeto, por exemplo:

```bash
python -m http.server 8080
```

## Publicação no GitHub Pages

1. Faça commit e push dos arquivos para a branch principal do repositório.
2. Em `Settings > Pages`, mantenha a publicação a partir da raiz (`/`).
