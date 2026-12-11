# Tutorial e modo fácil do Monte seu roteiro (10/12/2026)

Pedido do Alberto: um tutorial como o do Mapa da aventura e um modo fácil, com perguntas uma de cada vez, para montar o roteiro.

## O que foi feito
- Arquivo novo `v1/roteiros-guia.js`. O construtor (`roteiros*.js`) não foi mexido.
- Página Webflow "Roteiros WAS" (/mundo-was/roteiros, id 6b08de55294819f286eea67d): no código do rodapé da página foi acrescentada uma linha que carrega o `roteiros-guia.js` pelo jsDelivr, fixado num commit deste repositório.
- Publicado só no espelho (was-mirror.webflow.io).

## Tutorial
- Abre sozinho na primeira visita da sessão, como o do mapa, com a opção "Não mostrar mais este tutorial" (guardada no navegador com a chave `wasRotTut1`).
- Botão "Como montar um roteiro" no canto inferior esquerdo, sempre à mão.
- Na página inicial: modo fácil, começar do zero, partir de um modelo, nos passos de um explorador, começar pelo mapa e Meus roteiros.
- Dentro do construtor: etapas, etapa aberta, resumo e alertas, mapa, trajeto, salvamento, revisar e compartilhar, Meus roteiros.

## Modo fácil
- Faixa "Modo fácil" acima dos quatro jeitos de começar.
- Até 13 cartões: nome, tipo de jornada, o que quer viver, com quem, quantas pessoas, experiência, ritmo, região, interesses (camadas do mapa), quando, duração, lugares sugeridos, drone (só para viagens fotográficas ou de cinema) e resumo.
- Os lugares sugeridos vêm do Mapa da aventura: filtra por região, camada e dificuldade compatível com a experiência, dá preferência aos que estão na melhor época no mês escolhido e pré-marca lugares próximos entre si.
- "Criar meu roteiro" grava o roteiro em "Meus roteiros" (mesmo armazenamento do construtor), recarrega a página e abre o roteiro na etapa Lugares e trajeto. Depois oferece o tutorial do construtor.
- As respostas ficam guardadas durante a sessão; se a pessoa sair no meio, volta de onde parou.

## Idiomas
Textos do tutorial e do modo fácil em PT, EN, ES e FR (FR sem ; : ! ? e sem «»).
Atenção: o construtor em si só existe em PT, EN e ES. Na página /fr o construtor aparece em português (já era assim antes), só o tutorial e o modo fácil aparecem em francês.

## Como desfazer
1. No Webflow, página Roteiros WAS › Custom code › Footer: apagar a linha que começa com `<!-- Roteiros WAS: tutorial e modo fácil`. O rodapé anterior está em `rodape-pagina-antes.html` nesta pasta.
2. Publicar.
Os roteiros que as pessoas criaram no modo fácil continuam no navegador delas e abrem normalmente no construtor.
