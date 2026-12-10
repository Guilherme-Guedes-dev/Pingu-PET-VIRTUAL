# 🐧 Pingu – Pet Virtual (9 Padrões de Projeto)

App web de página única: um pinguim virtual que você alimenta, faz brincar, dormir, curar e veste com acessórios.
Feito em HTML, CSS e JavaScript puro (sem bibliotecas), baseado na estrutura do projeto PETSHOP.

## Como rodar
Abra o `index.html` no navegador, ou use a extensão **Live Server** do VS Code.
Para publicar: GitHub → Settings → Pages → branch `main`, pasta `/root`.

## Onde está cada padrão
| Padrão | Onde | Como é usado |
|---|---|---|
| Singleton | `js/Penguin.js` | `Penguin.getInstance()` garante um único pinguim |
| Facade | `js/PenguinFacade.js` | todos os botões (em `js/index.js`) só chamam a fachada |
| Observer | `js/PenguinEvent.js`, `InterfaceManager.js`, `SoundManager.js`, `LogManager.js` | ao ficar doente, o `SoundManager` toca o choro |
| Command | `js/commands/` | `FeedCommand`, `PlayCommand`, `SleepCommand`, `HealCommand` com `undo()` |
| Factory | `js/SoundFactory.js`, `js/Sound.js` | fábrica de sons |
| Strategy | `js/strategies/` | `FishStrategy`, `ShrimpStrategy`, `VitaminStrategy` (jeitos de alimentar) |
| Decorator | `js/decorators/` | chapéu, óculos e cachecol empilhados sobre a imagem do pinguim |
| State | `js/states/` | Feliz, Triste, Doente, Dormindo e Morto |
| Injeção de Dependência | `js/index.js` | tudo é criado ali e entregue pelos construtores |

## Estrutura
```
index.html
css/index.css
images/   (rostos do pinguim e acessórios em SVG)
audios/   (sons .wav)
js/       (uma classe por arquivo, organizadas por padrão)
```
