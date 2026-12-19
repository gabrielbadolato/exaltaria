/*
 * Conteúdo do Exaltaria, para Path of Exile 2 (versão 1.0).
 *
 * Nos textos, {{id}} vira um termo clicável do glossário e
 * {{id|texto}} faz o mesmo mostrando outro texto.
 * Nomes de itens e moedas ficam em inglês, como a comunidade usa.
 */

const GLOSSARIO = {
  afixo: {
    nome: 'Afixo (mod)',
    texto: 'Cada linha de bônus de um item. Todo afixo é um prefixo ou um sufixo.'
  },
  prefixo: {
    nome: 'Prefixo',
    texto: 'Um dos dois tipos de afixo. Vida, mana, defesas, dano de arma e velocidade de movimento são prefixos. Um item raro aceita até 3.'
  },
  sufixo: {
    nome: 'Sufixo',
    texto: 'O outro tipo de afixo. Resistências, atributos, velocidade de ataque e crítico são sufixos. Um item raro aceita até 3.'
  },
  livre: {
    nome: 'Afixo livre',
    texto: 'Um espaço de prefixo ou sufixo ainda vazio. É onde um Exalted Orb ou um osso do Abyss consegue adicionar um mod.'
  },
  raridade: {
    nome: 'Raridade',
    texto: 'Normal (branco) não tem afixos. Mágico (azul) tem até 1 prefixo e 1 sufixo. Raro (amarelo) tem até 3 prefixos e 3 sufixos.'
  },
  tier: {
    nome: 'Tier',
    texto: 'A faixa de força de um afixo. Quanto menor o número, mais forte: T1 é o melhor. Segure Alt sobre o item no jogo para ver o tier e o tipo de cada linha.'
  },
  ilvl: {
    nome: 'Item level (ilvl)',
    texto: 'Nível do item, visível segurando Alt. Define quais tiers podem aparecer: quanto maior, mais fortes os mods possíveis. Com item level 82, todos os tiers de equipamento ficam disponíveis.'
  },
  base: {
    nome: 'Base',
    texto: 'O tipo do item antes dos afixos. Define os valores de defesa ou dano. No PoE 2 não dá para "limpar" um item, então cada base é uma tentativa.'
  },
  qualidade: {
    nome: 'Qualidade',
    texto: 'Bônus em defesa ou dano, até 20% por padrão. Armourer\'s Scrap para armaduras, Blacksmith\'s Whetstone para armas de ataque, Arcanist\'s Etcher para varinhas, cajados e cetros. Em anéis e amuletos a qualidade vem de catalisadores e fortalece um tipo de mod.'
  },
  transmutation: {
    icone: "Orb of Transmutation",
    nome: 'Orb of Transmutation',
    texto: 'Transforma um item normal em mágico, com 1 mod.'
  },
  augmentation: {
    icone: "Orb of Augmentation",
    nome: 'Orb of Augmentation',
    texto: 'Adiciona um mod aleatório a um item mágico que só tem um.'
  },
  regal: {
    icone: "Regal Orb",
    nome: 'Regal Orb',
    texto: 'Transforma um item mágico em raro, adicionando 1 mod. Os mods que já estavam no item são mantidos.'
  },
  exalted: {
    icone: "Exalted Orb",
    nome: 'Exalted Orb',
    texto: 'Adiciona um mod aleatório a um item raro que ainda tenha afixo livre. É a moeda básica de craft e de troca do PoE 2.'
  },
  alchemy: {
    icone: "Orb of Alchemy",
    nome: 'Orb of Alchemy',
    texto: 'Transforma um item normal ou mágico em raro com 4 mods aleatórios. Rápido, mas sem controle nenhum.'
  },
  chaos: {
    icone: "Chaos Orb",
    nome: 'Chaos Orb',
    texto: 'Remove um mod aleatório de um item raro e coloca outro aleatório no lugar. Pode tirar justamente o mod bom.'
  },
  annulment: {
    icone: "Orb of Annulment",
    nome: 'Orb of Annulment',
    texto: 'Remove um mod aleatório do item, abrindo um espaço.'
  },
  divine: {
    icone: "Divine Orb",
    nome: 'Divine Orb',
    texto: 'Sorteia de novo os valores numéricos dos mods, sem trocar os mods. É caro: só use em item pronto.'
  },
  maiores: {
    icone: "Greater Exalted Orb",
    nome: 'Greater e Perfect',
    texto: 'Versões melhores das moedas básicas. Só sorteiam mods a partir de um nível mínimo: 35 (Greater) e 50 (Perfect) para Regal, Exalted e Chaos; 44 e 70 para Transmutation e Augmentation. O jogo não deixa usar uma delas em item com item level abaixo desse mínimo.'
  },
  essence: {
    icone: "Essence of the Body",
    nome: 'Essence',
    texto: 'Moeda que transforma um item mágico em raro adicionando um mod garantido. Cada tipo garante um mod: Body dá vida, Abrasion dá dano físico, Sorcery dá dano de magia. As versões Perfect são diferentes: funcionam em item raro e trocam um mod aleatório pelo delas. Um item só guarda um mod de essence por vez. Nos dados do jogo, o mod de quase toda essence comum é um tier do mod natural (a Essence of Insulation dá a resistência a fogo comum), e a explicação mais provável para a essence ser recusada em item que já tem aquele mod é o item não aceitar dois mods da mesma família. Não é regra confirmada: uma ferramenta da comunidade discorda, e este site não testou. Passe o mouse sobre o nome de uma essence para ver o mod e em quais itens ela funciona. Essences caem de monstros de essence, presos em cristais nos mapas; o resto se compra no trade.'
  },
  runa: {
    icone: "Desert Rune",
    nome: 'Runa',
    texto: 'Item que se encaixa em um socket do equipamento e dá um bônus fixo e garantido, como resistência ou vida. Tem quatro níveis: Lesser, normal, Greater e Perfect. Depois de encaixada, não pode ser retirada, só substituída por outra (o Orb of Extraction devolve as runas, mas destrói o item). Passe o mouse sobre o nome de uma runa para ver o bônus em cada tipo de item. As linhas "Bonded" da descrição de uma runa só valem para a ascensão Shaman, do Druid: ignore se não for o seu caso.'
  },
  socket: {
    icone: "Artificer's Orb",
    nome: 'Socket',
    texto: 'Espaço no equipamento onde se encaixa uma runa. O Artificer\'s Orb adiciona um socket a armaduras, armas de ataque, varinhas e cajados. Peitorais e armas de duas mãos aceitam 2; as outras peças, 1. Dez Artificer\'s Shards viram um orb; segundo os guias, cada item com socket desmontado na Salvage Bench dá um shard.'
  },
  forja: {
    nome: 'Forgemaster\'s Bench',
    texto: 'Bancada que junta três itens iguais em um melhor. Três runas ou essences do mesmo tipo viram uma do nível seguinte, até Greater: as Perfect não saem dela. Três equipamentos mágicos ou raros da mesma base viram um item novo, não identificado, dessa base. Chamava-se Reforging Bench até a versão 1.0, e esse nome ainda aparece em alguns textos do jogo.'
  },
  omen: {
    icone: "Omen of Sinistral Exaltation",
    nome: 'Omen',
    texto: 'Item que muda o efeito da próxima moeda usada. Ative com o botão direito no inventário; ele é consumido quando a moeda é usada. Exemplo: fazer o próximo Exalted Orb adicionar só sufixos. Os omens de craft vêm das recompensas do Ritual; os de dessacração caem no Abyss. Para quem não joga essas mecânicas, o caminho é comprar no trade.'
  },
  osso: {
    icone: "Preserved Rib",
    nome: 'Ossos do Abyss',
    texto: 'Moedas do Abyss que "dessacram" um item raro: adicionam um mod oculto que você revela depois, escolhendo entre três opções. Rib para armaduras (escudos e focos incluídos), Collarbone para anel, amuleto e cinto, Jawbone para armas e aljavas. Um item só guarda um mod dessacrado por vez, e em item sem espaço livre o osso remove um mod aleatório para abrir lugar.'
  },
  poco: {
    nome: 'Well of Souls',
    texto: 'Local descoberto no Ato 2 onde se revela o mod oculto de um item dessacrado. Ele mostra três opções e você fica com uma.'
  },
  catalisador: {
    icone: "Flesh Catalyst",
    nome: 'Catalyst',
    texto: 'Moeda do Breach que dá qualidade a anéis e amuletos, fortalecendo um tipo de mod. O Flesh Catalyst fortalece os mods de vida. Vêm da Genesis Tree do Breach.'
  },
  corrupcao: {
    icone: "Vaal Orb",
    nome: 'Corrupção',
    texto: 'Estado definitivo que o Vaal Orb dá a um item: as moedas comuns de craft param de funcionar nele. Em troca, a corrupção pode dar um encantamento exclusivo ou um socket a mais, ou piorar o item. Só três moedas ainda funcionam em item corrompido: Orb of Sacrifice, Vaal Siphoner e Architect\'s Orb. Os dados do jogo marcam as runas comuns como encaixáveis em item corrompido ou santificado; este site não testou.'
  },
  forgemark: {
    icone: "Crimson Iron",
    nome: 'Forgemark',
    texto: 'Marca da liga Conquerors of Wraeclast. Um material dos tesouros dos castelos coloca o Forgemark no lugar de um mod que você escolhe: Iron em armas e aljavas, Hide em armaduras e cintos, Gold em anéis e amuletos. A marca é um mod inacabado: ao reforjar o item na bancada, ela vira um mod fraturado novo, sorteado entre os mods que o item aceita. Um item pode ter várias marcas, mas não aceita Forgemark se já tiver um mod fraturado. Greater garante mod de nível 35 ou mais; Perfect, 50 ou mais. Os dados do jogo indicam que o Forgemark básico só funciona em item até item level 64 e que as Bloodvials dão mod de nível 65 ou mais. O tutorial do jogo dá a ordem: botão direito no material, clique no item, clique no mod a trocar, e depois reforjar na Reforging Bench. Cuidado: pelos relatos de jogadores no fórum oficial na primeira semana da liga, o mod marcado some na hora, não há como desfazer, o Forgemark básico pode devolver um tier fraco e há itens que ficaram presos sem reforjar. A reforja não cobrou nada no único teste que este site tem (um Forgemark básico, feito pelo dono do site na primeira semana da liga). O site tem uma receita com o Forgemark básico; Greater, Perfect e Bloodvial não foram testados.'
  },
  bloodmark: {
    nome: 'Bloodmark',
    texto: 'Variante do Forgemark, aplicada por um Bloodvial no lugar de um sufixo que você escolhe. Funciona como o Forgemark, mas ao reforjar vira um mod Bloodforged, de uma lista exclusiva (por exemplo, +1 Charm Slots). Um item só pode ter um Bloodmark. Isso é o texto do jogo; quais mods cada Bloodvial dá ainda não tem fonte.'
  },
  dessacrado: {
    icone: "Preserved Rib",
    nome: 'Mod dessacrado',
    texto: 'Mod posto por um osso do Abyss. Entra oculto e é revelado na Well of Souls, onde você escolhe entre três opções. Ocupa um espaço de prefixo ou de sufixo como os outros, e um item só guarda um por vez. Alguns só existem assim: são os mods exclusivos do Abyss.'
  },
  encantamento: {
    icone: "Vaal Orb",
    nome: 'Encantamento de corrupção',
    texto: 'Bônus que o Vaal Orb pode dar ao corromper um item. Fica fora dos seis afixos, como um implícito a mais. Cada base aceita uma lista própria, que o Colar item e o Planejar mostram. O Orb of Sacrifice melhora um encantamento, uma vez só.'
  },
  santificar: {
    nome: 'Santificar',
    texto: 'Usar um Divine Orb com o Omen of Sanctification ativo em um item raro. Cada número do item é multiplicado por algo entre 78% e 122%, para cima ou para baixo, e o item fica Sanctified: a maior parte dos métodos de craft deixa de funcionar nele.'
  },
  fraturado: {
    nome: 'Mod fraturado',
    texto: 'Mod travado no item para sempre: nenhuma moeda o remove nem o altera. Vem do Fracturing Orb ou de Forgemarks. Um mod dessacrado não pode ser fraturado.'
  },
  implicito: {
    nome: 'Implícito',
    texto: 'Bônus que vem com a base do item, antes de qualquer craft, como a resistência de um anel. Fica fora dos seis afixos: não ocupa espaço de prefixo nem de sufixo, e as moedas comuns de craft não o trocam.'
  },
  lock: {
    icone: "Hinekora's Lock",
    nome: "Hinekora's Lock",
    texto: 'Moeda que deixa o item prever o resultado da próxima moeda usada nele. Se o resultado não agradar, qualquer alteração no item desfaz a previsão. É das moedas mais caras do jogo: só faz sentido no último passo de um item muito caro.'
  },
  passada: {
    nome: 'Uma passada',
    texto: 'Termo deste site: o custo de fazer cada passo de um plano ou receita uma única vez. Passos de sorteio costumam pedir várias tentativas, e o jogo não divulga as chances, então o custo real é maior e o site não tem como estimá-lo.'
  },
  alloy: {
    icone: "Sovereign Alloy",
    nome: 'Alloy',
    texto: 'Moeda do Expedition (Runic Remnants) que funciona como uma Perfect Essence: em item raro, tira um mod aleatório e põe um mod garantido no lugar. São 13, cada uma com um mod por tipo de item, vários deles impossíveis de conseguir de outro jeito, como o do Sovereign Alloy. A receita de Perfect Essence lista os 13, com a ficha de cada um ao passar o mouse. O mod conta como mod de essence: o item só guarda um, e os omens Crystallisation escolhem de que lado sai o mod removido. O site ainda não tem receita com Alloys nem os inclui no Planejar.'
  },
  trade: {
    nome: 'Trade',
    texto: 'A troca entre jogadores. Para quem está começando, comprar a peça pronta costuma sair mais barato que craftar.'
  }
};

const ITENS = [
  { id: 'armadura', arte: 'armours-bodyarmours-basetypes-bodystr08.webp', nome: 'Peitoral, elmo ou luvas', desc: 'Peças de armadura do corpo' },
  { id: 'botas', arte: 'armours-boots-basetypes-bootsstr05.webp', nome: 'Botas', desc: 'Onde fica a velocidade de movimento' },
  { id: 'acessorio', arte: 'rings-basetypes-amethystring.webp', nome: 'Anel, amuleto ou cinto', desc: 'Acessórios' },
  { id: 'arma', arte: 'weapons-onehandweapons-onehandswords-basetypes-1hsword02.webp', nome: 'Arma de ataque', desc: 'Maça, espada, lança, adaga, arco, besta e afins' },
  { id: 'arma-magia', arte: 'weapons-onehandweapons-wands-basetypes-wand13.webp', nome: 'Varinha, cajado ou foco', desc: 'Armas de conjurador' }
];

const OBJETIVOS = {
  basico: { icone: "Orb of Transmutation", nome: 'Aprender o craft básico', desc: 'Do item branco ao raro, passo a passo' },
  'vida-res': { icone: "Essence of the Body", nome: 'Vida e resistências', desc: 'O básico para sobreviver' },
  velocidade: { icone: "Essence of Haste", nome: 'Velocidade de movimento e vida', desc: 'A bota padrão de quase toda build' },
  resistencias: { icone: "Desert Rune", nome: 'Arrumar resistências rápido', desc: 'Um bônus garantido, sem sorteio' },
  fisico: { icone: "Essence of Abrasion", nome: 'Dano físico alto', desc: 'Para builds de ataque físico' },
  magia: { icone: "Essence of Sorcery", nome: 'Dano de magia alto', desc: 'Para builds de conjurador' },
  elemental: { icone: "Essence of Flames", nome: 'Dano elemental alto', desc: 'Fogo, frio ou raio na arma' },
  completar: { icone: "Exalted Orb", nome: 'Melhorar um raro que já tenho', desc: 'Preencher espaços ou trocar um mod ruim' }
};

const OBJETIVOS_POR_ITEM = {
  armadura: ['basico', 'vida-res', 'resistencias', 'completar'],
  botas: ['basico', 'velocidade', 'resistencias', 'completar'],
  acessorio: ['basico', 'vida-res', 'resistencias', 'completar'],
  arma: ['basico', 'fisico', 'elemental', 'completar'],
  'arma-magia': ['basico', 'magia', 'completar']
};

const ORCAMENTOS = [
  { id: 'baixo', icone: "Exalted Orb", nome: 'Baixo', desc: 'Estou começando, tenho poucos Exalted Orbs' },
  { id: 'medio', icone: "Chaos Orb", nome: 'Médio', desc: 'Posso gastar algumas dezenas de Exalted Orbs' },
  { id: 'alto', icone: "Divine Orb", nome: 'Alto', desc: 'Tenho Divine Orbs para investir' }
];

const TODOS = ['armadura', 'botas', 'acessorio', 'arma', 'arma-magia'];

const RECEITAS = [
  {
    id: 'craft-basico',
    icone: "Regal Orb",
    titulo: 'O craft básico: do branco ao raro',
    resumo: 'A sequência que todo craft do PoE 2 segue: Transmutation, Augmentation, Regal e Exalted. Aprenda esta e as outras receitas viram variações dela.',
    alvo: {
      quer: "Um raro com três ou mais mods que a sua build usa. Em armadura: vida (prefixo) e resistências (sufixos). Em arma: os mods de dano do seu tipo de ataque ou magia.",
      pronto: "O item é melhor que o que você está usando. Não precisa estar cheio nem ter T1. Em dúvida sobre os tiers, cole o item na tela Colar item.",
      desista: "Os dois mods do item mágico são ruins, ou saíram dois mods ruins seguidos nos Exalted Orbs."
    },
    metodo: 'Moedas básicas',
    dificuldade: 'Muito fácil',
    custo: 'Baixo: moedas comuns e de 1 a 3 Exalted Orbs por item que valer a pena.',
    itens: TODOS,
    objetivos: ['basico', 'vida-res', 'velocidade', 'fisico', 'magia'],
    orcamentos: ['baixo', 'medio', 'alto'],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Regal Orb", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas do mesmo tipo, com o {{ilvl}} mais alto que você tiver',
      'Vários {{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Alguns {{regal|Regal Orbs}}',
      'Alguns {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Junte várias bases brancas',
        texto: 'Guarde ou compre várias {{base|bases}} normais (brancas) do tipo que sua build usa. Prefira as de {{ilvl}} mais alto.',
        porque: 'No PoE 2 não existe moeda para limpar um item e recomeçar. Cada base é uma tentativa, então você precisa de várias.'
      },
      {
        titulo: 'Transforme em mágico',
        texto: 'Use um {{transmutation|Orb of Transmutation}} em cada base. O item vira mágico (azul) com 1 mod.',
        porque: 'Um item mágico tem no máximo 1 {{prefixo}} e 1 {{sufixo}}. É a etapa mais barata para descobrir se a base promete.'
      },
      {
        titulo: 'Adicione o segundo mod',
        texto: 'Use um {{augmentation|Orb of Augmentation}} para colocar o segundo mod. Segure Alt e veja o que saiu.',
        sucesso: 'Os dois mods servem para a sua build, com {{tier}} bom. Siga com esse item. Com só um mod bom, os guias recomendam não gastar o Regal: guarde o item para trocar três da mesma base por um novo na {{forja|Forgemaster\'s Bench}}.',
        falha: 'Os dois mods são ruins. Deixe esse item de lado e passe para a próxima base. Não gaste moedas caras nele.'
      },
      {
        titulo: 'Transforme em raro',
        texto: 'Nos itens que passaram, use um {{regal|Regal Orb}}. O item vira raro (amarelo) e ganha um terceiro mod, mantendo os dois anteriores.',
        porque: 'O raro aceita até 6 mods: 3 prefixos e 3 sufixos. Só vale pagar o Regal em item que já começou bem. Durante a campanha, Exalted Orbs também são o seu dinheiro: gaste-os com parcimônia.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Cada {{exalted|Exalted Orb}} adiciona um mod aleatório em um {{livre|afixo livre}}. Use um de cada vez e avalie.',
        sucesso: 'O item ficou melhor que o que você usa. Pode parar aqui, mesmo com espaços vazios.',
        falha: 'Se saírem dois mods ruins seguidos, pare de investir nesse item e volte para outra base.'
      },
      {
        titulo: 'Complete com runas',
        texto: 'Se o item tiver {{socket|sockets}}, encaixe {{runa|runas}} para cobrir o que faltou, como uma resistência.',
        porque: 'Runas dão um bônus fixo, sem sorteio. São o acabamento garantido de qualquer craft.'
      }
    ],
    erros: [
      'Gastar Exalted Orbs em um item cujos dois primeiros mods já eram ruins.',
      'Usar Orb of Alchemy esperando controle: ele sorteia 4 mods de uma vez, sem etapas para você avaliar.',
      'Fazer tudo em uma única base. A graça do método é descartar cedo e barato.'
    ],
    proximo: 'O passo seguinte é trocar o Regal Orb por uma essence, que garante o mod mais importante.'
  },

  {
    id: 'essence-vida',
    icone: "Essence of the Body",
    titulo: 'Vida garantida com Essence of the Body',
    resumo: 'Em vez do Regal Orb, use uma essence para transformar o item mágico em raro já com vida garantida.',
    alvo: {
      quer: "Vida máxima garantida pela essence (prefixo), mais uma ou duas resistências (sufixos).",
      pronto: "Vida e duas resistências já fazem uma peça boa para a campanha e o começo dos mapas.",
      desista: "Os Exalted Orbs trouxeram mods que a build não usa e a peça não supera a atual. Não dá para desfazer: recomece em outra base."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: uma essence e de 1 a 3 Exalted Orbs por tentativa.',
    itens: ['armadura', 'acessorio'],
    objetivos: ['vida-res'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Vida natural em peitoral', classe: 'Body Armours', base: 'Rusted Cuirass', familia: 'IncreasedLife' },
      { titulo: 'Vida natural em anel', classe: 'Rings', base: 'Iron Ring', familia: 'IncreasedLife' }
    ],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Essence of the Body", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas com {{ilvl}} alto',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Essence of the Body: uma por tentativa (normal ou Greater)',
      'Alguns {{exalted|Exalted Orbs}}',
      'Armourer\'s Scraps para a {{qualidade}}, no caso de armaduras'
    ],
    passos: [
      {
        titulo: 'Prepare itens mágicos sem vida',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}} em várias bases. Você quer um item mágico com uma resistência boa no {{sufixo}} e que ainda não tenha vida.',
        porque: 'A essence vai colocar a vida. Se o item mágico já tiver um mod de vida, guarde-o para o craft básico com Regal Orb.'
      },
      {
        titulo: 'Use a Essence of the Body',
        texto: 'Aplique a {{essence}} no item mágico. Ele vira raro e ganha um mod de vida garantido, mantendo os mods que já tinha.',
        porque: 'A Essence of the Body normal dá de 100 a 119 de vida em peitoral, elmo e cinto, e de 80 a 99 em botas, luvas, anel e amuleto. A Greater dá 20 a mais, mas não funciona em anel. São valores de tier intermediário: bons para a campanha e o começo dos mapas.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, procurando mais resistências nos sufixos.',
        sucesso: 'Vida mais duas resistências já fazem uma peça boa para a campanha e o começo dos mapas.',
        falha: 'Se os mods novos vierem ruins, pare e recomece em outra base. Não dá para desfazer.'
      },
      {
        titulo: 'Feche com runas ou catalisadores',
        texto: 'Em armaduras, encaixe {{runa|runas}} de resistência nos {{socket|sockets}}. Em anéis e amuletos, use um {{catalisador|Flesh Catalyst}} para fortalecer o mod de vida.',
        sucesso: 'Peça pronta.'
      }
    ],
    erros: [
      'Usar a essence em item branco: as essences Lesser, normal e Greater funcionam em item mágico.',
      'Usar a essence em um item mágico com dois mods ruins. Ela mantém os mods que já estão lá.'
    ],
    proximo: 'No fim do jogo a vida natural passa da essence: um peitoral de item level 80 pode sortear de 225 a 250. Aí vale procurar a vida no item mágico e usar a essence para outro mod, como resistência: Insulation (fogo), Thawing (frio) e Grounding (raio) garantem de 21% a 25% na versão normal.'
  },

  {
    id: 'botas-velocidade',
    icone: "Orb of Augmentation",
    titulo: 'Botas com velocidade de movimento e vida',
    resumo: 'Procure a velocidade de movimento ainda no item mágico, que é barato, e depois garanta a vida com uma essence.',
    alvo: {
      quer: "Velocidade de movimento de 25% ou mais (prefixo), vida (prefixo, garantida pela essence) e uma ou duas resistências (sufixos).",
      pronto: "Velocidade e vida já fazem uma bota utilizável. Cada resistência que vier depois é lucro.",
      desista: "A bota mágica não veio com velocidade de movimento. Não use a essence nela: passe para a próxima."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: muitas moedas comuns, uma essence e alguns Exalted Orbs.',
    itens: ['botas'],
    objetivos: ['velocidade'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Velocidade de movimento', classe: 'Boots', base: 'Iron Greaves', familia: 'MovementVelocity' },
      { titulo: 'Vida natural em botas', classe: 'Boots', base: 'Iron Greaves', familia: 'IncreasedLife' }
    ],
    moedas: [
      ["Orb of Transmutation", 10],
      ["Orb of Augmentation", 10],
      ["Essence of the Body", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Muitas botas brancas: {{ilvl}} 46 ou mais para alcançar 25% de velocidade, 65 para 30% e 82 para 35%',
      'Muitos {{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Essence of the Body (normal ou Greater)',
      'Alguns {{exalted|Exalted Orbs}}',
      '{{runa|Runas}} de resistência'
    ],
    passos: [
      {
        titulo: 'Procure a velocidade no item mágico',
        texto: 'Use {{transmutation|Transmutation}} em cada bota branca e veja o mod. Se não for velocidade de movimento, use um {{augmentation|Augmentation}} para tentar o segundo mod.',
        porque: 'Velocidade de movimento é um {{prefixo}} com seis tiers: 10%, 15%, 20%, 25%, 30% e 35%. Procurar no item mágico custa só moedas comuns por tentativa.',
        sucesso: 'Saiu velocidade de movimento de 25% ou mais. Separe essa bota.',
        falha: 'Não saiu. Passe para a próxima bota branca.'
      },
      {
        titulo: 'Garanta a vida com a essence',
        texto: 'Na bota com velocidade, use a Essence of the Body. Ela vira rara, mantém a velocidade e ganha vida garantida (de 80 a 99 na versão normal).',
        porque: 'Assim os dois prefixos mais importantes da bota ficam resolvidos sem depender de sorte no item raro.'
      },
      {
        titulo: 'Procure resistências com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez. O que você quer agora está nos {{sufixo|sufixos}}: resistências.',
        sucesso: 'Uma ou duas resistências boas. Pode parar.',
        falha: 'Se vier mod ruim, avalie se a bota já serve assim. Velocidade e vida já fazem uma bota utilizável.'
      },
      {
        titulo: 'Feche com runas',
        texto: 'Encaixe {{runa|runas}} de resistência nos {{socket|sockets}} para cobrir o elemento que faltou.',
        sucesso: 'Botas prontas.'
      }
    ],
    erros: [
      'Usar a essence em bota sem velocidade de movimento, torcendo para ela vir depois no Exalted.',
      'Desistir cedo: achar a velocidade no item mágico pode levar dezenas de bases.'
    ],
    proximo: 'Com mais orçamento, o Omen of Dextral Exaltation faz o Exalted Orb adicionar só sufixos, que é onde ficam as resistências. Para a velocidade, existe a Essence of Hysteria: usada em uma bota rara, ela troca um mod aleatório por 30% de velocidade de movimento. É rara e cara.'
  },

  {
    id: 'runas',
    icone: "Desert Rune",
    titulo: 'Bônus garantidos com runas',
    resumo: 'O único craft do jogo sem sorteio: encaixe uma runa e receba exatamente o bônus escrito nela. Em armaduras, é o jeito mais rápido de arrumar resistência e vida.',
    alvo: {
      quer: "O bônus escrito na runa, quase sempre a resistência que falta ou vida. Não há sorteio.",
      pronto: "Todos os sockets do item estão ocupados e o bônus aparece no item."
    },
    metodo: 'Runas',
    dificuldade: 'Muito fácil',
    custo: 'Muito baixo: runas caem com frequência. O Artificer\'s Orb custa um pouco mais.',
    itens: ['armadura', 'botas', 'arma', 'arma-magia'],
    objetivos: ['resistencias', 'completar', 'vida-res'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Artificer's Orb", 1],
      ["Desert Rune", 1]
    ],
    materiais: [
      'Uma armadura, arma de ataque, varinha ou cajado com {{socket}} livre',
      'Um Artificer\'s Orb, se a peça não tiver socket',
      '{{runa|Runas}}: Desert (fogo), Glacial (frio), Storm (raio) ou Body (vida)'
    ],
    passos: [
      {
        titulo: 'Veja qual resistência falta',
        texto: 'Abra a ficha do personagem e confira as resistências a fogo, frio e raio. O objetivo é 75% em cada uma. Se o item for uma arma, pule este passo: nela as runas dão dano, não resistência.',
        porque: 'Resistência baixa é a causa mais comum de morte em quem está começando.'
      },
      {
        titulo: 'Abra um socket, se precisar',
        texto: 'Se a peça não tiver {{socket}}, use um Artificer\'s Orb. Ele adiciona um socket a armaduras, armas de ataque, varinhas e cajados.',
        porque: 'Peitorais e armas de duas mãos aceitam até 2 sockets. Elmo, luvas, botas, escudos e armas de uma mão aceitam 1.'
      },
      {
        titulo: 'Encaixe a runa',
        texto: 'Coloque a {{runa}} no socket. Em armaduras, as runas Desert, Glacial e Storm dão resistência a fogo, frio e raio: 10% (Lesser), 14% (normal), 18% (Greater) ou 22% (Perfect). A Body Rune dá 30, 60, 75 ou 90 de vida.',
        porque: 'A mesma runa dá outro bônus em armas. Leia a descrição: ela mostra o efeito para cada tipo de item. Uma runa encaixada não pode ser retirada, mas pode ser substituída por outra: a antiga é perdida. A única forma de reaver runas é o Orb of Extraction, que destrói o equipamento e devolve o que estava encaixado.',
        sucesso: 'O bônus aparece no item na hora, sem sorteio.'
      },
      {
        titulo: 'Melhore as runas na Forgemaster\'s Bench',
        texto: 'Três runas iguais viram uma do nível seguinte na {{forja|Forgemaster\'s Bench}}: três Lesser viram uma normal, três normais viram uma Greater. As Perfect não saem da bancada. Para usar, as runas normais exigem nível 15, as Greater 30 e as Perfect 50.',
        sucesso: 'Junte as runas fracas que sobrarem em vez de vendê-las.'
      }
    ],
    erros: [
      'Deixar sockets vazios. É o bônus mais barato do jogo.',
      'Gastar Exalted Orbs atrás de resistência quando uma runa resolveria.'
    ],
    proximo: 'Em armas de ataque, as runas Desert, Glacial e Storm adicionam dano de fogo, frio e raio, e a Body Rune dá roubo de vida. Passe o mouse sobre o nome de qualquer runa para ver o bônus exato. Durante a campanha, a Rune of the Prism dá +20% a todas as resistências elementais em um peitoral, mas reduz em 10% as resistências máximas: troque-a quando chegar aos mapas.'
  },

  {
    id: 'arma-fisica',
    icone: "Essence of Abrasion",
    titulo: 'Arma física com Essence of Abrasion',
    resumo: 'Procure dano físico percentual no item mágico e use a essence para garantir o dano físico adicionado.',
    alvo: {
      quer: "Três mods de dano: dano físico percentual (prefixo), dano físico adicionado (prefixo, garantido pela essence) e velocidade de ataque (sufixo).",
      pronto: "Julgue pelo dano por segundo mostrado na arma, não pela lista de mods: se passou o da arma atual, está pronta.",
      desista: "O item mágico não tem dano físico percentual nem velocidade de ataque, ou os Exalted Orbs trouxeram mods que não aumentam o dano."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: moedas comuns, uma essence e alguns Exalted Orbs por tentativa.',
    itens: ['arma'],
    objetivos: ['fisico'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Dano físico percentual', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalPhysicalDamagePercent' },
      { titulo: 'Dano físico adicionado (duas mãos)', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalPhysicalDamage' },
      { titulo: 'Velocidade de ataque', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalIncreasedAttackSpeed' }
    ],
    moedas: [
      ["Blacksmith's Whetstone", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Greater Essence of Abrasion", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas da arma que sua build usa, do tipo mais alto disponível',
      'Blacksmith\'s Whetstones para a {{qualidade}}',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Essence of Abrasion (normal ou Greater)',
      'Alguns {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Escolha a base',
        texto: 'Use a {{base}} de nível mais alto do tipo de arma da sua build. Deixe a {{qualidade}} para o fim.',
        porque: 'O dano da base é multiplicado pelos mods. A base importa tanto quanto os afixos. O melhor tier de dano físico percentual (170% a 179%) exige item level 82.'
      },
      {
        titulo: 'Procure dano físico percentual no item mágico',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}}. Você quer "% increased Physical Damage", que é um {{prefixo}}, ou velocidade de ataque, que é um {{sufixo}}.',
        sucesso: 'Um desses dois mods com valor bom. Separe a arma.',
        falha: 'Passe para a próxima base.'
      },
      {
        titulo: 'Use a Essence of Abrasion',
        texto: 'Aplique a {{essence}} no item mágico. Ele vira raro com dano físico adicionado garantido.',
        porque: 'Uma arma física forte combina dano físico adicionado, dano físico percentual e velocidade de ataque. A essence garante o primeiro. O mod dela não depende do item level: numa arma de item level 54, a Greater deu um mod de nível 60, que essa arma não sortearia sozinha.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, atrás do mod principal que ainda falta.',
        sucesso: 'Compare o dano por segundo com o da arma atual. Se subiu, está pronta.',
        falha: 'Se vierem mods inúteis, pare e recomece em outra base.'
      },
      {
        titulo: 'Encaixe runas',
        texto: 'Se a arma tiver {{socket|sockets}}, encaixe {{runa|runas}}. Em armas de ataque, a Iron Rune dá dano físico percentual (de 14% na Lesser a 20% na Perfect); outras dão dano elemental adicionado ou roubo de vida.',
        sucesso: 'Runas encaixadas.'
      },
      {
        titulo: 'Suba a qualidade por último',
        texto: 'Só agora use os Blacksmith\'s Whetstones até a {{qualidade}} parar de subir.',
        porque: 'A qualidade não muda o sorteio dos mods, então a ordem não altera o resultado. Mas esta receita descarta várias bases no caminho: aplicar antes gasta Whetstones em armas que você vai jogar fora.',
        sucesso: 'Arma pronta.'
      }
    ],
    erros: [
      'Subir a qualidade antes de saber se a base vai ficar: os Whetstones gastos em base descartada não voltam.',
      'Avaliar a arma pelos mods em vez do dano por segundo final.',
      'Usar base de nível baixo porque era a que tinha à mão.'
    ],
    proximo: 'Esta sequência foi feita uma vez no jogo pelo dono do site (13/12/2026, Snare Trap de item level 54): a Greater Essence of Abrasion deu a faixa anunciada, e os passos de sorteio não acertaram os alvos. Em outra arma, a Essence of Haste garante velocidade de ataque: de 17% a 19% em armas corpo a corpo na versão normal. Não dá para somar as duas essences na mesma arma.'
  },

  {
    id: 'arma-magia',
    icone: "Essence of Sorcery",
    titulo: 'Varinha, cajado ou foco com Essence of Sorcery',
    resumo: 'Garanta o dano de magia com a essence e procure os outros mods de conjurador antes e depois.',
    alvo: {
      quer: "Dano de magia (prefixo, garantido pela essence) e mais um ou dois mods de conjurador, como níveis de habilidades de magia ou velocidade de conjuração.",
      pronto: "O dano das suas magias subiu em relação à arma atual.",
      desista: "O item mágico não tem nenhum mod de conjurador, ou já tem dano de magia (a essence não acrescentaria nada)."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: moedas comuns, uma essence e alguns Exalted Orbs por tentativa.',
    itens: ['arma-magia'],
    objetivos: ['magia'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Dano de magia em varinha', classe: 'Wands', base: 'Withered Wand', familia: 'WandMoreSpellDamage' },
      { titulo: 'Níveis de habilidade de magia em varinha', classe: 'Wands', base: 'Withered Wand', familia: 'GlobalIncreaseSpellSkillGemLevelWeapon' },
      { titulo: 'Velocidade de conjuração em varinha', classe: 'Wands', base: 'Withered Wand', familia: 'IncreasedCastSpeed' }
    ],
    moedas: [
      ["Arcanist's Etcher", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Essence of Sorcery", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas de varinha, cajado ou foco com {{ilvl}} alto',
      'Arcanist\'s Etchers para a {{qualidade}}, em varinhas e cajados',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Essence of Sorcery (normal ou Greater)',
      'Alguns {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Procure um mod de conjurador no item mágico',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}}. Bons achados: níveis extras para habilidades de magia (um {{prefixo}} em varinhas e cajados), velocidade de conjuração ou chance de crítico com magias (ambos {{sufixo|sufixos}}).',
        sucesso: 'Um desses mods com valor bom, e o item ainda sem dano de magia.',
        falha: 'Passe para a próxima base.'
      },
      {
        titulo: 'Use a Essence of Sorcery',
        texto: 'Aplique a {{essence}} no item mágico. Ele vira raro com dano de magia garantido.',
        porque: 'Na versão normal, ela dá de 32% a 36% em varinhas, de 51% a 57% em cajados e de 16% a 17% em focos. O dano de magia é um prefixo, então o item mágico precisa estar sem ele.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, atrás do que ainda falta para a sua build.',
        sucesso: 'O dano das suas magias subiu em relação à arma atual.',
        falha: 'Se vierem mods inúteis, pare e recomece em outra base.'
      },
      {
        titulo: 'Encaixe runas',
        texto: 'Varinhas e cajados aceitam {{socket|sockets}}. Neles, as {{runa|runas}} Desert, Glacial e Storm dão dano extra de fogo, frio ou raio: de 12% (Lesser) a 18% (Perfect) do dano, somado ao que a magia já causa.',
        sucesso: 'As runas entraram.'
      },
      {
        titulo: 'Suba a qualidade por último',
        texto: 'Em varinha ou cajado, use os Arcanist\'s Etchers até a {{qualidade}} parar de subir. O jogo diz que, em equipamento que concede habilidade, a qualidade dá um bônus a essa habilidade; o valor depende da habilidade.',
        sucesso: 'Arma pronta.'
      }
    ],
    erros: [
      'Esquecer que a essence mantém os mods do item mágico: comece por um item mágico bom.',
      'Ignorar os níveis de habilidade. Para conjuradores, costumam valer mais que o dano percentual.'
    ],
    proximo: 'Em outro item, a Essence of Alacrity garante velocidade de conjuração e a Essence of Seeking garante chance de crítico. Um item só guarda um mod de essence. Para níveis de habilidade de magia garantidos, veja a receita de varinha ou cajado com Perfect Essence of Sorcery; desde a 1.0 esses níveis são prefixos.'
  },

  {
    id: 'varinha-niveis',
    icone: "Perfect Essence of Sorcery",
    titulo: 'Varinha ou cajado com níveis de magia (1.0)',
    resumo: 'Um roteiro para a 1.0: sufixos primeiro, depois a Perfect Essence of Sorcery para garantir os níveis de habilidade de magia, e por fim os prefixos. Vem de um único guia da 1.0 e não foi testado no jogo.',
    alvo: {
      quer: "+2 níveis de todas as habilidades de magia em varinha (+3 em cajado), garantidos pela Perfect Essence, com sufixos de conjurador e prefixos de dano.",
      pronto: "A arma tem o mod da Perfect Essence, os sufixos que você queria e pelo menos um prefixo de dano de magia.",
      desista: "Os Exalted Orbs deram dois sufixos inúteis seguidos. Pare antes de gastar a Perfect Essence e o omen dela, que são a parte cara."
    },
    metodo: 'Essences e omens',
    dificuldade: 'Média',
    custo: 'Médio a alto: o Omen of Sinistral Crystallisation costuma ser a peça mais cara. Veja a tabela de custo.',
    itens: ['arma-magia'],
    objetivos: ['magia', 'completar'],
    orcamentos: ['medio', 'alto'],
    tiers: [
      { titulo: 'Níveis de habilidade de magia em varinha (prefixo desde a 1.0)', classe: 'Wands', base: 'Withered Wand', familia: 'GlobalIncreaseSpellSkillGemLevelWeapon' },
      { titulo: 'Velocidade de conjuração em varinha', classe: 'Wands', base: 'Withered Wand', familia: 'IncreasedCastSpeed' }
    ],
    moedas: [
      ["Greater Orb of Transmutation", 3],
      ["Greater Orb of Augmentation", 3],
      ["Regal Orb", 1],
      ["Omen of Dextral Exaltation", 2],
      ["Exalted Orb", 4],
      ["Omen of Sinistral Crystallisation", 1],
      ["Perfect Essence of Sorcery", 1],
      ["Omen of Sinistral Exaltation", 2]
    ],
    materiais: [
      'Várias {{base|bases}} brancas de varinha ou cajado com {{ilvl}} 81 ou mais',
      'Greater Orbs of Transmutation e Greater Orbs of Augmentation',
      'Um {{regal|Regal Orb}} e alguns {{exalted|Exalted Orbs}}',
      'Omen of Dextral Exaltation e Omen of Sinistral Exaltation',
      'Uma Perfect Essence of Sorcery e um Omen of Sinistral Crystallisation'
    ],
    passos: [
      {
        titulo: 'Ache um bom sufixo no item mágico',
        texto: 'Use Greater Orb of Transmutation e Greater Orb of Augmentation em várias bases até sair um {{sufixo}} bom, de preferência velocidade de conjuração.',
        porque: 'É a etapa barata. As versões Greater só sorteiam mods de nível 44 ou mais, o que tira os tiers mais fracos do sorteio (veja {{maiores|moedas Greater e Perfect}}).',
        sucesso: 'Item mágico com um sufixo de conjurador bom.',
        falha: 'Sufixo inútil. Passe para a próxima base.'
      },
      {
        titulo: 'Vire raro com Regal Orb, não com essence',
        texto: 'Use um {{regal|Regal Orb}}. Não use uma {{essence}} comum aqui.',
        porque: 'O texto do jogo diz que um item só pode ter um mod "crafted". Uma essence agora ocuparia esse lugar, e a Perfect Essence do passo 4 não entraria.'
      },
      {
        titulo: 'Preencha os sufixos',
        texto: 'Ative um Omen of Dextral Exaltation e use um {{exalted|Exalted Orb}}; repita até os três sufixos estarem ocupados.',
        porque: 'O {{omen}} faz o Exalted Orb adicionar só sufixo. Assim os prefixos ficam livres para os passos seguintes.',
        sucesso: 'Três sufixos, com pelo menos dois que servem.',
        falha: 'Dois sufixos inúteis. Pare aqui: o que vem depois é a parte cara.'
      },
      {
        titulo: 'Garanta os níveis com a Perfect Essence',
        texto: 'Ative o Omen of Sinistral Crystallisation e use a Perfect Essence of Sorcery. Ela remove um mod e coloca "+2 to Level of all Spell Skills" em varinha, ou +3 em cajado.',
        porque: 'A Perfect Essence remove um mod aleatório; com esse omen, só remove prefixo, e os sufixos que você montou ficam intactos. Desde a 1.0 os níveis de habilidade de magia são prefixos nessas armas.',
        sucesso: 'O mod de níveis entrou e os sufixos continuam lá.',
        falha: 'O guia não diz o que acontece se o item não tiver nenhum prefixo para remover. Se o jogo recusar, adicione um prefixo antes.'
      },
      {
        titulo: 'Complete os prefixos',
        texto: 'Ative um Omen of Sinistral Exaltation e use um {{exalted|Exalted Orb}} para cada prefixo livre, atrás de dano de magia.',
        porque: 'Com os sufixos cheios, o omen nem seria obrigatório, mas ele evita surpresa se algum sufixo saiu no caminho. A alternativa do guia é um {{osso|Preserved Jawbone}}, para escolher o prefixo entre três.',
        sucesso: 'Arma com níveis, dano de magia e os sufixos certos.'
      },
      {
        titulo: 'Runas e qualidade por último',
        texto: 'Encaixe as {{runa|runas}} e use os Arcanist\'s Etchers até a {{qualidade}} parar de subir.',
        sucesso: 'Arma pronta.'
      }
    ],
    erros: [
      'Usar uma essence comum no começo: ela ocupa o único lugar de mod "crafted" e a Perfect Essence deixa de servir.',
      'Usar a Perfect Essence sem o omen, com os sufixos já prontos.',
      'Seguir este roteiro em cetro ou foco: a Perfect Essence of Sorcery só lista varinha e cajado.'
    ],
    proximo: 'Se o orçamento não chega, a receita com Essence of Sorcery comum dá dano de magia garantido por muito menos.'
  },

  {
    id: 'dois-de-uma-vez',
    icone: "Omen of Greater Exaltation",
    titulo: 'Dois mods de tier alto de uma vez',
    resumo: 'Três peças juntas: um omen escolhe o lado, o Omen of Greater Exaltation faz o orb adicionar dois mods e o Perfect Exalted Orb tira os tiers fracos do sorteio. Serve para duas resistências altas ou dois prefixos de dano.',
    alvo: {
      quer: "Dois mods bons do mesmo lado: duas resistências (sufixos) numa armadura ou acessório, ou dois prefixos de dano numa arma.",
      pronto: "Os dois mods novos são do tipo que a build usa. Cole o item na tela Colar item para conferir os tiers.",
      desista: "Entraram dois mods que a build não usa: os dois espaços foram gastos de uma vez. Só continue se o item ainda valer a troca de mods, que custa bem mais."
    },
    metodo: 'Omens',
    dificuldade: 'Média',
    custo: 'Alto: um Perfect Exalted Orb e dois omens por tentativa, e o resultado ainda é sorteio.',
    itens: TODOS,
    objetivos: ['resistencias', 'elemental'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Dextral Exaltation", 1],
      ["Omen of Greater Exaltation", 1],
      ["Perfect Exalted Orb", 1]
    ],
    moedasOpcao: {
      titulo: 'Se os dois espaços livres forem prefixos',
      moedas: [
        ["Omen of Sinistral Exaltation", 1],
        ["Omen of Greater Exaltation", 1],
        ["Perfect Exalted Orb", 1]
      ]
    },
    materiais: [
      'Um item raro que já valha o gasto, com dois espaços {{livre|livres}} do mesmo lado',
      'Um Perfect Exalted Orb',
      'Omen of Greater Exaltation',
      'Omen of Dextral Exaltation (sufixos) ou Omen of Sinistral Exaltation (prefixos)'
    ],
    passos: [
      {
        titulo: 'Confira os dois espaços e o item level',
        texto: 'Cole o item na tela Colar item. Você precisa de dois espaços {{livre|livres}} do lado que quer: {{sufixo|sufixos}} para resistências, {{prefixo|prefixos}} para dano em arma. Veja também o {{ilvl|item level}}: quanto mais alto, mais tiers bons entram no sorteio.',
        porque: 'O Omen of Greater Exaltation só funciona com dois espaços livres. Se um deles estiver do outro lado, o omen de lado obriga o orb a usar só o lado escolhido, e sobra um mod sem lugar.'
      },
      {
        titulo: 'Ative os dois omens',
        texto: 'Com os dois {{omen|omens}} no inventário, clique com o botão direito em cada um. Use o Omen of Dextral Exaltation para sufixos ou o Omen of Sinistral Exaltation para prefixos, e o Omen of Greater Exaltation junto.',
        porque: 'Um omen escolhe o lado e o outro dobra a quantidade. Os dois são gastos no mesmo orb.'
      },
      {
        titulo: 'Use o Perfect Exalted Orb',
        texto: 'Aplique o Perfect Exalted Orb. Ele adiciona dois mods do lado escolhido, sem os tiers mais fracos, porque as moedas {{maiores|Perfect}} só sorteiam mods a partir de um nível mínimo.',
        sucesso: 'Entraram dois mods que a build usa, em tiers altos.',
        falha: 'Entrou um mod bom e um ruim, ou dois ruins. O omen escolhe o lado, não o mod: resistência a caos, atributos e outros sufixos continuam no sorteio.'
      }
    ],
    erros: [
      'Usar em item com um espaço só: o segundo mod não tem onde entrar.',
      'Usar em item de item level baixo: o Perfect Exalted Orb custa caro justamente para alcançar tiers que só existem em item level alto.',
      'Contar com duas resistências certas: o site não sabe a chance, porque o jogo não divulga os pesos dos mods.',
      'Esquecer de ativar um dos omens antes de usar o orb.'
    ],
    proximo: 'A combinação vem de dois guias da versão 1.0 e não foi testada no jogo por este site. Para pedir mods e tiers específicos e ver o plano inteiro, use o Planejar.'
  },
  {
    id: 'exalted-omens',
    icone: "Omen of Dextral Exaltation",
    titulo: 'Preencher espaços vazios com controle',
    resumo: 'Use omens para decidir se o Exalted Orb adiciona prefixo ou sufixo, e moedas Greater ou Perfect para evitar mods fracos.',
    alvo: {
      quer: "Um mod útil no lado que você escolheu: prefixo (vida, defesas, dano) ou sufixo (resistências, atributos, velocidades).",
      pronto: "O mod novo é um que a build usa. Para conferir o tier, cole o item na tela Colar item.",
      desista: "Entrou um mod ruim: o espaço foi gasto. Só continue se ainda houver espaço livre e o item valer outro Exalted Orb."
    },
    metodo: 'Omens',
    dificuldade: 'Média',
    custo: 'Médio a alto: omens e moedas Greater ou Perfect custam bem mais que as comuns.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Omen of Dextral Exaltation", 1],
      ["Greater Exalted Orb", 1]
    ],
    materiais: [
      'Um item raro bom com pelo menos um {{livre|afixo livre}}',
      '{{exalted|Exalted Orbs}}, de preferência {{maiores|Greater ou Perfect}}',
      'Omen of Sinistral Exaltation (prefixos) ou Omen of Dextral Exaltation (sufixos)'
    ],
    passos: [
      {
        titulo: 'Conte os espaços livres',
        texto: 'Segure Alt e conte {{prefixo|prefixos}} e {{sufixo|sufixos}}. Um raro aceita 3 de cada. Anote onde está o espaço vazio e o que você quer nele.',
        porque: 'Vida e defesas são prefixos; resistências e atributos são sufixos. Saber o lado do espaço diz qual omen usar.'
      },
      {
        titulo: 'Ative o omen',
        texto: 'Com o {{omen}} no inventário, clique nele com o botão direito para ativar. O Sinistral Exaltation faz o próximo Exalted Orb adicionar só prefixos; o Dextral Exaltation, só sufixos.',
        porque: 'Sem omen, o Exalted escolhe entre todos os mods possíveis. Com ele, os mods do outro lado ficam fora do sorteio.'
      },
      {
        titulo: 'Use o Exalted Orb',
        texto: 'Aplique o {{exalted|Exalted Orb}}. As versões {{maiores|Greater e Perfect}} só sorteiam mods de nível mínimo 35 e 50, o que elimina os tiers mais fracos.',
        sucesso: 'Entrou um mod útil no lado certo.',
        falha: 'Entrou um mod ruim. O espaço foi gasto: para tentar de novo, é preciso remover um mod, o que é assunto da receita de trocar um mod ruim.'
      }
    ],
    erros: [
      'Usar moeda Perfect em item de ilvl baixo: é desperdício, porque o item não alcança os mods de nível alto que a moeda existe para garantir.',
      'Gastar um omen de lado quando só um lado tem espaço: o Exalted Orb já iria para lá.',
      'Esquecer de ativar o omen antes de usar o orb.'
    ],
    proximo: 'O Omen of Greater Exaltation faz um único Exalted Orb adicionar dois mods; o item precisa ter dois espaços livres.'
  },

  {
    id: 'trocar-mod',
    icone: "Chaos Orb",
    titulo: 'Trocar um mod ruim de um raro',
    resumo: 'O Chaos Orb remove um mod aleatório e coloca outro. Com o Omen of Whittling, ele remove o mod de nível mais baixo. O omen é caro: veja o custo antes.',
    alvo: {
      quer: "O mod ruim fora do item e um mod útil no lugar, sem perder os bons.",
      pronto: "O mod que entrou é melhor que o que saiu.",
      desista: "O mod de nível mais baixo passou a ser um mod bom: com o Omen of Whittling, o próximo Chaos Orb tiraria esse."
    },
    metodo: 'Chaos Orb',
    dificuldade: 'Média',
    custo: 'Alto, e com risco: o omen custa muito mais que o Chaos Orb, e sem ele o orb pode remover o melhor mod do item.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Whittling", 1],
      ["Chaos Orb", 1]
    ],
    materiais: [
      'Um item raro com um mod claramente pior que os outros',
      '{{chaos|Chaos Orbs}}',
      'Omen of Whittling, ou Omen of Sinistral ou Dextral Erasure'
    ],
    passos: [
      {
        titulo: 'Identifique o mod ruim',
        texto: 'Descubra se o mod ruim é o de nível mais baixo do item e se ele é {{prefixo}} ou {{sufixo}}. O "nível" aqui é o item level que o mod exige, não o número do {{tier}}, e o jogo não mostra esse número: cole o item na tela Colar item, que mostra o nível de cada mod e qual deles o omen removeria.',
        porque: 'Isso decide qual omen protege os mods bons. Um mod T3 de uma família pode ter nível mais alto que um T1 de outra, então comparar só os tiers engana.'
      },
      {
        titulo: 'Escolha a proteção',
        texto: 'Se o mod ruim for o de nível mais baixo, ative um Omen of Whittling: o próximo Chaos Orb remove esse mod, desde que nenhum outro empate com ele no nível. Se não for, use o Omen of Sinistral Erasure (remove só prefixos) ou Dextral Erasure (remove só sufixos) para ao menos limitar o lado.',
        porque: 'Sem {{omen}}, o Chaos Orb pode remover qualquer mod do item, inclusive o melhor.'
      },
      {
        titulo: 'Use o Chaos Orb',
        texto: 'Aplique o {{chaos|Chaos Orb}}. Ele remove um mod e adiciona outro aleatório.',
        sucesso: 'O mod ruim saiu e entrou um melhor.',
        falha: 'O mod novo também é ruim. Dá para repetir, mas confira antes se ele continua sendo o de nível mais baixo. Se dois mods empatarem no nível mais baixo, o omen não garante qual sai.'
      }
    ],
    erros: [
      'Usar Chaos Orb sem omen em item que já é bom. Sem omen, ele pode tirar qualquer mod, inclusive os melhores.',
      'Confundir com o Chaos Orb do primeiro jogo: aqui ele troca um mod só, não o item inteiro.'
    ],
    proximo: 'O Orb of Annulment remove um mod sem colocar outro, e também tem omens para escolher o lado.'
  },

  {
    id: 'dessacrar',
    icone: "Preserved Rib",
    titulo: 'Escolher um mod com ossos do Abyss',
    resumo: 'Dessacrar um item adiciona um mod oculto. Na Well of Souls você vê três opções e fica com uma.',
    alvo: {
      quer: "Um mod escolhido por você entre três opções, no espaço que estava livre.",
      pronto: "Uma das três opções é um mod que a build usa.",
      desista: "Nenhuma opção serviu. Fique com a menos ruim e pare: tentar de novo exige remover o mod dessacrado, o que é caro."
    },
    metodo: 'Abyss',
    dificuldade: 'Média',
    custo: 'Médio: um osso por item. Ossos caem no Abyss.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Um item raro com um {{livre|afixo livre}}',
      'Um {{osso}} do tipo certo: Rib (armaduras), Collarbone (anel, amuleto ou cinto) ou Jawbone (armas e aljavas)',
      'Opcional: Omen of Sinistral Necromancy ou Omen of Dextral Necromancy, para escolher o lado',
      'Acesso à {{poco|Well of Souls}}'
    ],
    passos: [
      {
        titulo: 'Confira o espaço livre',
        texto: 'Segure Alt e veja se há {{livre|afixo livre}}. Em peitoral, elmo, luvas, botas e escudos, os mods exclusivos do Abyss são todos {{sufixo|sufixos}}; segundo os guias, o osso também pode oferecer mods comuns, inclusive prefixos.',
        porque: 'Só dessacre com espaço livre. Em item cheio o osso funciona, mas o texto do jogo avisa: "If modifiers are full then a random modifier is also removed". Você perde um mod aleatório, que pode ser o melhor.'
      },
      {
        titulo: 'Escolha o lado, se quiser',
        texto: 'Se o item tiver espaço livre dos dois lados, um {{omen}} decide onde o mod entra: o Omen of Sinistral Necromancy faz o osso adicionar só prefixos; o Omen of Dextral Necromancy, só sufixos. Ative com o botão direito antes de usar o osso.',
        porque: 'Este passo é opcional. Sem omen, o mod dessacrado pode cair em qualquer lado que tenha espaço.'
      },
      {
        titulo: 'Use o osso',
        texto: 'Aplique o {{osso}} no item raro. Ele ganha um mod dessacrado ainda oculto.',
        porque: 'Os ossos Gnawed só funcionam em itens até ilvl 64. Os Ancient só sorteiam mods de nível 40 ou mais.'
      },
      {
        titulo: 'Revele na Well of Souls',
        texto: 'Leve o item à {{poco|Well of Souls}}. Ela mostra três mods e você escolhe um.',
        sucesso: 'Uma das três opções serve para a sua build.',
        falha: 'Nenhuma opção é boa. Escolha a menos ruim: um item só guarda um mod dessacrado por vez. Para tentar de novo é preciso tirar esse mod antes, o que é caro: veja a receita de refazer a dessacração.'
      }
    ],
    erros: [
      'Dessacrar um item cheio: o osso remove um mod aleatório para abrir espaço, e pode ser um mod bom.',
      'Gastar um osso caro em item que você pretende trocar logo. Na campanha, prefira os ossos Gnawed, que são baratos.'
    ],
    proximo: 'O Omen of Abyssal Echoes permite sortear as três opções de novo, uma vez. E o Omen of Light com um Orb of Annulment remove só o mod dessacrado, liberando o item para outro osso.'
  },

  {
    id: 'acabamento',
    icone: "Vaal Orb",
    titulo: 'Aposta final: santificar ou corromper',
    resumo: 'Com o item pronto, dá para arriscar um último ganho: santificar mexe só nos números; corromper pode dar um encantamento ou um socket a mais, ou estragar a peça.',
    alvo: {
      quer: "Um ganho extra em uma peça que já está pronta: números maiores (santificar) ou um encantamento de corrupção ou socket a mais (corromper).",
      pronto: "Santificar: os mods que importam subiram ou ficaram iguais. Corromper: veio um encantamento útil ou um socket a mais, e os mods continuam os mesmos.",
      desista: "Você não tem uma peça reserva e não pode ficar sem esta. As duas apostas são definitivas e as duas podem piorar o item."
    },
    metodo: 'Omen of Sanctification ou Vaal Orb',
    dificuldade: 'Fácil de fazer, arriscado',
    custo: 'Corromper custa um Vaal Orb, que é barato: o custo real é o risco. Santificar pede um Omen of Sanctification e um Divine Orb, bem mais caros.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Vaal Orb", 1]
    ],
    moedasOpcao: { titulo: 'Se for santificar em vez de corromper', moedas: [["Omen of Sanctification", 1], ["Divine Orb", 1]] },
    materiais: [
      'Um item raro pronto, com todos os mods que você quer',
      'Para corromper: um Vaal Orb',
      'Para santificar: um Omen of Sanctification e um {{divine|Divine Orb}}'
    ],
    passos: [
      {
        titulo: 'Termine o item antes',
        texto: 'Feche todos os afixos, leve a {{qualidade}} ao máximo, abra os {{socket|sockets}} e coloque as runas. Só então pense na aposta final.',
        porque: 'O texto do jogo diz que a maior parte dos métodos de craft não funciona em item corrompido nem em item santificado. Tudo o que faltar depois da aposta fica faltando para sempre.'
      },
      {
        titulo: 'Escolha uma das duas apostas',
        texto: 'Se a peça já é boa e você só quer números melhores, santifique. Se quer um encantamento de corrupção ou um socket a mais e aceita perder a peça, corrompa.',
        porque: 'O texto do jogo diz o mesmo dos dois estados: a maior parte dos métodos de craft não funciona em item corrompido nem em item santificado. Segundo guias, isso inclui uma aposta depois da outra.'
      },
      {
        titulo: 'Caminho de menor risco: santificar',
        texto: 'Ative o Omen of Sanctification (botão direito) e use um Divine Orb no item raro. Cada mod tem o valor multiplicado por algo entre 78% e 122%.',
        porque: 'A faixa de 78% a 122% é o texto do jogo. Os mods nunca são trocados, só os números mudam; segundo guias, podem passar do máximo do tier.',
        sucesso: 'Os mods que importam subiram.',
        falha: 'Algum número caiu. Não há como tentar de novo: o item já está santificado.'
      },
      {
        titulo: 'Caminho arriscado: corromper',
        texto: 'Use o Vaal Orb no item. Segundo o guia de corrupção do Maxroll (atualizado para a 1.0), em item mágico ou raro o resultado é um destes: nada acontece; de 1 a 3 mods são sorteados de novo; o item ganha um encantamento de corrupção, fora dos seis afixos; ou vem um resultado especial: um socket além do limite (elmo, luvas, botas, peitoral, escudo, foco e armas de ataque) ou qualidade acima do máximo, até 23% (varinha e cajado).',
        porque: 'O jogo não divulga a chance de cada resultado, e os patch notes da 1.0 não citam mudança nessa lista. A tela Colar item mostra quais encantamentos a sua base aceita.',
        sucesso: 'Veio um encantamento útil ou um socket a mais.',
        falha: 'Os mods foram sorteados de novo ou os números caíram. O item fica assim.'
      },
      {
        titulo: 'Opcional: depois da corrupção',
        texto: 'Um item corrompido ainda aceita três moedas. O Orb of Sacrifice melhora o encantamento de corrupção, uma vez só, e remove um mod aleatório. O Vaal Siphoner, em anéis, amuletos e cintos, drena um mod aleatório e melhora os números dos outros. O Architect\'s Orb muda o item de forma imprevisível ou o destrói.',
        porque: 'São os textos do jogo. Todas custam um mod ou arriscam o item inteiro: só valem em peça que já deu certo e que você aceita perder.'
      }
    ],
    erros: [
      'Corromper antes de fazer qualidade, sockets e runas.',
      'Apostar na única peça que você tem para aquele espaço.',
      'Confundir os dois: o Omen of Sanctification funciona com o Divine Orb, não com o Vaal Orb.',
      'Usar um Vaal Infuser sem saber que ele pode corromper o item.'
    ],
    proximo: 'Os Vaal Infusers levam a qualidade até 10% acima do máximo, com chance de corromper. O Hinekora\'s Lock mostra o resultado da próxima moeda antes de você confirmar, mas é caríssimo.'
  },
  {
    id: 'catalisadores',
    icone: "Flesh Catalyst",
    titulo: 'Fortalecer anéis e amuletos com catalisadores',
    resumo: 'Catalisadores dão qualidade a anéis e amuletos, aumentando os mods de um tipo sem mexer em mais nada.',
    alvo: {
      quer: "Valores maiores nos mods de um tipo (vida, resistências, dano e outros) de um anel ou amuleto, sem trocar nenhum mod.",
      pronto: "A qualidade chegou ao máximo (20% por padrão) e os números dos mods daquele tipo subiram."
    },
    metodo: 'Catalysts',
    dificuldade: 'Muito fácil',
    custo: 'Médio: cerca de vinte catalisadores do mesmo tipo para chegar a 20%; a tabela de custo traz o preço do dia. Eles vêm do Breach, pela Genesis Tree, e não caem de monstros.',
    itens: ['acessorio'],
    objetivos: ['completar', 'vida-res'],
    orcamentos: ['medio', 'alto'],
    moedas: [
      ["Flesh Catalyst", 20]
    ],
    materiais: [
      'Um anel ou amuleto que você já usa e pretende manter',
      'Vários {{catalisador|catalisadores}} do mesmo tipo, como o Flesh Catalyst para vida'
    ],
    passos: [
      {
        titulo: 'Escolha o tipo de catalisador',
        texto: 'Veja qual mod do item mais importa. O Flesh Catalyst fortalece mods de vida; o Neural, de mana; Xoph, Tul e Esh fortalecem fogo, frio e raio; o Adaptive, atributos.',
        porque: 'Cada {{catalisador}} só afeta um tipo de mod. Escolha o que cobre o melhor mod do item.'
      },
      {
        titulo: 'Aplique até o máximo',
        texto: 'Use os catalisadores no anel ou amuleto até a {{qualidade}} parar de subir. O máximo padrão é 20%.',
        porque: 'É um upgrade sem risco: não troca, não remove e não sorteia nenhum mod.',
        sucesso: 'Os valores dos mods daquele tipo aumentaram.'
      },
      {
        titulo: 'Não misture tipos',
        texto: 'Aplicar um catalisador de outro tipo substitui a qualidade anterior. Fique em um tipo só por item.',
        falha: 'Se trocar de tipo, a qualidade antiga é perdida e você recomeça.'
      },
      {
        titulo: 'Opcional: use a qualidade para direcionar um Exalted Orb',
        texto: 'Se o item ainda tem {{livre|afixo livre}}, ative o Omen of Catalysing Exaltation antes de usar um {{exalted|Exalted Orb}}. O omen consome toda a qualidade de catalisador e aumenta a chance de entrar um mod daquele tipo. Depois, aplique os catalisadores de novo.',
        porque: 'Só aumenta a chance, não garante. Os guias avisam que não é totalmente confiável.'
      }
    ],
    erros: [
      'Usar em cinto: catalisadores funcionam em anéis e amuletos.',
      'Gastar em item provisório. Guarde para peças que vão ficar na build.'
    ],
    proximo: 'O Omen of Catalysing Exaltation consome a qualidade de catalisador do item para aumentar a chance de o próximo Exalted Orb adicionar um mod daquele tipo. Para joias existem os catalisadores Refined, que funcionam do mesmo jeito.'
  },
  {
    id: 'essence-resistencia',
    icone: "Essence of Insulation",
    titulo: 'Resistência garantida com essences',
    resumo: 'Cada elemento tem a sua essence: Insulation para fogo, Thawing para frio e Grounding para raio. Funcionam em armaduras, cintos, anéis e amuletos.',
    alvo: {
      quer: "A resistência que falta na build (sufixo, garantida pela essence) e vida (prefixo).",
      pronto: "Vida e duas resistências fazem uma peça boa para a campanha e o começo dos mapas.",
      desista: "Os Exalted Orbs trouxeram mods ruins. Pare: o que a essence garantiu continua lá, e a peça pode servir assim."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: uma essence e de 1 a 3 Exalted Orbs por tentativa.',
    itens: ['acessorio', 'armadura', 'botas'],
    objetivos: ['resistencias', 'vida-res'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Resistência a fogo natural', classe: 'Rings', base: 'Iron Ring', familia: 'FireResistance' }
    ],
    moedas: [
      ["Orb of Transmutation", 1],
      ["Orb of Augmentation", 1],
      ["Essence of Insulation", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas com {{ilvl}} alto',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'A essence do elemento que falta: Insulation (fogo), Thawing (frio) ou Grounding (raio)',
      'Alguns {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Descubra qual resistência falta',
        texto: 'Abra a ficha do personagem. O objetivo é 75% em fogo, frio e raio. Escolha a essence do elemento mais baixo.',
        porque: 'Em armaduras, uma {{runa}} resolve o mesmo problema mais barato. A essence compensa em anéis, amuletos e cintos, que não têm {{socket|sockets}}.'
      },
      {
        titulo: 'Prepare um item mágico com vida',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}} em várias bases. Você quer vida no {{prefixo}} e o {{sufixo}} sem a resistência que a essence vai dar.',
        porque: 'A resistência é um sufixo. Procurando a vida antes, o item raro já nasce com os dois mods principais.'
      },
      {
        titulo: 'Use a essence',
        texto: 'Aplique a {{essence}} no item mágico. Ele vira raro com a resistência garantida: de 11% a 15% na Lesser, de 21% a 25% na normal e de 31% a 35% na Greater.',
        sucesso: 'O item ficou com vida e a resistência que faltava.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, atrás de mais uma resistência.',
        sucesso: 'Duas resistências e vida fazem um acessório bom para a campanha e o começo dos mapas.',
        falha: 'Se vierem mods ruins, pare. Não dá para desfazer.'
      }
    ],
    erros: [
      'Usar a essence em item mágico com dois mods ruins: ela mantém o que já está no item.',
      'Gastar essence em armadura quando uma runa daria a mesma resistência.'
    ],
    proximo: 'A Essence of Ruin faz o mesmo para resistência a caos, com valores menores.'
  },

  {
    id: 'arma-elemental',
    icone: "Essence of Flames",
    titulo: 'Arma elemental com essences',
    resumo: 'As essences Flames, Ice e Electricity garantem dano de fogo, frio ou raio adicionado na arma.',
    alvo: {
      quer: "Dano adicionado de um elemento (prefixo, garantido pela essence) e mais mods que aumentam o dano, como outro elemento ou velocidade de ataque (sufixo).",
      pronto: "O dano por segundo mostrado na arma passou o da arma atual.",
      desista: "O item mágico já tem o elemento da essence, ou os Exalted Orbs trouxeram mods que não aumentam o dano."
    },
    metodo: 'Essences',
    dificuldade: 'Fácil',
    custo: 'Baixo a médio: moedas comuns, uma essence e alguns Exalted Orbs por tentativa.',
    itens: ['arma'],
    objetivos: ['elemental'],
    orcamentos: ['baixo', 'medio'],
    tiers: [
      { titulo: 'Dano de fogo adicionado (duas mãos)', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'LocalFireDamage' },
      { titulo: 'Dano elemental percentual', classe: 'Two Hand Maces', base: 'Felled Greatclub', familia: 'IncreasedWeaponElementalDamagePercent' }
    ],
    moedas: [
      ["Blacksmith's Whetstone", 4],
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Essence of Flames", 1],
      ["Exalted Orb", 3]
    ],
    materiais: [
      'Várias {{base|bases}} brancas da arma que sua build usa, do tipo mais alto disponível',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Essence of Flames (fogo), Ice (frio) ou Electricity (raio)',
      'Alguns {{exalted|Exalted Orbs}}'
    ],
    passos: [
      {
        titulo: 'Procure dano elemental no item mágico',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}}. Você quer um segundo elemento adicionado, "increased Elemental Damage with Attacks" ou velocidade de ataque.',
        porque: 'Uma arma elemental forte empilha vários mods de dano elemental. Os três elementos adicionados e o dano elemental percentual são todos {{prefixo|prefixos}}, e só cabem três.',
        sucesso: 'Um desses mods com valor bom, sem o elemento que a essence vai dar.',
        falha: 'Passe para a próxima base.'
      },
      {
        titulo: 'Use a essence do elemento',
        texto: 'Aplique a {{essence}} no item mágico. Ele vira raro com o dano daquele elemento garantido.',
        porque: 'A Essence of Flames normal adiciona de 20–24 a 32–37 de fogo em armas de uma mão e de 27–34 a 41–52 em armas de duas mãos. A Greater quase dobra isso.'
      },
      {
        titulo: 'Preencha com Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, atrás de mais dano elemental ou velocidade de ataque.',
        sucesso: 'O dano por segundo subiu em relação à arma atual.',
        falha: 'Se vierem mods inúteis, pare e recomece em outra base.'
      },
      {
        titulo: 'Encaixe runas elementais',
        texto: 'Em armas, as {{runa|runas}} Desert, Glacial e Storm adicionam dano de fogo, frio e raio.',
        sucesso: 'As runas entraram.'
      },
      {
        titulo: 'Suba a qualidade por último',
        texto: 'Use os Blacksmith\'s Whetstones até a {{qualidade}} parar de subir. Em arma, a qualidade aumenta só o dano físico; se a sua quase não tem dano físico, pule este passo.',
        sucesso: 'Arma pronta.'
      }
    ],
    erros: [
      'Misturar dano físico e elemental na mesma arma sem a build pedir isso.',
      'Usar a essence de um elemento que o item mágico já tem.'
    ],
    proximo: 'Com mais orçamento, o Omen of Sinistral Exaltation direciona os Exalted Orbs para os prefixos, onde está todo o dano elemental.'
  },

  {
    id: 'anular',
    icone: "Orb of Annulment",
    titulo: 'Remover um mod para abrir espaço',
    resumo: 'O Orb of Annulment remove um mod aleatório. Com um omen, ele remove só de um lado do item.',
    alvo: {
      quer: "Um espaço livre no lugar do mod ruim, com os mods bons intactos.",
      pronto: "Saiu o mod ruim. O espaço aberto recebe um Exalted Orb.",
      desista: "Saiu um mod bom. Avalie o item como ficou antes de gastar mais nele."
    },
    metodo: 'Annulment',
    dificuldade: 'Média',
    custo: 'Alto, e com risco: o orb sozinho pode remover o melhor mod, e os omens que o controlam são caros.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Orb of Annulment", 1],
      ["Omen of Dextral Annulment", 1],
      ["Exalted Orb", 1]
    ],
    materiais: [
      'Um item raro cheio, com um mod ruim',
      '{{annulment|Orbs of Annulment}}',
      'Omen of Sinistral Annulment (prefixos) ou Omen of Dextral Annulment (sufixos)',
      '{{exalted|Exalted Orbs}} para preencher o espaço aberto'
    ],
    passos: [
      {
        titulo: 'Veja de que lado está o mod ruim',
        texto: 'Segure Alt, ou use a tela Colar item. Conte quantos mods bons existem do mesmo lado que o ruim.',
        porque: 'O omen limita o lado, mas não escolhe o mod. Se o lado tem um mod ruim e dois ótimos, o orb pode tirar qualquer um dos três, e dois deles são os que você quer manter. O jogo não divulga as chances.'
      },
      {
        titulo: 'Ative o omen do lado certo',
        texto: 'Clique com o botão direito no {{omen}}: Sinistral Annulment remove só prefixos, Dextral Annulment remove só sufixos.',
        porque: 'Sem omen, o {{annulment|Orb of Annulment}} escolhe entre todos os mods do item.'
      },
      {
        titulo: 'Use o Orb of Annulment',
        texto: 'Aplique o orb. Um mod daquele lado é removido e o espaço fica livre.',
        sucesso: 'Saiu o mod ruim. Preencha o espaço com um {{exalted|Exalted Orb}}.',
        falha: 'Saiu um mod bom. O espaço está livre do mesmo jeito: use um Exalted Orb e avalie se o item ainda serve.'
      }
    ],
    erros: [
      'Usar em um lado onde todos os mods são bons, só porque o item está cheio.',
      'Esquecer que mods fraturados não são removidos, o que muda a conta das chances.'
    ],
    proximo: 'O Omen of Light faz o Orb of Annulment remover só mods dessacrados.'
  },

  {
    id: 'essence-perfeita',
    icone: "Perfect Essence of the Body",
    titulo: 'Mod especial com Perfect Essence',
    resumo: 'As Perfect Essences funcionam em item raro: removem um mod aleatório e colocam um mod especial que não aparece de outra forma.',
    alvo: {
      quer: "O mod especial da Perfect Essence no lugar de um mod fraco.",
      pronto: "O mod que saiu era um dos fracos.",
      desista: "Saiu um mod bom. Avalie se a troca compensou: o item só guarda um mod de essence, então não há segunda tentativa."
    },
    metodo: 'Essences',
    dificuldade: 'Média',
    custo: 'Alto, e com risco: a essence remove um mod aleatório antes de colocar o seu, e o omen que protege um lado costuma custar bem mais que ela.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Perfect Essence of the Body", 1],
      ["Omen of Dextral Crystallisation", 1]
    ],
    materiais: [
      'Um item raro do tipo que a Perfect Essence aceita',
      'A Perfect Essence desejada',
      'Omen of Sinistral ou Dextral Crystallisation, para proteger um dos lados'
    ],
    passos: [
      {
        titulo: 'Escolha a essence pelo tipo de item',
        texto: 'Cada Perfect Essence só funciona em certos tipos de item; passe o mouse sobre o nome dela para ver quais. Exemplos: Body dá de 8% a 10% de vida máxima em peitoral; Battle dá +2 ou +3 níveis de habilidades de ataque em armas; Sorcery dá +2 em varinha ou +3 em cajado para habilidades de magia.',
        porque: 'São mods diferentes dos que a versão normal da mesma essence garante.'
      },
      {
        titulo: 'Proteja um lado com o omen',
        texto: 'Ative o {{omen}} com o botão direito: Sinistral Crystallisation faz a essence remover só prefixos, Dextral Crystallisation só sufixos.',
        porque: 'A Perfect Essence remove um mod aleatório. O omen garante que os mods do outro lado ficam intactos.'
      },
      {
        titulo: 'Use a Perfect Essence',
        texto: 'Aplique a {{essence}} no item raro. Um mod sai e o mod garantido entra.',
        sucesso: 'Saiu um mod fraco e entrou o mod especial.',
        falha: 'Saiu um mod bom. O mod especial entrou do mesmo jeito: avalie se a troca compensou.',
        porque: 'Um item só guarda um mod desse tipo (o jogo o chama de "crafted"). Não dá para acumular duas Perfect Essences no mesmo item.'
      }
    ],
    erros: [
      'Usar sem omen em um item com vários mods bons.',
      'Confundir com as essences normais, que funcionam em item mágico.'
    ],
    proximo: 'Três essences iguais viram uma do nível seguinte na Forgemaster\'s Bench, mas só até Greater: as Perfect não saem da bancada. Os {{alloy|Alloys}} do Expedition seguem os mesmos passos, com os mesmos omens: Runic Alloy, Adaptive Alloy, Protective Alloy, Expansive Alloy, Swift Alloy, Cyclonic Alloy, Prismatic Alloy, Mystic Alloy, Sovereign Alloy, Celestial Alloy, Transcendent Alloy, The Runebinder\'s Alloy, The Runefather\'s Alloy. Passe o mouse sobre cada nome para ver o mod.'
  },

  {
    id: 'fraturar',
    icone: "Fracturing Orb",
    titulo: 'Travar um mod com Fracturing Orb',
    resumo: 'O Fracturing Orb trava um mod aleatório do item para sempre. Depois disso, dá para trocar os outros sem medo de perdê-lo.',
    alvo: {
      quer: "O melhor mod do item travado para sempre (fraturado).",
      pronto: "O mod que travou é o excelente. Agora dá para trocar os outros sem risco de perdê-lo.",
      desista: "Travou um mod ruim: ele nunca mais sai. O item só serve se o mod travado for pelo menos razoável."
    },
    metodo: 'Fracturing Orb',
    dificuldade: 'Avançada',
    custo: 'Muito alto: o Fracturing Orb é uma das moedas mais caras, e o mod travado é sorteado.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Fracturing Orb", 1],
      ["Chaos Orb", 10]
    ],
    materiais: [
      'Um item raro com exatamente 4 mods que possam ser fraturados, sendo pelo menos 1 excelente',
      'Um Fracturing Orb',
      '{{chaos|Chaos Orbs}} e {{exalted|Exalted Orbs}} para refazer o resto'
    ],
    passos: [
      {
        titulo: 'Prepare um item com 4 mods',
        texto: 'O Fracturing Orb exige um raro com pelo menos 4 mods que possam ser fraturados, e não funciona em item que já tem um mod fraturado. Com exatamente 4, o orb tem o menor número possível de mods para escolher.',
        porque: 'Cada mod a mais no item é mais uma opção errada para o orb escolher. O jogo não divulga as chances. Mods dessacrados não podem ser fraturados e não contam para os 4.'
      },
      {
        titulo: 'Use o Fracturing Orb',
        texto: 'Aplique o orb. Um mod aleatório é fraturado e fica travado no item.',
        sucesso: 'Travou o mod excelente. Agora ele não sai mais.',
        falha: 'Travou outro mod. O item ainda pode servir se o mod travado for razoável; se for ruim, o investimento foi perdido.'
      },
      {
        titulo: 'Refaça os outros mods',
        texto: 'Com o mod bom travado, use {{chaos|Chaos Orbs}} para trocar os demais e {{exalted|Exalted Orbs}} para preencher espaços. O mod fraturado nunca é removido.',
        porque: 'Com o mod principal travado, dá para insistir no mesmo item sem risco de perdê-lo. Nesta liga, os {{forgemark|Forgemarks}} também criam mods fraturados.'
      }
    ],
    erros: [
      'Usar em item com 5 ou 6 mods, o que reduz a chance de acertar.',
      'Tentar isso antes de dominar as receitas mais baratas. O prejuízo de um erro é grande.'
    ],
    proximo: 'Mods dessacrados não podem ser fraturados. Se a ideia é usar um osso do Abyss no mesmo item, fracture antes.'
  },

  {
    id: 'forgemark',
    icone: "Crimson Iron",
    fase: 'campanha',
    titulo: 'Trocar um mod ruim por um fraturado com Forgemark',
    resumo: 'A mecânica da liga Conquerors of Wraeclast: você marca o mod que não quer, reforja na bancada e ele vira um mod novo, sorteado e travado no item para sempre. O material básico é barato e só funciona em item até item level 64.',
    alvo: {
      quer: "Trocar o pior mod do item por outro do mesmo lado, sem gastar Chaos Orb nem arriscar os mods bons.",
      pronto: "O mod novo serve para a build. Ele fica fraturado: nenhuma moeda o remove nem o troca.",
      desista: "O mod novo saiu ruim. Ele também fica fraturado e não sai mais: o item passa a ter um espaço perdido para sempre. Por isso, use em item barato."
    },
    metodo: 'Forgemark',
    dificuldade: 'Fácil',
    custo: 'Baixo com o material básico, que só serve até item level 64. Greater e Perfect funcionam em qualquer item level e custam muito mais.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Scarlet Hide", 1]
    ],
    moedasOpcao: {
      titulo: 'Com Greater Forgemark, para item de item level alto',
      moedas: [
        ["Incurable Hide", 1]
      ]
    },
    materiais: [
      'Um item raro sem mod {{fraturado}}, com um mod que você não quer',
      'O material do tipo do item: Crimson Iron (armas e aljavas), Scarlet Hide (armaduras e cintos) ou Vermilion Gold (anéis e amuletos)',
      'Acesso à Reforging Bench da liga'
    ],
    passos: [
      {
        titulo: 'Confira o item',
        texto: 'Cole o item na tela Colar item. Ele não pode ter mod {{fraturado}}: o jogo recusa o {{forgemark|Forgemark}} nesse caso. Para o material básico, o {{ilvl|item level}} precisa ser 64 ou menos.',
        porque: 'O limite de 64 vem dos dados do jogo e bate com o relato de jogadores. Acima disso, só os materiais Greater (Sanguine Iron, Incurable Hide, Auric Gold) e Perfect (Sovereign Iron, Undying Hide, Eternal Gold).'
      },
      {
        titulo: 'Escolha o mod que vai sair',
        texto: 'Escolha o pior mod do item. A marca fica do mesmo lado dele: marcar um {{sufixo}} dá um sufixo novo, marcar um {{prefixo}} dá um prefixo novo.',
        porque: 'O mod marcado some na hora e não volta. Marque um mod que você já daria por perdido.'
      },
      {
        titulo: 'Aplique o material',
        texto: 'Clique com o botão direito no material, clique no item e depois no mod escolhido. No lugar dele aparece a linha "Forgemark". Se você colar o item no site nesse ponto, ele mostra a marca e manda reforjar.',
        porque: 'Enquanto a marca não é reforjada, aquele espaço não dá bônus nenhum.'
      },
      {
        titulo: 'Reforje na bancada',
        texto: 'Abra a Reforging Bench, coloque o item e use Reforge. A marca vira um mod {{fraturado}} novo, sorteado entre os mods que o item aceita. No teste deste site, a bancada não cobrou nada.',
        sucesso: 'Saiu um mod útil, agora travado no item. Dá para seguir o craft nos outros mods sem medo de perdê-lo.',
        falha: 'Saiu um mod ruim ou de tier fraco. Ele fica no item para sempre. Um jogador relatou três tiers mínimos seguidos com o material básico.'
      }
    ],
    erros: [
      'Usar no melhor item que você tem: o resultado é sorteio e não dá para desfazer.',
      'Marcar um mod bom achando que ele volta melhor: o mod novo é qualquer um da lista do item, não o mesmo.',
      'Usar outra moeda no item antes de reforjar: o site não sabe o que Chaos Orb, Orb of Annulment ou essences fazem com a marca.',
      'Comprar o material básico para item acima de item level 64.',
      'Confundir com o Upgrading Forgemark (Sanguar Resin, Sanguar Thread ou Sanguar Oil; até o patch 1.0.0c chamavam-se Crimson Copper, Crimson Leather e Crimson Silver), que só existe nos Atos 1 e 2, serve até item level 35 e sobe o tier do mod marcado em vez de trocá-lo.'
    ],
    proximo: 'Esta receita vem do texto e dos dados do jogo, do tutorial da liga e de três itens reais do dono do site. Um deles são luvas de item level 53 coladas antes e depois da reforja: a marca estava num sufixo e virou um sufixo fraturado, os outros quatro mods não mudaram e a bancada não cobrou nada. Greater, Perfect e Bloodvial não foram testados. Um item pode receber mais de uma marca antes de reforjar.'
  },
  {
    id: 'osso-campanha',
    icone: "Gnawed Rib",
    titulo: 'Escolher um mod na campanha com um osso barato',
    resumo: 'Os ossos Gnawed custam pouco e funcionam em itens até item level 64. Na campanha, são o jeito mais barato de escolher um mod entre três em vez de sortear um.',
    alvo: {
      quer: "Um mod que cobre o que falta agora, em geral uma resistência ou vida, escolhido entre três opções.",
      pronto: "Uma das opções cobre o que faltava.",
      desista: "Nenhuma opção serviu. Fique com a menos ruim e siga o jogo: na campanha a peça será trocada em poucos níveis."
    },
    fase: 'campanha',
    metodo: 'Abyss',
    dificuldade: 'Fácil',
    custo: 'Baixo: um osso Gnawed por item, mais alguns Exalted Orbs. A tabela de custo abaixo traz os preços do dia.',
    itens: TODOS,
    objetivos: ['completar', 'vida-res', 'resistencias'],
    orcamentos: ['baixo'],
    moedas: [
      ["Gnawed Rib", 1]
    ],
    materiais: [
      'Um item raro de {{ilvl}} até 64, com um {{livre|afixo livre}}',
      'Um {{osso}} Gnawed do tipo certo: Gnawed Rib (armaduras), Gnawed Collarbone (anel, amuleto ou cinto) ou Gnawed Jawbone (armas e aljavas)',
      'Acesso à {{poco|Well of Souls}}, liberada no Ato 2'
    ],
    passos: [
      {
        titulo: 'Confira o item level e o espaço',
        texto: 'Segure Alt sobre o item raro. O {{ilvl}} precisa ser 64 ou menos, e o item precisa ter pelo menos um {{livre|afixo livre}}. Na dúvida, cole o item na tela Colar item.',
        porque: 'Os ossos Gnawed não funcionam em itens acima do item level 64. Acima disso, o osso equivalente é o Preserved, que custa várias vezes mais.'
      },
      {
        titulo: 'Use o osso Gnawed',
        texto: 'Aplique o {{osso}} no item. Ele ganha um mod dessacrado ainda oculto.',
        porque: 'Um Exalted Orb sorteia um mod e pronto. O osso deixa você escolher entre três.'
      },
      {
        titulo: 'Revele na Well of Souls',
        texto: 'Leve o item à {{poco|Well of Souls}} e escolha um dos três mods mostrados.',
        sucesso: 'Uma das opções cobre o que faltava, como uma resistência ou vida.',
        falha: 'Nenhuma opção é boa. Fique com a menos ruim: na campanha o item será trocado em poucos níveis.'
      },
      {
        titulo: 'Complete com Exalted Orbs e runas, se valer a pena',
        texto: 'Se ainda houver espaço e o item for ficar com você por um tempo, use um {{exalted|Exalted Orb}}. Encaixe {{runa|runas}} nos {{socket|sockets}} para o que faltou.',
        porque: 'Na campanha, Exalted Orbs também são o seu dinheiro. Gaste em peças que você vai usar por vários níveis, como a arma.'
      }
    ],
    erros: [
      'Encher o item de Exalted Orbs antes do osso: sem espaço livre, o osso remove um mod aleatório para entrar. Confira os espaços livres antes.',
      'Guardar ossos Gnawed para o fim do jogo. Eles só funcionam até o item level 64.'
    ],
    proximo: 'Nos mapas, o mesmo método continua com os ossos Preserved, que não têm limite de item level, e com omens que escolhem o lado do mod.'
  },

  {
    id: 'vida-res-completa',
    icone: "Greater Essence of the Body",
    titulo: 'Peça de vida e resistências do começo ao fim',
    resumo: 'O roteiro que os guias da versão 1.0 ensinam: achar dois mods bons no item mágico, garantir o terceiro com uma Greater Essence, preencher com Exalted Orbs e fechar escolhendo o último mod com um osso.',
    alvo: {
      quer: "Vida (prefixo) e duas ou três resistências (sufixos), com um mod garantido pela Greater Essence e o último escolhido com um osso.",
      pronto: "Quatro ou mais mods úteis. Para ver o tier de cada um, cole o item na tela Colar item.",
      desista: "O item mágico tem só um mod bom, ou saíram dois mods ruins seguidos nos Exalted Orbs. Não gaste o osso em peça que não vai usar."
    },
    metodo: 'Essences e Abyss',
    dificuldade: 'Média',
    custo: 'Médio: uma Greater Essence, dois Exalted Orbs e um osso Preserved por tentativa.',
    itens: ['armadura', 'botas', 'acessorio'],
    objetivos: ['vida-res'],
    orcamentos: ['medio'],
    tiers: [
      {
        titulo: 'Vida natural em peitoral',
        classe: 'Body Armours',
        base: 'Rusted Cuirass',
        familia: 'IncreasedLife'
      },
      {
        titulo: 'Resistência a fogo natural',
        classe: 'Rings',
        base: 'Iron Ring',
        familia: 'FireResistance'
      }
    ],
    moedas: [
      ["Orb of Transmutation", 5],
      ["Orb of Augmentation", 5],
      ["Greater Essence of Insulation", 1],
      ["Exalted Orb", 2],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Várias {{base|bases}} brancas de {{ilvl}} alto',
      '{{transmutation|Orbs of Transmutation}} e {{augmentation|Orbs of Augmentation}}',
      'Uma Greater Essence do mod que vai faltar: Greater Essence of the Body (vida), ou Greater Essence of Insulation, Thawing ou Grounding (resistência a fogo, frio ou raio)',
      'Dois {{exalted|Exalted Orbs}}',
      'Um {{osso}} Preserved do tipo certo: Preserved Rib (armaduras) ou Preserved Collarbone (anel, amuleto ou cinto)'
    ],
    passos: [
      {
        titulo: 'Ache um item mágico com dois mods bons',
        texto: 'Use {{transmutation|Transmutation}} e {{augmentation|Augmentation}} em várias bases até um item mágico ficar com dois mods que você quer: por exemplo, vida no {{prefixo}} e uma resistência no {{sufixo}}.',
        porque: 'É a etapa mais barata do craft, então é nela que se insiste. Os guias recomendam só seguir adiante com dois mods bons, não com um.',
        sucesso: 'Dois mods úteis com {{tier}} bom. Separe o item.',
        falha: 'Só um mod bom ou nenhum. Passe para a próxima base.'
      },
      {
        titulo: 'Garanta o terceiro mod com a Greater Essence',
        texto: 'Aplique no item mágico a {{essence}} do mod que falta. Se o item já tem vida, use uma de resistência; se já tem a resistência, use a Greater Essence of the Body.',
        porque: 'A essence faz o papel do Regal Orb, mas com o mod escolhido. A Greater Essence of the Body não funciona em anel: passe o mouse sobre o nome da essence para ver onde ela vale.'
      },
      {
        titulo: 'Use dois Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, deixando um {{livre|afixo livre}} para o osso.',
        sucesso: 'Entrou pelo menos mais um mod útil.',
        falha: 'Dois mods ruins seguidos. Pare aqui e avalie se a peça já serve; não gaste o osso em item que não vai usar.'
      },
      {
        titulo: 'Feche escolhendo o último mod com um osso',
        texto: 'Aplique o {{osso}} Preserved e revele na {{poco|Well of Souls}}, escolhendo um dos três mods.',
        porque: 'Deixar o osso por último faz a escolha entre três acontecer quando você já sabe o que o item precisa.',
        sucesso: 'Peça pronta. Em armaduras, encaixe {{runa|runas}}; em anéis e amuletos, use {{catalisador|catalisadores}}.'
      }
    ],
    erros: [
      'Seguir com um item mágico de um mod bom só, por pressa.',
      'Encher o item de Exalted Orbs e não deixar espaço para o osso.',
      'Usar um osso Preserved em item de item level até 64: ali o Gnawed faz o mesmo por muito menos.'
    ],
    proximo: 'Com mais orçamento, os omens de Exaltation escolhem o lado dos Exalted Orbs, e os de Necromancy escolhem o lado do osso.'
  },

  {
    id: 'converter-resistencia',
    icone: "Blazing Flux",
    titulo: 'Trocar o elemento de uma resistência com Flux',
    resumo: 'O Flux transforma uma resistência do item em outra, do elemento que você precisa. Serve para aproveitar uma peça boa que veio com a resistência errada.',
    alvo: {
      quer: "A mesma peça com a resistência do elemento que falta, no mesmo tier.",
      pronto: "A resistência trocou para o elemento certo.",
      desista: "O item tem duas resistências elementais e o Flux trocou a errada. Confira o que ele tem agora antes de usar outro."
    },
    metodo: 'Flux',
    dificuldade: 'Fácil',
    custo: 'Baixo: um Flux por troca.',
    itens: ['armadura', 'botas', 'acessorio'],
    objetivos: ['resistencias', 'completar'],
    orcamentos: ['baixo', 'medio'],
    moedas: [
      ["Blazing Flux", 1]
    ],
    materiais: [
      'Um item mágico ou raro bom, com uma resistência elemental que não é a que você precisa',
      'O Flux do elemento desejado: Blazing Flux (fogo), Chilling Flux (frio), Crackling Flux (raio) ou Void Flux (caos)'
    ],
    passos: [
      {
        titulo: 'Veja qual resistência falta',
        texto: 'Abra a ficha do personagem. O objetivo é 75% em fogo, frio e raio. Descubra qual está baixa e qual está sobrando.',
        porque: 'Peças com a resistência "errada" para a maioria costumam ser mais baratas no {{trade}}. Com o Flux, elas servem do mesmo jeito.'
      },
      {
        titulo: 'Escolha um item com uma resistência só',
        texto: 'Prefira um item que tenha apenas uma resistência elemental, a que você quer trocar.',
        porque: 'O Flux transforma uma resistência aleatória entre as que ele aceita. Se o item tiver duas, ele pode trocar a que você queria manter.'
      },
      {
        titulo: 'Use o Flux',
        texto: 'Aplique o Flux no item. A resistência vira uma equivalente do elemento do Flux.',
        sucesso: 'O item passou a dar a resistência que faltava, com o mesmo {{tier}}.',
        falha: 'O Flux trocou a outra resistência. Dá para usar outro Flux, mas confira antes o que o item tem agora.'
      }
    ],
    erros: [
      'Usar em item com duas resistências elementais sem aceitar o risco de trocar a errada.',
      'Pagar caro por uma peça com a resistência exata quando a mesma peça com outro elemento custa menos.'
    ],
    proximo: 'O Void Flux transforma uma resistência elemental em resistência a caos, que é mais difícil de conseguir.'
  },

  {
    id: 'botas-compradas',
    icone: "Essence of Haste",
    titulo: 'Botas de velocidade alta a partir de uma base comprada',
    resumo: 'Em vez de sortear a velocidade em dezenas de botas, compre uma bota mágica que já tenha velocidade de movimento alta e termine o craft nela.',
    alvo: {
      quer: "Velocidade de movimento alta (prefixo, já vem na bota comprada), vida (prefixo, garantida pela essence) e resistências (sufixos).",
      pronto: "Velocidade, vida e uma ou duas resistências.",
      desista: "Os Exalted Orbs trouxeram mods ruins. Velocidade e vida já fazem uma bota utilizável: avalie antes de gastar mais."
    },
    metodo: 'Trade e essences',
    dificuldade: 'Fácil',
    custo: 'Médio: a bota mágica, uma Greater Essence, Exalted Orbs e um osso.',
    itens: ['botas'],
    objetivos: ['velocidade'],
    orcamentos: ['medio', 'alto'],
    tiers: [
      {
        titulo: 'Velocidade de movimento',
        classe: 'Boots',
        base: 'Iron Greaves',
        familia: 'MovementVelocity'
      }
    ],
    moedas: [
      ["Greater Essence of the Body", 1],
      ["Exalted Orb", 2],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Uma bota mágica com velocidade de movimento, comprada no {{trade}}: {{ilvl}} 82 para alcançar 35%, ou 65 para 30%',
      'Uma Greater Essence: Greater Essence of the Body (vida) ou uma de resistência',
      '{{exalted|Exalted Orbs}}',
      'Um Preserved Rib'
    ],
    passos: [
      {
        titulo: 'Compre a bota mágica',
        texto: 'No {{trade}}, procure botas de raridade mágica com velocidade de movimento e o item level que você quer. Se puder, escolha uma que também tenha uma resistência no {{sufixo}}.',
        porque: 'Nenhuma Greater Essence garante velocidade de movimento, então ela precisa já estar na bota. Botas mágicas com esse mod costumam ser baratas, porque muita gente as vende em vez de terminar o craft.'
      },
      {
        titulo: 'Garanta a vida com a Greater Essence',
        texto: 'Aplique a Greater Essence of the Body. A bota vira rara, mantém a velocidade e ganha de 100 a 119 de vida.',
        porque: 'Se a bota já tiver vida, use uma Greater Essence de resistência no lugar.'
      },
      {
        titulo: 'Use Exalted Orbs',
        texto: 'Use {{exalted|Exalted Orbs}}, um por vez, atrás de resistências, deixando um {{livre|afixo livre}} para o osso.',
        sucesso: 'Uma ou duas resistências boas.',
        falha: 'Mods ruins. Velocidade e vida já fazem uma bota utilizável; avalie antes de gastar mais.'
      },
      {
        titulo: 'Feche com um osso e runas',
        texto: 'Use o Preserved Rib, revele na {{poco|Well of Souls}} e escolha um dos três mods. Depois encaixe uma {{runa}} de resistência.',
        sucesso: 'Botas prontas.'
      }
    ],
    erros: [
      'Comprar a bota sem conferir o item level: é ele que define até onde a velocidade chega.',
      'Comprar uma bota rara com velocidade e mods ruins achando que dá para limpar. Não dá.'
    ],
    proximo: 'Para fazer a base você mesmo, o Perfect Orb of Transmutation e o Perfect Orb of Augmentation só sorteiam mods de nível 70 ou mais em bases de item level alto.'
  },

  {
    id: 'refazer-dessacracao',
    icone: "Omen of Light",
    titulo: 'Refazer um mod dessacrado ruim',
    resumo: 'O Omen of Light faz o Orb of Annulment remover só o mod dessacrado. Com o espaço de volta, o item aceita outro osso. É caro: só compensa em peça muito boa.',
    alvo: {
      quer: "Um mod dessacrado melhor que o atual, sem tocar nos outros mods.",
      pronto: "Uma das três opções novas é melhor que a anterior.",
      desista: "Defina um limite de gasto antes de começar: cada tentativa custa o omen, o Orb of Annulment e outro osso."
    },
    metodo: 'Abyss e omens',
    dificuldade: 'Avançada',
    custo: 'Alto: o Omen of Light custa muito mais que o osso.',
    itens: TODOS,
    objetivos: ['completar'],
    orcamentos: ['alto'],
    moedas: [
      ["Omen of Light", 1],
      ["Orb of Annulment", 1],
      ["Preserved Rib", 1]
    ],
    materiais: [
      'Um item raro muito bom, com um mod dessacrado ruim',
      'Um Omen of Light',
      'Um {{annulment|Orb of Annulment}}',
      'Um novo {{osso}} do tipo certo'
    ],
    passos: [
      {
        titulo: 'Confirme que vale a pena',
        texto: 'Compare o custo desta receita, na tabela abaixo, com o preço de uma peça parecida no {{trade}}. Só siga se os outros mods do item forem difíceis de repetir.',
        porque: 'Um item só guarda um mod dessacrado por vez. Tirar o que está lá é o único jeito de usar outro osso.'
      },
      {
        titulo: 'Ative o Omen of Light',
        texto: 'Clique com o botão direito no {{omen}} no inventário.',
        porque: 'Com ele ativo, o próximo Orb of Annulment remove só mods dessacrados. Os outros mods ficam intactos.'
      },
      {
        titulo: 'Use o Orb of Annulment',
        texto: 'Aplique o {{annulment|Orb of Annulment}} no item. O mod dessacrado sai e o espaço fica livre.',
        sucesso: 'O item voltou a ter um {{livre|afixo livre}} e nenhum mod dessacrado.'
      },
      {
        titulo: 'Dessacre de novo',
        texto: 'Use o novo {{osso}} e revele na {{poco|Well of Souls}}.',
        sucesso: 'Uma das três opções é melhor que a anterior.',
        falha: 'As opções vieram ruins de novo. Repetir custa o mesmo: decida antes quanto está disposto a gastar.'
      }
    ],
    erros: [
      'Usar o Orb of Annulment sem ativar o omen: ele remove um mod qualquer.',
      'Fazer isso em item mediano. Quase sempre sai mais barato recomeçar em outra base.'
    ],
    proximo: 'O Omen of Abyssal Echoes, ativo na hora de revelar, permite sortear as três opções de novo uma vez.'
  }
];

// Histórico do que mudou no site, do mais novo para o mais antigo. Ao publicar algo que o usuário percebe, acrescente no topo (aqui e no data.en.js).
const NOVIDADES = [
  { data: '2026-12-19', titulo: "Planejar com Alloys e Liquid Emotions", mudancas: [
    "No Planejar há uma escolha nova, \"Mod garantido\": o mod de uma Alloy (em equipamento) ou de uma Liquid Emotion (em joia). O plano ganha o passo que troca um mod aleatório por ele, na hora em que menos mods bons correm risco.",
    "O passo diz quantos dos mods que podem sair são mods que você quer manter, e quando o omen de Crystallisation diminui essa conta. É contagem, não chance.",
    "O mod garantido conta como crafted: com ele escolhido, o plano deixa de usar essence.",
    "O site agora sabe de que lado (prefixo ou sufixo) fica o mod de cada Alloy em cada classe de item, pela tabela do poe2db. Nada disso foi testado no jogo."
  ] },
  { data: '2026-12-19', titulo: "Mais opções do jogo no Colar item, e joias no Planejar", mudancas: [
    "Alloys: em item raro, aparecem na mesma lista das Perfect Essences, com o mod garantido de cada uma para o tipo do item e os omens que escolhem o lado do mod que sai.",
    "Sockets: a opção de encaixar runas agora lista todos os augments que servem no item (runas, soul cores e idols), com o efeito e o preço.",
    "Novas opções: Bloodvials (item level 65 ou mais), Omen of Putrefaction, Omen of the Blessed, Greater e Perfect Regal Orb, Orb of Chance em item normal com os dois omens, e qualidade de frasco.",
    "Itens únicos: o site mostra as poucas moedas que funcionam neles (Divine Orb, Vaal Orb e Vaal Cultivation Orb).",
    "Planejar aceita joias, com o limite de 2 prefixos e 2 sufixos. O plano de joia usa só moedas comuns: o osso de joia e as Liquid Emotions ficam no Colar item.",
    "Nada disso foi testado no jogo. Onde o site não tem fonte (por exemplo, quais mods cada Bloodvial dá), o texto diz."
  ] },
  { data: '2026-12-19', titulo: "Catalisador certo, omens de lorde do Abyss e joias", mudancas: [
    "Colar item: em anel, amuleto ou joia copiados com Ctrl+Alt+C, o site mostra quais catalisadores combinam com os mods do item e quantos mods cada um aumenta, com o preço do dia.",
    "Colar item e Planejar: quando o mod do Abyss que você quer é de Kurgal, Amanamu ou Ulaman, o passo do osso mostra o omen que garante mod daquele lorde, com a contagem de mods dele na base.",
    "Joias no Colar item: limite de 2 prefixos e 2 sufixos, o osso de joia (com o aviso de que a joia pode ser destruída), as Liquid Emotions que servem na pedra com o mod de cada uma, o Forgemark de joia e os catalisadores Refined. O Planejar ainda não monta plano para joia.",
    "Waystones, tablets, relics e gemas colados: o site agora diz que não cobre, em vez de listar opções de equipamento.",
    "O dono colou uma joia rara real: o site lia a linha de instrução do fim (\"Place into an allocated Jewel Socket...\") como um mod a mais. Corrigido; a joia tem 2 prefixos e 2 sufixos, como os guias dizem.",
    "Nada disso foi testado no jogo; cada opção diz de onde vem a informação."
  ] },
  { data: '2026-12-16', titulo: "Patch 1.0.0c: três materiais mudaram de nome", mudancas: [
    "Os materiais de Upgrading Forgemark têm nome novo: Crimson Copper virou Sanguar Resin, Crimson Leather virou Sanguar Thread e Crimson Silver virou Sanguar Oil. Só o nome e a figura mudaram. O site já usa os nomes e as figuras novas.",
    "O resto do patch foi conferido e não muda nenhuma receita."
  ] },
  { data: '2026-12-14', titulo: "O site passa a propor Forgemarks", mudancas: [
    "Colar item: quando o item aceita, aparece a opção de trocar um mod que você escolhe por um fraturado sorteado, com o material certo para a classe do item, o preço do dia e a contagem de mods que concorrem.",
    "Em item de campanha (até item level 35), Colar item e Planejar mostram o Upgrading Forgemark, que sobe um tier de um mod que fica.",
    "Cada sugestão diz o que foi testado (só o Forgemark básico, num sufixo) e avisa quando não usar: o mod novo não sai nunca mais."
  ] },
  { data: '2026-12-13', titulo: "Forgemark: antes e depois", mudancas: [
    "O dono colou as mesmas luvas antes e depois da reforja: a marca de sufixo virou um sufixo fraturado e os outros mods não mudaram. A receita de Forgemark registra isso."
  ] },
  { data: '2026-12-13', titulo: "Cole o item depois de cada passo", mudancas: [
    "No fim do plano, cole o item como ficou: o Planejar diz o que entrou, o que falta e o que veio sem pedir, e refaz o plano a partir dele.",
    "Quando mais de um mod pedido tem essence, o plano garante o do lado com mais tipos de mod concorrendo e mostra as outras essences como alternativa.",
    "O passo do osso oferece o osso Ancient sempre que ele serve, e a contagem avisa que cai a cada mod que entra.",
    "A receita de arma física foi corrigida (a Iron Rune dá dano físico percentual) e registra o primeiro craft feito no jogo com o site."
  ] },
  { data: '2026-12-13', titulo: "Contagens no lugar de adivinhação", mudancas: [
    "O Planejar agora diz, em cada passo de sorteio, quantos tipos de mod concorrem com o que você quer naquele lado do item. É contagem, não chance: o jogo não divulga o peso de cada mod.",
    "Remover ou trocar um mod (Orb of Annulment, Chaos Orb) agora mostra em quantas vezes sai cada mod, com e sem omen de lado, supondo que o jogo escolhe por igual."
  ] },
  { data: '2026-12-13', titulo: "O osso também sorteia o tier", mudancas: [
    "O passo do osso no Planejar agora avisa que o tier do mod dessacrado também é sorteado e pode vir baixo. Veio do primeiro craft feito com o site: o mod certo apareceu, no tier mais baixo."
  ] },
  { data: '2026-12-13', titulo: "Receita de Forgemark", mudancas: [
    "Receita nova: trocar um mod ruim por um fraturado com Forgemark, a mecânica da liga. Vem dos dados do jogo e de dois itens reais; a reforja não cobrou nada no teste.",
    "O Colar item liga a marca não reforjada a essa receita."
  ] },
  { data: '2026-12-13', titulo: "Colar item reconhece Forgemark", mudancas: [
    "Um item marcado com Forgemark e ainda não reforjado agora é reconhecido: o site mostra a marca, avisa para reforjar antes de qualquer outra moeda e não sugere Fracturing Orb.",
    "O Planejar avisa que a marca vai virar um mod fraturado sorteado e deixa a marca fora da busca de trade."
  ] },
  { data: '2026-12-13', titulo: "Alloys do Expedition", mudancas: [
    "Os 13 Alloys agora têm ficha, com o mod que cada um garante em cada tipo de item, e preço do dia.",
    "Verbete novo no glossário: Alloy.",
    "Os preços foram atualizados à noite: o Divine Orb subiu bastante em Exalted Orbs ao longo do dia."
  ] },
  { data: '2026-12-13', titulo: "Receita de orçamento alto, link com anotações e achados nos dados do jogo", mudancas: [
    "Receita nova: dois mods de tier alto de uma vez, com Perfect Exalted Orb e dois omens. É a sugestão para resistências e dano elemental com orçamento alto.",
    "Nos Salvos, \"Copiar link\" manda um plano ou item com o nome, as anotações e os passos feitos. Quem abre o link vê o conteúdo e decide se guarda.",
    "Glossário: implícito, Hinekora's Lock e \"uma passada\"; de onde vem o Artificer's Orb.",
    "Dos dados do jogo: o Forgemark básico só funciona até item level 64, a ordem de uso do Forgemark, runas comuns em item corrompido e por que a essence é recusada em item que já tem o mesmo mod.",
    "Teclado e leitor de tela: atalho para pular o menu, e o foco vai para o conteúdo ao trocar de tela."
  ] },
  { data: '2026-12-13', titulo: "Planejar mostra os passos já feitos do plano salvo", mudancas: [
    "Ao abrir um plano que está nos Salvos, cada passo tem uma caixa \"Feito\", a mesma da tela Salvos.",
    "O botão de salvar passa a mostrar quantos passos já foram feitos."
  ] },
  { data: '2026-12-13', titulo: "Assistente com o custo do dia", mudancas: [
    "Cada cartão de receita mostra quanto custa uma tentativa pelos preços de hoje, e o assistente só recomenda o que cabe no orçamento escolhido.",
    "Quando nenhuma receita cabe, o site diz se é porque todas custam mais ou porque todas custam menos que o seu orçamento.",
    "A receita do osso de campanha vem marcada como de campanha e deixou de ser a primeira sugestão para melhorar um raro.",
    "A aposta final mostra também o custo de santificar.",
    "Nos Salvos, a marca de passo feito acompanha o passo mesmo que o plano mude."
  ] },
  { data: '2026-12-13', titulo: "Varredura geral: orçamentos e celular", mudancas: [
    "Três receitas tinham rótulo de orçamento abaixo do custo real do dia (catalisadores, Perfect Essence e arma física) e foram ajustadas.",
    "No celular, a etiqueta de um mod longo não estoura mais a largura da ficha do item."
  ] },
  { data: '2026-12-13', titulo: "Salvos com anotações e lista de compras; receita de varinha para a 1.0", mudancas: [
    "Nos Salvos, cada plano ganhou anotações, caixas para marcar os passos feitos e uma lista de compras que soma as moedas dos planos.",
    "Receita nova: varinha ou cajado com níveis de magia pela Perfect Essence of Sorcery. Vem de um único guia da 1.0 e não foi testada.",
    "O Planejar não sugere moeda Greater ou Perfect acima do item level do item, como o jogo exige.",
    "Glossário: entraram Mod dessacrado e Encantamento de corrupção, e de onde vêm omens e essences."
  ] },
  { data: '2026-12-13', titulo: "Salvos: guarde planos e itens no navegador", mudancas: [
    "Nova tela Salvos, no menu: seus planos e itens ficam guardados neste navegador, sem conta.",
    "No Planejar, \"Salvar este plano\"; no Colar item, \"Salvar este item\".",
    "Dá para renomear, apagar e baixar uma cópia para levar a outro aparelho."
  ] },
  { data: '2026-12-13', titulo: "Revisão de coerência e lista de resultados do Vaal Orb corrigida", mudancas: [
    "A lista do que o Vaal Orb pode fazer em item raro foi trocada pela do guia atualizado para a 1.0: a multiplicação dos valores é coisa de item único.",
    "Runas não são mais recomendadas para anel, amuleto e cinto, que não têm socket.",
    "Textos que se contradiziam foram alinhados: dessacrar (um mod por vez, dá para refazer), item corrompido, ordem do osso e da qualidade.",
    "Glossário: entraram Santificar e Mod fraturado; ossos, qualidade e Forgemaster's Bench ficaram mais completos."
  ] },
  { data: '2026-12-13', titulo: "Colar item mais enxuto e encantamento de corrupção reconhecido", mudancas: [
    "No Colar item, planejar e buscar no trade ficaram lado a lado, em dois cartões curtos.",
    "O site reconhece o encantamento de corrupção do item colado e só sugere o Orb of Sacrifice quando ele serve.",
    "A faixa de 78% a 122% ao santificar e o bloqueio depois dela foram conferidos no texto do próprio jogo."
  ] },
  { data: '2026-12-13', titulo: "Corrupção: o que o Vaal Orb pode dar e o que fazer depois", mudancas: [
    "Receita nova: \"Aposta final: santificar ou corromper\".",
    "No Colar item, a opção Corromper mostra os encantamentos de corrupção que a base aceita, e há opções novas de santificar e de Vaal Infuser.",
    "Ao colar um item corrompido, o site agora lista as moedas que ainda funcionam nele. Antes dizia que nada funcionava.",
    "O Planejar termina com a aposta final como passo opcional."
  ] },
  { data: '2026-12-13', titulo: "Mods do Abyss no Planejar e busca de trade no Colar item", mudancas: [
    "No Planejar, dá para escolher um mod exclusivo do Abyss; o plano reserva o osso para ele.",
    "No Colar item, o botão \"Buscar peças parecidas no trade\" abre a busca oficial com os mods do seu item.",
    "O link de trade agora inclui mods fraturados, dessacrados e de essence."
  ] },
  { data: '2026-12-13', titulo: "Busca de trade no topo do plano", mudancas: [
    "O botão \"Abrir a busca já preenchida\" agora aparece antes dos passos do plano, e o link foi conferido no site oficial."
  ] },
  { data: '2026-12-13', titulo: "Busca de trade preenchida, mods do Abyss por item e Forgemarks", mudancas: [
    "No Planejar, o botão \"Abrir a busca já preenchida\" leva a categoria e os mods do plano para a busca oficial de trade. A lista para preencher à mão continua lá.",
    "No Colar item, a opção do osso mostra os mods exclusivos do Abyss que a base aceita, separados em prefixos e sufixos.",
    "O glossário explica Forgemark com o texto do jogo e ganhou o termo Bloodmark."
  ] },
  { data: '2026-12-13', titulo: "Osso em item cheio: agora com o texto do jogo", mudancas: [
    "As receitas de dessacrar e a análise do item dizem o que o jogo diz: em item cheio, o osso remove um mod aleatório."
  ] },
  { data: '2026-12-13', titulo: "Imagem dos itens únicos e menu mais enxuto", mudancas: [
    "Ao colar um item único, a análise mostra a arte dele.",
    "O site confere sozinho se há versão mais nova e recarrega ou avisa.",
    "Em telas estreitas o menu fica em uma linha e rola para o lado.",
    "Colar item e Planejar explicam as versões Greater e Perfect do Chaos Orb.",
    "O limite de afixos e os níveis mínimos das moedas Greater e Perfect foram conferidos nos dados do próprio jogo."
  ] },
  { data: '2026-12-13', titulo: "Resultado desejado nas receitas", mudancas: [
    "Cada receita abre com o bloco \"Resultado desejado\": os mods que você quer, quando o item já está bom e quando desistir da base.",
    "Na receita de arma física, a qualidade passou para o último passo, para não gastar Whetstones em bases descartadas.",
    "As duas mudanças vieram de feedback de um jogador."
  ] },
  { data: '2026-12-13', titulo: "Feedback", mudancas: [
    "Tela Feedback no menu: conte o que está errado, o que ficou confuso ou o que falta."
  ] },
  { data: '2026-12-13', titulo: "Imagens dos itens e ícone próprio", mudancas: [
    "A análise do item colado mostra a imagem da base em destaque.",
    "Cartões da página inicial, do assistente e das receitas ganharam figuras: arte das bases e ícones das moedas.",
    "As tabelas de tiers das receitas mostram a base usada como referência.",
    "O site tem ícone próprio, no topo e na aba do navegador, e uma imagem de prévia nova para links compartilhados.",
    "Esta página de novidades."
  ] },
  { data: '2026-12-13', titulo: "Visual no estilo do Path of Exile 2", mudancas: [
    "Fundo quase preto, molduras de bronze, títulos em versalete e ficha de item com as cores de raridade do jogo.",
    "Filtro de receitas por tipo de item e busca no glossário.",
    "Busca de base pelo nome em Bases e em Planejar.",
    "Em Colar item, as opções ficam em grupos recolhíveis e a chamada para planejar o item ganhou destaque.",
    "No planejador, uma barra fixa mostra quantos mods foram escolhidos e leva ao plano."
  ] },
  { data: '2026-12-13', titulo: "Site em português e inglês", mudancas: [
    "Botão PT/EN no menu. Receitas, glossário e todas as telas foram traduzidos.",
    "Nomes de moedas, mods e bases continuam em inglês nos dois idiomas, como no jogo.",
    "A tradução foi feita e revisada por IA; ainda não passou por um falante nativo."
  ] },
  { data: '2026-12-13', titulo: "Planejador mais completo", mudancas: [
    "Cada passo de sorteio tem o bloco \"E se der errado?\", com as saídas e o custo de cada uma.",
    "Para item colado, uma tabela compara consertar o item com recomeçar numa base branca.",
    "Tier mínimo por mod, com as moedas Greater e Perfect quando fazem sentido.",
    "O passo das runas lista as que funcionam no item e destaca as que dão um mod pedido.",
    "Busca de mods pelo texto e link para compartilhar o plano."
  ] },
  { data: '2026-12-13', titulo: "Planejar: escolha os mods e veja os passos", mudancas: [
    "Tela nova: escolha a base ou cole um item, marque os mods que quer e veja a sequência de passos e o custo de uma passada.",
    "Cada passo diz se é garantido, uma escolha, um sorteio ou um risco. O site não calcula chance, porque o jogo não divulga."
  ] },
  { data: '2026-12-13', titulo: "Colar item: tudo o que o item ainda aceita", mudancas: [
    "A análise lista todas as opções para o item, com o risco e o custo de cada uma pelos preços do dia.",
    "Prefixos e sufixos aparecem em blocos separados, com cores próprias.",
    "O leitor foi conferido com 12 itens reais e passou a reconhecer mod dessacrado não revelado, mod de essence, catalisador e o formato do Ctrl+C simples."
  ] },
  { data: '2026-12-13', titulo: "Receitas revistas para a versão 1.0", mudancas: [
    "Cinco receitas novas, entre elas o osso barato da campanha e a conversão de resistência com Flux.",
    "Correções em várias receitas a partir de uma pesquisa sobre a 1.0. Nenhuma receita foi testada no jogo ainda.",
    "Fichas de runas e essences ao passar o mouse, com o efeito em cada tipo de item."
  ] },
  { data: '2026-12-13', titulo: "Primeira versão", mudancas: [
    "Assistente de três perguntas, receitas passo a passo com checklist e glossário.",
    "Tela Colar item, que lê o texto copiado do jogo.",
    "Tela Bases, com os mods e tiers de cada base por item level.",
    "Ícones das moedas, imagens das bases e custo estimado das receitas, atualizados todo dia."
  ] }
];
