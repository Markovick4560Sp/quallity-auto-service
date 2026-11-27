# Quallity Auto Service | Site demonstrativo (v3)

Site one-page da Quallity Auto Service (funilaria, pintura e mecânica, Calhau, São Luís - MA). HTML, CSS e JS puros, sem dependências. Fontes e ícones servidos localmente.

## Como publicar (GitHub + Vercel)
1. Descompacte o .zip. GitHub e Vercel não descompactam .zip.
2. No GitHub, entre na pasta onde está o `index.html` atual, clique em **Add file → Upload files** e arraste o **conteúdo** da pasta (Ctrl+A no Explorador de Arquivos). Arquivos com o mesmo nome são substituídos.
3. A Vercel publica sozinha a cada commit. Se der 404, confira em Settings → Build and Deployment → Root Directory se o caminho aponta para a pasta onde está o `index.html`.
4. Mande para o cliente o link oficial (`quallity-auto-service.vercel.app`).

## Onde editar
| O que mudar | Arquivo | Procure por |
|---|---|---|
| WhatsApp | index.html e assets/js/main.js | 5598987238933 |
| Horário | index.html (`hoursList`) e assets/js/main.js (`const hours`) | hoursList |
| Endereço | index.html | Rua Duque Bacelar |
| Serviços | index.html | class="acc-item" |
| Passos | index.html | class="step |
| Galeria | index.html | class="ig-item" |
| Destaques (stories) | assets/js/main.js | const stories |
| Avaliações | index.html | class="rev" |
| Cores da marca | assets/css/style.css | :root |

## Receita de estilo (sorteada, v3)
- Direção visual: bento grid moderno, tema claro
- Fonte: Space Grotesk (títulos) + Inter (texto)
- Carregamento: logo surgindo + barra 0-100% + cortina subindo
- Hero em tela cheia escura com galeria de fotos passando ao fundo (2 fileiras retas de fotos verticais grandes, em sentidos opostos), status de horário, avaliações e anos de oficina
- Fundo do hero: grid com ruído e spotlight seguindo o mouse
- Título: palavras indo do blur para nítido
- Seções: slide lateral alternando esquerda/direita
- Serviços: acordeão com foto fixa que troca
- Como funciona: números gigantes contornados que se preenchem
- Galeria: perfil do Instagram + destaques (stories) + lightbox FLIP, grade com proporção 4:5 fixa
- Avaliações: carrossel infinito com fade nas laterais
- Rodapé dividido com mapa e horário
- Extras: botões magnéticos, barra de progresso, parallax nas fotos, texto com brilho (Shiny Text, reactbits)

Créditos: Font Awesome Free (licença em assets/fonts), Space Grotesk e Inter (OFL).
