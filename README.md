# Roteiros WAS (construtor de roteiros)

Arquivos do construtor de roteiros usado na página de teste `/mundo-was/roteiros` do site da World Adventure Society.

- `v1/roteiros-dados.js`: lugares e rotas do Mapa da aventura (gerado a partir dos JSON do mapa).
- `v1/roteiros.js`: o aplicativo (roda no navegador, guarda os roteiros no navegador de quem usa).
- `v1/roteiros.css`: estilos, todos dentro de `#wasrot`.

O site carrega os arquivos pelo jsDelivr, fixados num commit.

## Origem
Até 05/12/2026 estes arquivos ficavam na pasta `roteiros/` do repositório was-mapa-dados (último commit com eles: 21e34cf). Saíram de lá para o repositório do mapa ficar abaixo de 45 MB. A página do site ainda carrega os arquivos antigos, fixados em commits do was-mapa-dados; a próxima versão dos Roteiros passa a apontar para este repositório.
