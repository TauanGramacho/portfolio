# Portfólio Tauan Gramacho — Sci-Fi HUD Edition

Página estática pronta para publicação no GitHub Pages, reformulada com interface inspirada em Game / Sci-Fi HUD a partir do modelo *Web Portfolio Design (Community)* no Figma.

## Arquivos principais

- `index.html`: estrutura completa do HUD (tela de entrada, 6 visões interativas e 4 modais com perspectiva 3D)
- `styles.css`: identidade visual dark crimson (`#000003` + `#E84A4A`), tipografia `Big Shoulders Display`, `Iceland` e `Iceberg`, e layout responsivo
- `script.js`: navegação por abas, logs interativos de trajetória, filtros de conquistas, carrossel 3D + explorador de projetos, configurador visual persistente em `localStorage`, relógios ao vivo e efeitos sonoros em Web Audio API
- `assets/tauan-profile.jpeg`: foto de perfil atualizada
- `assets/curriculo-tauan-gramacho-pt.pdf`: currículo atualizado em português (PT-BR)
- `assets/curriculo-tauan-gramacho-en.pdf`: currículo atualizado em inglês (EN)
- `assets/hud/`: assets visuais e SVGs do HUD

## Visualizar localmente

Abra com um servidor estático local na raiz do projeto, por exemplo:

```bash
python -m http.server 8080
```

## Publicação no GitHub Pages

1. Faça commit e push dos arquivos para a branch principal do repositório.
2. Em `Settings > Pages`, mantenha a publicação a partir da raiz (`/`).
