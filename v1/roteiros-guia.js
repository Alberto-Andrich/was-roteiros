/* Roteiros WAS · tutorial e modo fácil (10/12/2026, pedido do Alberto)
   Complemento do construtor (roteiros.js). Não muda o construtor: lê os dados (window.WASDATA),
   destaca partes da página no tutorial e, no modo fácil, monta um roteiro com as respostas,
   guarda nos "Meus roteiros" deste navegador (mesma chave do construtor) e abre o roteiro.
   Idiomas: pt, en, es, fr (pelo lang da página). */
(function(){
'use strict';
if(window.__wasRotGuia) return; window.__wasRotGuia=1;
const D=window.WASDATA; if(!D) return;
const LG=((document.documentElement.lang||'pt').slice(0,2).toLowerCase());
const L=['pt','en','es','fr'].includes(LG)?LG:'pt';
const NB=' ';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const KEY='was-roteiros-v1', CH_TUT='wasRotTut1', CH_ABRIR='wasRotFacilAbrir', CH_RESP='wasRotFacilResp';

/* ---------------- textos ---------------- */
const TX={
pt:{
 ajuda:'Como montar um roteiro', fechar:'Fechar', nunca:'Não mostrar mais este tutorial', passo:'Passo {n} de {t}',
 ir:'Começar', pular:'Pular o tutorial', prox:'Próximo', ant:'Anterior', fimb:'Entendi',
 k:'Roteiros WAS',
 ti:'Como montar o seu roteiro', tx:'Em poucos passos, veja os jeitos de começar um roteiro e como o construtor ajuda a planejar cada parte da viagem.',
 sH:[['Modo fácil','Responda algumas perguntas, uma de cada vez, e a WAS monta um primeiro roteiro com lugares do Mapa da aventura. Depois você ajusta o que quiser.'],
     ['Começar do zero','Para quem já sabe o que quer. Você dá um nome, escolhe o tipo de jornada e vai acrescentando os lugares no mapa.'],
     ['Partir de um modelo','Seis roteiros prontos, com lugares, dias, trajeto e época. Escolha um e mude o que quiser.'],
     ['Nos passos de um explorador','Escolha uma rota histórica, como a de Magalhães ou a de Amundsen, e a WAS sugere lugares visitáveis no caminho.'],
     ['Começar pelo mapa','Abre o construtor direto no mapa, com os lugares do Mapa da aventura em camadas: cumes, mergulho, vulcões, fauna e mais.'],
     ['Meus roteiros','Tudo o que você monta fica guardado aqui, só neste navegador. Clique em Abrir para continuar de onde parou.']],
 ftiH:'Pronto para começar', ftxH:'Se tiver dúvida, comece pelo modo fácil. Dentro do construtor, o botão de ajuda no canto da tela mostra como usar cada parte.',
 tiB:'Como usar o construtor', txB:'O construtor divide o planejamento em etapas. Veja onde fica cada coisa.',
 sB:[['As etapas','Do lado esquerdo ficam as 13 etapas, da ideia até revisar e compartilhar. Pode seguir na ordem ou pular para qualquer uma. A bolinha mostra o que já está pronto.'],
     ['A etapa aberta','Aqui você preenche a etapa escolhida. No fim de cada uma, os botões levam à etapa anterior e à próxima.'],
     ['O resumo','Ao lado ficam o resumo do roteiro, o pequeno mapa e os alertas. Clique num alerta para ir direto à etapa que precisa de atenção.'],
     ['Lugares e trajeto','No mapa, clique num ponto e use Adicionar ao roteiro, ou busque pelo nome. As camadas de cima escolhem o que aparece no mapa.'],
     ['Ordem, dias e transporte','Abaixo do mapa fica o seu trajeto. Mude a ordem com as setas, ajuste os dias em cada lugar e escolha como ir de um lugar ao outro.'],
     ['Salvo sozinho','Cada mudança fica guardada neste navegador, sem precisar de conta nem de botão de salvar.'],
     ['Revisar e compartilhar','A última etapa reúne tudo num dossiê para imprimir ou salvar em PDF, baixar para o GPS ou para a agenda e copiar um link para outras pessoas.'],
     ['Meus roteiros','Este botão volta para a lista dos seus roteiros e para os outros jeitos de começar.']],
 ftiB:'Boa viagem', ftxB:'O botão de ajuda fica sempre no canto da tela. Toque nele quando quiser rever estas explicações.',
 /* modo fácil */
 fBanK:'Novo', fBanT:'Modo fácil', fBanP:'Não sabe por onde começar? Responda algumas perguntas, uma de cada vez, e a WAS monta um primeiro roteiro para você ajustar.',
 fBanB:'Começar no modo fácil', fBanTut:'Como funciona',
 fK:'Modo fácil', fQ:'Pergunta {n} de {t}', fAnt:'Voltar', fProx:'Continuar', fPular:'Pular esta pergunta', fSair:'Sair do modo fácil', fCriar:'Criar meu roteiro',
 fAte:'Escolha até {n}', fUm:'Escolha uma opção', fOpc:'Opcional',
 q:{
  nome:['Que nome vai ter a sua jornada','Só para você reconhecer o roteiro depois. Dá para mudar quando quiser.','Ex.: Patagônia com os amigos'],
  tipos:['Que tipo de jornada você quer fazer','Escolha até três. O primeiro vira o tipo principal e muda o que o construtor pede depois.'],
  intencao:['Em uma frase, o que você quer viver','Ver as baleias, subir um vulcão, fotografar a aurora, descansar perto da natureza. Escreva do seu jeito.','Ex.: ver o nascer do sol no alto de um vulcão'],
  quem:['Com quem você vai','Isso muda o equipamento, os documentos e o orçamento.'],
  pessoas:['Quantas pessoas vão, contando com você',''],
  exp:['Qual é a experiência do grupo em viagens de aventura','Usamos isso para não sugerir lugares difíceis demais.'],
  ritmo:['Em que ritmo vocês preferem viajar',''],
  regiao:['Em que parte do mundo','Se ainda não sabe, escolha Tanto faz.'],
  interesses:['O que você mais quer ver ou fazer','Escolha até quatro. São as camadas do Mapa da aventura.'],
  quando:['Quando você quer partir','O mês ajuda a sugerir lugares na melhor época.'],
  duracao:['Quanto tempo vai durar','Uma ideia aproximada basta.'],
  lugares:['Estes lugares combinam com as suas respostas','Marque os que quer no roteiro. Depois, no mapa, dá para tirar ou acrescentar outros.'],
  drone:['Vai levar drone','Drones pedem licença em muitos países e são proibidos em vários parques.'],
  fim:['Tudo pronto','Confira o resumo. Ao criar, o roteiro abre no construtor, já com os lugares no mapa.']
 },
 quemO:[['solo','Sozinho'],['dupla','Em dupla'],['grupo','Em grupo'],['familia','Em família'],['equipe','Equipe de produção']],
 expO:[['iniciante','Iniciante','Primeira viagem de aventura'],['intermediario','Intermediária','Já fiz trilhas e viagens de aventura'],['experiente','Experiente','Faço com frequência, inclusive em lugares remotos'],['expert','Muito experiente','Altitude, gelo, expedições longas']],
 ritmoO:[['tranquilo','Tranquilo','Com tempo de sobra em cada lugar'],['moderado','Moderado','Equilíbrio entre ver e descansar'],['intenso','Intenso','Aproveitar ao máximo cada dia']],
 regO:[['BR','Brasil'],['SA','América do Sul'],['NA','América do Norte e Central'],['EU','Europa'],['AF','África'],['AS','Ásia'],['OC','Oceania'],['POL','Regiões polares'],['*','Tanto faz']],
 durO:[['1','Um dia'],['3','Um fim de semana'],['7','Uma semana'],['14','Duas semanas'],['21','Três semanas ou mais']],
 tipoO:[['expedicao','Expedição'],['aventura','Aventura'],['esportiva','Esportiva'],['contemplacao','Contemplação'],['cultural','Cultural'],['fotografica','Fotográfica'],['cinema','Cinematográfica'],['ciencia','Ciência e voluntariado'],['passeio','Passeio de um dia'],['familia','Em família']],
 meses:['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'], mesQ:'Mês', anoQ:'Ano', naoSei:'Ainda não sei',
 sim:'Sim', nao:'Não',
 dif:['Fácil','Fácil','Moderado','Exigente','Muito exigente','Extremo'], melhor:'Melhor época', boa:'Boa época', nenhum:'Nenhum por enquanto, prefiro escolher no mapa', semSug:'Não achamos lugares com todas essas escolhas. Mostramos os mais próximos do que você pediu.',
 rNome:'Nome', rTipo:'Tipo', rQuem:'Quem vai', rQuando:'Quando', rDur:'Duração', rOnde:'Onde', rLug:'Lugares', rPess:'pessoas', semLug:'Nenhum lugar ainda',
 nomePad:'Meu roteiro', pronto:'Seu roteiro está pronto', prontoT:'Criamos o roteiro com {n} lugares. Agora revise cada etapa à esquerda, a começar pelo mapa. Quer ver como usar o construtor',
 prontoT0:'Criamos o roteiro. Agora escolha os lugares no mapa e revise cada etapa à esquerda. Quer ver como usar o construtor',
 verTut:'Ver como usar', depois:'Agora não', erroLS:'Não foi possível guardar o roteiro neste navegador. Verifique se ele permite guardar dados de sites.'
},
en:{
 ajuda:'How to plan a journey', fechar:'Close', nunca:'Don’t show this tutorial again', passo:'Step {n} of {t}',
 ir:'Start', pular:'Skip the tutorial', prox:'Next', ant:'Back', fimb:'Got it',
 k:'WAS Journeys',
 ti:'How to plan your journey', tx:'In a few steps, see the ways to start a journey and how the planner helps with every part of the trip.',
 sH:[['Easy mode','Answer a few questions, one at a time, and the WAS puts together a first journey with places from the Adventure map. Then change whatever you like.'],
     ['Start from scratch','For when you already know what you want. Give it a name, choose the kind of journey and add places on the map.'],
     ['Start from a template','Six ready-made journeys with places, days, route and season. Pick one and change anything.'],
     ['In the footsteps of an explorer','Choose a historic route, such as Magellan’s or Amundsen’s, and the WAS suggests places you can visit along the way.'],
     ['Start from the map','Opens the planner straight on the map, with the Adventure map places in layers: summits, diving, volcanoes, wildlife and more.'],
     ['My journeys','Everything you plan is kept here, in this browser only. Click Open to carry on where you left off.']],
 ftiH:'Ready to start', ftxH:'If in doubt, start with easy mode. Inside the planner, the help button in the corner of the screen shows how to use each part.',
 tiB:'How to use the planner', txB:'The planner splits the planning into steps. Here is where everything is.',
 sB:[['The steps','On the left are the 13 steps, from the idea to review and share. Follow them in order or jump to any of them. The dot shows what is already done.'],
     ['The open step','Fill in the chosen step here. At the end of each one, the buttons take you to the previous and next steps.'],
     ['The summary','Alongside are the journey summary, the small map and the alerts. Click an alert to go straight to the step that needs attention.'],
     ['Places and route','On the map, click a point and use Add to journey, or search by name. The layers above choose what shows on the map.'],
     ['Order, days and transport','Below the map is your route. Change the order with the arrows, set the days at each place and choose how to get from one place to the next.'],
     ['Saved automatically','Every change is kept in this browser, with no account and no save button.'],
     ['Review and share','The last step puts everything in a dossier to print or save as PDF, download for GPS or your calendar, and copy a link for other people.'],
     ['My journeys','This button goes back to the list of your journeys and the other ways to start.']],
 ftiB:'Have a good trip', ftxB:'The help button is always in the corner of the screen. Tap it whenever you want to see these explanations again.',
 fBanK:'New', fBanT:'Easy mode', fBanP:'Not sure where to start? Answer a few questions, one at a time, and the WAS puts together a first journey for you to adjust.',
 fBanB:'Start in easy mode', fBanTut:'How it works',
 fK:'Easy mode', fQ:'Question {n} of {t}', fAnt:'Back', fProx:'Continue', fPular:'Skip this question', fSair:'Leave easy mode', fCriar:'Create my journey',
 fAte:'Choose up to {n}', fUm:'Choose one option', fOpc:'Optional',
 q:{
  nome:['What will you call your journey','Just so you can recognise it later. You can change it anytime.','E.g. Patagonia with friends'],
  tipos:['What kind of journey do you want','Choose up to three. The first becomes the main type and changes what the planner asks next.'],
  intencao:['In one sentence, what do you want to experience','See whales, climb a volcano, photograph the aurora, rest close to nature. Write it your way.','E.g. watch the sunrise from the top of a volcano'],
  quem:['Who are you going with','This changes the gear, documents and budget.'],
  pessoas:['How many people are going, including you',''],
  exp:['How experienced is the group in adventure travel','We use this to avoid suggesting places that are too hard.'],
  ritmo:['At what pace do you prefer to travel',''],
  regiao:['Which part of the world','If you are not sure yet, choose Anywhere.'],
  interesses:['What do you most want to see or do','Choose up to four. These are the layers of the Adventure map.'],
  quando:['When do you want to leave','The month helps us suggest places in their best season.'],
  duracao:['How long will it last','A rough idea is enough.'],
  lugares:['These places match your answers','Tick the ones you want in the journey. Later, on the map, you can remove them or add others.'],
  drone:['Will you take a drone','Drones need a permit in many countries and are banned in several parks.'],
  fim:['All set','Check the summary. Once created, the journey opens in the planner with the places already on the map.']
 },
 quemO:[['solo','On my own'],['dupla','As a pair'],['grupo','In a group'],['familia','With family'],['equipe','Production crew']],
 expO:[['iniciante','Beginner','First adventure trip'],['intermediario','Intermediate','I have done trails and adventure trips'],['experiente','Experienced','I do it often, including remote places'],['expert','Very experienced','Altitude, ice, long expeditions']],
 ritmoO:[['tranquilo','Relaxed','Plenty of time at each place'],['moderado','Moderate','A balance of seeing and resting'],['intenso','Intense','Make the most of every day']],
 regO:[['BR','Brazil'],['SA','South America'],['NA','North and Central America'],['EU','Europe'],['AF','Africa'],['AS','Asia'],['OC','Oceania'],['POL','Polar regions'],['*','Anywhere']],
 durO:[['1','One day'],['3','A weekend'],['7','One week'],['14','Two weeks'],['21','Three weeks or more']],
 tipoO:[['expedicao','Expedition'],['aventura','Adventure'],['esportiva','Sport'],['contemplacao','Contemplation'],['cultural','Cultural'],['fotografica','Photography'],['cinema','Filmmaking'],['ciencia','Science and volunteering'],['passeio','Day trip'],['familia','Family']],
 meses:['January','February','March','April','May','June','July','August','September','October','November','December'], mesQ:'Month', anoQ:'Year', naoSei:'Not sure yet',
 sim:'Yes', nao:'No',
 dif:['Easy','Easy','Moderate','Demanding','Very demanding','Extreme'], melhor:'Best season', boa:'Good season', nenhum:'None for now, I would rather choose on the map', semSug:'We found no places matching all those choices. Here are the closest to what you asked for.',
 rNome:'Name', rTipo:'Type', rQuem:'Who is going', rQuando:'When', rDur:'Length', rOnde:'Where', rLug:'Places', rPess:'people', semLug:'No places yet',
 nomePad:'My journey', pronto:'Your journey is ready', prontoT:'We created the journey with {n} places. Now review each step on the left, starting with the map. Would you like to see how to use the planner',
 prontoT0:'We created the journey. Now choose places on the map and review each step on the left. Would you like to see how to use the planner',
 verTut:'Show me how', depois:'Not now', erroLS:'The journey could not be saved in this browser. Check that it allows websites to store data.'
},
es:{
 ajuda:'Cómo armar un itinerario', fechar:'Cerrar', nunca:'No volver a mostrar este tutorial', passo:'Paso {n} de {t}',
 ir:'Empezar', pular:'Saltar el tutorial', prox:'Siguiente', ant:'Anterior', fimb:'Entendido',
 k:'Itinerarios WAS',
 ti:'Cómo armar tu itinerario', tx:'En pocos pasos, mira las formas de empezar un itinerario y cómo el planificador ayuda con cada parte del viaje.',
 sH:[['Modo fácil','Responde algunas preguntas, una a la vez, y la WAS arma un primer itinerario con lugares del Mapa de la aventura. Después ajustas lo que quieras.'],
     ['Empezar de cero','Para quien ya sabe lo que quiere. Le das un nombre, eliges el tipo de viaje y vas agregando lugares en el mapa.'],
     ['Partir de un modelo','Seis itinerarios listos, con lugares, días, trayecto y época. Elige uno y cambia lo que quieras.'],
     ['Tras los pasos de un explorador','Elige una ruta histórica, como la de Magallanes o la de Amundsen, y la WAS sugiere lugares visitables en el camino.'],
     ['Empezar por el mapa','Abre el planificador directamente en el mapa, con los lugares del Mapa de la aventura en capas: cumbres, buceo, volcanes, fauna y más.'],
     ['Mis itinerarios','Todo lo que armas queda guardado aquí, solo en este navegador. Haz clic en Abrir para seguir donde lo dejaste.']],
 ftiH:'Listo para empezar', ftxH:'Si tienes dudas, empieza por el modo fácil. Dentro del planificador, el botón de ayuda en la esquina de la pantalla muestra cómo usar cada parte.',
 tiB:'Cómo usar el planificador', txB:'El planificador divide la planificación en etapas. Mira dónde está cada cosa.',
 sB:[['Las etapas','A la izquierda están las 13 etapas, de la idea hasta revisar y compartir. Puedes seguir el orden o saltar a cualquiera. El punto muestra lo que ya está listo.'],
     ['La etapa abierta','Aquí completas la etapa elegida. Al final de cada una, los botones llevan a la etapa anterior y a la siguiente.'],
     ['El resumen','Al lado están el resumen del itinerario, el mapa pequeño y las alertas. Haz clic en una alerta para ir directo a la etapa que necesita atención.'],
     ['Lugares y trayecto','En el mapa, haz clic en un punto y usa Agregar al itinerario, o busca por el nombre. Las capas de arriba eligen lo que aparece en el mapa.'],
     ['Orden, días y transporte','Debajo del mapa está tu trayecto. Cambia el orden con las flechas, ajusta los días en cada lugar y elige cómo ir de un lugar al otro.'],
     ['Se guarda solo','Cada cambio queda guardado en este navegador, sin cuenta y sin botón de guardar.'],
     ['Revisar y compartir','La última etapa reúne todo en un dosier para imprimir o guardar en PDF, descargar para el GPS o la agenda y copiar un enlace para otras personas.'],
     ['Mis itinerarios','Este botón vuelve a la lista de tus itinerarios y a las otras formas de empezar.']],
 ftiB:'Buen viaje', ftxB:'El botón de ayuda está siempre en la esquina de la pantalla. Tócalo cuando quieras volver a ver estas explicaciones.',
 fBanK:'Nuevo', fBanT:'Modo fácil', fBanP:'¿No sabes por dónde empezar? Responde algunas preguntas, una a la vez, y la WAS arma un primer itinerario para que lo ajustes.',
 fBanB:'Empezar en modo fácil', fBanTut:'Cómo funciona',
 fK:'Modo fácil', fQ:'Pregunta {n} de {t}', fAnt:'Volver', fProx:'Continuar', fPular:'Saltar esta pregunta', fSair:'Salir del modo fácil', fCriar:'Crear mi itinerario',
 fAte:'Elige hasta {n}', fUm:'Elige una opción', fOpc:'Opcional',
 q:{
  nome:['¿Qué nombre tendrá tu viaje?','Solo para que reconozcas el itinerario después. Puedes cambiarlo cuando quieras.','Ej.: Patagonia con los amigos'],
  tipos:['¿Qué tipo de viaje quieres hacer?','Elige hasta tres. El primero pasa a ser el tipo principal y cambia lo que el planificador pide después.'],
  intencao:['En una frase, ¿qué quieres vivir?','Ver ballenas, subir un volcán, fotografiar la aurora, descansar cerca de la naturaleza. Escríbelo a tu manera.','Ej.: ver el amanecer en la cima de un volcán'],
  quem:['¿Con quién vas?','Esto cambia el equipo, los documentos y el presupuesto.'],
  pessoas:['¿Cuántas personas van, contándote a ti?',''],
  exp:['¿Qué experiencia tiene el grupo en viajes de aventura?','Lo usamos para no sugerir lugares demasiado difíciles.'],
  ritmo:['¿A qué ritmo prefieren viajar?',''],
  regiao:['¿En qué parte del mundo?','Si todavía no lo sabes, elige Me da igual.'],
  interesses:['¿Qué es lo que más quieres ver o hacer?','Elige hasta cuatro. Son las capas del Mapa de la aventura.'],
  quando:['¿Cuándo quieres salir?','El mes ayuda a sugerir lugares en su mejor época.'],
  duracao:['¿Cuánto tiempo va a durar?','Basta con una idea aproximada.'],
  lugares:['Estos lugares encajan con tus respuestas','Marca los que quieres en el itinerario. Después, en el mapa, puedes quitarlos o agregar otros.'],
  drone:['¿Vas a llevar dron?','Los drones necesitan permiso en muchos países y están prohibidos en varios parques.'],
  fim:['Todo listo','Revisa el resumen. Al crearlo, el itinerario se abre en el planificador, ya con los lugares en el mapa.']
 },
 quemO:[['solo','Solo'],['dupla','En pareja'],['grupo','En grupo'],['familia','En familia'],['equipe','Equipo de producción']],
 expO:[['iniciante','Principiante','Primer viaje de aventura'],['intermediario','Intermedia','Ya hice senderos y viajes de aventura'],['experiente','Con experiencia','Lo hago a menudo, incluso en lugares remotos'],['expert','Mucha experiencia','Altitud, hielo, expediciones largas']],
 ritmoO:[['tranquilo','Tranquilo','Con tiempo de sobra en cada lugar'],['moderado','Moderado','Equilibrio entre ver y descansar'],['intenso','Intenso','Aprovechar al máximo cada día']],
 regO:[['BR','Brasil'],['SA','América del Sur'],['NA','América del Norte y Central'],['EU','Europa'],['AF','África'],['AS','Asia'],['OC','Oceanía'],['POL','Regiones polares'],['*','Me da igual']],
 durO:[['1','Un día'],['3','Un fin de semana'],['7','Una semana'],['14','Dos semanas'],['21','Tres semanas o más']],
 tipoO:[['expedicao','Expedición'],['aventura','Aventura'],['esportiva','Deportiva'],['contemplacao','Contemplación'],['cultural','Cultural'],['fotografica','Fotográfica'],['cinema','Cinematográfica'],['ciencia','Ciencia y voluntariado'],['passeio','Paseo de un día'],['familia','En familia']],
 meses:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'], mesQ:'Mes', anoQ:'Año', naoSei:'Todavía no lo sé',
 sim:'Sí', nao:'No',
 dif:['Fácil','Fácil','Moderado','Exigente','Muy exigente','Extremo'], melhor:'Mejor época', boa:'Buena época', nenhum:'Ninguno por ahora, prefiero elegir en el mapa', semSug:'No encontramos lugares con todas esas elecciones. Mostramos los más cercanos a lo que pediste.',
 rNome:'Nombre', rTipo:'Tipo', rQuem:'Quién va', rQuando:'Cuándo', rDur:'Duración', rOnde:'Dónde', rLug:'Lugares', rPess:'personas', semLug:'Todavía ningún lugar',
 nomePad:'Mi itinerario', pronto:'Tu itinerario está listo', prontoT:'Creamos el itinerario con {n} lugares. Ahora revisa cada etapa a la izquierda, empezando por el mapa. ¿Quieres ver cómo usar el planificador?',
 prontoT0:'Creamos el itinerario. Ahora elige los lugares en el mapa y revisa cada etapa a la izquierda. ¿Quieres ver cómo usar el planificador?',
 verTut:'Ver cómo usarlo', depois:'Ahora no', erroLS:'No fue posible guardar el itinerario en este navegador. Verifica que permita guardar datos de sitios.'
},
fr:{
 ajuda:'Comment préparer un itinéraire', fechar:'Fermer', nunca:'Ne plus afficher ce tutoriel', passo:'Étape {n} sur {t}',
 ir:'Commencer', pular:'Passer le tutoriel', prox:'Suivant', ant:'Précédent', fimb:'Compris',
 k:'Itinéraires WAS',
 ti:'Comment préparer votre itinéraire', tx:'En quelques étapes, découvrez les façons de commencer un itinéraire et comment l’outil aide à préparer chaque partie du voyage.',
 sH:[['Mode facile','Répondez à quelques questions, une à la fois, et la WAS prépare un premier itinéraire avec des lieux de la Carte de l’aventure. Ensuite, vous modifiez ce que vous voulez.'],
     ['Partir de zéro','Pour qui sait déjà ce qu’il veut. Donnez un nom, choisissez le type de voyage et ajoutez les lieux sur la carte.'],
     ['Partir d’un modèle','Six itinéraires prêts, avec lieux, jours, trajet et saison. Choisissez-en un et changez ce que vous voulez.'],
     ['Sur les traces d’un explorateur','Choisissez une route historique, comme celle de Magellan ou d’Amundsen, et la WAS propose des lieux à visiter en chemin.'],
     ['Partir de la carte','Ouvre l’outil directement sur la carte, avec les lieux de la Carte de l’aventure par couches, sommets, plongée, volcans, faune et plus encore.'],
     ['Mes itinéraires','Tout ce que vous préparez est gardé ici, dans ce navigateur seulement. Cliquez sur Ouvrir pour reprendre où vous en étiez.']],
 ftiH:'Prêt à commencer', ftxH:'En cas de doute, commencez par le mode facile. Dans l’outil, le bouton d’aide dans le coin de l’écran montre comment utiliser chaque partie.',
 tiB:'Comment utiliser l’outil', txB:'L’outil découpe la préparation en étapes. Voici où se trouve chaque chose.',
 sB:[['Les étapes','À gauche se trouvent les 13 étapes, de l’idée jusqu’à la relecture et au partage. Suivez-les dans l’ordre ou allez directement à n’importe laquelle. La pastille montre ce qui est déjà prêt.'],
     ['L’étape ouverte','Remplissez ici l’étape choisie. À la fin de chacune, les boutons mènent à l’étape précédente et à la suivante.'],
     ['Le résumé','À côté se trouvent le résumé de l’itinéraire, la petite carte et les alertes. Cliquez sur une alerte pour aller directement à l’étape qui demande de l’attention.'],
     ['Lieux et trajet','Sur la carte, cliquez sur un point puis sur Ajouter à l’itinéraire, ou cherchez par le nom. Les couches du haut choisissent ce qui apparaît sur la carte.'],
     ['Ordre, jours et transport','Sous la carte se trouve votre trajet. Changez l’ordre avec les flèches, réglez les jours dans chaque lieu et choisissez comment aller d’un lieu à l’autre.'],
     ['Enregistré tout seul','Chaque modification est gardée dans ce navigateur, sans compte et sans bouton d’enregistrement.'],
     ['Relire et partager','La dernière étape réunit tout dans un dossier à imprimer ou à enregistrer en PDF, à télécharger pour le GPS ou l’agenda, avec un lien à copier pour d’autres personnes.'],
     ['Mes itinéraires','Ce bouton revient à la liste de vos itinéraires et aux autres façons de commencer.']],
 ftiB:'Bon voyage', ftxB:'Le bouton d’aide reste toujours dans le coin de l’écran. Touchez-le quand vous voulez revoir ces explications.',
 fBanK:'Nouveau', fBanT:'Mode facile', fBanP:'Vous ne savez pas par où commencer. Répondez à quelques questions, une à la fois, et la WAS prépare un premier itinéraire que vous pourrez ajuster.',
 fBanB:'Commencer en mode facile', fBanTut:'Comment ça marche',
 fK:'Mode facile', fQ:'Question {n} sur {t}', fAnt:'Retour', fProx:'Continuer', fPular:'Passer cette question', fSair:'Quitter le mode facile', fCriar:'Créer mon itinéraire',
 fAte:'Choisissez jusqu’à {n}', fUm:'Choisissez une option', fOpc:'Facultatif',
 q:{
  nome:['Le nom de votre voyage','Simplement pour reconnaître l’itinéraire plus tard. Vous pourrez le changer quand vous voudrez.','Par exemple, Patagonie entre amis'],
  tipos:['Le type de voyage que vous voulez faire','Choisissez-en jusqu’à trois. Le premier devient le type principal et change ce que l’outil demande ensuite.'],
  intencao:['En une phrase, ce que vous voulez vivre','Voir les baleines, gravir un volcan, photographier l’aurore, se reposer près de la nature. Écrivez-le à votre façon.','Par exemple, voir le lever du soleil au sommet d’un volcan'],
  quem:['Avec qui vous partez','Cela change l’équipement, les documents et le budget.'],
  pessoas:['Le nombre de personnes, vous compris',''],
  exp:['L’expérience du groupe en voyages d’aventure','Nous l’utilisons pour ne pas proposer des lieux trop difficiles.'],
  ritmo:['Le rythme que vous préférez',''],
  regiao:['La partie du monde','Si vous ne savez pas encore, choisissez Peu importe.'],
  interesses:['Ce que vous voulez le plus voir ou faire','Choisissez-en jusqu’à quatre. Ce sont les couches de la Carte de l’aventure.'],
  quando:['Quand vous voulez partir','Le mois aide à proposer des lieux à leur meilleure saison.'],
  duracao:['La durée du voyage','Une idée approximative suffit.'],
  lugares:['Ces lieux correspondent à vos réponses','Cochez ceux que vous voulez dans l’itinéraire. Ensuite, sur la carte, vous pourrez les retirer ou en ajouter d’autres.'],
  drone:['Vous emportez un drone','Les drones demandent une autorisation dans beaucoup de pays et sont interdits dans plusieurs parcs.'],
  fim:['Tout est prêt','Vérifiez le résumé. Une fois créé, l’itinéraire s’ouvre dans l’outil, avec les lieux déjà sur la carte.']
 },
 quemO:[['solo','Seul'],['dupla','À deux'],['grupo','En groupe'],['familia','En famille'],['equipe','Équipe de tournage']],
 expO:[['iniciante','Débutant','Premier voyage d’aventure'],['intermediario','Intermédiaire','J’ai déjà fait des randonnées et des voyages d’aventure'],['experiente','Expérimenté','J’en fais souvent, y compris dans des lieux isolés'],['expert','Très expérimenté','Altitude, glace, longues expéditions']],
 ritmoO:[['tranquilo','Tranquille','Beaucoup de temps dans chaque lieu'],['moderado','Modéré','Un équilibre entre visites et repos'],['intenso','Intense','Profiter au maximum de chaque jour']],
 regO:[['BR','Brésil'],['SA','Amérique du Sud'],['NA','Amérique du Nord et centrale'],['EU','Europe'],['AF','Afrique'],['AS','Asie'],['OC','Océanie'],['POL','Régions polaires'],['*','Peu importe']],
 durO:[['1','Une journée'],['3','Un week-end'],['7','Une semaine'],['14','Deux semaines'],['21','Trois semaines ou plus']],
 tipoO:[['expedicao','Expédition'],['aventura','Aventure'],['esportiva','Sportif'],['contemplacao','Contemplation'],['cultural','Culturel'],['fotografica','Photographique'],['cinema','Cinématographique'],['ciencia','Science et bénévolat'],['passeio','Sortie d’une journée'],['familia','En famille']],
 meses:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'], mesQ:'Mois', anoQ:'Année', naoSei:'Je ne sais pas encore',
 sim:'Oui', nao:'Non',
 dif:['Facile','Facile','Modéré','Exigeant','Très exigeant','Extrême'], melhor:'Meilleure saison', boa:'Bonne saison', nenhum:'Aucun pour l’instant, je préfère choisir sur la carte', semSug:'Aucun lieu ne correspond à tous ces choix. Voici les plus proches de votre demande.',
 rNome:'Nom', rTipo:'Type', rQuem:'Qui part', rQuando:'Quand', rDur:'Durée', rOnde:'Où', rLug:'Lieux', rPess:'personnes', semLug:'Aucun lieu pour l’instant',
 nomePad:'Mon itinéraire', pronto:'Votre itinéraire est prêt', prontoT:'Nous avons créé l’itinéraire avec {n} lieux. Relisez maintenant chaque étape à gauche, en commençant par la carte.',
 prontoT0:'Nous avons créé l’itinéraire. Choisissez maintenant les lieux sur la carte et relisez chaque étape à gauche.',
 verTut:'Voir comment l’utiliser', depois:'Pas maintenant', erroLS:'Impossible d’enregistrer l’itinéraire dans ce navigateur. Vérifiez qu’il autorise les sites à garder des données.'
}}[L];
/* frases que em pt e en terminam com pergunta ganham o ponto de interrogação aqui (o fr fica sem) */
const PQ=(L==='pt'||L==='en')?'?':'';
const LAY_FR={CU:'Grands sommets',BA:'Baleines',ME:'Plongée',TK:'Treks',P:'Pôles',L:'Grands sentiers',X:'Traversées',B2:'Vélo',O:'Tout-terrain',E2:'Expéditions',VU:'Volcans',FA:'Observation de la faune',AT:'Activités d’aventure',NF:'Épaves',PQ:'Parcs (sélection WAS)'};
const layNome=l=>L==='fr'&&LAY_FR[l.k]?LAY_FR[l.k]:l.nome;
const LAY={}; D.layers.forEach(l=>LAY[l.k]=l);

/* ---------------- estilo (mesmo visual do tutorial do Mapa da aventura) ---------------- */
const st=document.createElement('style');st.textContent=
'.was-tut{position:fixed;z-index:2147483000;inset:0;pointer-events:none;font-family:Montserrat,system-ui,-apple-system,"Segoe UI",sans-serif}'+
'.was-tut svg.v{position:absolute;inset:0;width:100%;height:100%;pointer-events:auto}'+
'.was-tut .vu{fill:rgba(3,6,10,.62);fill-rule:evenodd}'+
'.was-tut .anel{fill:none;stroke:#fff;stroke-width:2}.was-tut .anel2{fill:none;stroke:#b90000;stroke-width:6;opacity:.55}'+
'.was-tut .elastico{fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round;filter:drop-shadow(0 1px 3px rgba(0,0,0,.8))}.was-tut .ponta{fill:#b90000;stroke:#fff;stroke-width:2.5}.was-tut .base{fill:#fff}'+
'.was-tut .cx{position:absolute;pointer-events:auto;box-sizing:border-box;display:flex;flex-direction:column;background:rgba(11,17,25,.96);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);color:#e6e6e6;border:1px solid rgba(255,255,255,.14);border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.4);transition:left .45s cubic-bezier(.2,.8,.2,1),top .45s cubic-bezier(.2,.8,.2,1);overflow:hidden}'+
'.was-tut .cx:focus{outline:none}'+
'.was-tut .corpo{flex:1 1 auto;overflow:auto;padding:16px 46px 8px 18px;display:flex;flex-direction:column;gap:8px;min-height:0}'+
'.was-tut .k{margin:0;font-weight:700;font-size:10.5px;line-height:1.2;letter-spacing:.12em;text-transform:uppercase;color:#ff4d4d;display:flex;align-items:center;gap:8px}.was-tut .k:before{content:"";width:7px;height:7px;background:#b90000;display:inline-block}'+
'.was-tut h2{margin:0;font:800 clamp(17px,1.4vw,21px)/1.2 Montserrat,system-ui,sans-serif;color:#fff;letter-spacing:-.01em}'+
'.was-tut p.t{margin:0;font:400 14px/1.55 Lato,"Open Sans",system-ui,sans-serif;color:#d7dde3;max-width:62ch}'+
'.was-tut ol.lp{list-style:none;margin:6px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}'+
'.was-tut ol.lp li{display:flex;gap:8px;align-items:center;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:7px 9px;font-weight:600;font-size:12.5px;line-height:1.3;color:#fff}'+
'.was-tut ol.lp b{flex:none;width:22px;height:22px;border-radius:50%;background:#b90000;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:11px}'+
'.was-tut .pe{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:6px 10px 8px 16px;border-top:1px solid rgba(255,255,255,.1);background:rgba(0,0,0,.25)}'+
'.was-tut .pe label{display:flex;align-items:center;gap:6px;font-weight:500;font-size:11.5px;line-height:1.3;color:#9aa3ad;cursor:pointer;margin-right:auto;min-height:30px}'+
'.was-tut .pe input{width:15px;height:15px;margin:0;accent-color:#b90000;flex:none}'+
'.was-tut .pe .n{font-weight:600;font-size:11px;color:#9aa3ad;font-variant-numeric:tabular-nums;white-space:nowrap}'+
'.was-tut .bts{display:flex;gap:8px;margin-left:auto}'+
'.was-tut button.b{all:unset;box-sizing:border-box;min-height:36px;padding:0 14px;border-radius:5px;font-weight:700;font-size:13px;line-height:36px;cursor:pointer;white-space:nowrap;text-align:center}'+
'.was-tut button.b.pri{background:#b90000;color:#fff}.was-tut button.b.pri:hover{background:#d40000}'+
'.was-tut button.b.sec{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.16)}.was-tut button.b.sec:hover{background:rgba(255,255,255,.16)}'+
'.was-tut button.b.pular{background:none;border:0;color:#8d96a0;font-weight:500;font-size:11.5px;padding:0 4px;text-decoration:underline;text-underline-offset:3px}.was-tut button.b.pular:hover{color:#fff}'+
'.was-tut button.b:focus-visible,.was-tut .x:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
'.was-tut .x{all:unset;position:absolute;top:6px;right:6px;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;font-size:22px;line-height:1;background:rgba(255,255,255,.06)}.was-tut .x:hover{background:rgba(255,255,255,.16)}'+
'.was-tut .barra{height:3px;background:rgba(255,255,255,.08);flex:none}.was-tut .barra i{display:block;height:100%;background:#b90000;transition:width .45s ease}'+
'@media (prefers-reduced-motion:reduce){.was-tut .cx{transition:none}}'+
/* botão de ajuda */
'.wrt-ajuda{all:unset;box-sizing:border-box;position:fixed;z-index:2000;left:16px;bottom:16px;min-width:44px;height:44px;padding:0 16px 0 6px;border-radius:22px;background:rgba(5,8,12,.88);border:1px solid rgba(255,255,255,.22);color:#fff;display:inline-flex;align-items:center;gap:9px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.45);white-space:nowrap}'+
'.wrt-ajuda .ic{flex:none;width:30px;height:30px;border-radius:50%;background:#b90000;display:inline-flex;align-items:center;justify-content:center;font:700 17px/1 Montserrat,system-ui,sans-serif}'+
'.wrt-ajuda .tx{font:600 13px/1 Montserrat,system-ui,sans-serif}'+
'.wrt-ajuda:hover,.wrt-ajuda:focus-visible{background:#b90000;outline:none}'+
'@media (max-width:699px){.wrt-ajuda{padding:0;width:44px;justify-content:center}.wrt-ajuda .tx{display:none}}'+
'@media print{.wrt-ajuda,.was-tut,.wrt-f{display:none!important}}'+
/* faixa do modo fácil na página inicial */
'#wasrot .wrt-ban{margin:36px 0 0;display:flex;align-items:center;gap:22px;flex-wrap:wrap;background:linear-gradient(90deg,rgba(185,0,0,.16),rgba(17,22,29,1) 60%);border:1px solid #5a2020;padding:22px 24px}'+
'#wasrot .wrt-ban .tx{flex:1 1 380px;min-width:0}#wasrot .wrt-ban h3{margin:4px 0 6px;font-size:22px}#wasrot .wrt-ban p{margin:0;color:#c9ced4;font-size:15.5px;max-width:70ch}'+
'#wasrot .wrt-ban .kick{color:#ff6b6b}#wasrot .wrt-ban .bt{display:flex;gap:10px;flex-wrap:wrap}'+
'#wasrot .wrt-ban+.portas{margin-top:16px}'+
/* cartões do modo fácil */
'.wrt-f{position:fixed;inset:0;z-index:2147482000;background:rgba(3,6,10,.78);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Lato,system-ui,sans-serif}'+
'.wrt-f .cx{position:relative;width:min(620px,100%);max-height:calc(100dvh - 32px);display:flex;flex-direction:column;background:#0f141b;border:1px solid rgba(255,255,255,.14);border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.6);overflow:hidden;color:#e6e6e6}'+
'.wrt-f .barra{height:4px;background:rgba(255,255,255,.08);flex:none}.wrt-f .barra i{display:block;height:100%;background:#b90000;transition:width .35s ease}'+
'.wrt-f .corpo{flex:1 1 auto;overflow:auto;padding:22px 26px 14px;display:flex;flex-direction:column;gap:10px}'+
'.wrt-f .k{margin:0;font:700 11px/1.2 Montserrat,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ff4d4d;display:flex;align-items:center;gap:8px}.wrt-f .k:before{content:"";width:8px;height:8px;background:#b90000}'+
'.wrt-f .k{padding-right:44px}.wrt-f .k span{margin-left:auto;color:#9aa3ad;letter-spacing:.06em}'+
'.wrt-f h2{margin:0;padding-right:30px;font:800 clamp(20px,2.4vw,26px)/1.2 Montserrat,system-ui,sans-serif;color:#fff}'+
'.wrt-f p.t{margin:0;color:#b8c0c8;font-size:15px;line-height:1.5}'+
'.wrt-f .dica{font:600 12px/1.2 Montserrat,system-ui,sans-serif;color:#9aa3ad;letter-spacing:.04em;text-transform:uppercase;margin-top:4px}'+
'.wrt-f input[type=text],.wrt-f input[type=number],.wrt-f textarea,.wrt-f select{box-sizing:border-box;width:100%;background:#0a0d12;border:1px solid #2f3946;border-radius:6px;padding:12px 14px;color:#fff;font:400 17px/1.4 Lato,system-ui,sans-serif;min-height:50px}'+
'.wrt-f textarea{min-height:96px;resize:vertical}.wrt-f input:focus,.wrt-f textarea:focus,.wrt-f select:focus{border-color:#64aaff;outline:none}'+
'.wrt-f .ops{display:grid;gap:8px;margin-top:4px}.wrt-f .ops.duas{grid-template-columns:repeat(2,minmax(0,1fr))}'+
'@media (max-width:520px){.wrt-f .ops.duas{grid-template-columns:1fr}}'+
'.wrt-f .op{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;min-height:50px;padding:10px 14px;border:1px solid #2f3946;border-radius:8px;background:#0c1117;cursor:pointer;color:#e6e6e6;font:600 15px/1.3 Montserrat,system-ui,sans-serif}'+
'.wrt-f .op:hover{border-color:#5b6674;background:#121922}.wrt-f .op:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
'.wrt-f .op .m{flex:none;width:20px;height:20px;border:2px solid #5b6674;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center}'+
'.wrt-f .op.multi .m{border-radius:4px}'+
'.wrt-f .op[aria-checked=true],.wrt-f .op[aria-pressed=true]{border-color:#b90000;background:rgba(185,0,0,.14);color:#fff}'+
'.wrt-f .op[aria-checked=true] .m,.wrt-f .op[aria-pressed=true] .m{border-color:#b90000;background:#b90000}'+
'.wrt-f .op[aria-checked=true] .m:after,.wrt-f .op[aria-pressed=true] .m:after{content:"";width:8px;height:8px;background:#fff;border-radius:50%}'+
'.wrt-f .op.multi[aria-pressed=true] .m:after{width:5px;height:10px;background:none;border:solid #fff;border-width:0 2.5px 2.5px 0;border-radius:0;transform:rotate(45deg) translate(-1px,-1px)}'+
'.wrt-f .op .tx{display:flex;flex-direction:column;gap:2px;min-width:0}.wrt-f .op small{font:400 13px/1.35 Lato,system-ui,sans-serif;color:#9aa3ad}'+
'.wrt-f .op .bol{flex:none;width:10px;height:10px;border-radius:50%}'+
'.wrt-f .op.lug{align-items:flex-start}.wrt-f .op.lug .ft{flex:none;width:64px;height:48px;border-radius:4px;background:#1b222b center/cover}'+
'.wrt-f .op.lug .m{margin-top:2px}'+
'.wrt-f .op .ord{margin-left:auto;flex:none;font:700 10px/1 Montserrat,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;background:rgba(0,0,0,.35);padding:3px 6px;border-radius:3px;color:#fff}'+
'.wrt-f .dois{display:grid;grid-template-columns:2fr 1fr;gap:10px}'+
'.wrt-f .lbl{display:flex;flex-direction:column;gap:6px;font:600 13px/1.2 Montserrat,system-ui,sans-serif;color:#9aa3ad}'+
'.wrt-f .aviso{font-size:14px;color:#f2b84b;border-left:3px solid #f2b84b;padding:6px 10px;background:rgba(242,184,75,.07)}'+
'.wrt-f .res{width:100%;border-collapse:collapse;font-size:15px}.wrt-f .res td{padding:8px 6px;border-bottom:1px solid #1d242e;vertical-align:top}.wrt-f .res td:first-child{color:#9aa3ad;font:600 12px/1.6 Montserrat,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;width:34%}'+
'.wrt-f .pe{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:12px 18px 14px 26px;border-top:1px solid rgba(255,255,255,.1);background:rgba(0,0,0,.25)}'+
'.wrt-f .pe .pul{all:unset;cursor:pointer;color:#8d96a0;font:500 13px/1 Lato,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;margin-right:auto;min-height:36px;display:inline-flex;align-items:center}.wrt-f .pe .pul:hover{color:#fff}'+
'.wrt-f .pe .esp{margin-right:auto}'+
'.wrt-f .b,.wrt-ban .b{all:unset;box-sizing:border-box;min-height:46px;padding:0 20px;border-radius:6px;font:700 15px/46px Montserrat,system-ui,sans-serif;cursor:pointer;white-space:nowrap;text-align:center}'+
'.wrt-f .b.pri,.wrt-ban .b.pri{background:#b90000;color:#fff}.wrt-f .b.pri:hover,.wrt-ban .b.pri:hover{background:#d40000}'+
'.wrt-f .b.sec,.wrt-ban .b.sec{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.18)}.wrt-f .b.sec:hover,.wrt-ban .b.sec:hover{background:rgba(255,255,255,.16)}'+
'.wrt-f .b[disabled]{opacity:.45;cursor:not-allowed}'+
'.wrt-f .b:focus-visible,.wrt-ban .b:focus-visible,.wrt-f .x:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
'.wrt-f .x{all:unset;position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;font-size:24px;line-height:1;background:rgba(255,255,255,.06);z-index:2}.wrt-f .x:hover{background:rgba(255,255,255,.16)}'+
'@media (max-width:520px){.wrt-f{padding:0;align-items:stretch}.wrt-f .cx{border-radius:0;max-height:100dvh;height:100dvh}.wrt-f .corpo{padding:18px 18px 12px}.wrt-f .pe{padding:10px 14px 14px}.wrt-f .pe .b{flex:1}.wrt-f .dois{grid-template-columns:1fr}}';
document.head.appendChild(st);

/* =========================================================
   TUTORIAL (destaque no elemento + cartão, como no mapa)
   ========================================================= */
const NS='http://www.w3.org/2000/svg';
const mk=(t,c)=>{const e=document.createElementNS(NS,t);if(c)e.setAttribute('class',c);return e};
function noApp(){ return !!$('#wasrot .app'); }
function irPasso(p){ const b=$('#wasrot .passo[data-p="'+p+'"]'); if(b && !b.classList.contains('on')){ b.click(); return espera(500);} return espera(0); }
const PASSOS_H=[
 {alvo:()=>$('#wasrot .wrt-ban')},
 {alvo:()=>$('#wasrot .porta[data-act="zero"]')},
 {alvo:()=>$('#wasrot .porta[data-sec="sec-mod"]')},
 {alvo:()=>$('#wasrot .porta[data-sec="sec-rot"]')},
 {alvo:()=>$('#wasrot .porta[data-act="zero-mapa"]')},
 {alvo:()=>$('#wasrot .meus'), so:()=>!!$('#wasrot .meus')}
];
const PASSOS_B=[
 {alvo:()=>$('#wasrot .nav')},
 {alvo:()=>$('#wasrot .main .cab-passo')||$('#wasrot .main')},
 {alvo:()=>$('#wasrot .lado')},
 {alvo:()=>$('#wasrot .mapa-wrap'),antes:()=>irPasso('mapa')},
 {alvo:()=>$('#wasrot #paradas'),antes:()=>irPasso('mapa')},
 {alvo:()=>$('#wasrot #salvo')},
 {alvo:()=>$('#wasrot .passo[data-p="revisar"]')},
 {alvo:()=>$('#wasrot .tbtn[data-act="home"]')}
];
let tut=null;
function tutorial(modo){
  if(tut) fecharTut();
  const B=modo==='b';
  let P=(B?PASSOS_B:PASSOS_H).map((p,k)=>Object.assign({tx:(B?TX.sB:TX.sH)[k]},p)).filter(p=>!p.so||p.so());
  const S={B,P,i:-1,fim:false,alvo:null,raf:0,ocupado:false,voltar:B&&noApp()?($('#wasrot .passo.on')||{}).dataset:null};
  const raiz=document.createElement('div');raiz.className='was-tut';
  const svg=mk('svg','v'),vu=mk('path','vu'),an2=mk('rect','anel2'),an=mk('rect','anel'),el=mk('path','elastico'),bs=mk('circle','base'),pt=mk('circle','ponta');
  bs.setAttribute('r','4');pt.setAttribute('r','7');svg.append(vu,an2,an,el,bs,pt);
  const cx=document.createElement('div');cx.className='cx';cx.setAttribute('role','dialog');cx.setAttribute('aria-modal','true');cx.tabIndex=-1;
  raiz.append(svg,cx);document.body.appendChild(raiz);
  svg.addEventListener('click',e=>e.stopPropagation());
  Object.assign(S,{raiz,svg,vu,an,an2,el,bs,pt,cx});tut=S;
  const tecla=e=>{if(!tut)return;if(e.key==='Escape'){e.preventDefault();fecharTut()}else if(e.key==='ArrowRight'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();ir(S.i+1)}else if(e.key==='ArrowLeft'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();ir(S.i-1)}};
  const rep=()=>posicionar(false);
  S.off=()=>{document.removeEventListener('keydown',tecla,true);removeEventListener('resize',rep);removeEventListener('scroll',rep,true)};
  document.addEventListener('keydown',tecla,true);addEventListener('resize',rep);addEventListener('scroll',rep,true);
  const T=P.length;
  function html(){
    let nunca=false;try{nunca=localStorage.getItem(CH_TUT)==='nunca'}catch(e){}
    const pe=(ant,prox,n,pular)=>'<div class="barra"><i style="width:'+(n==null?(S.fim?100:0):Math.round((n+1)/T*100))+'%"></i></div><div class="pe">'+(B?'<span class="esp"></span>':'<label><input type="checkbox" class="nunca"'+(nunca?' checked':'')+'> '+esc(TX.nunca)+'</label>')+
      (n!=null?'<span class="n">'+esc(TX.passo.replace('{n}',n+1).replace('{t}',T))+'</span>':'')+'<span class="bts">'+(ant?'<button type="button" class="b '+(pular?'pular':'sec')+' ant">'+esc(ant)+'</button>':'')+'<button type="button" class="b pri prox">'+esc(prox)+'</button></span></div>';
    const xb='<button type="button" class="x" aria-label="'+esc(TX.fechar)+'">×</button>';
    if(S.i<0&&!S.fim) return xb+'<div class="corpo"><p class="k">'+esc(TX.k)+'</p><h2 id="wrt-tut-h">'+esc(B?TX.tiB:TX.ti)+'</h2><p class="t">'+esc(B?TX.txB:TX.tx)+'</p><ol class="lp">'+P.map((s,k)=>'<li><b>'+(k+1)+'</b>'+esc(s.tx[0])+'</li>').join('')+'</ol></div>'+pe(TX.pular,TX.ir,null,true);
    if(S.fim) return xb+'<div class="corpo"><p class="k">'+esc(TX.k)+'</p><h2 id="wrt-tut-h">'+esc(B?TX.ftiB:TX.ftiH)+'</h2><p class="t">'+esc(B?TX.ftxB:TX.ftxH)+'</p></div>'+pe(TX.ant,TX.fimb,null);
    const s=P[S.i].tx;return xb+'<div class="corpo"><p class="k">'+esc(TX.k)+'</p><h2 id="wrt-tut-h">'+esc(s[0])+'</h2><p class="t">'+esc(s[1])+'</p></div>'+pe(TX.ant,TX.prox,S.i);
  }
  function ligar(){cx.setAttribute('aria-labelledby','wrt-tut-h');
    cx.querySelector('.x').onclick=fecharTut;
    const ck=cx.querySelector('.nunca');if(ck)ck.onchange=()=>{try{ck.checked?localStorage.setItem(CH_TUT,'nunca'):localStorage.removeItem(CH_TUT)}catch(e){}};
    const a=cx.querySelector('.ant');if(a)a.onclick=()=>{if(S.i<0&&!S.fim)fecharTut();else ir(S.fim?T-1:S.i-1)};
    cx.querySelector('.prox').onclick=()=>{if(S.fim)fecharTut();else ir(S.i+1)};
    setTimeout(()=>{const b=cx.querySelector('.prox');b&&b.focus({preventScroll:true})},60)}
  async function ir(k){if(S.ocupado)return;S.ocupado=true;try{
    if(k<-1)k=-1;
    if(k>=T){S.fim=true;S.i=T;S.alvo=null;render();return}
    S.fim=false;S.i=k;S.alvo=null;
    if(S.i>=0){const p=P[S.i];if(p.antes)await p.antes();S.alvo=p.alvo();
      if(S.alvo){const r=S.alvo.getBoundingClientRect();const cel=innerWidth<700;const folga=cel?innerHeight*.42:90;
        if(r.top<folga||r.bottom>innerHeight-(cel?innerHeight*.08:40)||r.height>innerHeight){S.alvo.scrollIntoView({block:r.height>innerHeight*.6?'start':'center',behavior:'instant'});await espera(80);
          if(cel){const r2=S.alvo.getBoundingClientRect();const alvoTopo=Math.min(innerHeight*.5,Math.max(innerHeight*.08,innerHeight*.5-r2.height/2));window.scrollBy(0,r2.top-alvoTopo);await espera(60)}}
        const r3=S.alvo.getBoundingClientRect();if(!cel&&r3.width>innerWidth*.5&&r3.height<innerHeight*.45&&innerHeight-r3.bottom<340){window.scrollBy(0,Math.min(r3.top-90,r3.bottom-(innerHeight-340)));await espera(60)}}}
    render()}finally{S.ocupado=false}}
  function render(){cx.innerHTML=html();ligar();posicionar(true)}
  function posicionar(){
    const W=innerWidth,H=innerHeight,cel=W<700;let x,y,w,ar=null;
    if(S.alvo&&S.alvo.isConnected){const r=S.alvo.getBoundingClientRect();if(r.width||r.height)ar={left:Math.max(4,r.left-6),top:Math.max(4,r.top-6),right:Math.min(W-4,r.right+6),bottom:Math.min(H-4,r.bottom+6)}}
    const centro=S.i<0||S.fim||!ar;
    w=centro?Math.min(W-24,S.i<0?520:440):(cel?W-24:Math.min(360,Math.max(290,W*.26)));
    cx.style.width=w+'px';cx.style.maxHeight=(cel&&!centro?Math.round(H*.4):H-24)+'px';
    const h=cx.offsetHeight;
    if(centro){x=(W-w)/2;y=(H-h)/2}
    else if(cel){x=12;const cy=(ar.top+ar.bottom)/2;y=cy>H*.5?12:H-h-12}
    else{const m=Math.max(24,W*.04),aw=ar.right-ar.left;const cabeDir=W-ar.right-60-m>=w,cabeEsq=ar.left-60-m>=w;
      if(aw>W*.5||(!cabeDir&&!cabeEsq)){x=Math.max(m,Math.min(W-w-m,(ar.left+ar.right)/2-w/2));
        if(H-ar.bottom-40>=h)y=ar.bottom+40;else if(ar.top-40>=h)y=ar.top-40-h;else{y=Math.max(16,H-h-16);x=cabeDir?W-w-m:m}}
      else{const dir=cabeDir&&((ar.left+ar.right)/2<W/2||!cabeEsq);x=dir?Math.min(W-w-m,ar.right+60):Math.max(m,ar.left-60-w);
        const cy=(ar.top+ar.bottom)/2;y=Math.max(16,Math.min(H-h-16,cy-h/2))}}
    cx.style.left=Math.round(x)+'px';cx.style.top=Math.round(y)+'px';
    S.ar=ar&&!centro?ar:null;
    if(!S.raf)S.raf=requestAnimationFrame(desenha);S.ate=performance.now()+600}
  function desenha(){S.raf=0;if(tut!==S)return;
    const W=innerWidth,H=innerHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);
    let d='M0 0H'+W+'V'+H+'H0Z';const ar=S.ar;
    const vis=v=>[an,an2,el,bs,pt].forEach(e=>e.style.display=v?'':'none');
    if(ar){const rr=10,l=ar.left,t=ar.top,r=ar.right,b=ar.bottom;
      d+='M'+(l+rr)+' '+t+'H'+(r-rr)+'Q'+r+' '+t+' '+r+' '+(t+rr)+'V'+(b-rr)+'Q'+r+' '+b+' '+(r-rr)+' '+b+'H'+(l+rr)+'Q'+l+' '+b+' '+l+' '+(b-rr)+'V'+(t+rr)+'Q'+l+' '+t+' '+(l+rr)+' '+t+'Z';
      [an,an2].forEach(e=>{e.setAttribute('x',l);e.setAttribute('y',t);e.setAttribute('width',Math.max(0,r-l));e.setAttribute('height',Math.max(0,b-t));e.setAttribute('rx',rr)});
      const c=cx.getBoundingClientRect();
      // ponto de saída no cartão e de chegada no destaque
      let sx,sy,ex,ey;
      if(c.right<l){sx=c.right;sy=Math.max(c.top+20,Math.min(c.bottom-20,(t+b)/2));ex=l;ey=Math.max(t+8,Math.min(b-8,sy))}
      else if(c.left>r){sx=c.left;sy=Math.max(c.top+20,Math.min(c.bottom-20,(t+b)/2));ex=r;ey=Math.max(t+8,Math.min(b-8,sy))}
      else if(c.bottom<t){sy=c.bottom;sx=Math.max(c.left+20,Math.min(c.right-20,(l+r)/2));ey=t;ex=Math.max(l+8,Math.min(r-8,sx))}
      else if(c.top>b){sy=c.top;sx=Math.max(c.left+20,Math.min(c.right-20,(l+r)/2));ey=b;ex=Math.max(l+8,Math.min(r-8,sx))}
      if(sx!=null){const mx=(sx+ex)/2,my=(sy+ey)/2;const horiz=Math.abs(ex-sx)>Math.abs(ey-sy);
        el.setAttribute('d','M'+sx+' '+sy+(horiz?'C'+mx+' '+sy+' '+mx+' '+ey+' ':'C'+sx+' '+my+' '+ex+' '+my+' ')+ex+' '+ey);
        bs.setAttribute('cx',sx);bs.setAttribute('cy',sy);pt.setAttribute('cx',ex);pt.setAttribute('cy',ey);vis(true)}
      else{vis(false);[an,an2].forEach(e=>e.style.display='')}}
    else vis(false);
    vu.setAttribute('d',d);
    if(performance.now()<S.ate)S.raf=requestAnimationFrame(desenha)}
  S.posicionar=posicionar;
  if(B&&!noApp()){S.fim=false}
  render();
}
function fecharTut(){const S=tut;if(!S)return;tut=null;S.off();S.raiz.remove();
  if(S.B&&S.voltar&&S.voltar.p&&S.voltar.p!=='mapa'){const b=$('#wasrot .passo[data-p="'+S.voltar.p+'"]');b&&b.click()}
  const a=$('.wrt-ajuda');a&&a.focus({preventScroll:true})}

/* =========================================================
   MODO FÁCIL (cartões, uma pergunta de cada vez)
   ========================================================= */
function regiao(p){ const pa=p.pa||'',x=p.x,y=p.y;
  if(p.l==='P'||y<-60||y>75) return 'POL'; if(/Bra[sz]il|Brésil/.test(pa)) return 'BR';
  if(x<-30){ if(y>13) return 'NA'; return x>-95?'SA':'OC'; }
  if(y>35&&x<45) return 'EU';
  if(x>34.6&&y>29&&x<62) return 'AS'; if(x<52&&y>-36&&y<37) return 'AF'; if(x<62&&y<-10&&y>-36) return 'AF';
  if((x>110&&y<-10)||(x>150&&y<30)) return 'OC'; return 'AS'; }
const DIFMAX={iniciante:2,intermediario:3,experiente:4,expert:5};
const NLUG={1:1,3:2,7:3,14:5,21:7};
function km(a,b){const R=Math.PI/180,dLat=(b.y-a.y)*R,dLon=(b.x-a.x)*R;const s=Math.sin(dLat/2)**2+Math.cos(a.y*R)*Math.cos(b.y*R)*Math.sin(dLon/2)**2;return 6371*2*Math.atan2(Math.sqrt(s),Math.sqrt(1-s))}
function sugestoes(R){
  const mes=R.mes?+R.mes:0, cap=DIFMAX[R.exp]||3, lays=R.interesses||[], reg=R.regiao&&R.regiao!=='*'?R.regiao:null;
  const nota=p=>(mes&&(p.me||[]).includes(mes)?3:0)+(lays.includes(p.l)?2:0)+(p.ft?1:0)+((p.d||1)<=cap?0:-9)+(R.duracao==='1'&&(p.d||1)>2?-3:0);
  const filtra=(usaReg,usaLay)=>D.pts.filter(p=>(p.d||1)<=cap&&(!usaReg||!reg||regiao(p)===reg)&&(!usaLay||!lays.length||lays.includes(p.l)));
  let lista=filtra(true,true),aviso=false;
  if(lista.length<3){aviso=true;lista=filtra(true,false);if(lista.length<3)lista=filtra(false,true);if(lista.length<3)lista=filtra(false,false)}
  const vistos=new Set();
  lista=lista.map(p=>({p,n:nota(p)})).sort((a,b)=>b.n-a.n||((a.p.d||1)-(b.p.d||1))).map(o=>o.p).filter(p=>{const k=p.l+'|'+(p.k||p.n);if(vistos.has(k))return false;vistos.add(k);return true}).slice(0,12);
  return {lista,aviso};
}
const ref=p=>p.l+'|'+(p.k||p.n);
const PTX={};D.pts.forEach(p=>PTX[ref(p)]=p);
let F=null;
function perguntas(R){
  const Q=['nome','tipos','intencao','quem'];
  if(['grupo','familia','equipe'].includes(R.quem)) Q.push('pessoas');
  Q.push('exp','ritmo','regiao','interesses','quando','duracao','lugares');
  if((R.tipos||[]).some(t=>t==='fotografica'||t==='cinema')) Q.push('drone');
  Q.push('fim');return Q;
}
function carregarResp(){try{return JSON.parse(sessionStorage.getItem(CH_RESP))||null}catch(e){return null}}
function guardarResp(){try{sessionStorage.setItem(CH_RESP,JSON.stringify(F.R))}catch(e){}}
function facil(){
  if(F) return; if(tut) fecharTut();
  const R=carregarResp()||{};
  const raiz=document.createElement('div');raiz.className='wrt-f';
  raiz.innerHTML='<div class="cx" role="dialog" aria-modal="true" aria-labelledby="wrt-f-h"><button type="button" class="x" aria-label="'+esc(TX.fSair)+'">×</button><div class="barra"><i></i></div><div class="corpo"></div><div class="pe"></div></div>';
  document.body.appendChild(raiz);document.documentElement.style.overflow='hidden';
  F={R,i:0,raiz,foco:document.activeElement};
  raiz.querySelector('.x').onclick=sairFacil;
  raiz.addEventListener('click',e=>{if(e.target===raiz)sairFacil()});
  F.tecla=e=>{if(e.key==='Escape'){e.preventDefault();sairFacil()}};document.addEventListener('keydown',F.tecla,true);
  if(R._i!=null){F.i=Math.min(R._i,perguntas(R).length-1)}
  cartao();
}
function sairFacil(){if(!F)return;F.R._i=F.i;guardarResp();document.removeEventListener('keydown',F.tecla,true);F.raiz.remove();document.documentElement.style.overflow='';const f=F.foco;F=null;f&&f.focus&&f.focus({preventScroll:true})}
function opBtn(tipo,v,on,rot,sub,extra){return '<button type="button" class="op'+(tipo==='multi'?' multi':'')+(extra&&extra.cls?' '+extra.cls:'')+'" data-v="'+esc(v)+'" '+(tipo==='multi'?'aria-pressed':'role="radio" aria-checked')+'="'+(on?'true':'false')+'">'+(extra&&extra.ft!=null?'<span class="ft" style="background-image:url(\''+esc(extra.ft)+'\')"></span>':'')+'<span class="m"></span>'+(extra&&extra.cor?'<span class="bol" style="background:'+extra.cor+'"></span>':'')+'<span class="tx">'+esc(rot)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>'+(extra&&extra.ord?'<span class="ord">'+esc(extra.ord)+'</span>':'')+'</button>'}
function cartao(){
  const R=F.R,Q=perguntas(R);if(F.i>=Q.length)F.i=Q.length-1;if(F.i<0)F.i=0;
  const k=Q[F.i],q=TX.q[k],cx=F.raiz.querySelector('.cx'),corpo=cx.querySelector('.corpo'),pe=cx.querySelector('.pe');
  cx.querySelector('.barra i').style.width=Math.round((F.i+1)/Q.length*100)+'%';
  const tit=q[0]+(k==='lugares'||k==='fim'?'':PQ);
  let h='<p class="k">'+esc(TX.fK)+'<span>'+esc(TX.fQ.replace('{n}',F.i+1).replace('{t}',Q.length))+'</span></p><h2 id="wrt-f-h" tabindex="-1">'+esc(tit)+'</h2>'+(q[1]?'<p class="t">'+esc(q[1])+'</p>':'');
  let opcional=false,multiMax=0;
  if(k==='nome'){opcional=true;h+='<input type="text" id="wrt-in" maxlength="80" placeholder="'+esc(q[2])+'" value="'+esc(R.nome||'')+'">'}
  else if(k==='intencao'){opcional=true;h+='<textarea id="wrt-in" maxlength="300" placeholder="'+esc(q[2])+'">'+esc(R.intencao||'')+'</textarea>'}
  else if(k==='pessoas'){const v=R.pessoas||(R.quem==='familia'?4:R.quem==='equipe'?3:4);h+='<input type="number" id="wrt-in" min="1" max="60" inputmode="numeric" value="'+v+'">'}
  else if(k==='tipos'){multiMax=3;const sel=R.tipos||[];h+='<div class="ops duas" role="group">'+TX.tipoO.map(([v,n])=>{const i=sel.indexOf(v);return opBtn('multi',v,i>=0,n,'',{ord:i===0?({pt:'principal',en:'main',es:'principal',fr:'principal'})[L]:''})}).join('')+'</div>'}
  else if(k==='quem'){h+='<div class="ops" role="radiogroup">'+TX.quemO.map(([v,n])=>opBtn('um',v,R.quem===v,n)).join('')+'</div>'}
  else if(k==='exp'){h+='<div class="ops" role="radiogroup">'+TX.expO.map(([v,n,s])=>opBtn('um',v,R.exp===v,n,s)).join('')+'</div>'}
  else if(k==='ritmo'){h+='<div class="ops" role="radiogroup">'+TX.ritmoO.map(([v,n,s])=>opBtn('um',v,R.ritmo===v,n,s)).join('')+'</div>'}
  else if(k==='regiao'){h+='<div class="ops duas" role="radiogroup">'+TX.regO.map(([v,n])=>opBtn('um',v,R.regiao===v,n)).join('')+'</div>'}
  else if(k==='interesses'){opcional=true;multiMax=4;const sel=R.interesses||[];h+='<div class="ops duas" role="group">'+D.layers.map(l=>opBtn('multi',l.k,sel.includes(l.k),layNome(l),'',{cor:l.cor})).join('')+'</div>'}
  else if(k==='duracao'){h+='<div class="ops" role="radiogroup">'+TX.durO.map(([v,n])=>opBtn('um',v,R.duracao===v,n)).join('')+'</div>'}
  else if(k==='drone'){h+='<div class="ops duas" role="radiogroup">'+[['1',TX.sim],['0',TX.nao]].map(([v,n])=>opBtn('um',v,R.drone===v,n)).join('')+'</div>'}
  else if(k==='quando'){const hoje=new Date(),a0=hoje.getFullYear(),aP=new Date(a0,hoje.getMonth()+2,1).getFullYear();if(!R.ano)R.ano=String(aP);const anos=[a0,a0+1,a0+2];
    h+='<div class="dois"><label class="lbl">'+esc(TX.mesQ)+'<select id="wrt-mes"><option value="">'+esc(TX.naoSei)+'</option>'+TX.meses.map((m,i)=>'<option value="'+(i+1)+'"'+(+R.mes===i+1?' selected':'')+'>'+esc(m)+'</option>').join('')+'</select></label>'+
       '<label class="lbl">'+esc(TX.anoQ)+'<select id="wrt-ano">'+anos.map(a=>'<option'+(+R.ano===a?' selected':'')+'>'+a+'</option>').join('')+'</select></label></div>'}
  else if(k==='lugares'){const s=sugestoes(R);F.sug=s.lista;
    if(!R.lugares||R._sugChave!==chaveSug(R)){R.lugares=preSel(s.lista,NLUG[R.duracao]||3).map(ref);R._sugChave=chaveSug(R)}
    if(s.aviso)h+='<p class="aviso">'+esc(TX.semSug)+'</p>';
    const m=R.mes?+R.mes:0;
    h+='<div class="ops" role="group">'+s.lista.map(p=>{const L0=LAY[p.l];
      const sub=layNome(L0)+' · '+(p.pa||'')+' · '+TX.dif[p.d||1];
      return opBtn('multi',ref(p),R.lugares.includes(ref(p)),p.n,sub,{cls:'lug',ft:p.ft||'',ord:m&&(p.me||[]).includes(m)?TX.boa:''})}).join('')+
      opBtn('multi','__nenhum',R.lugares.length===0,TX.nenhum,'')+'</div>'}
  else if(k==='fim'){h+=resumo(R)}
  corpo.innerHTML=h;corpo.scrollTop=0;
  const ant=F.i>0?'<button type="button" class="b sec ant">'+esc(TX.fAnt)+'</button>':'';
  pe.innerHTML=(opcional?'<button type="button" class="pul">'+esc(TX.fPular)+'</button>':'<span class="esp"></span>')+ant+'<button type="button" class="b pri prox">'+esc(k==='fim'?TX.fCriar:TX.fProx)+'</button>';
  const prox=pe.querySelector('.prox');
  const ok=()=>{let v=true;
    if(['quem','exp','ritmo','regiao','duracao','drone'].includes(k))v=!!R[k];
    if(k==='tipos')v=(R.tipos||[]).length>0;
    prox.disabled=!v;prox.setAttribute('aria-disabled',String(!v))};
  // escolhas
  corpo.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const v=b.dataset.v;
    if(b.hasAttribute('aria-checked')){R[k]=v;corpo.querySelectorAll('.op').forEach(o=>o.setAttribute('aria-checked',String(o===b)));ok();guardarResp();
      if(!['lugares'].includes(k))setTimeout(()=>{if(F&&perguntas(R)[F.i]===k)avancar()},220);return}
    if(k==='lugares'){if(v==='__nenhum'){R.lugares=[]}else{const a=R.lugares;const i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v)}
      corpo.querySelectorAll('.op').forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.v==='__nenhum'?R.lugares.length===0:R.lugares.includes(o.dataset.v))));guardarResp();return}
    const campo=k==='tipos'?'tipos':'interesses';const a=R[campo]=R[campo]||[];const i=a.indexOf(v);
    if(i>=0)a.splice(i,1);else{if(a.length>=multiMax)a.shift();a.push(v)}
    corpo.querySelectorAll('.op').forEach(o=>{const j=a.indexOf(o.dataset.v);o.setAttribute('aria-pressed',String(j>=0));const od=o.querySelector('.ord');if(k==='tipos'){if(j===0&&!od){o.insertAdjacentHTML('beforeend','<span class="ord">'+({pt:'principal',en:'main',es:'principal',fr:'principal'})[L]+'</span>')}else if(j!==0&&od)od.remove()}});
    ok();guardarResp()});
  const inp=corpo.querySelector('#wrt-in');
  if(inp){inp.oninput=()=>{R[k]=k==='pessoas'?Math.max(1,Math.min(60,+inp.value||1)):inp.value;guardarResp()};
    if(inp.tagName==='INPUT')inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();avancar()}}}
  const sm=corpo.querySelector('#wrt-mes'),sa=corpo.querySelector('#wrt-ano');
  if(sm){const up=()=>{R.mes=sm.value;R.ano=sa.value;guardarResp()};sm.onchange=up;sa.onchange=up;if(!R.ano)up()}
  if(k==='pessoas'&&!R.pessoas)R.pessoas=+inp.value;
  ok();
  prox.onclick=()=>{if(prox.disabled)return;k==='fim'?criar():avancar()};
  const a=pe.querySelector('.ant');if(a)a.onclick=()=>{F.i--;cartao()};
  const p=pe.querySelector('.pul');if(p)p.onclick=()=>{if(k==='nome')R.nome='';if(k==='intencao')R.intencao='';if(k==='interesses')R.interesses=[];guardarResp();avancar()};
  setTimeout(()=>{if(!F)return;const f=inp||corpo.querySelector('#wrt-mes')||corpo.querySelector('.op[aria-checked=true],.op[aria-pressed=true]')||corpo.querySelector('.op')||prox;f.focus({preventScroll:true})},50);
}
function preSel(lista,n){if(!lista.length)return [];const sem=lista[0];const raio=n<=2?400:n<=3?1200:2500;
  const perto=lista.filter(p=>km(sem,p)<=raio);const out=perto.slice(0,n);if(out.length<Math.min(n,2)){lista.forEach(p=>{if(out.length<Math.min(n,2)&&!out.includes(p))out.push(p)})}return out}
function chaveSug(R){return [R.regiao,(R.interesses||[]).join('.'),R.exp,R.mes,R.duracao].join('|')}
function avancar(){F.i++;F.R._i=F.i;guardarResp();cartao()}
function nomeTipo(t){const o=TX.tipoO.find(x=>x[0]===t);return o?o[1]:t}
function resumo(R){
  const reg=(TX.regO.find(x=>x[0]===R.regiao)||[])[1];
  const quem=(TX.quemO.find(x=>x[0]===R.quem)||[])[1]||'';const pes=R.quem==='solo'?1:R.quem==='dupla'?2:(R.pessoas||2);
  const quando=R.mes?TX.meses[R.mes-1]+' '+(R.ano||''):TX.naoSei;
  const dur=(TX.durO.find(x=>x[0]===R.duracao)||[])[1]||'';
  const lug=(R.lugares||[]).map(r=>PTX[r]).filter(Boolean);
  const row=(a,b)=>'<tr><td>'+esc(a)+'</td><td>'+b+'</td></tr>';
  return '<table class="res">'+row(TX.rNome,esc(R.nome||nomePadrao(R)))+row(TX.rTipo,esc((R.tipos||[]).map(nomeTipo).join(', ')))+
    row(TX.rQuem,esc(quem+' · '+pes+' '+TX.rPess))+row(TX.rQuando,esc(quando))+row(TX.rDur,esc(dur))+row(TX.rOnde,esc(reg||''))+
    row(TX.rLug,lug.length?lug.map(p=>esc(p.n)).join('<br>'):esc(TX.semLug))+'</table>';
}
function nomePadrao(R){const reg=R.regiao&&R.regiao!=='*'?(TX.regO.find(x=>x[0]===R.regiao)||[])[1]:'';const t=nomeTipo((R.tipos||['aventura'])[0]);return reg?t+' · '+reg:TX.nomePad}
const uid=()=>Math.random().toString(36).slice(2,9);
function ordenar(ps){if(ps.length<3)return ps;const resto=ps.slice(1),out=[ps[0]];while(resto.length){const u=out[out.length-1];let bi=0,bd=1e9;resto.forEach((p,i)=>{const d=km(u,p);if(d<bd){bd=d;bi=i}});out.push(resto.splice(bi,1)[0])}return out}
function criar(){
  const R=F.R;const hoje=new Date();
  let ini;
  if(R.mes){let y=+R.ano||hoje.getFullYear();const m=+R.mes;let d=new Date(y,m-1,10);if(d<hoje){d=new Date(y+1,m-1,10)}ini=d}
  else ini=new Date(hoje.getFullYear(),hoje.getMonth()+3,10);
  const iso=ini.getFullYear()+'-'+String(ini.getMonth()+1).padStart(2,'0')+'-'+String(ini.getDate()).padStart(2,'0');
  const total=+R.duracao||7;
  let ps=(R.lugares||[]).map(r=>PTX[r]).filter(Boolean);ps=ordenar(ps);
  const N=ps.length;const viagem=N>1?Math.round((N-1)*.6):0;const folga=total>=7?2:0;
  const dias=N?Math.max(1,Math.round((total-viagem-folga)/N)):0;
  const pes=R.quem==='solo'?1:R.quem==='dupla'?2:Math.max(1,+R.pessoas||2);
  const tipos=(R.tipos&&R.tipos.length?R.tipos:['aventura']).slice(0,3);
  if(R.duracao==='1'&&!tipos.includes('passeio')&&tipos.length<3)tipos.push('passeio');
  const agora=Date.now();
  const t={id:uid(),nome:(R.nome||'').trim()||nomePadrao(R),tipos,intencao:(R.intencao||'').trim(),quem:R.quem||'dupla',pessoas:pes,exp:R.exp||'intermediario',
    inicio:iso,ritmo:R.ritmo||'moderado',margem:total>=7?1:0,aclim:true,drone:R.drone==='1',
    paradas:ps.map(p=>({id:uid(),ref:ref(p),n:p.n,x:p.x,y:p.y,dias,l:p.l})),trechos:{},notas:{},ck:{},extras:[],docs:{},passaporte:'',contatos:[],seguro:{},orc:{},orcOk:false,
    equipe:[],imagens:{},cine:{fmt:'h265',cams:1,horas:2},auto:{},compromisso:false,criado:agora,alterado:agora,facil:1};
  try{const db=JSON.parse(localStorage.getItem(KEY))||{rot:[]};db.rot=db.rot||[];db.rot.unshift(t);localStorage.setItem(KEY,JSON.stringify(db));
    sessionStorage.setItem(CH_ABRIR,JSON.stringify({id:t.id,n:N}));sessionStorage.removeItem(CH_RESP)}
  catch(e){alertaCartao(TX.erroLS);return}
  location.reload();
}
function alertaCartao(msg){const c=F&&F.raiz.querySelector('.corpo');if(c)c.insertAdjacentHTML('afterbegin','<p class="aviso">'+esc(msg)+'</p>')}

/* aviso depois de criar (mesmo estilo do tutorial, centralizado) */
function pronto(n){
  const raiz=document.createElement('div');raiz.className='was-tut';
  const fundo=document.createElement('div');fundo.style.cssText='position:absolute;inset:0;background:rgba(3,6,10,.62);pointer-events:auto';
  const cx=document.createElement('div');cx.className='cx';cx.setAttribute('role','dialog');cx.setAttribute('aria-modal','true');cx.setAttribute('aria-labelledby','wrt-ok-h');
  const txt=(n?TX.prontoT.replace('{n}',n):TX.prontoT0)+((L==='pt'||L==='en')?'?':'');
  cx.innerHTML='<button type="button" class="x" aria-label="'+esc(TX.fechar)+'">×</button><div class="corpo"><p class="k">'+esc(TX.fK)+'</p><h2 id="wrt-ok-h">'+esc(TX.pronto)+'</h2><p class="t">'+esc(txt)+'</p></div><div class="pe"><span class="esp"></span><span class="bts"><button type="button" class="b sec nao">'+esc(TX.depois)+'</button><button type="button" class="b pri sim">'+esc(TX.verTut)+'</button></span></div>';
  raiz.append(fundo,cx);document.body.appendChild(raiz);
  const W=innerWidth,w=Math.min(W-24,460);cx.style.width=w+'px';cx.style.left=((W-w)/2)+'px';cx.style.top=Math.max(12,(innerHeight-cx.offsetHeight)/2)+'px';
  const fim=()=>{raiz.remove();document.removeEventListener('keydown',tk,true)};
  const tk=e=>{if(e.key==='Escape'){e.preventDefault();fim()}};document.addEventListener('keydown',tk,true);
  cx.querySelector('.x').onclick=fim;cx.querySelector('.nao').onclick=fim;fundo.onclick=fim;
  cx.querySelector('.sim').onclick=()=>{fim();tutorial('b')};
  setTimeout(()=>cx.querySelector('.sim').focus(),60);
}

/* =========================================================
   ENCAIXE NA PÁGINA
   ========================================================= */
const ICO_F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="13" height="17" rx="2"/><path d="M8 8h5M8 12h5M8 16h3"/><path d="M19 7v13a1 1 0 0 1-1 1H7"/></svg>';
function encaixar(){
  const app=$('#wasrot');if(!app)return;
  // faixa do modo fácil na página inicial
  const portas=$('#wasrot .portas');
  if(portas&&!$('#wasrot .wrt-ban')){
    portas.insertAdjacentHTML('beforebegin','<section class="wrt-ban" aria-labelledby="wrt-ban-h"><div class="qd p">'+ICO_F+'</div><div class="tx"><span class="kick">'+esc(TX.fBanK)+'</span><h3 id="wrt-ban-h">'+esc(TX.fBanT)+'</h3><p>'+esc(TX.fBanP)+'</p></div><div class="bt"><button type="button" class="b pri" data-wrt="facil">'+esc(TX.fBanB)+'</button><button type="button" class="b sec" data-wrt="tut">'+esc(TX.fBanTut)+'</button></div></section>');
  }
  // botão de ajuda sempre visível
  if(!$('.wrt-ajuda')){
    const b=document.createElement('button');b.type='button';b.className='wrt-ajuda';b.setAttribute('aria-label',TX.ajuda);b.title=TX.ajuda;
    b.innerHTML='<span class="ic" aria-hidden="true">?</span><span class="tx">'+esc(TX.ajuda)+'</span>';
    b.onclick=()=>tutorial(noApp()?'b':'h');document.body.appendChild(b);
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wrt]');if(!b)return;e.preventDefault();
  if(b.dataset.wrt==='facil')facil();else tutorial(noApp()?'b':'h')});

/* o botão de ajuda só aparece quando a área do construtor está na tela */
function ajudaVisivel(){const b=$('.wrt-ajuda'),a=$('#wasrot');if(!b||!a)return;const r=a.getBoundingClientRect();b.style.display=(r.top<innerHeight-60&&r.bottom>120)?'':'none'}
addEventListener('scroll',ajudaVisivel,{passive:true});addEventListener('resize',ajudaVisivel);

const obs=new MutationObserver(()=>{encaixar();ajudaVisivel()});
function iniciar(){
  const app=$('#wasrot');if(!app){setTimeout(iniciar,200);return}
  encaixar();ajudaVisivel();obs.observe(app,{childList:true});
  // depois de criar no modo fácil: abre o roteiro novo no mapa
  let pend=null;try{pend=JSON.parse(sessionStorage.getItem(CH_ABRIR))}catch(e){}
  if(pend&&pend.id){sessionStorage.removeItem(CH_ABRIR);
    (async()=>{for(let k=0;k<40;k++){const b=$('#wasrot [data-act="abrir"][data-id="'+pend.id+'"]');if(b){b.click();await espera(300);await irPasso('mapa');await espera(300);pronto(pend.n);return}await espera(150)}})();
    return}
  // primeira visita: mostra o tutorial da página inicial (como no mapa), a não ser que a pessoa tenha pedido para não mostrar
  let nunca=false,visto=false;try{nunca=localStorage.getItem(CH_TUT)==='nunca';visto=sessionStorage.getItem(CH_TUT)==='1'}catch(e){}
  if(!nunca&&!visto&&!noApp()&&!/#r=/.test(location.hash)){try{sessionStorage.setItem(CH_TUT,'1')}catch(e){}setTimeout(()=>{if(!F&&!tut&&!noApp())tutorial('h')},900)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
window.WASRotGuia={tutorial,facil};
})();
