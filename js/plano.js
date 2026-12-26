/*
 * Planejador: recebe um item (lido pelo LeitorItem) e os mods que a pessoa quer nele,
 * e monta a sequência de passos com o método mais controlado que existe para cada mod.
 *
 * Não calcula chance nem custo esperado: os pesos dos mods não são divulgados.
 * Cada mod pode vir com um tier mínimo; aí o plano usa as moedas Greater e Perfect, que só
 * sorteiam mods a partir de um nível (texto do jogo: "Minimum Modifier Level").
 * Cada passo traz as moedas de UMA passada e diz se o resultado é garantido,
 * escolhido entre opções, sorteado ou arriscado.
 *   tipo: 'garantido' | 'escolha' | 'sorteio' | 'risco'
 */
const Planejador = (function () {
  'use strict';

  const LADOS = [['p', 'prefixo'], ['s', 'sufixo']];
  // Nome do lado em inglês, para os textos: singular e plural. Em português o texto usa a própria chave.
  const LADO_EN = { prefixo: 'prefix', sufixo: 'suffix' };
  const LADOS_EN = { prefixo: 'prefixes', sufixo: 'suffixes' };
  // "Minimum Modifier Level" das versões [Greater, Perfect], do texto do jogo (docs/referencia-poe2-1.0.md).
  // Pisos conferidos na tabela TieredCurrency do cliente do jogo (1.0, 13/12/2026).
  const PISOS = {
    'Orb of Transmutation': [44, 70], 'Orb of Augmentation': [44, 70],
    'Regal Orb': [35, 50], 'Exalted Orb': [35, 50], 'Chaos Orb': [35, 50]
  };
  const primeiro = t => Number((String(t).match(/\d+(?:\.\d+)?/) || [0])[0]);

  // A versão mais forte da moeda cujo piso não passa do nível do pior tier aceito pelos alvos.
  // O jogo recusa a moeda em item de item level abaixo do piso dela (texto de Minimum Modifier Level).
  function variante(nome, alvos, precos, ilvl) {
    const pedido = alvos.length && alvos.every(f => f.tierMin) ? Math.min(...alvos.map(f => f.nivelAlvo)) : 0;
    const nivel = Math.min(pedido, ilvl || 0);
    const [greater, perfect] = PISOS[nome];
    const escolha = nivel >= perfect ? ['Perfect ' + nome, perfect] : nivel >= greater ? ['Greater ' + nome, greater] : [nome, 0];
    if (escolha[1] && precos && precos.itens[escolha[0]] === undefined) return { nome, piso: 0 };
    return { nome: escolha[0], piso: escolha[1] };
  }
  const fraseDoPiso = v => v.piso ? L(` Use a versão ${v.nome}: ela só sorteia mods de nível ${v.piso} ou mais, o que tira do sorteio os tiers mais fracos de todos os mods.`,
    ` Use the ${v.nome} version: it only rolls mods of level ${v.piso} or higher, which takes the weakest tiers of every mod out of the roll.`) : '';

  // Texto de um item branco, para planejar a partir de uma base sem colar nada.
  function itemDaBase(classe, base, ilvl) {
    return LeitorItem.ler(`Item Class: ${classe}\nRarity: Normal\n${base}\n--------\nItem Level: ${ilvl}`);
  }

  // Todos os mods que a base do item aceita, com o melhor tier que o item level alcança.
  function familias(item, dados) {
    const nomes = dados.classes[item.classeTexto];
    if (!nomes || !item.base || nomes[item.base] === undefined) return [];
    const pool = dados.pools[nomes[item.base]];
    const lista = [];
    LADOS.forEach(([chave, lado]) => {
      Object.keys(pool[chave]).forEach(nome => {
        const tiers = pool[chave][nome].map(id => dados.mods[id]);
        const pos = tiers.findIndex(t => t[1] <= item.ilvl);
        lista.push({
          nome, lado, total: tiers.length,
          tier: pos < 0 ? null : pos + 1,
          texto: (pos < 0 ? tiers[tiers.length - 1] : tiers[pos])[2],
          nivelMinimo: tiers[tiers.length - 1][1],
          tiers: tiers.map(t => ({ nivel: t[1], texto: t[2] })),
          melhor: { texto: tiers[0][2], nivel: tiers[0][1] },
          modelo: LeitorItem.modelo(tiers[0][2])
        });
      });
    });
    return lista;
  }

  // A essence mais forte que garante este mod no estágio dado ('magico' ou 'raro').
  function essenceDe(familia, item, moedas, precos, raridade) {
    // Com tier mínimo pedido, a essence só serve se o valor dela alcançar o do tier.
    const minimo = familia.tierMin ? primeiro(familia.textoAlvo) : 0;
    const candidatas = LeitorItem.essencesPara(item, moedas, raridade)
      .filter(e => LeitorItem.modelo(e.texto) === familia.modelo && primeiro(e.texto) >= minimo);
    if (!candidatas.length) return null;
    const ordem = n => /^Perfect/.test(n) ? 3 : /^Greater/.test(n) ? 2 : /^Lesser/.test(n) ? 0 : 1;
    candidatas.sort((a, b) => ordem(b.nome) - ordem(a.nome));
    return candidatas.find(e => !precos || precos.itens[e.nome] !== undefined) || candidatas[0];
  }

  // Como os textos das runas chamam cada classe de item.
  function alvosDeRuna(c) {
    if (/^(Body Armours|Helmets|Gloves|Boots)$/.test(c)) return ['Armour', c === 'Body Armours' ? 'Body Armour' : c === 'Helmets' ? 'Helmet' : c];
    if (/Shields$/.test(c)) return ['Armour', 'Shield', 'Non-parrying Shields'];
    if (/^(Targes|Bucklers)$/.test(c)) return ['Armour', 'Shield', 'Buckler or Targe'];
    if (c === 'Foci') return ['Focus'];
    if (c === 'Wands') return ['Wand or Staff', 'Wand', 'Caster Weapon', 'Martial Or Caster Weapon', 'Martial Weapon Wand or Staff'];
    if (c === 'Staves') return ['Wand or Staff', 'Staff', 'Caster Weapon', 'Martial Or Caster Weapon', 'Martial Weapon Wand or Staff'];
    if (c === 'Sceptres') return ['Sceptre'];
    const armas = { 'One Hand Swords': 'Sword', 'Two Hand Swords': 'Sword', 'One Hand Maces': 'One Hand Mace', 'Two Hand Maces': 'Two Hand Mace',
      Spears: 'Spear', Daggers: 'Dagger', Quarterstaves: 'Quarterstaff', Bows: 'Bow', Crossbows: 'Crossbow', Traps: 'Trap', Talismans: 'Talisman',
      'One Hand Axes': '', 'Two Hand Axes': '', Claws: '', Flails: '' };
    if (c in armas) return ['Martial Weapon', 'Martial Or Caster Weapon', 'Martial Weapon Wand or Staff'].concat(armas[c] ? [armas[c]] : []);
    return [];
  }

  // Runas que funcionam neste item, com o efeito que dão nele. `cobre` marca as que dão um mod pedido.
  // Alvos escritos de forma composta na ficha de alguns augments.
  const ALVOS_COMPOSTOS = { 'Crossbow Bow or Spear': /^(Crossbows|Bows|Spears)$/, 'Quarterstaff or Spear': /^(Quarterstaves|Spears)$/, 'One Hand Mace or Quarterstaff': /^(One Hand Maces|Quarterstaves)$/,
    'Maces or Talisman': /^(One Hand Maces|Two Hand Maces|Talismans)$/, Buckler: /^Bucklers$/ };
  // Runas, soul cores, idols e os outros augments que funcionam neste item, com o efeito que dão nele.
  function runasPara(item, moedas, alvos) {
    const nomes = alvosDeRuna(item.classeTexto);
    if (!nomes.length) return [];
    const pedidos = new Set((alvos || []).map(f => f.modelo));
    const lista = [];
    Object.keys(moedas || {}).forEach(nome => {
      const m = moedas[nome];
      // Aldur's Legacy não é augment de equipamento: destrói um único para criar uma runa.
      if (/Essence|Alloy$|Liquid|^Aldur's Legacy$/.test(nome) || !m[2]) return;
      const linha = m[2].find(([alvo]) => alvo === 'All' || nomes.includes(alvo) || (ALVOS_COMPOSTOS[alvo] && ALVOS_COMPOSTOS[alvo].test(item.classeTexto)));
      if (!linha) return;
      lista.push({ nome, texto: linha[1], nivel: m[3] || 0, cobre: linha[1].split(', ').some(t => pedidos.has(LeitorItem.modelo(t))) });
    });
    return lista;
  }

  /*
   * pedido: { item, desejos: [nome da família ou { nome, tier }], descartar: [índice em item.mods] }
   * `tier` é o pior tier aceito (1 = só T1); sem ele, qualquer tier serve.
   * Mods do item que não estão em `descartar` são tratados como "manter".
   */
  function planejar(pedido, dados, moedas, precos) {
    const item = pedido.item;
    const plano = { problemas: [], avisos: [], passos: [], alvos: [] };
    const passo = p => plano.passos.push(Object.assign({ moedas: [], com: [], alternativas: [], tipo: 'sorteio' }, p));

    if (!item || item.erro) { plano.problemas.push(L('Não há item para planejar.', 'There is no item to plan.')); return plano; }
    if (item.raridade === 'unico') { plano.problemas.push(L('Itens únicos têm mods fixos: não há o que planejar.', 'Unique items have fixed mods: there is nothing to plan.')); return plano; }
    if (item.corrompido) { plano.problemas.push(L('O item está corrompido e não aceita mais as moedas comuns de craft. O Colar item mostra o pouco que ainda funciona nele.', 'The item is corrupted and no longer accepts the regular crafting currencies. Paste item shows the little that still works on it.')); return plano; }
    const todas = familias(item, dados);
    if (!todas.length) { plano.problemas.push(L('Não reconheci a base deste item nos dados do jogo, então não sei quais mods ele aceita.', "I did not recognize this item's base in the game data, so I don't know which mods it accepts.")); return plano; }

    const descartar = new Set(pedido.descartar || []);
    const presentes = new Set(item.mods.map(m => m.familia).filter(Boolean));
    const alvos = (pedido.desejos || []).map(d => {
      const nome = typeof d === 'string' ? d : d.nome;
      const f = todas.find(x => x.nome === nome);
      if (!f || presentes.has(f.nome)) return null;
      const tierMin = typeof d === 'string' ? 0 : Math.min(Math.max(0, Number(d.tier) || 0), f.total);
      const alvo = tierMin ? f.tiers[tierMin - 1] : null;
      return Object.assign({}, f, { tierMin, nivelAlvo: alvo ? alvo.nivel : 0, textoAlvo: alvo ? alvo.texto : f.texto });
    }).filter(Boolean);
    plano.alvos = alvos;
    // Mod exclusivo do Abyss pedido. No máximo um: o item só pode ser dessacrado uma vez.
    // Joia rara: 2 prefixos e 2 sufixos (guias; uma joia real do dono é coerente com isso).
    const joia = item.classeTexto === 'Jewels', LIM = joia ? 2 : 3;
    if (joia) plano.avisos.push(L('Joia: o plano usa só as moedas comuns. Ele só usa o osso de joia (Preserved Cranium) se você pedir um mod do Abyss, porque a lista de mods dessacrados de joia nos dados do jogo é separada da dos mods comuns; e só usa uma Liquid Emotion se você escolher o mod dela em "Mod garantido". O limite de 2 prefixos e 2 sufixos vem dos guias.', 'Jewel: the plan uses only regular currency. It only uses the jewel bone (Preserved Cranium) if you ask for an Abyss mod, because the list of desecrated jewel mods in the game data is separate from the regular ones; and it only uses a Liquid Emotion if you choose its mod under "Guaranteed mod". The 2 prefix and 2 suffix limit comes from guides.'));
    const chaveAbyss = (pedido.desejos || []).map(d => typeof d === 'string' ? d : d.nome).find(n => /^Abyss_/.test(n));
    const achado = chaveAbyss ? LeitorItem.dessacradosDe(item, dados).find(d => d.chave === chaveAbyss) : null;
    const abyss = achado ? { abyss: true, lado: achado.lado === 'p' ? 'prefixo' : 'sufixo', texto: achado.texto, nivelAlvo: 0, lorde: LeitorItem.lordeDe(achado.nome) } : null;
    plano.abyss = abyss;
    // Mod garantido por Alloy (equipamento) ou Liquid Emotion (joia). No máximo um: conta como crafted.
    const chaveGarantido = (pedido.desejos || []).map(d => typeof d === 'string' ? d : d.nome).find(n => /^Garantido_/.test(n));
    const garantido = chaveGarantido ? LeitorItem.garantidosPara(item, moedas).find(g => g.chave === chaveGarantido) || null : null;
    plano.garantido = garantido;
    if (!alvos.length && !abyss && !garantido && !descartar.size) {
      plano.avisos.push(L('Marque pelo menos um mod que você quer no item.', 'Check at least one mod you want on the item.'));
      return plano;
    }
    alvos.filter(f => f.tier === null).forEach(f => {
      plano.problemas.push(L(`"${f.texto}" não entra neste item: o tier mais fraco desse mod exige item level ${f.nivelMinimo}, e o item é ${item.ilvl}.`, 
        `"${f.texto}" can't go on this item: the weakest tier of that mod requires item level ${f.nivelMinimo}, and the item is ${item.ilvl}.`));
    });
    alvos.filter(f => f.tier !== null && f.tierMin && f.tierMin < f.tier).forEach(f => {
      plano.problemas.push(L(`"${f.textoAlvo}" é o T${f.tierMin} e exige item level ${f.nivelAlvo}; o item é ${item.ilvl} e alcança só até o T${f.tier}. Use uma base de item level ${f.nivelAlvo} ou aceite um tier mais fraco.`, 
        `"${f.textoAlvo}" is T${f.tierMin} and requires item level ${f.nivelAlvo}; the item is ${item.ilvl} and only reaches T${f.tier}. Use a base of item level ${f.nivelAlvo} or accept a weaker tier.`));
    });
    const possiveis = alvos.filter(f => f.tier !== null);
    possiveis.filter(f => f.tier > 1 && !f.tierMin).forEach(f => {
      plano.avisos.push(L(`"${f.texto}" é o T${f.tier} de ${f.total}: é o máximo que o item level ${item.ilvl} alcança. O T1 exige item level ${f.melhor.nivel}.`, 
        `"${f.texto}" is T${f.tier} of ${f.total}: that is the highest item level ${item.ilvl} reaches. T1 requires item level ${f.melhor.nivel}.`));
    });

    if (abyss) {
      if (item.temDessacrado) {
        plano.problemas.push(L('O item já tem um mod dessacrado, e um item só guarda um mod dessacrado por vez. Desmarque o mod do Abyss ou tire o mod dessacrado antes (receita Refazer a dessacração).', 'The item already has a desecrated mod, and an item only holds one desecrated mod at a time. Uncheck the Abyss mod or remove the desecrated mod first (recipe Redo the desecration).'));
      } else if (!LeitorItem.ossoPara(item)) {
        plano.problemas.push(L('Não há osso do Abyss para este tipo de item.', 'There is no Abyss bone for this type of item.'));
      } else if (item.raridade !== 'raro' && !possiveis.length) {
        plano.problemas.push(L('O osso só funciona em item raro. Marque também pelo menos um mod comum, para o plano levar o item até raro.', 'The bone only works on a Rare item. Also check at least one regular mod, so the plan takes the item up to Rare.'));
      }
    }

    if (garantido) {
      const quem = garantido.emocao ? 'Liquid Emotion' : 'Alloy';
      if (item.criados >= (item.criadosMax || 1)) {
        plano.problemas.push(L(`O item já tem um mod crafted (de essence, Alloy ou Liquid Emotion), e o mod da ${garantido.nome} também conta como crafted: não cabem os dois. Desmarque o mod garantido.`,
          `The item already has a crafted mod (from an essence, Alloy or Liquid Emotion), and the ${garantido.nome} mod also counts as crafted: both do not fit. Uncheck the guaranteed mod.`));
      } else if (garantido.repetido) {
        plano.problemas.push(L(`O item já tem um mod com o mesmo texto do mod da ${garantido.nome}. Não está claro se a ${quem} funciona nesse caso; desmarque o mod garantido.`,
          `The item already has a mod with the same text as the ${garantido.nome} mod. It is unclear whether the ${quem} works in that case; uncheck the guaranteed mod.`));
      }
      if (garantido.nivel > item.ilvl) {
        plano.avisos.push(L(`O mod da ${garantido.nome} é de nível ${garantido.nivel} (dado do poe2db) e o item é item level ${item.ilvl}. Não há fonte dizendo se a Alloy funciona num item abaixo do nível do mod: confira no jogo antes de gastar.`,
          `The ${garantido.nome} mod is level ${garantido.nivel} (poe2db data) and the item is item level ${item.ilvl}. No source says whether the Alloy works on an item below the mod's level: check in game before spending.`));
      }
    }

    // Contas por lado.
    const lado = {};
    ['prefixo', 'sufixo'].forEach(l => {
      const doLado = item.mods.map((m, i) => ({ m, i })).filter(x => x.m.tipo === l);
      lado[l] = {
        ficam: doLado.filter(x => !descartar.has(x.i) || x.m.fraturado).length,
        saem: doLado.filter(x => descartar.has(x.i) && !x.m.fraturado).length,
        querem: possiveis.filter(f => f.lado === l)
      };
      const total = lado[l].ficam + lado[l].querem.length + (abyss && abyss.lado === l ? 1 : 0) + (garantido && garantido.lado === l ? 1 : 0);
      if (total > LIM) {
        plano.problemas.push(L(`Não cabe: você quer ${total} ${l}s (${lado[l].ficam} que ficam e ${lado[l].querem.length} novos) e ${joia ? 'uma joia rara aceita 2' : 'um item raro aceita 3'}. Desmarque ${total - LIM}.`, 
          `It doesn't fit: you want ${total} ${LADOS_EN[l]} (${lado[l].ficam} staying and ${lado[l].querem.length} new) and a Rare ${joia ? 'jewel takes 2' : 'item takes 3'}. Uncheck ${total - LIM}.`));
      }
    });
    if (item.temMarca) {
      plano.avisos.push(L('Este item tem um Forgemark ou Bloodmark ainda não reforjado. O plano conta a marca como um mod que fica no item, mas ela vai virar um mod fraturado sorteado: reforje na Reforging Bench, cole o item de novo e só então siga o plano.', 'This item has a Forgemark or Bloodmark that has not been reforged yet. The plan counts the mark as a mod that stays on the item, but it will become a random fractured mod: reforge it at the Reforging Bench, paste the item again and only then follow the plan.'));
    }
    if (item.mods.some((m, i) => descartar.has(i) && m.fraturado)) {
      plano.avisos.push(L('O mod fraturado não sai do item, mesmo marcado para descartar.', 'The fractured mod does not leave the item, even when marked to discard.'));
    }
    if (item.incertos) {
      plano.avisos.push(L('O lado de alguns mods do item não pôde ser identificado, então a conta de espaços pode estar otimista. Copie o item com Ctrl+Alt+C.', 
        "The side of some of the item's mods could not be identified, so the slot count may be optimistic. Copy the item with Ctrl+Alt+C."));
    }
    if (plano.problemas.length) return plano;

    // Item de campanha: o Upgrading Forgemark sobe um tier de um mod que fica. Opcional, fora da conta do plano.
    const fm = LeitorItem.forgemarkPara(item);
    if (fm && fm.upgrading && item.ilvl <= 35 && !item.temFraturado && !item.temMarca) {
      const sobem = item.mods.filter((m, i) => !descartar.has(i) && m.familia && !m.dessacrado && !m.criado && Number(m.tier) > 1).map(m => {
        const f = todas.find(x => x.nome === m.familia);
        const acima = f && f.tiers[Number(m.tier) - 2];
        return { texto: m.linhas.join(' / '), tier: Number(m.tier), acima: acima ? acima.texto.replace(/\n/g, ' / ') : '', nivel: acima ? acima.nivel : 0 };
      });
      if (sobem.length) plano.upgrading = { moeda: fm.upgrading, mods: sobem };
    }

    const rotulo = f => `"${(f.textoAlvo || f.texto).replace(/\n/g, ' / ')}"` + (f.tierMin ? (f.tierMin === 1 ? ' (T1)' : L(` (T${f.tierMin} ou melhor)`, ` (T${f.tierMin} or better)`)) : '');
    const lista = fs => fs.map(rotulo).join(L(' e ', ' and '));
    let falta = { prefixo: lado.prefixo.querem.slice(), sufixo: lado.sufixo.querem.slice() };
    const tira = f => { falta[f.lado] = falta[f.lado].filter(x => x !== f); };
    // Com mod garantido pedido, o espaço de crafted é dele: o plano não usa essence.
    let criado = item.mods.some(m => m.criado) || !!garantido;
    let raridade = item.raridade;
    // Lado em inglês (as chaves 'prefixo' e 'sufixo' não mudam).
    const en = l => LADO_EN[l];
    const ens = l => LADOS_EN[l];
    // Contagem, não chance: quantos tipos de mod ainda podem cair em cada lado deste item. O jogo não divulga pesos.
    const quantas = (l, piso) => todas.filter(f => f.lado === l && !presentes.has(f.nome) && f.tiers.some(t => t.nivel <= item.ilvl && t.nivel >= (piso || 0))).length;
    const contaDe = (lados, piso) => { const c = {}; lados.forEach(l => { c[l] = quantas(l, piso); }); return c; };
    const fraseConta = (lados, quantos, piso, semOmen) => {
      const c = contaDe(lados, piso);
      const pt = lados.map((l, i) => i ? `${c[l]} de ${l}` : `${c[l]} tipos de mod de ${l}`).join(' e ');
      const ing = lados.map(l => `${c[l]} different ${en(l)} mods`).join(' and ');
      return L(` Para ter noção da distância: hoje este item aceita ${pt}${piso ? `, contando só os de nível ${piso} ou mais` : ''}, e ${quantos === 1 ? 'o alvo é 1 deles' : `os alvos são ${quantos} deles`}.`,
        ` To get a sense of the distance: today this item accepts ${ing}${piso ? `, counting only those of level ${piso} or higher` : ''}, and ${quantos === 1 ? 'the target is 1 of them' : `the targets are ${quantos} of them`}.`) +
        (semOmen ? L(` Sem o omen, entram na conta também os ${quantas(semOmen, piso)} de ${semOmen}.`, ` Without the omen, the ${quantas(semOmen, piso)} ${en(semOmen)} mods count too.`) : '') +
        (plano.passos.some(p => p.etapa !== 'abrir') ? L(' A conta é do item como está agora: cada mod que entrar nesse lado nos passos anteriores tira 1 dela.', ' The count is for the item as it is now: each mod that lands on that side in earlier steps takes 1 off.') : '') +
        L(' Isto é contagem, não chance: o jogo não divulga o peso de cada mod.', " This is a count, not a chance: the game does not publish each mod's weight.");
    };
    const ladosDe = fs => ['prefixo', 'sufixo'].filter(l => fs.some(f => f.lado === l));

    /* ----- estágio mágico: os dois primeiros mods saem por sorteio barato ----- */
    if (raridade !== 'raro') {
      const sobram = item.mods.filter((m, i) => descartar.has(i)).length;
      if (raridade === 'magico' && sobram) {
        plano.avisos.push(L('O item mágico tem um mod que você não quer. Não há jeito barato de tirá-lo: o plano abaixo segue com ele ocupando um espaço, mas costuma valer mais recomeçar em outra base igual.', 
          "The Magic item has a mod you don't want. There is no cheap way to remove it: the plan below carries on with it taking up a slot, but it is usually better to start over on another base of the same kind."));
      }
      // Um dos mods fica para a essence, se alguma o garantir; os outros dois vêm do sorteio.
      const comEssence = possiveis.map(f => ({ f, e: essenceDe(f, item, moedas, precos, 'magico') })).filter(x => x.e);
      const livreMagico = l => item.mods.filter(m => m.tipo === l).length === 0;
      let reservado = null;
      if (comEssence.length) {
        // Prefere reservar para a essence um mod cujo lado não cabe no estágio mágico.
        // Entre esses, o do lado com mais tipos de mod concorrendo: é o mais difícil de sortear.
        const sobra = comEssence.filter(x => !livreMagico(x.f.lado) || falta[x.f.lado].length > 1);
        reservado = (sobra.length ? sobra : comEssence).slice().sort((a, b) => quantas(b.f.lado) - quantas(a.f.lado))[0];
      }
      const outrasEssences = comEssence.filter(x => x !== reservado);
      const sorteados = [];
      ['prefixo', 'sufixo'].forEach(l => {
        if (!livreMagico(l)) return;
        const f = falta[l].find(x => !reservado || x !== reservado.f);
        if (f) sorteados.push(f);
      });
      if (sorteados.length) {
        const m = [];
        const vt = variante('Orb of Transmutation', sorteados, precos, item.ilvl);
        const va = variante('Orb of Augmentation', sorteados, precos, item.ilvl);
        if (raridade === 'normal') m.push([vt.nome, 1]);
        if (item.mods.length < 2) m.push([va.nome, 1]);
        passo({
          titulo: L(`Sortear ${sorteados.length === 1 ? 'o primeiro mod' : 'os dois primeiros mods'} no item mágico`,
            `Roll ${sorteados.length === 1 ? 'the first mod' : 'the first two mods'} on the Magic item`),
          texto: L(`O alvo é ${lista(sorteados)}. `, `The target is ${lista(sorteados)}. `) + (raridade === 'normal'
            ? L(`Use um ${vt.nome} e um ${va.nome} em cada base. Se não sair, passe para outra base igual: é a etapa mais barata do craft, então é nela que se insiste. `,
              `Use one ${vt.nome} and one ${va.nome} on each base. If it doesn't land, move on to another base of the same kind: this is the cheapest stage of the craft, so this is where you keep trying. `)
            : L(`Use o ${va.nome} para o mod que falta. Se não sair, o item mágico não tem conserto barato: recomece em outra base. `,
              `Use the ${va.nome} for the missing mod. If it doesn't land, a Magic item has no cheap fix: start over on another base. `)) +
            L('Um item mágico tem no máximo um prefixo e um sufixo.', 'A Magic item has at most one prefix and one suffix.') + fraseDoPiso(va) + fraseConta(ladosDe(sorteados), sorteados.length, va.piso),
          conta: contaDe(ladosDe(sorteados), va.piso), etapa: 'magico', moedas: m, porTentativa: L('por base tentada', 'per base tried'), receita: 'craft-basico'
        });
        sorteados.forEach(tira);
      } else if (raridade === 'normal') {
        passo({ titulo: L('Transformar em mágico', 'Upgrade to Magic'), tipo: 'sorteio', moedas: [['Orb of Transmutation', 1]], receita: 'craft-basico',
          texto: L('Nenhum dos mods que você quer precisa sair nesta etapa, então qualquer resultado serve. O mod que entrar vai ocupar um espaço.', 
            'None of the mods you want needs to land at this stage, so any result works. The mod that lands will take up a slot.') });
      }
      if (reservado && !criado) {
        passo({
          titulo: L('Transformar em raro com o mod garantido', 'Upgrade to Rare with the guaranteed mod'), tipo: 'garantido', moedas: [[reservado.e.nome, 1]], receita: 'essence-vida',
          texto: L(`A ${reservado.e.nome} transforma o item mágico em raro e adiciona ${rotulo({ texto: reservado.e.texto })}. O valor é o da essence, não o do tier natural. Um item só guarda um mod de essence.`, 
            `The ${reservado.e.nome} turns the Magic item into a Rare one and adds ${rotulo({ texto: reservado.e.texto })}. The value is the essence's, not the natural tier's. An item only holds one essence mod.`) +
            (outrasEssences.length ? L(` Mais de um mod que você pediu tem essence. O plano garante este porque o lado dele (${reservado.f.lado}) tem ${quantas(reservado.f.lado)} tipos de mod concorrendo, o que o torna o mais difícil de sortear; os outros ficam para o sorteio.`,
              ` More than one mod you asked for has an essence. The plan guarantees this one because its side (${en(reservado.f.lado)}) has ${quantas(reservado.f.lado)} different mods competing, which makes it the hardest to roll; the others are left to the random rolls.`) : ''),
          etapa: 'essence', lado: reservado.f.lado,
          alternativas: outrasEssences.map(x => [x.e.nome, L(`garante "${x.e.texto}" no lugar (lado com ${quantas(x.f.lado)} tipos de mod); aí o mod acima é que vai para o sorteio`,
            `guarantees "${x.e.texto}" instead (side with ${quantas(x.f.lado)} different mods); then the mod above is the one left to the random rolls`)])
        });
        tira(reservado.f);
        criado = true;
      } else {
        const resto = falta.prefixo.concat(falta.sufixo);
        const vr = variante('Regal Orb', resto, precos, item.ilvl);
        passo({
          etapa: 'regal', titulo: L('Transformar em raro', 'Upgrade to Rare'), moedas: [[vr.nome, 1]], receita: 'craft-basico',
          texto: L(`O ${vr.nome} mantém os mods e adiciona 1 aleatório.`, `The ${vr.nome} keeps the mods and adds 1 random one.`) +
            (resto.length ? L(` O ideal é entrar ${lista(resto)}, mas não há como escolher.`, ` Ideally it adds ${lista(resto)}, but there is no way to choose.`) : '') +
            (garantido ? L(` O plano não usa essence aqui: o mod da ${garantido.nome} conta como crafted, e um item só guarda um.`, ` The plan does not use an essence here: the ${garantido.nome} mod counts as crafted, and an item only holds one.`)
              : criado ? L(' O item já tem um mod de essence, então não cabe outra.', " The item already has an essence mod, so another one doesn't fit.")
              : L(' Nenhuma essence garante, no tier pedido, os mods que faltam nesta classe de item.', ' No essence guarantees, at the requested tier, the mods still missing on this item class.')) + fraseDoPiso(vr) +
            (resto.length ? fraseConta(['prefixo', 'sufixo'], resto.length, vr.piso) : ''),
          conta: resto.length ? contaDe(['prefixo', 'sufixo'], vr.piso) : null
        });
      }
      raridade = 'raro';
    }

    /* ----- item raro que precisa perder mods ----- */
    const livres = {
      prefixo: LIM - item.mods.filter(m => m.tipo === 'prefixo').length,
      sufixo: LIM - item.mods.filter(m => m.tipo === 'sufixo').length
    };
    if (item.raridade !== 'raro') {
      // Veio do estágio mágico: o que foi sorteado e a essence já ocuparam espaço; a conta exata depende do sorteio.
      livres.prefixo = LIM - lado.prefixo.ficam - (lado.prefixo.querem.length - falta.prefixo.length);
      livres.sufixo = LIM - lado.sufixo.ficam - (lado.sufixo.querem.length - falta.sufixo.length);
    }
    /* ----- mod garantido: Alloy ou Liquid Emotion troca um mod aleatório pelo mod dela ----- */
    if (garantido) {
      const g = garantido, l = g.lado;
      const quem = g.emocao ? 'Liquid Emotion' : 'Alloy';
      const omenDe = s => s === 'prefixo' ? 'Omen of Sinistral Crystallisation' : 'Omen of Dextral Crystallisation';
      const base = L(`A ${g.nome} remove um mod aleatório do item raro e adiciona "${g.texto.replace(/\n/g, ' / ')}", que é ${l} e conta como crafted (um item só guarda um mod crafted, então depois disso não cabe essence). `,
        `The ${g.nome} removes a random mod from the Rare item and adds "${g.texto.replace(/\n/g, ' / ')}", which is a ${en(l)} and counts as crafted (an item only holds one crafted mod, so no essence fits after this). `) +
        (g.fraturado ? L('O mod desta Liquid Emotion entra fraturado: não sai mais do item. ', 'The mod from this Liquid Emotion comes in fractured: it never leaves the item. ') : '');
      const nota = g.emocao ? L(' O texto dos omens de Crystallisation cita Alloy e essence, não Liquid Emotion: não está claro se eles funcionam com ela, e por isso não os usa aqui.', ' The Crystallisation omens mention Alloys and essences, not Liquid Emotions: it is unclear whether they work with one, so it does not use them here.')
        : L(' O lado e o nível do mod vêm da tabela da Alloy no poe2db. Não testado no jogo.', " The mod's side and level come from the Alloy's table on poe2db. Untested in game.");
      if (item.raridade === 'raro') {
        const saiveis = item.mods.map((m, i) => ({ m, i })).filter(x => !x.m.fraturado);
        const manter = saiveis.filter(x => !descartar.has(x.i));
        const por = s => ({ total: saiveis.filter(x => x.m.tipo === s).length, manter: manter.filter(x => x.m.tipo === s).length });
        const lados = ['prefixo', 'sufixo'].filter(s => por(s).total > 0);
        const razao = s => por(s).manter / por(s).total;
        // Lado cheio: segundo os guias, o mod que sai é do lado do mod novo (é o que dizem da Perfect Essence).
        const cheio = livres[l] <= 0;
        // Com espaço: o omen de Crystallisation (só para Alloy) escolhe o lado onde menos mods que ficam correm risco.
        const s = cheio ? l : !g.emocao && lados.length ? lados.slice().sort((x, y) => razao(x) - razao(y) || (x === l ? -1 : 1))[0] : null;
        const usaOmen = !cheio && !!s && manter.length > 0 && razao(s) < manter.length / saiveis.length;
        const doLado = cheio || usaOmen;
        const emRisco = doLado ? por(s).manter : manter.length, deTotal = doLado ? por(s).total : saiveis.length;
        passo({
          etapa: 'garantido', lado: l, tipo: emRisco ? 'risco' : 'garantido', moedas: (usaOmen ? [[omenDe(s), 1]] : []).concat([[g.nome, 1]]), receita: g.emocao ? null : 'essence-perfeita',
          risco: { manter: manter.length, total: saiveis.length, manterLado: doLado ? por(s).manter : 0, totalLado: doLado ? por(s).total : 0 },
          titulo: L(`Trocar um mod aleatório pelo mod garantido da ${quem}`, `Replace a random mod with the ${quem}'s guaranteed mod`),
          texto: base +
            (cheio ? L(`O item não tem espaço de ${l} sobrando. Segundo os guias, nesse caso a Perfect Essence remove um mod do mesmo lado do mod dela; a conta supõe que a ${quem} faz o mesmo (não testado). Por isso a conta abaixo é só entre os ${l}s. `,
              `The item has no ${en(l)} slot left. According to guides, in that case a Perfect Essence removes a mod from the same side as its own mod; the count assumes the ${quem} does the same (untested). That is why the count below is among the ${ens(l)} only. `) : '') +
            (usaOmen ? L(`Ative antes o ${omenDe(s)}: com ele, a Alloy só remove ${s}. `, `Activate the ${omenDe(s)} first: with it, the Alloy only removes a ${en(s)}. `) : '') +
            (emRisco
              ? L(`Supondo que o jogo escolhe por igual entre os mods que podem sair (é como os guias tratam; o jogo não confirma), sai um mod que você quer manter em ${emRisco} de cada ${deTotal} vezes${usaOmen ? ` (sem o omen, ${manter.length} de cada ${saiveis.length})` : ''}.`,
                `Assuming the game picks evenly among the mods that can be removed (that is how guides treat it; the game does not confirm it), a mod you want to keep is removed ${emRisco} out of ${deTotal} times${usaOmen ? ` (without the omen, ${manter.length} out of ${saiveis.length})` : ''}.`)
              : L(doLado ? `Nenhum ${s} que pode sair está marcado para ficar, então não há o que perder.` : 'Nenhum mod do item está marcado para ficar, então não há o que perder.',
                doLado ? `No ${en(s)} that can be removed is marked to keep, so there is nothing to lose.` : 'No mod on the item is marked to keep, so there is nothing to lose.')) + nota,
          com: g.emocao || usaOmen ? [] : cheio
            ? [[omenDe(l), L(`garante que só sai ${l}, caso os guias estejam errados sobre o lado cheio`, `makes sure only a ${en(l)} is removed, in case the guides are wrong about the full side`)]]
            : lados.map(x => [omenDe(x), L(`a Alloy só remove ${x}`, `the Alloy only removes a ${en(x)}`)])
        });
        // Lado cheio: sai um e entra outro do mesmo lado. Com omen: abre um espaço no lado do omen.
        if (!cheio) { livres[l] -= 1; if (usaOmen) livres[s] += 1; }
      } else {
        // Veio do estágio mágico: a conta depende do que saiu nos sorteios.
        const k = lado.prefixo.ficam + lado.sufixo.ficam + (lado.prefixo.querem.length - falta.prefixo.length) + (lado.sufixo.querem.length - falta.sufixo.length);
        passo({
          etapa: 'garantido', lado: l, tipo: k ? 'risco' : 'garantido', moedas: [[g.nome, 1]], receita: g.emocao ? null : 'essence-perfeita',
          titulo: L(`Trocar um mod aleatório pelo mod garantido da ${quem}`, `Replace a random mod with the ${quem}'s guaranteed mod`),
          texto: base + L('Faça isto logo depois de o item virar raro, enquanto ele tem poucos mods: mais tarde, haveria mais mods bons em risco. ', 'Do this right after the item becomes Rare, while it has few mods: later, more good mods would be at risk. ') +
            (k ? L(`Se os passos anteriores saírem como planejado, o item terá ${k === 1 ? '1 mod que você quer' : `${k} mods que você quer`} mais o que veio do Regal Orb, e a ${quem} pode tirar qualquer um deles. Supondo que o jogo escolhe por igual (é como os guias tratam; o jogo não confirma), sai um mod que você quer em ${k} de cada ${k + 1} vezes.`,
              `If the earlier steps go as planned, the item will have ${k === 1 ? '1 mod you want' : `${k} mods you want`} plus the one from the Regal Orb, and the ${quem} can remove any of them. Assuming the game picks evenly (that is how guides treat it; the game does not confirm it), a mod you want is removed ${k} out of ${k + 1} times.`) +
              (g.emocao ? '' : L(' Com o omen de Crystallisation do lado onde está o mod do Regal Orb, a Alloy só remove mod desse lado: se ele estiver sozinho lá, nada que você quer sai.', ' With the Crystallisation omen for the side where the Regal Orb mod sits, the Alloy only removes a mod from that side: if it is alone there, nothing you want is removed.'))
              : L('Neste ponto o item ainda não tem nenhum mod que você pediu, então não há o que perder.', 'At this point the item has none of the mods you asked for yet, so there is nothing to lose.')) + nota,
          com: g.emocao ? [] : ['prefixo', 'sufixo'].map(x => [omenDe(x), L(`a Alloy só remove ${x}`, `the Alloy only removes a ${en(x)}`)])
        });
        livres[l] -= 1;
      }
    }
    if (item.raridade === 'raro') {
      ['prefixo', 'sufixo'].forEach(l => {
        const precisa = Math.max(0, falta[l].length - livres[l]);
        if (!precisa) return;
        const seguro = lado[l].ficam === 0;
        const saiveis = item.mods.map((m, i) => ({ m, i })).filter(x => !x.m.fraturado);
        const manter = saiveis.filter(x => !descartar.has(x.i));
        const doLado = xs => xs.filter(x => x.m.tipo === l).length;
        const fraseRisco = manter.length ? L(` Na primeira passada, supondo que o jogo escolhe por igual entre os mods que podem sair (é como os guias tratam; o jogo não confirma): sem omen, sai um mod que você quer manter em ${manter.length} de cada ${saiveis.length} vezes${doLado(saiveis) ? `; com o omen de lado, em ${doLado(manter)} de cada ${doLado(saiveis)}` : ''}.`,
          ` On the first use, assuming the game picks evenly among the mods that can be removed (that is how guides treat it; the game does not confirm it): without an omen, a mod you want to keep is removed ${manter.length} times out of ${saiveis.length}${doLado(saiveis) ? `; with the side omen, ${doLado(manter)} out of ${doLado(saiveis)}` : ''}.`) : '';
        const omenChaos = l === 'prefixo' ? 'Omen of Sinistral Erasure' : 'Omen of Dextral Erasure';
        const omenAnnul = l === 'prefixo' ? 'Omen of Sinistral Annulment' : 'Omen of Dextral Annulment';
        passo({
          etapa: 'abrir', risco: { manter: manter.length, total: saiveis.length, manterLado: doLado(manter), totalLado: doLado(saiveis) }, titulo: L(`Abrir ${precisa} ${precisa === 1 ? 'espaço' : 'espaços'} de ${l}`, `Open ${precisa} ${en(l)} ${precisa === 1 ? 'slot' : 'slots'}`), tipo: 'risco', moedas: [['Orb of Annulment', precisa]], receita: 'trocar-mod',
          texto: L(`Faltam espaços de ${l} para o que você quer. O Orb of Annulment remove um mod aleatório do item inteiro: pode tirar um mod que você quer manter. `,
            `There are not enough ${en(l)} slots for what you want. The Orb of Annulment removes a random mod from the whole item: it can remove a mod you want to keep. `) +
            (seguro ? L(`Com o omen de lado, ele só mexe nos ${l}s, e nenhum ${l} atual é para manter.`,
              `With the side omen, it only touches ${ens(l)}, and no current ${en(l)} is one to keep.`)
              : L(`Mesmo com o omen de lado, ele pode tirar um ${l} que você quer manter.`,
                `Even with the side omen, it can remove a ${en(l)} you want to keep.`)) + fraseRisco +
            L(' Se o item tem mais mods ruins do que bons, costuma sair mais barato recomeçar em outra base.',
              ' If the item has more bad mods than good ones, it is usually cheaper to start over on another base.'),
          com: [[omenAnnul, L(`só remove ${l}`, `only removes a ${en(l)}`)],
            [omenChaos, L(`com um Chaos Orb no lugar do Annulment: troca um ${l} por outro mod aleatório`, `with a Chaos Orb in place of the Annulment: replaces a ${en(l)} with another random mod`)]]
        });
        livres[l] += precisa;
      });
      const sobras = lado.prefixo.saem + lado.sufixo.saem;
      if (sobras && !plano.passos.length) {
        plano.avisos.push(L('Os mods marcados para descartar não atrapalham o que você pediu: há espaço sem removê-los. Tirá-los é arriscado e só vale se você quiser o espaço para outra coisa.', 
          "The mods marked to discard don't get in the way of what you asked for: there is room without removing them. Removing them is risky and only worth it if you want the slot for something else."));
      }
    }

    /* ----- item raro: o último mod fica para o osso, o resto vem de Exalted Orbs ----- */
    const osso = LeitorItem.ossoPara(item);
    // Em joia o plano só usa o osso se você pediu um mod do Abyss: não há fonte de que ele ofereça mods comuns.
    const podeOsso = osso && !item.temDessacrado && !joia;
    let doOsso = null;
    const restantes = falta.prefixo.concat(falta.sufixo);
    if (abyss) {
      // O mod do Abyss só vem por osso: o osso fica para ele e os mods comuns vêm todos de Exalted Orbs.
      doOsso = abyss;
    } else if (podeOsso && restantes.length) {
      // Reserva para o osso um mod do lado com menos pedidos, para os Exalted Orbs terem menos lados abertos.
      doOsso = (falta.sufixo.length && falta.sufixo.length <= (falta.prefixo.length || 9)) ? falta.sufixo[falta.sufixo.length - 1] : restantes[restantes.length - 1];
      tira(doOsso);
    }
    ['prefixo', 'sufixo'].forEach(l => {
      const n = falta[l].length;
      if (!n) return;
      const outro = l === 'prefixo' ? 'sufixo' : 'prefixo';
      const outroAberto = livres[outro] > 0;
      const omen = l === 'prefixo' ? 'Omen of Sinistral Exaltation' : 'Omen of Dextral Exaltation';
      const ve = variante('Exalted Orb', falta[l], precos, item.ilvl);
      const perfeitas = criado ? [] : falta[l].map(f => ({ f, e: essenceDe(f, item, moedas, precos, 'raro') })).filter(x => x.e);
      passo({
        etapa: 'exalted', lado: l, exalted: ve.nome, sobra: livres[l] - n - (doOsso && doOsso.lado === l ? 1 : 0),
        titulo: L(`Buscar ${n === 1 ? 'o ' + l : `os ${n} ${l}s`} com Exalted Orbs`, `Go for ${n === 1 ? 'the ' + en(l) : `the ${n} ${ens(l)}`} with Exalted Orbs`), moedas: [[ve.nome, n]], receita: outroAberto ? 'exalted-omens' : 'craft-basico',
        alternativas: perfeitas.map(x => [x.e.nome, L(`garante "${x.e.texto}", mas remove um mod aleatório do item antes de adicionar o dela`,
          `guarantees "${x.e.texto}", but removes a random mod from the item before adding its own`)]),
        texto: (outroAberto
          ? L(`O alvo é ${lista(falta[l])}. Cada ${ve.nome} adiciona um mod aleatório, que pode cair em qualquer lado com espaço. Ative o ${omen} antes de cada um para forçar ${l}.`,
            `The target is ${lista(falta[l])}. Each ${ve.nome} adds a random mod, which can land on any side with an open slot. Activate the ${omen} before each one to force a ${en(l)}.`)
          : L(`O alvo é ${lista(falta[l])}. Cada ${ve.nome} adiciona um mod aleatório; como só há espaço de ${l}, ele já vai para o lado certo.`,
            `The target is ${lista(falta[l])}. Each ${ve.nome} adds a random mod; since only ${en(l)} slots are open, it already goes to the right side.`)) +
          L(' Se entrar um mod errado, o espaço fica ocupado e só sai com Chaos Orb ou Orb of Annulment, com risco.',
            ' If a wrong mod lands, the slot stays taken and the mod only comes off with a Chaos Orb or an Orb of Annulment, which is risky.') + fraseDoPiso(ve) + fraseConta([l], n, ve.piso, outroAberto ? outro : null),
        conta: contaDe(outroAberto ? [l, outro] : [l], ve.piso),
        com: outroAberto ? [[omen, L(`o próximo Exalted Orb só adiciona ${l}`, `the next Exalted Orb only adds a ${en(l)}`)]] : []
      });
      livres[l] -= n;
    });
    if (doOsso) {
      const ladoOmen = doOsso.lado === 'prefixo' ? ['Omen of Sinistral Necromancy', L('o mod dessacrado será prefixo', 'the desecrated mod will be a prefix')] : ['Omen of Dextral Necromancy', L('o mod dessacrado será sufixo', 'the desecrated mod will be a suffix')];
      const outro = doOsso.lado === 'prefixo' ? 'sufixo' : 'prefixo';
      passo({
        etapa: 'osso', titulo: doOsso.abyss ? L('Buscar o mod do Abyss com um osso', 'Go for the Abyss mod with a bone') : L('Escolher o último mod com um osso', 'Choose the last mod with a bone'), tipo: 'escolha', moedas: [[osso, 1]], receita: 'dessacrar',
        texto: L(`O alvo é ${rotulo(doOsso)}. O ${osso} adiciona um mod dessacrado, que você escolhe entre três opções na Well of Souls. Não há garantia de que o mod que você quer apareça entre as três; se não aparecer, fique com a melhor. O tier também é sorteado: o mod certo pode vir num tier baixo${/^Ancient/.test(osso) ? '' : ' (o texto do jogo só dá piso ao osso Ancient, nível 40)'}.${doOsso.abyss ? ' Este mod é exclusivo do Abyss: só vem por osso.' : ' Que mods comuns aparecem entre as opções vem de guias da 1.0; não está no texto do jogo.'}`, 
          `The target is ${rotulo(doOsso)}. The ${osso} adds a desecrated mod, which you choose from three options at the Well of Souls. There is no guarantee that the mod you want shows up among the three; if it doesn't, keep the best one. The tier is rolled too: the right mod can come at a low tier${/^Ancient/.test(osso) ? '' : ' (the game text only gives a floor to Ancient bones, level 40)'}.${doOsso.abyss ? ' This mod is Abyss-only: it only comes from a bone.' : ' That regular mods show up among the options comes from 1.0 guides; it is not in the game text.'}`),
        com: (livres[outro] > 0 ? [ladoOmen] : []).concat([['Omen of Abyssal Echoes', L('permite sortear as três opções de novo, uma vez', 'lets you reroll the three options, once')]],
          // Mod de lorde pedido: o omen do lorde tira do sorteio os mods dos outros dois.
          LeitorItem.omensDeLorde(item, dados).filter(x => doOsso.abyss && x.lorde === doOsso.lorde).map(x => {
            const n = doOsso.lado === 'prefixo' ? x.prefixos : x.sufixos;
            return [x.omen, L(`o jogo garante um mod de ${x.lorde}, e o seu é um deles. Esta base tem ${x.total} mods de ${x.lorde}, ${n} deles do lado do seu. É contagem, não chance: o jogo não divulga o peso de cada um, e este omen não foi testado`,
              `the game guarantees a ${x.lorde} mod, and yours is one of them. This base has ${x.total} ${x.lorde} mods, ${n} of them on your mod's side. This is a count, not a chance: the game does not publish each one's weight, and this omen is untested`)];
          })),
        alternativas: !/^Ancient/.test(osso) && moedas[osso.replace(/^\S+/, 'Ancient')] && (doOsso.nivelAlvo >= 40 || (doOsso.tiers || []).some(t => t.nivel >= 40 && t.nivel <= item.ilvl))
          ? [[osso.replace(/^\S+/, 'Ancient'), L('só oferece mods de nível 40 ou mais, o que tira do sorteio os tiers mais fracos', 'only offers mods of level 40 or higher, which takes the weakest tiers out of the roll')]] : []
      });
    } else if (restantes.length && osso && item.temDessacrado) {
      plano.avisos.push(L('O item já tem um mod dessacrado, então o plano não usa osso.', "The item already has a desecrated mod, so the plan doesn't use a bone."));
    }

    /* ----- o que fazer quando um passo dá errado ----- */
    const doZero = item.raridade !== 'raro';
    let gasto = [];
    plano.passos.forEach(p => {
      gasto = gasto.concat(p.moedas);
      const recomeco = doZero ? gasto.slice() : null;
      if (p.etapa === 'magico') {
        p.seFalhar = { texto: L('Não saiu o que você queria: deixe essa base de lado e repita este passo em outra igual. Só se perdem as moedas deste passo.', 
          "You didn't get what you wanted: set that base aside and repeat this step on another one of the same kind. You only lose this step's currency."), saidas: [] };
      } else if (p.etapa === 'regal') {
        p.seFalhar = { texto: L('Entrou um mod que você não quer: ele ocupa um dos seis espaços do item. Se ainda sobra espaço para tudo o que você pediu, siga em frente; se não, o caminho mais barato costuma ser recomeçar em outra base.', 
          "A mod you don't want landed: it takes up one of the item's six slots. If there is still room for everything you asked for, carry on; if not, the cheapest route is usually to start over on another base."), saidas: [], recomeco };
      } else if (p.etapa === 'garantido' && p.tipo === 'risco') {
        p.seFalhar = { texto: L('Saiu um mod que você queria manter: ele se perdeu, e o mod garantido entrou de qualquer jeito. Cole o item como ficou, mais abaixo, para o plano continuar a partir dele.', 'A mod you wanted to keep came off: it is gone, and the guaranteed mod went in anyway. Paste the item as it is now, further down, so the plan carries on from it.'), saidas: [], recomeco };
      } else if (p.etapa === 'abrir') {
        p.seFalhar = { texto: L('Saiu um mod que você queria manter: o item perdeu esse mod de vez. Refaça o plano com o item como ficou, ou compare com recomeçar em uma base branca.', 
          'A mod you wanted to keep came off: the item lost that mod for good. Redo the plan with the item as it is now, or compare with starting over on a white base.'), saidas: [] };
      } else if (p.etapa === 'exalted') {
        const l = p.lado;
        p.seFalhar = {
          texto: L('Entrou um mod errado: ele ocupa o espaço. ', 'A wrong mod landed: it takes up the slot. ') + (p.sobra > 0
            ? L(`${p.sobra === 1 ? 'Ainda sobra 1 espaço' : `Ainda sobram ${p.sobra} espaços`} de ${l} além do que o plano precisa, então dá para tentar de novo sem remover nada.`,
              `There ${p.sobra === 1 ? 'is' : 'are'} still ${p.sobra} ${en(l)} ${p.sobra === 1 ? 'slot' : 'slots'} left beyond what the plan needs, so you can try again without removing anything.`)
            : L(`Não sobra espaço de ${l}, então para tentar de novo é preciso tirar esse mod, e as duas saídas têm risco.`,
              `There is no ${en(l)} slot left, so to try again you have to remove that mod, and both ways out carry risk.`)),
          saidas: [
            { rotulo: L('Trocar um mod aleatório por outro', 'Replace a random mod with another'), moedas: [['Chaos Orb', 1]],
              nota: L(`Sem omen, pode trocar qualquer mod do item. Com o ${l === 'prefixo' ? 'Omen of Sinistral Erasure' : 'Omen of Dextral Erasure'}, só troca um ${l}.`, 
                `Without an omen, it can replace any mod on the item. With the ${l === 'prefixo' ? 'Omen of Sinistral Erasure' : 'Omen of Dextral Erasure'}, it only replaces a ${en(l)}.`) + L(` Greater Chaos Orb e Perfect Chaos Orb fazem a mesma troca com mod novo de nível ${PISOS['Chaos Orb'][0]} ou ${PISOS['Chaos Orb'][1]} para cima.`, ` Greater Chaos Orb and Perfect Chaos Orb make the same swap with a new mod of level ${PISOS['Chaos Orb'][0]} or ${PISOS['Chaos Orb'][1]} and up.`),
              com: [l === 'prefixo' ? 'Omen of Sinistral Erasure' : 'Omen of Dextral Erasure'] },
            { rotulo: L('Remover um mod aleatório e usar outro orb', 'Remove a random mod and use another orb'), moedas: [['Orb of Annulment', 1], [p.exalted, 1]],
              nota: L(`Sem omen, pode remover qualquer mod do item. Com o ${l === 'prefixo' ? 'Omen of Sinistral Annulment' : 'Omen of Dextral Annulment'}, só remove um ${l}.`, 
                `Without an omen, it can remove any mod on the item. With the ${l === 'prefixo' ? 'Omen of Sinistral Annulment' : 'Omen of Dextral Annulment'}, it only removes a ${en(l)}.`),
              com: [l === 'prefixo' ? 'Omen of Sinistral Annulment' : 'Omen of Dextral Annulment'] }
          ],
          recomeco
        };
      } else if (p.etapa === 'osso') {
        p.seFalhar = {
          texto: L('Nenhuma das três opções é o mod que você queria: fique com a melhor delas. Para tentar de novo é preciso tirar o mod dessacrado antes, o que é caro.', 
            'None of the three options is the mod you wanted: keep the best of them. To try again you have to remove the desecrated mod first, which is expensive.'),
          saidas: [{ rotulo: L('Refazer a dessacração', 'Redo the desecration'), moedas: [['Omen of Light', 1], ['Orb of Annulment', 1], [osso, 1]],
            nota: L('O Omen of Light faz o Orb of Annulment remover só o mod dessacrado; depois, outro osso.', 'The Omen of Light makes the Orb of Annulment remove only the desecrated mod; after that, another bone.'), com: [] }],
          recomeco
        };
      }
    });

    // O mesmo que 'procurar', mas em partes, para a tela montar o link da busca de trade.
    plano.busca = item.mods.filter((m, i) => !m.marca && (!descartar.has(i) || m.fraturado))
      .map(m => ({ linhas: m.linhas, tipo: m.fraturado ? 'f' : m.dessacrado ? 'd' : m.criado ? 'c' : '' }))
      .concat(possiveis.map(f => ({ linhas: (f.textoAlvo || f.texto).split('\n'), min: !!f.tierMin })))
      .concat(abyss ? [{ linhas: abyss.texto.split('\n'), min: true, tipo: 'd' }] : [])
      .concat(garantido ? [{ linhas: garantido.texto.split('\n'), min: true, tipo: garantido.fraturado ? 'f' : 'c' }] : []);
    plano.procurar = item.mods.filter((m, i) => !m.marca && (!descartar.has(i) || m.fraturado)).map(m => m.linhas.join(' / '))
      .concat(possiveis.map(f => (f.textoAlvo || f.texto).replace(/\n/g, ' / ')))
      .concat(abyss ? [abyss.texto.replace(/\n/g, ' / ')] : [])
      .concat(garantido ? [garantido.texto.replace(/\n/g, ' / ')] : []);

    /* ----- acabamento: o que não mexe nos mods e não tem risco ----- */
    LeitorItem.opcoes(item, moedas).filter(o => o.grupo === 'melhorar' && o.risco === 'nenhum' && o.id !== 'flux').forEach(o => {
      // O catalisador certo depende dos mods do item pronto, não dos de agora: no plano fica a versão geral.
      if (o.id === 'catalisador') o = Object.assign({}, o, { moedas: [], faixa: joia ? '^Refined .* Catalyst$' : '^(?!Refined ).*Catalyst$', titulo: L('Fortalecer um tipo de mod com catalisadores', 'Strengthen one type of mod with catalysts'),
        texto: L('Cada catalisador dá qualidade que aumenta os mods de um tipo. Com o item pronto, cole-o no Colar item (Ctrl+Alt+C) para ver qual catalisador alcança mais mods. O preço abaixo é de uma unidade.', 'Each catalyst gives quality that increases the mods of one type. Once the item is done, paste it into Paste item (Ctrl+Alt+C) to see which catalyst reaches the most mods. The price below is for one unit.') });
      passo({ titulo: o.titulo, tipo: 'garantido', moedas: o.moedas, faixa: o.faixa, semCusto: o.semCusto, texto: o.texto, receita: o.receita, acabamento: true,
        id: o.id, runas: o.id === 'runas' ? runasPara(item, moedas, possiveis) : null });
    });
    return plano;
  }

  /*
   * Para um item que já tem mods: o plano de fazer o mesmo item a partir de uma base branca igual.
   * Os mods mantidos entram como desejos, no tier que têm hoje. Devolve null se não há o que comparar.
   */
  function doZero(pedido, dados, moedas, precos) {
    const item = pedido.item;
    if (!item || item.erro || !item.base || !item.mods.length || item.raridade === 'unico' || item.corrompido) return null;
    const descartar = new Set(pedido.descartar || []);
    const mantidos = item.mods.filter((m, i) => !descartar.has(i) || m.fraturado);
    const desejos = mantidos.filter(m => m.familia).map(m => ({ nome: m.familia, tier: Number(m.tier) || 0 }))
      .concat((pedido.desejos || []).map(d => typeof d === 'string' ? { nome: d, tier: 0 } : d));
    if (!desejos.length) return null;
    const branco = itemDaBase(item.classeTexto, item.base, item.ilvl);
    return {
      classe: item.classeTexto, base: item.base, ilvl: item.ilvl, desejos,
      semFamilia: mantidos.filter(m => !m.familia).length,
      plano: planejar({ item: branco, desejos }, dados, moedas, precos)
    };
  }

  /*
   * Compara o item de antes com o de depois de um ou mais passos do plano: o que entrou do que foi pedido,
   * o que falta, o que entrou sem pedir e o que saiu. desejos: [{ nome, tier }]; descartar: índices em antes.mods.
   */
  function comparar(antes, depois, desejos, descartar) {
    const fora = new Set(descartar || []);
    const chave = m => m.familia || m.linhas.join('|').replace(/\d+(\.\d+)?/g, '#');
    const texto = m => m.linhas.join(' / ');
    const r = { mesmaBase: !antes.base || !depois.base || antes.base === depois.base, entraram: [], faltam: [], extras: [], perdidos: [] };
    const pedidos = new Set();
    (desejos || []).forEach(d => {
      const tier = d.tier || 0;
      if (/^Abyss_/.test(d.nome)) { if (!depois.temDessacrado) r.faltam.push({ nome: d.nome, tier }); return; }
      // Mod garantido: entrou se o item ganhou um mod crafted (ou fraturado, nas emoções que fraturam).
      if (/^Garantido_/.test(d.nome)) { if (depois.mods.filter(m => m.criado).length <= antes.mods.filter(m => m.criado).length && depois.mods.filter(m => m.fraturado).length <= antes.mods.filter(m => m.fraturado).length) r.faltam.push({ nome: d.nome, tier }); return; }
      const i = depois.mods.findIndex(m => m.familia === d.nome);
      if (i < 0) { r.faltam.push({ nome: d.nome, tier }); return; }
      const m = depois.mods[i];
      pedidos.add(i);
      r.entraram.push({ nome: d.nome, indice: i, texto: texto(m), tier: m.tier, pedido: tier, abaixo: !!(tier && Number(m.tier) > tier) });
    });
    const antigas = antes.mods.map(chave);
    const usados = new Set();
    depois.mods.forEach((m, i) => {
      if (pedidos.has(i)) return;
      const k = antigas.findIndex((c, j) => c === chave(m) && !usados.has(j));
      if (k >= 0) usados.add(k); else r.extras.push({ indice: i, texto: texto(m), tipo: m.tipo, tier: m.tier });
    });
    antes.mods.forEach((m, j) => { if (!usados.has(j) && !fora.has(j)) r.perdidos.push({ texto: texto(m) }); });
    return r;
  }

  return { itemDaBase, familias, planejar, doZero, runasPara, comparar };
})();
