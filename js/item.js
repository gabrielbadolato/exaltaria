/*
 * Leitor do texto de item copiado do Path of Exile 2 (Ctrl+C ou Ctrl+Alt+C).
 *
 * Com Ctrl+Alt+C o jogo informa o tipo e o tier de cada mod em linhas como
 *   { Fractured Prefix Modifier "Polished" (Tier: 7) — Damage, Physical, Attack }
 * e o leitor usa isso. Formato conferido com um item real da versão 1.0.
 * Com Ctrl+C simples, o leitor casa o texto e o valor de cada linha com os
 * tiers da base em DADOS (js/dados.js). Se a base não for reconhecida ou os
 * dados ainda não tiverem carregado, o tipo é estimado pela tabela REGRAS.
 */
const LeitorItem = (function () {
  'use strict';

  const P = 'prefixo', S = 'sufixo', A = 'ambos';

  // A ordem importa: a primeira regra que casar vence.
  const REGRAS = [
    // Casos que as regras gerais abaixo classificariam errado.
    [/recharge|recarga/, null],
    [/rarity of items|raridade d/, A],
    [/accuracy|precis[aã]o/, A],

    // Sufixos
    [/resistance|resist[eê]ncia/, S],
    [/to (strength|dexterity|intelligence)\b|to all attributes/, S],
    [/de (for[cç]a|destreza|intelig[eê]ncia)\b|todos os atributos/, S],
    [/attack speed|cast speed|velocidade de (ataque|conjura[cç][aã]o)/, S],
    [/critical|cr[ií]tico/, S],
    [/regeneration|regenera[cç][aã]o/, S],
    [/stun threshold|freeze threshold|limiar/, S],
    [/attribute requirements|requisitos de atributo/, S],
    // Níveis de habilidade são prefixo em varinhas e cajados e sufixo em amuletos e luvas.
    [/to level of all|n[ií]vel de tod/, A],
    [/on kill|per enemy killed|por inimigo morto|ao matar/, S],
    [/leech|per enemy hit|rouba|por inimigo atingido/, S],
    [/light radius|raio de luz/, S],

    // Prefixos
    [/to maximum (life|mana|energy shield)|increased maximum (life|mana)/, P],
    [/(vida|mana) m[aá]xim|escudo de energia m[aá]xim/, P],
    [/movement speed|velocidade de movimento/, P],
    [/^adds .* damage|^adiciona .* de dano/, P],
    [/increased (physical|spell|fire|cold|lightning|chaos|elemental) damage/, P],
    [/dano (f[ií]sico|m[aá]gico|de magia|de fogo|de gelo|de raio|de caos|elemental) aumentado|aumento de dano/, P],
    [/damage as extra|dano como .* extra/, P],
    [/armour|evasion|energy shield|armadura|evas[aã]o|escudo de energia/, P],
    [/spirit|esp[ií]rito/, P],
    [/thorns|espinhos/, P]
  ];

  const CLASSES = [
    [/boots|botas/, 'botas'],
    [/body armour|helmet|glove|shield|buckler|armadura|peitora|elmo|luva|escudo/, 'armadura'],
    [/ring|amulet|belt|an[eé]|amuleto|cinto/, 'acessorio'],
    [/wand|stave|staff|foci|focus|sceptre|varinha|cajado|foco|cetro/, 'arma-magia'],
    [/trap|armadilha|mace|sword|axe|bow|crossbow|spear|quarterstaff|flail|dagger|claw|quiver|ma[cç]a|espada|machado|arco|besta|lan[cç]a|bord[aã]o|mangual|adaga|garra|aljava/, 'arma']
  ];

  const RARIDADES = [
    [/normal/, 'normal'],
    [/magic|m[aá]gic/, 'magico'],
    [/rare|rar[oa]/, 'raro'],
    [/unique|[uú]nic/, 'unico']
  ];

  const LIMITE = { normal: 0, magico: 1, raro: 3, unico: 0 };

  // Marcas no fim da linha que indicam que o mod não ocupa espaço de afixo.
  const FORA_DOS_AFIXOS = /\((implicit|rune|enchant|augmented|impl[ií]cito|runa|encantamento)\)\s*$/i;
  const MARCA = /\s*\((implicit|rune|enchant|augmented|fractured|desecrated|crafted|mutated|impl[ií]cito|runa|encantamento|fraturado|dessacrado)\)\s*$/i;
  const IGNORAR = /^(fractured item|item fraturado|desecrated item|item dessacrado|corrompido|(twice )?corrupted|unidentified|n[aã]o identificado|mirrored|espelhado|note:|nota:|grants skill|concede habilidade|sockets:|encaixes:|requires|requirements|requisitos|requer|place into an allocated jewel socket)/i;

  function campo(texto, nomes) {
    const m = texto.match(new RegExp('^(?:' + nomes + '):\\s*(.+)$', 'mi'));
    return m ? m[1].trim() : null;
  }

  function procurar(tabela, texto) {
    const t = (texto || '').toLowerCase();
    const achado = tabela.find(([re]) => re.test(t));
    return achado ? achado[1] : null;
  }

  // Tira as faixas "(80-99)" que o Ctrl+Alt+C acrescenta aos valores.
  function limpar(linha) {
    return linha.replace(/\((-?\d+(?:\.\d+)?)[-—–](-?\d+(?:\.\d+)?)\)/g, '').replace(/\s+[—–-]\s+Unscalable Value\s*$/i, '').replace(/\s+/g, ' ').trim();
  }

  function ler(bruto) {
    const texto = String(bruto || '').replace(/\r/g, '').trim();
    if (!texto) return { erro: L('Cole o texto de um item para começar.', 'Paste the text of an item to get started.') };

    const classeTexto = campo(texto, 'Item Class|Classe do Item|Classe de Item');
    const raridadeTexto = campo(texto, 'Rarity|Raridade');
    const ilvl = campo(texto, 'Item Level|N[ií]vel do Item');
    if (!raridadeTexto || !ilvl) {
      return { erro: L('Isso não parece um item copiado do jogo. Passe o mouse sobre o item e aperte Ctrl+C.', 'This does not look like an item copied from the game. Hover over the item and press Ctrl+C.') };
    }

    const secoes = texto.split(/^-{4,}\s*$/m).map(s => s.split('\n').map(l => l.trim()).filter(Boolean));
    const cabecalho = secoes[0].filter(l => !/^[^:]{2,30}:\s/.test(l));
    const iNivel = secoes.findIndex(s => s.some(l => /^(Item Level|N[ií]vel do Item):/i.test(l)));

    const item = {
      nome: cabecalho.join(' · ') || 'Item',
      classeTexto: classeTexto || '',
      categoria: procurar(CLASSES, classeTexto),
      raridade: procurar(RARIDADES, raridadeTexto) || 'normal',
      ilvl: parseInt(ilvl, 10),
      corrompido: /^((twice )?corrupted|corrompido)$/mi.test(texto),
      sockets: (campo(texto, 'Sockets|Encaixes') || '').split(/\s+/).filter(Boolean).length,
      detalhado: /^\{.*\}$/m.test(texto),
      catalisador: (m => m ? { tipo: m[1], valor: Number(m[2]) } : null)(texto.match(/^Quality \(([^)]+)\):\s*\+?(\d+)%/m)),
      // Uma runa pode liberar um segundo mod de essence ("Can have 1 additional Crafted Modifier").
      criadosMax: 1 + (texto.match(/^Can have (\d+) additional Crafted Modifier/gm) || []).length,
      qualidade: parseInt((campo(texto, 'Quality|Qualidade') || '').replace(/[^\d]/g, ''), 10) || 0,
      mods: [],
      extras: []
    };

    // Itens únicos terminam com um texto de ambientação, que não é mod. No formato avançado é
    // toda seção sem cabeçalho nem marca; no simples, a última dessas quando há mais de uma.
    const depois = secoes.slice(iNivel + 1);
    const solta = sec => sec.length && sec.every(l => !/^\{.*\}$/.test(l) && !MARCA.test(l) && !IGNORAR.test(l));
    const soltas = item.raridade === 'unico' ? depois.filter(solta) : [];
    // Seções que podem ter mods: as que não são só linhas marcadas (implícitos, runas, encantamentos).
    const comMods = depois.filter(sec => sec.some(l => !MARCA.test(l) && !IGNORAR.test(l)));
    const ultima = comMods[comMods.length - 1];
    const ambientacao = new Set(item.detalhado ? soltas : comMods.length > 1 && soltas.includes(ultima) ? [ultima] : []);

    let atual = null; // mod aberto por uma linha "{ ... }" do Ctrl+Alt+C
    depois.forEach(secao => {
      if (ambientacao.has(secao)) return;
      atual = null;
      secao.forEach(linha => {
        const chave = linha.match(/^\{\s*(.+?)\s*\}$/);
        if (chave) {
          const d = chave[1];
          const tipo = /prefix|prefixo/i.test(d) ? P : /suffix|sufixo/i.test(d) ? S : null;
          atual = {
            tipo,
            certo: true,
            nome: (d.match(/"([^"]+)"/) || [])[1] || '',
            tier: (d.match(/Tier:\s*(\d+)/i) || [])[1] || '',
            fraturado: /fractured|fraturad/i.test(d),
            dessacrado: /desecrated|dessacrad/i.test(d),
            // Nem todo cabeçalho traz "Crafted": os mods de essence chamam-se "Essences" ou "of the Essence".
            criado: /crafted/i.test(d) || /"(Essences|of the Essence)"/.test(d),
            // Mod dessacrado ainda não revelado na Well of Souls.
            oculto: /"Veiled"/.test(d),
            // Encantamento dado pela corrupção (fica fora dos afixos).
            encanto: /Corruption Enhancement/i.test(d),
            // Etiquetas do mod ("— Damage, Physical, Attack"): é por elas que os catalisadores escolhem o que aumentam.
            etiquetas: ((d.split(/\s+—\s+/)[1] || '').match(/[A-Za-z]+/g) || []),
            linhas: []
          };
          (tipo ? item.mods : item.extras).push(atual);
          return;
        }
        if (IGNORAR.test(linha)) return;
        const limpa = limpar(linha.replace(MARCA, ''));
        if (!limpa) return;
        if (atual) {
          // O jogo às vezes marca o mod só na linha, mesmo com cabeçalho.
          if (/\((desecrated|dessacrado)\)\s*$/i.test(linha) || /^Desecrated (Prefix|Suffix)$/i.test(limpa)) atual.dessacrado = true;
          if (/\((fractured|fraturado)\)\s*$/i.test(linha)) atual.fraturado = true;
          if (/\(crafted\)\s*$/i.test(linha)) atual.criado = true;
          atual.linhas.push(limpa);
        } else if (FORA_DOS_AFIXOS.test(linha)) {
          item.extras.push({ tipo: null, runa: /\((rune|runa)\)\s*$/i.test(linha), encanto: /\((enchant|encantamento)\)\s*$/i.test(linha), linhas: [limpa] });
        } else {
          item.mods.push({
            tipo: procurar(REGRAS, limpa), certo: false, nome: '', tier: '',
            fraturado: /\((fractured|fraturado)\)\s*$/i.test(linha),
            dessacrado: /\((desecrated|dessacrado)\)\s*$/i.test(linha),
            criado: /\(crafted\)\s*$/i.test(linha),
            linhas: [limpa]
          });
        }
      });
    });

    // Itens únicos e textos de ambientação não são afixos.
    // Notável instilada em amuleto: cabeçalho "{ Enhancement }" e linha "Allocates <notável>" (no Ctrl+C, com "(enchant)").
    // Fica fora dos afixos e não é implícito nem encantamento de corrupção.
    if (/^(Amulets|Amuletos)$/.test(item.classeTexto || '')) {
      item.extras.forEach(x => {
        const m = !x.runa && x.linhas.length === 1 && x.linhas[0].match(/^Allocates (.+)$/);
        if (m) { x.instilada = true; x.encanto = false; item.instilada = m[1]; }
      });
    }
    if (item.raridade === 'unico') {
      item.extras = item.extras.concat(item.mods);
      item.mods = [];
    }

    if (typeof DADOS !== 'undefined') enriquecer(item, DADOS);
    contar(item);
    return item;
  }

  function contar(item) {
    // Joia rara guarda 2 prefixos e 2 sufixos (guias; o texto do jogo só dá o 3 + 3 geral).
    const limite = item.classeTexto === 'Jewels' && item.raridade === 'raro' ? 2 : LIMITE[item.raridade];
    const conta = t => item.mods.filter(m => m.tipo === t).length;
    // Liquid Contempt em joia: "+1 Prefix Modifier allowed" ou "+1 Suffix Modifier allowed".
    const mais = lado => item.mods.some(m => m.linhas.some(l => new RegExp('\\+1 ' + lado + ' Modifier allowed', 'i').test(l))) ? 1 : 0;
    const maisP = mais('Prefix'), maisS = mais('Suffix');
    item.limite = limite;
    item.prefixos = conta(P);
    item.sufixos = conta(S);
    item.incertos = item.mods.filter(m => m.tipo === A || m.tipo === null).length;
    item.estimado = item.mods.some(m => !m.certo);
    // Com mods incertos, o espaço livre real pode ser menor que o calculado.
    item.livresPrefixo = Math.max(0, limite + maisP - item.prefixos);
    item.livresSufixo = Math.max(0, limite + maisS - item.sufixos);
    item.livresTotal = Math.max(0, limite * 2 + maisP + maisS - item.mods.length);
    item.excesso = item.prefixos > limite + maisP || item.sufixos > limite + maisS || item.mods.length > limite * 2 + maisP + maisS;
    // Coisas que se colam do jogo mas não são equipamento: o site não tem regra para elas.
    item.foraDoSite = /^(Waystones?|Tablets?|Relics?|(Skill|Support|Spirit|Uncut .*) Gems?|Stackable Currency|Omens?|Socketables?|Augments?|Map Fragments?|Expedition Logbooks?|Pinnacle Keys?|Vault Keys?|Incubators?|Inscribed Ultimatum|Trial Coins?|Misc Map Items?)$/i.test(item.classeTexto || '');
    item.linhasDeRuna = item.extras.filter(m => m.runa).length;
    item.maxSockets = maxSockets(item.classeTexto);
    // Forgemark ou Bloodmark ainda não reforjado: o jogo mostra um mod sem nome, com a linha "Forgemark — Unscalable Value".
    item.mods.forEach(m => {
      const x = /^(Greater |Perfect |Upgrading )?(Forgemark|Bloodmark)\b/i.exec(m.linhas[0] || '');
      if (!x) return;
      m.marca = /bloodmark/i.test(x[2]) ? 'bloodmark' : /upgrading/i.test(x[1] || '') ? 'upgrading' : 'forgemark';
      m.tier = '';
    });
    item.temMarca = item.mods.some(m => m.marca);
    item.temFraturado = item.mods.some(m => m.fraturado);
    item.temDessacrado = item.mods.some(m => m.dessacrado);
    item.temOculto = item.mods.some(m => m.oculto);
    item.criados = item.mods.filter(m => m.criado).length;
    item.temVida = item.mods.some(m => m.linhas.some(l => /to maximum life|vida m[aá]xim/i.test(l)));
    item.temVelocidade = item.mods.some(m => m.linhas.some(l => /movement speed|velocidade de movimento/i.test(l)));
  }

  // Limite de sockets por classe, segundo a wiki do jogo: peitoral e armas
  // de duas mãos aceitam 2, as outras armaduras e armas aceitam 1.
  function maxSockets(classe) {
    if (/^(Rings|Amulets|Belts|Quivers|Jewels|Charms|Life Flasks|Mana Flasks)$/.test(classe)) return 0;
    if (/^(Body Armours|Two Hand .*|Bows|Crossbows|Quarterstaves|Staves|Traps)$/.test(classe)) return 2;
    return classe ? 1 : 0;
  }

  /* ---------- dados do jogo ---------- */

  const NUMERO = /\d+(?:\.\d+)?/g;
  const modelo = t => t.replace(/\((-?[\d.]+)-(-?[\d.]+)\)/g, '#').replace(NUMERO, '#');
  const numeros = t => (t.match(NUMERO) || []).map(Number);
  // Faixas de valor de um texto de tier: "(80-99)" vira [80, 99]; "35" vira [35, 35].
  function faixas(t) {
    const r = [];
    t.replace(/\((-?[\d.]+)-(-?[\d.]+)\)|(\d+(?:\.\d+)?)/g, (_, a, b, c) => {
      r.push(c !== undefined ? [Number(c), Number(c)] : [Number(a), Number(b)]);
    });
    return r;
  }

  function acharBase(item, dados) {
    const nomes = dados.classes[item.classeTexto];
    if (!nomes) return null;
    // Em item mágico o nome da base vem junto com os afixos: vale a base mais longa contida no nome.
    let melhor = null;
    Object.keys(nomes).forEach(n => {
      if (item.nome.includes(n) && (!melhor || n.length > melhor.length)) melhor = n;
    });
    return melhor ? { nome: melhor, pool: dados.pools[nomes[melhor]] } : null;
  }

  function detalhar(mod, familia, pos, item, dados) {
    const tiers = familia.ids.map(id => dados.mods[id]);
    const alcance = tiers.findIndex(t => t[1] <= item.ilvl);
    mod.familia = familia.nome;
    mod.tipo = familia.lado;
    mod.certo = true;
    mod.tier = String(pos + 1);
    mod.nivel = tiers[pos][1];
    mod.totalTiers = tiers.length;
    mod.maximoNoIlvl = alcance < 0 ? null : alcance + 1;
    mod.melhor = { texto: tiers[0][2], nivel: tiers[0][1] };
  }

  function enriquecer(item, dados) {
    const base = acharBase(item, dados);
    if (!base || item.raridade === 'unico') return;
    item.base = base.nome;
    const familias = [];
    [['p', P], ['s', S]].forEach(([chave, lado]) => {
      Object.keys(base.pool[chave]).forEach(nome => familias.push({ nome, lado, ids: base.pool[chave][nome] }));
    });

    // Mods do Ctrl+Alt+C: o jogo dá o nome do mod, basta achar a família.
    item.mods.forEach(m => {
      if (!m.nome) return;
      for (const f of familias) {
        const pos = f.ids.findIndex(id => dados.mods[id][0] === m.nome);
        if (pos >= 0 && (!m.tipo || m.tipo === f.lado)) return detalhar(m, f, pos, item, dados);
      }
    });

    // Mods do Ctrl+C simples: casar o texto e o valor com os tiers da base.
    const soltos = item.mods.filter(m => !m.nome && !m.familia);
    const candidatos = [];
    familias.forEach(f => {
      const modelos = modelo(dados.mods[f.ids[0]][2]).split('\n');
      const usados = [];
      for (const md of modelos) {
        const achado = soltos.find(m => !usados.includes(m) && modelo(m.linhas[0]) === md);
        if (!achado) return;
        usados.push(achado);
      }
      const valores = usados.reduce((v, m) => v.concat(numeros(m.linhas[0])), []);
      const pos = f.ids.findIndex(id => {
        const fx = faixas(dados.mods[id][2]);
        return fx.length === valores.length && fx.every(([a, b], i) => valores[i] >= a && valores[i] <= b);
      });
      if (pos >= 0) candidatos.push({ familia: f, pos, usados });
    });
    // Famílias de duas linhas (mods híbridos) primeiro, para não serem contadas como dois mods.
    candidatos.sort((a, b) => b.usados.length - a.usados.length);
    const tomados = new Set();
    candidatos.forEach(c => {
      if (c.usados.some(m => tomados.has(m))) return;
      const rivais = candidatos.filter(o => o !== c && o.usados.length === c.usados.length &&
        o.usados.every(m => c.usados.includes(m)) && o.familia.lado !== c.familia.lado);
      if (rivais.length) {
        // O mesmo texto e valor existe como prefixo e como sufixo nesta base.
        c.usados.forEach(m => { m.tipo = A; tomados.add(m); });
        return;
      }
      const principal = c.usados[0];
      principal.linhas = c.usados.map(m => m.linhas[0]);
      principal.pelosDados = true;
      detalhar(principal, c.familia, c.pos, item, dados);
      c.usados.forEach(m => tomados.add(m));
      item.mods = item.mods.filter(m => m === principal || !c.usados.includes(m));
    });

    // Mods exclusivos de dessacração não têm tier por base, mas os dados dizem o lado.
    if (dados.dessacrados) {
      item.mods.filter(m => !m.familia && (m.tipo === null || m.tipo === A)).forEach(m => {
        const lados = new Set(dados.dessacrados.filter(d => d[1].split('\n').some(l => modelo(l) === modelo(m.linhas[0]))).map(d => d[0]));
        if (lados.size === 1) {
          m.tipo = lados.has('p') ? P : S;
          m.certo = true;
          m.dessacrado = true;
        }
      });
    }

    // O que ainda pode entrar em cada lado, com o melhor tier que este item level alcança.
    const presentes = new Set(item.mods.map(m => m.familia).filter(Boolean));
    item.possiveis = { prefixo: [], sufixo: [] };
    familias.forEach(f => {
      if (presentes.has(f.nome)) return;
      const tiers = f.ids.map(id => dados.mods[id]);
      const pos = tiers.findIndex(t => t[1] <= item.ilvl);
      if (pos < 0) return;
      item.possiveis[f.lado].push({ texto: tiers[pos][2], tier: pos + 1, total: tiers.length });
    });
  }

  // Sugere o próximo passo de craft para o estado atual do item.
  // O Omen of Whittling faz o Chaos Orb remover o mod de nível mais baixo. "Nível" é o item
  // level que o mod exige (o mesmo número dos dados), não o tier. A regra vem de respostas de
  // jogadores no fórum oficial; mods fraturados ficam de fora porque nunca são removidos.
  function alvoDoWhittling(item) {
    // O nível de um mod dessacrado não está nos dados, mesmo quando o texto dele casa com um mod comum.
    const incerto = item.mods.some(m => m.dessacrado && !m.fraturado);
    const ressalva = incerto ? L(' Atenção: o item tem um mod dessacrado, cujo nível não está nos dados. Se o nível dele for mais baixo, é ele que sai.', ' Careful: the item has a desecrated mod, whose level is not in the data. If its level is lower, it is the one that gets removed.') : '';
    const candidatos = item.mods.filter(m => !m.fraturado && !m.dessacrado);
    if (candidatos.length < 2) return null;
    if (candidatos.some(m => !m.nivel)) {
      return item.mods.some(m => m.nivel) ? {
        titulo: L('Omen of Whittling: não dá para dizer qual mod sairia', 'Omen of Whittling: cannot tell which mod would be removed'),
        texto: L('O omen remove o mod de nível mais baixo, mas não consegui achar o nível de todos os mods deste item (isso acontece quando o texto do mod não está nos dados).', 'The omen removes the lowest-level mod, but I could not find the level of every mod on this item (this happens when the mod text is not in the data).')
      } : null;
    }
    const menor = Math.min(...candidatos.map(m => m.nivel));
    const alvos = candidatos.filter(m => m.nivel === menor);
    const nome = m => `"${m.linhas.join(' / ')}"`;
    if (alvos.length > 1) {
      return {
        titulo: L('Omen of Whittling: há empate', 'Omen of Whittling: there is a tie'),
        texto: L(`${alvos.length} mods empatam no nível mais baixo (${menor}): ${alvos.map(nome).join(' e ')}. Com empate, o omen não garante qual deles sai.${ressalva}`, `${alvos.length} mods are tied for the lowest level (${menor}): ${alvos.map(nome).join(' and ')}. With a tie, the omen does not guarantee which of them gets removed.${ressalva}`)
      };
    }
    return {
      titulo: L('Omen of Whittling removeria este mod', 'Omen of Whittling would remove this mod'),
      texto: L(`O mod de nível mais baixo é ${nome(alvos[0])}, de nível ${menor}. Com o Omen of Whittling ativo, é ele que o próximo Chaos Orb troca. Só vale a pena se esse for o mod que você quer tirar.${ressalva}`, `The lowest-level mod is ${nome(alvos[0])}, at level ${menor}. With Omen of Whittling active, it is the one the next Chaos Orb replaces. It is only worth it if that is the mod you want to remove.${ressalva}`)
    };
  }

  function sugerir(item) {
    const s = [];
    const add = (titulo, texto, receita) => s.push({ titulo, texto, receita });
    const cat = item.categoria;
    const armaduraOuArma = cat && cat !== 'acessorio';

    if (item.foraDoSite) {
      add(L('O site não cobre este tipo de item', 'The site does not cover this kind of item'), L(`O Exaltaria trata de equipamento, joias, frascos e charms. Para "${item.classeTexto}" ele não tem regras nem receitas, então não sugere nada.`, `Exaltaria deals with equipment, jewels, flasks and charms. For "${item.classeTexto}" it has no rules or recipes, so it suggests nothing.`));
      return s;
    }
    if (item.raridade === 'unico') {
      add(L('Item único', 'Unique item'), L('Itens únicos têm mods fixos. As receitas deste site não se aplicam a ele; as poucas moedas que funcionam num único estão mais abaixo.', 'Unique items have fixed mods. The recipes on this site do not apply to this item; the few currencies that work on a Unique are listed further down.'));
      return s;
    }
    if (item.temMarca) {
      const marcas = item.mods.filter(m => m.marca);
      const lados = marcas.map(m => m.tipo === 'prefixo' ? L('prefixo', 'prefix') : L('sufixo', 'suffix')).join(L(' e ', ' and '));
      const sangue = marcas.some(m => m.marca === 'bloodmark');
      const duas = sangue && marcas.some(m => m.marca !== 'bloodmark');
      add(L('Este item tem uma marca à espera da bancada', 'This item has a mark waiting for the bench'),
        L(`Há ${marcas.length === 1 ? 'uma marca' : `${marcas.length} marcas`} (${lados}) no lugar ${marcas.length === 1 ? 'do mod que você escolheu' : 'dos mods que você escolheu'}. Leve o item à Reforging Bench e use Reforge: ${sangue ? 'o Bloodmark vira um mod exclusivo, fraturado' : 'cada marca vira um mod fraturado novo, sorteado entre os mods que o item aceita'}. O mod fraturado não sai mais do item. Reforje antes de usar qualquer outra moeda: não achamos fonte sobre o que Chaos Orb, Orb of Annulment ou essences fazem com uma marca. No único teste feito, a reforja não cobrou nada.${duas ? ' Há relatos no fórum oficial, sem resposta da GGG, de item com Forgemark e Bloodmark juntos que a bancada não reforja.' : ''}`,
          `There ${marcas.length === 1 ? 'is one mark' : `are ${marcas.length} marks`} (${lados}) in place of the ${marcas.length === 1 ? 'mod' : 'mods'} you chose. Take the item to the Reforging Bench and use Reforge: ${sangue ? 'the Bloodmark becomes an exclusive, fractured mod' : 'each mark becomes a new fractured mod, rolled from the mods the item accepts'}. The fractured mod never leaves the item. Reforge before using any other currency: we found no source on what a Chaos Orb, an Orb of Annulment or essences do to a mark. In the only test made, reforging cost nothing.${duas ? ' There are reports on the official forum, with no reply from GGG, of items with a Forgemark and a Bloodmark together that the bench will not reforge.' : ''}`), 'forgemark');
    }
    if (item.corrompido) {
      add(L('Item corrompido', 'Corrupted item'), L('Um item corrompido não aceita mais as moedas comuns de craft: os mods que estão nele não mudam por Exalted, Chaos, essence ou osso. Ainda existem moedas próprias para item corrompido, todas com risco; elas estão listadas mais abaixo.', 'A corrupted item no longer accepts the regular crafting currency: its mods do not change by Exalted, Chaos, essence or bone. There are still currencies made for corrupted items, all of them risky; they are listed further down.'));
      return s;
    }

    if (item.raridade === 'normal') {
      add(L('Use um Orb of Transmutation', 'Use an Orb of Transmutation'), L('O item é branco. O primeiro passo é transformá-lo em mágico, o que dá 1 mod.', 'The item is white. The first step is to turn it into a Magic item, which gives 1 mod.'), 'craft-basico');
    } else if (item.raridade === 'magico') {
      if (item.mods.length < 2) {
        add(L('Use um Orb of Augmentation', 'Use an Orb of Augmentation'), L('O item mágico tem 1 mod e aceita 2. Adicione o segundo antes de decidir se ele vale a pena.', 'The Magic item has 1 mod and can hold 2. Add the second one before deciding whether it is worth it.'), 'craft-basico');
      } else {
        if (cat === 'botas' && item.temVelocidade && !item.temVida) {
          add(L('Use uma Essence of the Body', 'Use an Essence of the Body'), L('A bota já tem velocidade de movimento. A essence a transforma em rara com vida garantida.', 'The boots already have movement speed. The essence turns them into a Rare item with guaranteed life.'), 'botas-velocidade');
        } else if ((cat === 'armadura' || cat === 'acessorio' || cat === 'botas') && !item.temVida) {
          add(L('Use uma Essence of the Body', 'Use an Essence of the Body'), L('Se os dois mods forem bons, a essence transforma o item em raro com vida garantida.', 'If both mods are good, the essence turns the item into a Rare item with guaranteed life.'), 'essence-vida');
        } else if (cat === 'arma') {
          add(L('Use uma Essence of Abrasion', 'Use an Essence of Abrasion'), L('Se os dois mods forem bons, a essence transforma a arma em rara com dano físico garantido.', 'If both mods are good, the essence turns the weapon into a Rare item with guaranteed physical damage.'), 'arma-fisica');
        } else if (cat === 'arma-magia') {
          add(L('Use uma Essence of Sorcery', 'Use an Essence of Sorcery'), L('Se os dois mods forem bons, a essence transforma o item em raro com dano de magia garantido.', 'If both mods are good, the essence turns the item into a Rare item with guaranteed spell damage.'), 'arma-magia');
        }
        add(L('Ou use um Regal Orb', 'Or use a Regal Orb'), L('Transforma em raro com mais 1 mod aleatório. Os guias recomendam fazer isso só com os dois mods bons.', 'Turns it into a Rare item with 1 more random mod. Guides recommend doing this only when both mods are good.'), 'craft-basico');
        add(L('Se os dois mods forem ruins', 'If both mods are bad'), L('Deixe este item de lado e tente em outra base. No PoE 2 não dá para limpar um item.', 'Set this item aside and try on another base. In PoE 2 you cannot wipe an item clean.'));
      }
    } else {
      if (item.temOculto) {
        add(L('Revele o mod dessacrado', 'Reveal the desecrated mod'), L('O item tem um mod dessacrado ainda oculto. Leve-o à Well of Souls e escolha um dos três mods oferecidos antes de qualquer outro passo.', 'The item has a desecrated mod that is still hidden. Take it to the Well of Souls and choose one of the three mods offered before any other step.'), 'dessacrar');
      }
      const pelo = item.incertos ? L('até ', 'up to ') : '';
      if (item.livresTotal > 0) {
        const lados = [];
        if (item.livresPrefixo) lados.push(L(`${pelo}${item.livresPrefixo} de prefixo`, `${pelo}${item.livresPrefixo} prefix`));
        if (item.livresSufixo) lados.push(L(`${pelo}${item.livresSufixo} de sufixo`, `${pelo}${item.livresSufixo} suffix`));
        add(L('Preencha os espaços com Exalted Orbs', 'Fill the open slots with Exalted Orbs'),
          L(`Há ${item.livresTotal} ${item.livresTotal === 1 ? 'espaço livre' : 'espaços livres'}: ${lados.join(' e ') || 'lado não identificado'}. Cada Exalted Orb adiciona 1 mod aleatório.`, `There ${item.livresTotal === 1 ? 'is' : 'are'} ${item.livresTotal} open ${item.livresTotal === 1 ? 'slot' : 'slots'}: ${lados.join(' and ') || 'side not identified'}. Each Exalted Orb adds 1 random mod.`), 'craft-basico');
        if (item.livresPrefixo && !item.livresSufixo) {
          add(L('O Exalted só pode cair em prefixo', 'The Exalted can only add a prefix'), L('Como só há espaço de prefixo, o Exalted Orb já vai para esse lado, sem precisar de omen.', 'Since only prefix slots are open, the Exalted Orb already goes to that side, with no omen needed.'));
        } else if (item.livresSufixo && !item.livresPrefixo) {
          add(L('O Exalted só pode cair em sufixo', 'The Exalted can only add a suffix'), L('Como só há espaço de sufixo, o Exalted Orb já vai para esse lado, sem precisar de omen. É onde ficam as resistências.', 'Since only suffix slots are open, the Exalted Orb already goes to that side, with no omen needed. That is where resistances are.'));
        } else if (item.livresPrefixo && item.livresSufixo) {
          add(L('Escolha o lado com um omen', 'Choose the side with an omen'), L('Há espaço dos dois lados. O Omen of Sinistral Exaltation força prefixo e o Dextral Exaltation força sufixo.', 'There are open slots on both sides. Omen of Sinistral Exaltation forces a prefix and Dextral Exaltation forces a suffix.'), 'exalted-omens');
        }
        if (item.temDessacrado) {
          add(L('Este item já foi dessacrado', 'This item has already been desecrated'), L('Ele já tem um mod dessacrado, e um item só guarda um por vez. Para usar outro osso é preciso remover esse mod antes, o que é caro.', 'It already has a desecrated mod, and an item only holds one at a time. To use another bone you have to remove that mod first, which is expensive.'), 'refazer-dessacracao');
        } else if (item.ilvl && item.ilvl <= 64) {
          add(L('Ou escolha um mod com um osso Gnawed', 'Or choose a mod with a Gnawed bone'), L(`Dessacrar adiciona um mod que você escolhe entre três opções. Com item level ${item.ilvl}, este item aceita os ossos Gnawed, que são os mais baratos.`, `Desecrating adds a mod that you choose from three options. At item level ${item.ilvl}, this item accepts Gnawed bones, which are the cheapest.`), 'dessacrar');
        } else {
          add(L('Ou escolha um mod com um osso do Abyss', 'Or choose a mod with an Abyss bone'), L('Dessacrar adiciona um mod que você escolhe entre três opções.', 'Desecrating adds a mod that you choose from three options.'), 'dessacrar');
        }
      } else {
        add(L('O item está cheio', 'The item is full'), L('Não há espaço livre. Para mudar algo é preciso trocar um mod, o que tem risco.', 'There is no open slot. To change anything you have to replace a mod, which carries risk.'), 'trocar-mod');
      }
      const alvo = alvoDoWhittling(item);
      if (alvo) add(alvo.titulo, alvo.texto, 'trocar-mod');
      if (item.temFraturado) {
        add(L('O mod fraturado é fixo', 'The fractured mod is fixed'), L('Um mod fraturado fica travado no item: moedas que removem ou trocam mods não mexem nele.', 'A fractured mod is locked on the item: currencies that remove or replace mods do not touch it.'));
      }
    }

    if (armaduraOuArma && item.maxSockets) {
      const falta = item.maxSockets - item.sockets;
      if (item.sockets && !item.linhasDeRuna) {
        add(L('Encaixe runas', 'Socket runes'), L(`O item tem ${item.sockets} ${item.sockets === 1 ? 'socket' : 'sockets'} e nenhuma runa. É bônus garantido parado.`, `The item has ${item.sockets} ${item.sockets === 1 ? 'socket' : 'sockets'} and no runes. That is a guaranteed bonus going unused.`), 'runas');
      } else if (item.sockets > item.linhasDeRuna) {
        add(L('Confira se há socket vazio', 'Check for an empty socket'), L(`O item tem ${item.sockets} sockets e ${item.linhasDeRuna} ${item.linhasDeRuna === 1 ? 'linha' : 'linhas'} de runa. Pode haver um socket vazio, a não ser que sejam runas iguais somadas na mesma linha.`, `The item has ${item.sockets} sockets and ${item.linhasDeRuna} rune ${item.linhasDeRuna === 1 ? 'line' : 'lines'}. There may be an empty socket, unless they are identical runes added together on the same line.`), 'runas');
      }
      if (falta > 0) {
        add(L('Abra mais um socket', 'Add one more socket'), L(`Este tipo de item aceita até ${item.maxSockets} ${item.maxSockets === 1 ? 'socket' : 'sockets'} e tem ${item.sockets}. Um Artificer's Orb adiciona um.`, `This type of item accepts up to ${item.maxSockets} ${item.maxSockets === 1 ? 'socket' : 'sockets'} and has ${item.sockets}. An Artificer's Orb adds one.`), 'runas');
      }
    }
    if (cat === 'acessorio' && /ring|amulet|an[eé]|amuleto/i.test(item.classeTexto) && item.raridade !== 'normal') {
      add(L('Fortaleça com catalisadores', 'Strengthen it with catalysts'), L('Anéis e amuletos aceitam qualidade de catalisador, que aumenta os mods de um tipo.', 'Rings and amulets accept catalyst quality, which increases the mods of one type.'), 'catalisadores');
    }
    return s;
  }

  /* ---------- tudo o que ainda dá para fazer, com as moedas de cada opção ---------- */

  // Como os textos das essences chamam cada classe de item ("Gloves or Boots", "Jewellery"...).
  function alvosDaClasse(c) {
    const a = ['Equipment'];
    if (/^(Body Armours|Helmets|Gloves|Boots)$/.test(c)) a.push('Armour', c === 'Body Armours' ? 'Body Armour' : c === 'Helmets' ? 'Helmet' : c);
    else if (/Shields$|^Targes$|^Bucklers$/.test(c)) a.push('Armour', 'Shield');
    else if (c === 'Foci') a.push('Focus');
    else if (/^(Rings|Amulets|Belts)$/.test(c)) a.push('Jewellery', c.slice(0, -1));
    else if (c === 'Quivers') a.push('Quiver');
    else if (/^One Hand |^(Spears|Claws|Daggers|Flails)$/.test(c)) a.push('Martial Weapon', 'Melee Weapon', 'One Handed Melee Weapon');
    else if (/^Two Hand |^Quarterstaves$/.test(c)) a.push('Martial Weapon', 'Melee Weapon', 'Two Handed Melee Weapon');
    else if (c === 'Bows') a.push('Martial Weapon', 'Ranged Weapon', 'Bow');
    else if (c === 'Crossbows') a.push('Martial Weapon', 'Ranged Weapon', 'Crossbow');
    else if (c === 'Traps') a.push('Martial Weapon', 'Trap');
    else if (c === 'Wands') a.push('Wand');
    else if (c === 'Staves') a.push('Staff');
    else if (c === 'Sceptres') a.push('Sceptre');
    else return [];
    return a;
  }

  // Essences que funcionam neste item, lidas dos textos do jogo em MOEDAS.
  function essencesPara(item, moedas, raridade) {
    const alvos = alvosDaClasse(item.classeTexto);
    const inicio = raridade === 'magico' ? /^Upgrades a Magic item/ : /^Removes a random modifier/;
    const presentes = new Set();
    item.mods.forEach(m => m.linhas.forEach(l => presentes.add(modelo(l))));
    const lista = [];
    Object.keys(moedas || {}).forEach(nome => {
      const m = moedas[nome];
      if (!/Essence/.test(nome) || !inicio.test(m[0]) || !m[2]) return;
      const linha = m[2].find(([alvo]) => alvo.split(/, | or /).some(a => alvos.includes(a)));
      if (!linha) return;
      const texto = linha[1].replace(/–/g, '-');
      lista.push({ nome, texto, repetido: texto.split('\n').some(l => presentes.has(modelo(l))) });
    });
    return lista;
  }

  // Alloys que servem nesta classe, com o mod garantido, o lado e o nível. Vem da tabela por classe de item
  // da página de cada Alloy no poe2db (quinto campo da ficha em js/moedas.js). Só em item raro.
  function alloysPara(item, moedas) {
    const c = item.classeTexto || '';
    const presentes = new Set();
    item.mods.forEach(m => m.linhas.forEach(l => presentes.add(modelo(l))));
    const lista = [];
    Object.keys(moedas || {}).forEach(nome => {
      const m = moedas[nome];
      if (!/Alloy$/.test(nome) || !m[4]) return;
      const linha = m[4].find(x => x[0] === c);
      if (!linha) return;
      // linha[3] é o nível de personagem que o mod exige (80% do nível do mod); linha[4], o nível do mod, quando o poe2db o traz.
      lista.push({ nome, texto: linha[1], lado: linha[2] === 'p' ? 'prefixo' : 'sufixo', nivel: linha[4] || 0, nivelPersonagem: linha[3], repetido: linha[1].split('\n').some(l => presentes.has(modelo(l))) });
    });
    return lista;
  }

  // Mods garantidos que o Planejar pode pedir: os das Alloys (equipamento) e os das Liquid Emotions (joia).
  // Todos trocam um mod aleatório do item raro pelo mod deles, que conta como crafted. A chave vai no endereço do plano.
  function garantidosPara(item, moedas) {
    const chave = (n, i) => 'Garantido_' + n.replace(/[^A-Za-z0-9]/g, '') + (i ? i : '');
    if (item.classeTexto !== 'Jewels') return alloysPara(item, moedas).map(a => ({ chave: chave(a.nome), nome: a.nome, texto: a.texto, lado: a.lado, nivel: a.nivel, repetido: a.repetido }));
    if (!item.base) return [];
    const antiga = /^Time-Lost /.test(item.base), pedra = item.base.replace(/^Time-Lost /, '');
    const presentes = new Set();
    item.mods.forEach(m => m.linhas.forEach(l => presentes.add(modelo(l))));
    const lista = [];
    Object.keys(moedas || {}).forEach(nome => {
      const m = moedas[nome];
      if (!/Liquid/.test(nome) || !m[2] || /Time-Lost/.test(m[0]) !== antiga || !/Jewel/.test(m[0])) return;
      m[2].filter(([alvo]) => alvo.split(' ')[0] === pedra && /(Prefix|Suffix)$/.test(alvo)).forEach(([alvo, t], i) => {
        const texto = t.replace(/–/g, '-');
        lista.push({ chave: chave(nome, i), nome, texto, lado: /Prefix$/.test(alvo) ? 'prefixo' : 'sufixo', nivel: 0, emocao: true, fraturado: /Fractured/.test(m[0]), repetido: presentes.has(modelo(texto)) });
      });
    });
    return lista;
  }

  // Estimativa de preço assistida: converte os preços que a pessoa viu no trade para Exalted Orbs.
  // e: { barato, teto, moeda, n }; precoDaMoeda(nome) dá a cotação em Exalted Orbs. null se não há número.
  function contaDePreco(e, precoDaMoeda) {
    const num = t => { const v = parseFloat(String(t).replace(',', '.')); return v > 0 ? v : null; };
    const cotacao = e.moeda === 'Exalted Orb' ? 1 : precoDaMoeda(e.moeda);
    const a = num(e.barato), b = num(e.teto), n = num(e.n);
    if ((a === null && b === null) || !cotacao) return null;
    const baixo = Math.min(a === null ? b : a, b === null ? a : b) * cotacao, alto = Math.max(a === null ? b : a, b === null ? a : b) * cotacao;
    return { baixo, alto, umSo: a === null || b === null, poucos: n !== null && n < 10, larga: alto > baixo * 3 };
  }

  // Bloodvial da liga que serve nesta classe (textos do jogo em js/moedas.js). Amuleto aceita duas.
  function bloodvialsPara(item) {
    const c = item.classeTexto || '';
    // Só onde o poe2db lista mods Bloodforged para a classe (aljava não tem nenhum; foco, escudo e cetro ganharam lista na 1.0.1).
    if (!bloodforgedPara(item).length) return [];
    if (c === 'Amulets') return ['Bloodvial of Rithva', 'Bloodvial of Sevira'];
    if (c === 'Rings') return ['Bloodvial of Rithva'];
    if (c === 'Belts') return ['Bloodvial of Sevira'];
    // Escudos, bucklers e focos: mods para a Bloodvial of Eldra desde a 1.0.1 (notas de patch).
    if (/^(Body Armours|Helmets|Gloves|Boots|Foci)$|Shields$|^Targes$|^Bucklers$/.test(c)) return ['Bloodvial of Eldra'];
    return ['Bloodvial of Komaki'];
  }
  // Mods Bloodforged que a classe do item pode receber (lista do poe2db em js/moedas.js): { texto, nivel, atributos, vials }.
  // "vials" (só em joalheria) diz qual Bloodvial dá o mod, pela etiqueta de facção nos dados do poe2db.
  function bloodforgedPara(item) {
    const lista = typeof BLOODFORGED !== 'undefined' && BLOODFORGED[item.classeTexto || ''] || [];
    return lista.map(m => ({ texto: m[0], nivel: m[1], atributos: m[3] || '', vials: m[4] || '' }));
  }

  function ossoPara(item) {
    const c = item.classeTexto;
    if (c === 'Jewels') return 'Preserved Cranium';
    const tipo = /^(Rings|Amulets|Belts)$/.test(c) ? 'Collarbone'
      : /^(Body Armours|Helmets|Gloves|Boots|Foci)$|Shields$|^Targes$|^Bucklers$/.test(c) ? 'Rib'
      : item.categoria === 'arma' || item.categoria === 'arma-magia' ? 'Jawbone' : null;
    if (!tipo) return null;
    return (item.ilvl <= 64 ? 'Gnawed ' : 'Preserved ') + tipo;
  }

  // Omens que garantem mod de um lorde do Abyss. O texto do jogo diz "Weapon or Jewellery Desecration":
  // armas, anéis, amuletos e cintos. Aljava e foco ficam de fora por não estar claro se contam.
  const LORDES = [['Kurgal', 'Omen of the Blackblooded'], ['Amanamu', 'Omen of the Liege'], ['Ulaman', 'Omen of the Sovereign']];
  const lordeDe = nome => (LORDES.find(([l]) => new RegExp('\\b' + l + '\\b').test(nome || '')) || [])[0] || null;
  function omensDeLorde(item, dados) {
    const c = item.classeTexto || '';
    const serve = /^(Rings|Amulets|Belts)$/.test(c) || ((item.categoria === 'arma' || item.categoria === 'arma-magia') && !/^(Quivers|Foci)$/.test(c));
    if (!serve) return [];
    const lista = dessacradosDe(item, dados);
    return LORDES.map(([lorde, omen]) => {
      const dele = lista.filter(d => lordeDe(d.nome) === lorde);
      return { lorde, omen, total: dele.length, prefixos: dele.filter(d => d.lado === 'p').length, sufixos: dele.filter(d => d.lado === 's').length };
    }).filter(x => !lista.length || x.total);
  }

  // Catalisadores: o tipo de cada um e a etiqueta de mod que ele aumenta (textos do jogo em js/moedas.js).
  const CATALISADORES = [['Flesh', 'Life'], ['Neural', 'Mana'], ['Carapace', 'Defences'], ["Uul-Netol's", 'Physical'], ["Xoph's", 'Fire'], ["Tul's", 'Cold'],
    ["Esh's", 'Lightning'], ["Chayula's", 'Chaos'], ['Reaver', 'Attack'], ['Sibilant', 'Caster'], ['Skittering', 'Speed'], ['Adaptive', 'Attribute'], ['Necrotic', 'Minion']];
  // Para cada catalisador, os mods do item que têm a etiqueta dele. Só com o texto do Ctrl+Alt+C, que traz as etiquetas.
  function catalisadoresPara(item) {
    const refinado = item.classeTexto === 'Jewels' ? 'Refined ' : '';
    const mods = item.mods.filter(m => m.etiquetas && m.etiquetas.length && !m.marca && !m.oculto);
    return CATALISADORES.map(([nome, etiqueta]) => {
      const re = etiqueta === 'Defences' ? /^Defen[cs]es?$/i : new RegExp('^' + etiqueta + 's?$', 'i');
      return { nome: `${refinado}${nome} Catalyst`, tipo: etiqueta, mods: mods.filter(m => m.etiquetas.some(e => re.test(e))).map(m => m.linhas.join(' / ')) };
    }).filter(x => x.mods.length).sort((a, b) => b.mods.length - a.mods.length);
  }

  // Liquid Emotions que servem nesta joia, com o mod garantido de cada uma (lista do poe2db em js/moedas.js).
  function emocoesPara(item, moedas) {
    if (item.classeTexto !== 'Jewels' || !item.base) return [];
    const antiga = /^Time-Lost /.test(item.base), pedra = item.base.replace(/^Time-Lost /, '');
    const lista = [];
    Object.keys(moedas || {}).forEach(nome => {
      const m = moedas[nome];
      if (!/Liquid/.test(nome) || !m[2] || /Time-Lost/.test(m[0]) !== antiga || !/Jewel/.test(m[0])) return;
      const linhas = m[2].filter(([alvo]) => alvo.split(' ')[0] === pedra);
      if (!linhas.length) return;
      lista.push({ nome, fraturado: /Fractured/.test(m[0]), texto: linhas.map(([alvo, t]) => `${alvo.replace(pedra + ' ', '')}: ${t.replace(/–/g, '-')}`).join('\n') });
    });
    return lista;
  }

  // Materiais de Forgemark da liga que servem nesta classe de item (textos do jogo em js/moedas.js):
  // Iron em arma ou aljava, Hide em armadura ou cinto, Gold em anel ou amuleto.
  function forgemarkPara(item) {
    const c = item.classeTexto || '';
    if (c === 'Jewels') return { basico: 'Raw Bloodstone' };
    const hide = { basico: 'Scarlet Hide', greater: 'Incurable Hide', perfect: 'Undying Hide', upgrading: 'Sanguar Thread' };
    if (item.categoria === 'acessorio') {
      return /belt|cinto/i.test(c) ? hide : { basico: 'Vermilion Gold', greater: 'Auric Gold', perfect: 'Eternal Gold', upgrading: 'Sanguar Oil' };
    }
    if (item.categoria === 'botas' || item.categoria === 'armadura' || /foci|focus|foco/i.test(c)) return hide;
    if (item.categoria === 'arma' || item.categoria === 'arma-magia') return { basico: 'Crimson Iron', greater: 'Sanguine Iron', perfect: 'Sovereign Iron', upgrading: 'Sanguar Resin' };
    return null;
  }

  // Lista o que o item ainda aceita. Cada opção traz as moedas de UM uso; o custo é calculado
  // pela tela, com os preços do dia. Nenhuma opção traz chance: o jogo não divulga.
  //   grupo: 'adicionar' | 'trocar' | 'melhorar' | 'final'
  //   risco: 'nenhum' | 'sorte' (resultado aleatório, nada se perde) | 'perde' (pode perder mod bom) | 'definitivo'
  function opcoes(item, moedas) {
    const o = [];
    const add = op => o.push(Object.assign({ moedas: [], com: [], risco: 'sorte' }, op));
    if (item.erro || item.foraDoSite) return o;
    if (item.raridade === 'unico') {
      // Único: os mods são fixos. Só o que mexe em valores, a corrupção e a troca por outro único.
      if (!item.corrompido) {
        add({ id: 'unico-divine', grupo: 'melhorar', risco: 'sorte', titulo: L('Sortear de novo os valores', 'Reroll the values'), moedas: [['Divine Orb', 1]],
          texto: L('O Divine Orb sorteia de novo cada valor do único dentro da faixa dele. Os valores podem subir ou descer. Quando um patch muda as faixas de um único, o Divine Orb também traz o item antigo para os valores novos (as notas de patch dizem isso caso a caso).', 'The Divine Orb rerolls each value of the Unique within its range. Values can go up or down. When a patch changes the ranges of a Unique, the Divine Orb also brings an old item to the new values (patch notes say so case by case).') });
        add({ id: 'vaal', grupo: 'final', risco: 'definitivo', titulo: L('Corromper', 'Corrupt'), moedas: [['Vaal Orb', 1]], receita: 'acabamento',
          texto: L('O Vaal Orb muda o item de forma imprevisível e o corrompe; depois disso as moedas comuns não funcionam mais nele. O jogo não divulga as chances de cada resultado.', 'The Vaal Orb changes the item unpredictably and corrupts it; after that, regular currency no longer works on it. The game does not publish the odds of each outcome.') });
      }
      const cultivados = typeof CULTIVADOS !== 'undefined' ? CULTIVADOS : [];
      add({ id: 'unico-cultivation', grupo: 'final', risco: 'definitivo', titulo: L('Trocar por outro único, corrompido', 'Swap for another Unique, corrupted'), moedas: [['Vaal Cultivation Orb', 1]],
        texto: L('Texto do jogo: o Vaal Cultivation Orb troca até 2 mods de um único Vaal corrompido; em qualquer outro único, ele troca o item por um único corrompido da mesma classe. ', 'Game text: the Vaal Cultivation Orb replaces up to 2 modifiers on a corrupted Vaal Unique; on any other Unique, it replaces the item with a corrupted Unique of the same class. ') +
          (!cultivados.length ? L('Fora dos únicos Vaal você perde este item e recebe outro. Os únicos Vaal têm um ícone próprio na ficha do item.', 'Outside Vaal Uniques you lose this item and get another. Vaal Uniques have their own icon on the item tooltip.')
            : cultivados.includes(item.nome) ? L(`${item.nome} está na lista do poe2db de ${cultivados.length} únicos que têm versão cultivada, então o orb deve trocar mods dele em vez de trocar o item. Só funciona com o item já corrompido.`, `${item.nome} is on poe2db's list of ${cultivados.length} Uniques with a cultivated version, so the orb should replace its mods instead of swapping the item. It only works once the item is corrupted.`)
            : L(`${item.nome} não está na lista do poe2db de ${cultivados.length} únicos com versão cultivada: o orb deve trocar este item por outro único da mesma classe. Os únicos Vaal têm um ícone próprio na ficha do item.`, `${item.nome} is not on poe2db's list of ${cultivados.length} Uniques with a cultivated version: the orb should swap this item for another Unique of the same class. Vaal Uniques have their own icon on the item tooltip.`)) +
          L(' Não testado.', ' Untested.') });
      return o;
    }
    if (item.corrompido) {
      // Só as moedas feitas para item corrompido (texto do jogo em js/moedas.js).
      const c = item.classeTexto;
      const sacrificio = c === 'Jewels' ? "Yugul's Orb of Sacrifice" : /^(Rings|Amulets|Belts)$/.test(c) ? "Kamasa's Orb of Sacrifice" : item.categoria === 'arma' || item.categoria === 'arma-magia' || c === 'Quivers' ? "Yaomac's Orb of Sacrifice" : "Kopec's Orb of Sacrifice";
      const encantos = item.extras.filter(x => x.encanto && !x.instilada);
      if (item.raridade === 'raro') {
        if (encantos.length) add({ grupo: 'trocar', risco: 'perde', titulo: L('Melhorar o encantamento de corrupção', 'Upgrade the corruption enchantment'), moedas: [[sacrificio, 1]], receita: 'acabamento',
          texto: L(`O item tem encantamento de corrupção ("${encantos[0].linhas[0]}"). O ${sacrificio} melhora esse encantamento e remove um mod aleatório, que pode ser o melhor do item. Pelas mensagens do jogo, cada encantamento só pode ser melhorado uma vez.`, `The item has a corruption enchantment ("${encantos[0].linhas[0]}"). The ${sacrificio} upgrades that enchantment and removes a random mod, which may be the best one on the item. Going by the game's messages, each enchantment can only be upgraded once.`) });
        else add({ grupo: 'trocar', risco: 'nenhum', semCusto: true, titulo: L('Orb of Sacrifice: não serve neste item', 'Orb of Sacrifice: no use on this item'),
          texto: L('O Orb of Sacrifice melhora um encantamento de corrupção, e este item não tem nenhum: a corrupção dele não deu encantamento.', 'The Orb of Sacrifice upgrades a corruption enchantment, and this item has none: its corruption did not give an enchantment.') });
        if (/^(Rings|Amulets|Belts)$/.test(c)) {
          add({ grupo: 'trocar', risco: 'perde', titulo: L('Sacrificar um mod para fortalecer os outros', 'Sacrifice one mod to strengthen the others'), moedas: [['Vaal Siphoner', 1]], receita: 'acabamento',
            texto: L('O Vaal Siphoner põe uma meta de abates no item. Ao cumprir a meta, um mod aleatório é drenado e os valores dos outros mods melhoram. Você não escolhe qual mod é drenado.', 'The Vaal Siphoner puts a kill threshold on the item. When it is met, a random mod is siphoned and the values of the other mods improve. You do not choose which mod is siphoned.') });
        }
      }
      add({ grupo: 'final', risco: 'definitivo', titulo: L('Apostar de novo, com risco de destruir o item', 'Gamble again, at the risk of destroying the item'), moedas: [["Architect's Orb", 1]], receita: 'acabamento',
        texto: L("O Architect's Orb muda o item corrompido de forma imprevisível ou o destrói. O jogo não divulga a chance de destruir. Só em item que você aceita perder por inteiro.", "The Architect's Orb changes the corrupted item unpredictably or destroys it. The game does not publish the odds of destruction. Only on an item you are willing to lose entirely.") });
      return o;
    }
    const cat = item.categoria;
    const ate = item.incertos ? L('até ', 'up to ') : '';

    if (item.raridade === 'normal') {
      add({ id: 'chance', grupo: 'final', risco: 'definitivo', titulo: L('Apostar em virar único', 'Gamble on a Unique'), moedas: [['Orb of Chance', 1]],
        texto: L('O Orb of Chance transforma o item normal em único ou o destrói. O jogo não divulga a chance. O único que sai é um dos que existem para esta base; se não houver nenhum que interesse, não vale a tentativa.', 'The Orb of Chance turns the Normal item into a Unique or destroys it. The game does not publish the chance. The Unique you get is one of those that exist for this base; if none is of interest, it is not worth trying.'),
        com: [['Omen of Chance', L('o Orb of Chance não destrói o item', 'the Orb of Chance does not destroy the item')], ['Omen of the Ancients', L('o item vira um único aleatório da mesma classe, não só desta base', 'the item becomes a random Unique of the same class, not only of this base')]] });
      add({ grupo: 'adicionar', titulo: L('Transformar em mágico', 'Upgrade to Magic'), moedas: [['Orb of Transmutation', 1]], receita: 'craft-basico',
        texto: L('O item vira mágico com 1 mod aleatório. É o começo normal de um craft.', 'The item becomes Magic with 1 random mod. It is the normal start of a craft.') });
      add({ grupo: 'adicionar', titulo: L('Transformar direto em raro', 'Upgrade straight to Rare'), moedas: [['Orb of Alchemy', 1]],
        texto: L('O item vira raro com 4 mods aleatórios de uma vez. É mais rápido, mas você pula a etapa barata de escolher os dois primeiros mods.', 'The item becomes Rare with 4 random mods at once. It is faster, but you skip the cheap step of choosing the first two mods.') });
    }

    if (item.raridade === 'magico') {
      if (item.mods.length < 2) {
        add({ grupo: 'adicionar', titulo: L('Adicionar o segundo mod', 'Add the second mod'), moedas: [['Orb of Augmentation', 1]], receita: 'craft-basico',
          texto: L('O item mágico tem 1 mod e aceita 2. O Orb of Augmentation adiciona o que falta.', 'The Magic item has 1 mod and can hold 2. The Orb of Augmentation adds the missing one.') });
      }
      add({ grupo: 'adicionar', titulo: L('Transformar em raro com um mod aleatório', 'Upgrade to Rare with a random mod'), moedas: [['Regal Orb', 1]], receita: 'craft-basico',
        texto: L('O item vira raro, mantém os mods atuais e ganha mais 1 aleatório. Os guias recomendam fazer isso só com dois mods bons.', 'The item becomes Rare, keeps its current mods and gains 1 more random one. Guides recommend doing this only with two good mods.') +
          (item.ilvl >= 35 ? L(' O Greater Regal Orb faz o mesmo, mas o mod novo tem nível 35 ou mais', ' The Greater Regal Orb does the same, but the new mod is level 35 or higher') + (item.ilvl >= 50 ? L('; o Perfect Regal Orb, nível 50 ou mais', '; the Perfect Regal Orb, level 50 or higher') : '') + L('. O piso corta os tiers mais fracos; o mod continua sorteado.', '. The floor cuts the weakest tiers; the mod is still random.') : ''),
        com: item.ilvl >= 35 ? [['Greater Regal Orb', L('no lugar do Regal Orb: mod novo de nível 35 ou mais', 'instead of the Regal Orb: new mod of level 35 or higher')]].concat(item.ilvl >= 50 ? [['Perfect Regal Orb', L('no lugar do Regal Orb: mod novo de nível 50 ou mais', 'instead of the Regal Orb: new mod of level 50 or higher')]] : []) : [] });
      const ess = essencesPara(item, moedas, 'magico');
      if (ess.length) {
        add({ grupo: 'adicionar', titulo: L('Transformar em raro com um mod escolhido', 'Upgrade to Rare with a chosen mod'), essences: ess, risco: 'nenhum', receita: 'essence-vida',
          texto: L('Uma essence faz o papel do Regal Orb, mas o mod novo é garantido. Um item só guarda um mod de essence.', 'An essence does the job of the Regal Orb, but the new mod is guaranteed. An item only holds one essence mod.') });
      }
    }

    if (item.raridade === 'raro') {
      if (item.temOculto) {
        add({ grupo: 'adicionar', risco: 'sorte', semCusto: true, titulo: L('Revelar o mod dessacrado', 'Reveal the desecrated mod'), receita: 'dessacrar',
          texto: L('O item tem um mod dessacrado ainda oculto. Na Well of Souls você escolhe um entre três mods. Não custa moedas; o Omen of Abyssal Echoes permite sortear as três opções de novo, uma vez.', 'The item has a desecrated mod that is still hidden. At the Well of Souls you choose one of three mods. It costs no currency; Omen of Abyssal Echoes lets you reroll the three options, once.'),
          com: [['Omen of Abyssal Echoes', L('sorteia as três opções de novo, uma vez', 'rerolls the three options, once')]] });
      }
      const dosDois = item.livresPrefixo && item.livresSufixo;
      if (item.livresTotal > 0) {
        add({ grupo: 'adicionar', simples: true, receita: 'craft-basico',
          titulo: L(`Preencher ${item.livresTotal === 1 ? 'o espaço livre' : `os ${ate}${item.livresTotal} espaços livres`} com mods aleatórios`, item.livresTotal === 1 ? 'Fill the open slot with a random mod' : `Fill ${ate || 'the '}${item.livresTotal} open slots with random mods`),
          moedas: [['Exalted Orb', item.livresTotal]],
          texto: L('Cada Exalted Orb adiciona 1 mod aleatório. ', 'Each Exalted Orb adds 1 random mod. ') + (dosDois ? L('Há espaço dos dois lados, então o mod pode cair em qualquer um.', 'There are open slots on both sides, so the mod can land on either one.')
            : item.livresPrefixo ? L('Só há espaço de prefixo, então os mods novos serão prefixos.', 'Only prefix slots are open, so the new mods will be prefixes.') : L('Só há espaço de sufixo, então os mods novos serão sufixos.', 'Only suffix slots are open, so the new mods will be suffixes.')),
          com: dosDois ? [['Omen of Sinistral Exaltation', L('o próximo Exalted Orb só adiciona prefixo', 'the next Exalted Orb only adds a prefix')], ['Omen of Dextral Exaltation', L('o próximo Exalted Orb só adiciona sufixo', 'the next Exalted Orb only adds a suffix')]] : [] });
      }
      const osso = ossoPara(item);
      if (osso && !item.temDessacrado) {
        const necro = [['Omen of Sinistral Necromancy', L('o mod dessacrado será prefixo', 'the desecrated mod will be a prefix')], ['Omen of Dextral Necromancy', L('o mod dessacrado será sufixo', 'the desecrated mod will be a suffix')]];
        const ecos = ['Omen of Abyssal Echoes', L('permite sortear as três opções de novo, uma vez', 'lets you reroll the three options, once')];
        const joia = item.classeTexto === 'Jewels';
        const instavel = L(' O texto do Preserved Cranium diz só "Desecrates a Rare Jewel". A dessacração instável, que pode destruir a joia, é da joia única Undying Hate, não das joias raras comuns (texto do jogo, lido no poe2db).', ' The Preserved Cranium text only says "Desecrates a Rare Jewel". Unstable desecration, which can destroy the jewel, belongs to the Unique jewel Undying Hate, not to ordinary Rare jewels (game text, read on poe2db).');
        const lordes = omensDeLorde(item, typeof DADOS !== 'undefined' ? DADOS : null).map(x => [x.omen,
          L(`o jogo garante um mod de ${x.lorde}`, `the game guarantees a ${x.lorde} mod`) + (x.total ? L(` (esta base tem ${x.total}: ${x.prefixos} de prefixo e ${x.sufixos} de sufixo)`, ` (this base has ${x.total}: ${x.prefixos} prefix and ${x.sufixos} suffix)`) : '')]);
        if (item.livresTotal > 0) {
          add({ id: 'osso', grupo: 'adicionar', risco: 'sorte', titulo: L('Escolher um mod entre três com um osso', 'Choose one mod out of three with a bone'), moedas: [[osso, 1]], receita: 'dessacrar',
            texto: L(`O ${osso} adiciona um mod dessacrado, que você escolhe entre três opções na Well of Souls. `, `The ${osso} adds a desecrated mod, which you choose from three options at the Well of Souls. `) +
              (joia ? L('Para joia só existe este osso.', 'For jewels this is the only bone.') + instavel : item.ilvl <= 64 ? L('Com item level até 64, o item aceita os ossos Gnawed, os mais baratos.', 'At item level 64 or lower, the item accepts Gnawed bones, the cheapest ones.') : L('Acima do item level 64, o osso certo é o Preserved.', 'Above item level 64, the right bone is the Preserved one.')),
            com: (dosDois ? necro : []).concat([ecos], lordes) });
        } else {
          add({ id: 'osso', grupo: 'trocar', risco: joia ? 'definitivo' : 'perde', titulo: L('Usar um osso com o item cheio', 'Use a bone on a full item'), moedas: [[osso, 1]], receita: 'dessacrar',
            texto: L(`O texto do jogo diz: se os mods estão cheios, um mod aleatório também é removido. Ou seja, em item cheio o ${osso} tira um mod qualquer para colocar o dessacrado. Segundo os guias, o mod novo entra do mesmo lado do que saiu; isso o jogo não diz.`, `The game text says: if modifiers are full, a random modifier is also removed. So on a full item the ${osso} takes off any one mod to add the desecrated one. According to guides, the new mod lands on the same side as the one removed; the game does not say that.`),
            com: [ecos].concat(lordes) });
          if (joia) o[o.length - 1].texto += instavel;
        }
      }
      if (item.temDessacrado) {
        add({ grupo: 'trocar', risco: 'nenhum', titulo: L('Tirar só o mod dessacrado', 'Remove only the desecrated mod'), moedas: [['Omen of Light', 1], ['Orb of Annulment', 1]], receita: 'refazer-dessacracao',
          texto: L('Com o Omen of Light ativo, o Orb of Annulment remove só o mod dessacrado. O espaço fica livre e o item aceita outro osso.', 'With Omen of Light active, the Orb of Annulment removes only the desecrated mod. The slot opens up and the item accepts another bone.') });
      }
      const removiveis = item.mods.filter(m => !m.fraturado);
      if (removiveis.length) {
        const alvo = alvoDoWhittling(item);
        const nSai = removiveis.length, nP = removiveis.filter(m => m.tipo === P).length, nS = removiveis.filter(m => m.tipo === S).length;
        // Conta exata, sem peso de mod: só supõe que a remoção escolhe por igual.
        const fraseSai = nSai === 1 ? L(' O item só tem um mod que pode sair, então é ele que sai.', ' The item has only one mod that can be removed, so that is the one that goes.')
          : L(` Com ${nSai} mods que podem sair, cada um sai em 1 de cada ${nSai} usos, supondo que o jogo escolhe por igual entre eles (é como os guias tratam; o jogo não confirma).`,
            ` With ${nSai} mods that can be removed, each one goes 1 time out of ${nSai}, assuming the game picks evenly among them (that is how guides treat it; the game does not confirm it).`);
        const doLado = n => n > 1 ? L(` (1 de cada ${n} para cada mod desse lado)`, ` (1 out of ${n} for each mod on that side)`) : n === 1 ? L(' (só há um desse lado: é ele)', ' (there is only one on that side: that one)') : L(' (não há nenhum desse lado)', ' (there is none on that side)');
        add({ grupo: 'trocar', risco: 'perde', titulo: L('Trocar um mod aleatório por outro', 'Replace a random mod with another'), moedas: [['Chaos Orb', 1]], receita: 'trocar-mod',
          texto: L('O Chaos Orb remove um mod qualquer e coloca outro aleatório no lugar. Pode sair o melhor mod do item.', 'The Chaos Orb removes any one mod and puts another random one in its place. The best mod on the item may be the one removed.') + L(' As versões Greater Chaos Orb e Perfect Chaos Orb fazem a mesma troca, mas o mod novo tem nível 35 ou mais (Greater) ou 50 ou mais (Perfect).', ' Greater Chaos Orb and Perfect Chaos Orb make the same swap, but the new mod is level 35 or higher (Greater) or 50 or higher (Perfect).') + fraseSai + (item.temFraturado ? L(' O mod fraturado não sai.', ' The fractured mod is not removed.') : ''),
          com: [['Omen of Whittling', alvo ? alvo.texto : L('o Chaos Orb remove o mod de nível mais baixo', 'the Chaos Orb removes the lowest-level mod')],
            ['Omen of Sinistral Erasure', L('o Chaos Orb só remove prefixo', 'the Chaos Orb only removes a prefix') + doLado(nP)], ['Omen of Dextral Erasure', L('o Chaos Orb só remove sufixo', 'the Chaos Orb only removes a suffix') + doLado(nS)]] });
        add({ grupo: 'trocar', risco: 'perde', titulo: L('Remover um mod aleatório', 'Remove a random mod'), moedas: [['Orb of Annulment', 1]], receita: 'trocar-mod',
          texto: L('O Orb of Annulment remove um mod qualquer e abre um espaço. Pode sair o melhor mod do item.', 'The Orb of Annulment removes any one mod and opens a slot. The best mod on the item may be the one removed.') + fraseSai + (item.temFraturado ? L(' O mod fraturado não sai.', ' The fractured mod is not removed.') : ''),
          com: [['Omen of Sinistral Annulment', L('só remove prefixo', 'only removes a prefix') + doLado(nP)], ['Omen of Dextral Annulment', L('só remove sufixo', 'only removes a suffix') + doLado(nS)]] });
      }
      const emocoes = emocoesPara(item, moedas);
      if (item.classeTexto === 'Jewels') {
        if (item.criados >= item.criadosMax) {
          add({ id: 'emocao-recusada', grupo: 'trocar', semCusto: true, risco: 'nenhum', titulo: L('Outra Liquid Emotion: o item já tem um mod crafted', 'Another Liquid Emotion: the item already has a crafted mod'),
            texto: L('A joia já tem um mod crafted, e um item só guarda um. O site não testou, mas a regra do jogo para mods crafted é essa; para usar outra emoção, o mod atual precisa sair antes.', 'The jewel already has a crafted mod, and an item only holds one. Untested, but that is the game rule for crafted mods; to use another emotion, the current mod has to be removed first.') });
        } else if (emocoes.length) {
          add({ id: 'emocao', grupo: 'trocar', risco: 'perde', titulo: L('Trocar um mod aleatório por um mod escolhido, com uma Liquid Emotion', 'Replace a random mod with a chosen mod, using a Liquid Emotion'), essences: emocoes, emocoes: true,
            texto: L('Em joia rara, a Liquid Emotion faz o papel da essence: remove um mod aleatório e coloca o mod dela, que é garantido e conta como crafted (um por item). O mod depende da pedra da joia; a lista abaixo é a desta base. Pode sair o melhor mod da joia. As Potent Liquid Contempt dão um mod fraturado, que não sai mais. Nenhuma foi testada.', 'On a Rare jewel, a Liquid Emotion plays the role of an essence: it removes a random mod and adds its own, which is guaranteed and counts as crafted (one per item). The mod depends on the gem of the jewel; the list below is for this base. The best mod on the jewel may be the one removed. Potent Liquid Contempt gives a fractured mod, which never leaves. None of them was tested.') });
        }
      } else if (item.criados >= item.criadosMax) {
        add({ id: 'essence-recusada', grupo: 'trocar', semCusto: true, titulo: L('Outra essence: o jogo recusa', 'Another essence: the game refuses it'), risco: 'nenhum',
          texto: L('O item já tem um mod de essence, e um item só guarda um. Jogadores relatam no fórum oficial que o jogo recusa outra essence com a mensagem "This item already has a crafted mod". Para usar outra, o mod atual precisa sair antes.', 'The item already has an essence mod, and an item only holds one. Players report on the official forum that the game refuses another essence with the message "This item already has a crafted mod". To use another one, the current mod has to be removed first.') });
      } else {
        const ligas = alloysPara(item, moedas);
        const ess = essencesPara(item, moedas, 'raro').concat(ligas);
        if (ess.length) {
          add({ id: 'essence-rara', grupo: 'trocar', risco: 'perde', titulo: L('Trocar um mod aleatório por um mod escolhido', 'Replace a random mod with a chosen mod'), essences: ess, comAlloys: ligas.length, receita: 'essence-perfeita',
            texto: L('As Perfect Essences e as essences corrompidas removem um mod aleatório e colocam o mod delas, que é garantido. Um item só guarda um mod de essence.', 'Perfect Essences and corrupted essences remove a random mod and add their own mod, which is guaranteed. An item only holds one essence mod.') +
              (ligas.length ? L(` As Alloys fazem o mesmo e estão na mesma lista (${ligas.length} servem neste item): o mod delas também conta como crafted, então essence e Alloy não ficam juntas. Vários mods de Alloy não existem de outro jeito.`, ` Alloys do the same and are in the same list (${ligas.length} work on this item): their mod also counts as crafted, so an essence and an Alloy cannot coexist. Several Alloy mods cannot be had any other way.`) : ''),
            com: [['Omen of Sinistral Crystallisation', L('a essence ou Alloy só remove prefixo', 'the essence or Alloy only removes a prefix')], ['Omen of Dextral Crystallisation', L('a essence ou Alloy só remove sufixo', 'the essence or Alloy only removes a suffix')]] });
        }
      }
      const fraturaveis = item.mods.filter(m => !m.dessacrado).length;
      if (!item.temFraturado && !item.temMarca && fraturaveis >= 4) {
        add({ grupo: 'trocar', risco: 'sorte', titulo: L('Travar um mod para sempre', 'Lock a mod forever'), moedas: [['Fracturing Orb', 1]], receita: 'fraturar',
          texto: L(`O Fracturing Orb trava um mod aleatório entre os ${fraturaveis} que podem ser fraturados. O mod travado nunca mais sai, seja ele bom ou ruim.`, `The Fracturing Orb locks a random mod among the ${fraturaveis} that can be fractured. The locked mod can never be removed again, whether it is good or bad.`) });
      }
      if (item.mods.length) {
        add({ grupo: 'melhorar', risco: 'sorte', titulo: L('Sortear de novo os valores dos mods', 'Reroll the values of the mods'), moedas: [['Divine Orb', 1]],
          texto: L('O Divine Orb mantém os mods e os tiers, e sorteia de novo cada valor dentro da faixa. Os valores podem subir ou descer. Só compensa em item muito bom.', 'The Divine Orb keeps the mods and the tiers, and rerolls each value within its range. The values can go up or down. It only pays off on a very good item.'),
          com: item.extras.some(x => !x.runa && !x.encanto && !x.instilada) ? [['Omen of the Blessed', L('o Divine Orb sorteia de novo só os implícitos, sem tocar nos outros mods', 'the Divine Orb rerolls only the implicits, leaving the other mods alone')]] : [] });
      }
    }

    // Bloodvials da liga: um sufixo escolhido vira Bloodmark; na bancada, vira um mod exclusivo.
    const vials = bloodvialsPara(item);
    if (vials.length && item.raridade !== 'normal' && item.ilvl >= 65 && !item.temFraturado && !item.temMarca && item.mods.some(m => m.tipo === S)) {
      const forjados = bloodforgedPara(item);
      add({ id: 'bloodvial', grupo: 'trocar', risco: 'definitivo', titulo: L('Trocar um sufixo que você escolhe por um mod exclusivo da liga', 'Replace a suffix you choose with a league-only mod'), moedas: [[vials[0], 1]], receita: 'forgemark', bloodforged: forjados,
        texto: L(`O ${vials[0]} põe um Bloodmark no lugar de um sufixo que você escolher; o sufixo marcado some na hora. Na Reforging Bench, a marca vira um mod Bloodforged, exclusivo da liga, sorteado entre os ${forjados.length} da tabela abaixo (lista do poe2db para esta classe de item; todos são sufixos de nível 65). O texto do jogo diz que o Bloodmark se comporta como o Forgemark, e o Forgemark vira mod fraturado: o mod novo não sai mais do item. Guias da 1.0 confirmam. Um item só guarda um Bloodmark, e não se marca item que já tem mod fraturado. A exigência de item level 65 é leitura dos guias a partir do nível do mod; não há relato do que acontece abaixo disso, nem se a bancada cobra para reforjar. Não testado.`,
          `The ${vials[0]} puts a Bloodmark in place of a suffix you choose; the marked suffix disappears at once. At the Reforging Bench, the mark becomes a Bloodforged mod, league-only, rolled among the ${forjados.length} in the table below (poe2db's list for this item class; all are level 65 suffixes). The game text says a Bloodmark behaves like a Forgemark, and a Forgemark becomes a fractured mod: the new mod never leaves the item. 1.0 guides confirm it. An item only holds one Bloodmark, and an item that already has a fractured mod cannot be marked. The item level 65 requirement is the guides' reading of the mod level; there is no report of what happens below that, nor whether the bench charges to reforge. Not tested.`),
        com: vials.slice(1).map(v => [v, forjados.some(f => f.vials) ? L('também serve nesta classe de item, mas com outra lista de mods: a coluna Bloodvial da tabela diz qual dá cada um (dados do poe2db)', 'also works on this item class, but with a different mod list: the Bloodvial column in the table says which one gives each mod (poe2db data)') : L('também serve nesta classe de item; não está claro se dá os mesmos mods', 'also works on this item class; it is unclear whether it gives the same mods')]) });
    }
    // Amuleto: três Liquid Emotions instilam uma notável da árvore. A lista fica na tela Instilar.
    if (item.classeTexto === 'Amulets') {
      if (item.instilada) {
        add({ id: 'instilar', grupo: 'adicionar', risco: 'nenhum', semCusto: true, tela: 'instilar', instilada: item.instilada, titulo: L(`O amuleto já tem uma notável instilada: ${item.instilada}`, `The amulet already has an instilled notable: ${item.instilada}`),
          texto: L(`A linha "Allocates ${item.instilada}" é a notável que três Liquid Emotions puseram no amuleto. Ela fica à parte dos prefixos e sufixos e não conta no limite deles. Instilar de novo substitui esta notável, e o jogo avisa antes de confirmar (texto do jogo; não testado).${item.corrompido ? ' Este item está corrompido, e item corrompido não pode ser instilado.' : ''}`,
            `The line "Allocates ${item.instilada}" is the notable that three Liquid Emotions put on the amulet. It sits apart from prefixes and suffixes and does not count toward their limit. Instilling again replaces this notable, and the game warns before you confirm (game text; untested).${item.corrompido ? ' This item is corrupted, and a Corrupted item cannot be instilled.' : ''}`) });
      } else {
        add({ id: 'instilar', grupo: 'adicionar', risco: 'nenhum', semCusto: true, tela: 'instilar', titulo: L('Instilar uma notável da árvore com três Liquid Emotions', 'Instill a notable from the tree with three Liquid Emotions'),
          texto: L('Três Liquid Emotions põem no amuleto uma notável da árvore de passivas, como um ponto extra. A tela Instilar lista as notáveis, as três emoções de cada uma e o custo (lista do poe2db). Item corrompido não pode ser instilado.',
            'Three Liquid Emotions put a notable from the passive tree on the amulet, like an extra point. The Instill screen lists the notables, the three emotions for each and the cost (poe2db list). A Corrupted item cannot be instilled.') });
      }
    }
    // Omen of Putrefaction: refaz o item inteiro com mods dessacrados e corrompe.
    if (item.raridade === 'raro' && item.classeTexto !== 'Jewels' && ossoPara(item) && !item.temDessacrado) {
      add({ id: 'putrefaction', grupo: 'final', risco: 'definitivo', titulo: L('Refazer o item inteiro com mods dessacrados', 'Remake the whole item with desecrated mods'), moedas: [['Omen of Putrefaction', 1], [ossoPara(item), 1]], receita: 'dessacrar',
        texto: L('Com o Omen of Putrefaction ativo, o próximo osso troca todos os mods do item por até 6 mods dessacrados ocultos e corrompe o item (texto do jogo). Segundo guias, cada um é revelado na Well of Souls escolhendo um entre três. O jogo também diz que item com mod dessacrado não pode ser dessacrado de novo, e o texto do omen não abre exceção: num item que já tem um, o osso deve ser recusado. Perde-se tudo o que o item tinha, e depois de corrompido as moedas comuns não funcionam mais: faça antes a qualidade e os sockets. Não testado no jogo.', 'With Omen of Putrefaction active, the next bone replaces every mod on the item with up to 6 unrevealed desecrated mods and corrupts the item (game text). According to guides, each one is revealed at the Well of Souls by choosing one of three. The game also says an item with a desecrated mod cannot be desecrated again, and the omen text makes no exception: on an item that already has one, the bone should be refused. Everything the item had is lost, and once corrupted, regular currency no longer works: do quality and sockets first. Untested in game.') });
    }
    // Forgemarks da liga: você escolhe o mod que sai; o que entra é sorteado e fica fraturado.
    const fm = forgemarkPara(item);
    if (fm && item.raridade !== 'normal' && item.mods.length && !item.temFraturado && !item.temMarca) {
      const nP = item.possiveis ? item.possiveis.prefixo.length : null, nS = item.possiveis ? item.possiveis.sufixo.length : null;
      const conta = nP === null ? '' : L(` Para ter noção: marcando um prefixo, concorrem os ${nP} tipos de prefixo que o item ainda não tem; marcando um sufixo, os ${nS} de sufixo. Não está claro se o tipo do mod que saiu pode voltar. Isto é contagem, não chance: o jogo não divulga o peso de cada mod.`,
        ` To get a sense: marking a prefix, the ${nP} different prefix mods the item does not have yet compete; marking a suffix, the ${nS} suffix ones. It is unclear whether the kind of mod that left can come back. This is a count, not a chance: the game does not publish each mod's weight.`);
      const naoUse = L(' Não use se você precisa desse espaço para um mod específico: se o mod novo vier errado, ele não sai nunca mais. Depois da marca o item também não aceita Fracturing Orb.', ' Do not use it if you need that slot for a specific mod: if the new mod is wrong, it never leaves. After the mark the item does not accept a Fracturing Orb either.');
      const testado = L(' Testado uma vez no jogo: um Forgemark básico num sufixo de um item raro, que virou sufixo fraturado sem mexer nos outros mods e sem cobrar pela reforja. Marca em prefixo e em item mágico vêm do texto do jogo. Não está claro se mods dessacrados ou de essence podem ser marcados.', ' Tested once in game: a basic Forgemark on a suffix of a Rare item, which became a fractured suffix without touching the other mods and with no charge for reforging. Marks on a prefix and on a Magic item come from the game text. It is unclear whether desecrated or essence mods can be marked.');
      if (item.classeTexto === 'Jewels') {
        if (item.raridade === 'raro') add({ id: 'forgemark', grupo: 'trocar', risco: 'definitivo', titulo: L('Trocar um mod que você escolhe por um fraturado sorteado', 'Replace a mod you choose with a random fractured one'), moedas: [[fm.basico, 1]], receita: 'forgemark',
          texto: L(`O ${fm.basico} é o material de Forgemark para joia rara: põe a marca no lugar do mod que você escolher e, na Reforging Bench, ela vira um mod novo, sorteado e fraturado. O mod marcado some na hora e não dá para desfazer. Isso vem do texto do jogo; Forgemark só foi testado em equipamento, não em joia, e não está claro se há limite de item level para este material.`, `The ${fm.basico} is the Forgemark material for Rare jewels: it puts the mark in place of the mod you choose and, at the Reforging Bench, it becomes a new mod, random and fractured. The marked mod disappears at once and it cannot be undone. This comes from the game text; Forgemarks were only tested on equipment, not on jewels, and it is unclear whether this material has an item level limit.`) + naoUse });
      } else if (item.ilvl <= 64) {
        add({ id: 'forgemark', grupo: 'trocar', risco: 'definitivo', titulo: L('Trocar um mod que você escolhe por um fraturado sorteado', 'Replace a mod you choose with a random fractured one'), moedas: [[fm.basico, 1]], receita: 'forgemark',
          texto: L(`O ${fm.basico} põe um Forgemark no lugar do mod que você escolher. Na Reforging Bench, a marca vira um mod novo do mesmo lado, sorteado entre os mods que o item aceita, e fraturado: nenhuma moeda o tira depois. É o único jeito de tirar exatamente o mod ruim, sem o risco do Chaos Orb ou do Orb of Annulment de levar um mod bom. O mod marcado some na hora e não dá para desfazer. O tier do mod novo também é sorteado: um relato do fórum oficial fala em três mods de tier 9 seguidos. Só funciona em item até item level 64.`,
            `The ${fm.basico} puts a Forgemark in place of the mod you choose. At the Reforging Bench, the mark becomes a new mod on the same side, rolled from the mods the item accepts, and fractured: no currency removes it afterwards. It is the only way to remove exactly the bad mod, without the risk a Chaos Orb or an Orb of Annulment carries of taking a good one. The marked mod disappears at once and it cannot be undone. The tier of the new mod is rolled too: one report on the official forum mentions three tier 9 mods in a row. It only works on items up to item level 64.`) + conta + naoUse + testado });
      }
      if (item.classeTexto !== 'Jewels' && item.ilvl >= 35) {
        add({ id: 'forgemark-greater', grupo: 'trocar', risco: 'definitivo', titulo: L('O mesmo, com piso de nível no mod novo', 'The same, with a level floor on the new mod'), moedas: [[fm.greater, 1]], receita: 'forgemark',
          texto: L(`O ${fm.greater} põe um Greater Forgemark: funciona como o básico, mas o mod novo tem nível 35 ou mais, e o material não tem limite de item level.`, `The ${fm.greater} applies a Greater Forgemark: it works like the basic one, but the new mod is level 35 or higher, and the material has no item level limit.`) +
            (item.ilvl >= 50 ? L(` O ${fm.perfect} põe um Perfect Forgemark, com mod de nível 50 ou mais.`, ` The ${fm.perfect} applies a Perfect Forgemark, with a mod of level 50 or higher.`) : '') +
            L(' Os pisos vêm do texto do jogo; estes dois materiais não foram testados. O piso corta os tiers mais fracos, mas o mod continua sorteado.', ' The floors come from the game text; these two materials are untested. The floor cuts the weakest tiers, but the mod is still random.') + naoUse });
      }
      const sobem = item.mods.filter(m => m.familia && !m.dessacrado && !m.criado && Number(m.tier) > 1);
      if (item.classeTexto !== 'Jewels' && item.ilvl <= 35 && sobem.length) {
        add({ id: 'upgrading', grupo: 'melhorar', risco: 'definitivo', titulo: L('Subir um tier de um mod que você escolhe', 'Raise the tier of a mod you choose'), moedas: [[fm.upgrading, 1]], receita: 'forgemark',
          texto: L(`O ${fm.upgrading} põe um Upgrading Forgemark no mod que você escolher. Na Reforging Bench, esse mod sobe um tier, sem sorteio de mod novo. Só funciona em item até item level 35, ou seja, em item de campanha. Mods deste item que ainda têm tier acima: ${sobem.map(m => `"${m.linhas.join(' / ')}" (T${m.tier} de ${m.totalTiers})`).join('; ')}. Isso vem do texto do jogo e de relatos do fórum oficial; não testado no jogo. Não está claro se o tier novo precisa caber no item level do item, nem se o mod fica fraturado depois. A marca não dá para desfazer, e há relatos de item que ficou preso com a marca sem conseguir reforjar: use em item que você aceita perder.`,
            `The ${fm.upgrading} puts an Upgrading Forgemark on the mod you choose. At the Reforging Bench, that mod goes up one tier, with no new mod rolled. It only works on items up to item level 35, that is, on campaign items. Mods on this item that still have a tier above them: ${sobem.map(m => `"${m.linhas.join(' / ')}" (T${m.tier} of ${m.totalTiers})`).join('; ')}. This comes from the game text and from reports on the official forum; untested in game. It is unclear whether the new tier has to fit the item's item level, nor whether the mod ends up fractured. The mark cannot be undone, and there are reports of items stuck with the mark and unable to reforge: use it on an item you are willing to lose.`) });
      }
    }

    // Vale para mágico e raro.
    if (item.raridade !== 'normal') {
      const res = { Fire: 'Blazing Flux', Cold: 'Chilling Flux', Lightning: 'Crackling Flux' };
      const tem = Object.keys(res).filter(e => item.mods.some(m => m.linhas.some(l => new RegExp(`to ${e} Resistance`, 'i').test(l))));
      if (tem.length && tem.length < 3) {
        const falta = Object.keys(res).find(e => !tem.includes(e));
        add({ id: 'flux', grupo: 'melhorar', risco: tem.length > 1 ? 'sorte' : 'nenhum', titulo: L('Trocar o elemento de uma resistência', 'Change the element of a resistance'), moedas: [[res[falta], 1]], receita: 'converter-resistencia',
          texto: L('Cada Flux transforma uma resistência do item na do elemento dele: Blazing Flux (fogo), Chilling Flux (frio), Crackling Flux (raio) ou Void Flux (caos).', 'Each Flux turns one resistance on the item into the one of its own element: Blazing Flux (fire), Chilling Flux (cold), Crackling Flux (lightning) or Void Flux (chaos).') +
            (tem.length > 1 ? L(' Este item tem mais de uma resistência elemental, e o Flux escolhe qual delas trocar.', ' This item has more than one elemental resistance, and the Flux chooses which of them to change.') : '') });
      }
    }

    // Sockets e qualidade valem para qualquer raridade.
    const artifice = cat && cat !== 'acessorio' && item.maxSockets;
    if (artifice && item.maxSockets > item.sockets) {
      const n = item.maxSockets - item.sockets;
      add({ grupo: 'melhorar', risco: 'nenhum', simples: true, titulo: L(n === 1 ? 'Abrir mais um socket' : `Abrir mais ${n} sockets`, n === 1 ? 'Add one more socket' : `Add ${n} more sockets`), moedas: [["Artificer's Orb", n]], receita: 'runas',
        texto: L(`Este tipo de item aceita até ${item.maxSockets} ${item.maxSockets === 1 ? 'socket' : 'sockets'} e tem ${item.sockets}. Cada Artificer's Orb abre um.`, `This type of item accepts up to ${item.maxSockets} ${item.maxSockets === 1 ? 'socket' : 'sockets'} and has ${item.sockets}. Each Artificer's Orb adds one.`) });
    }
    if (artifice && (item.sockets > item.linhasDeRuna || item.maxSockets > item.sockets)) {
      add({ id: 'runas', grupo: 'melhorar', risco: 'nenhum', semCusto: true, titulo: L('Encaixar runas', 'Socket runes'), receita: 'runas', runas: typeof Planejador !== 'undefined' ? Planejador.runasPara(item, moedas, []) : [],
        texto: L('Cada socket recebe uma runa, que dá um bônus fixo e não ocupa espaço de afixo. O preço depende da runa: as Lesser são baratas. A runa não sai mais do socket.', 'Each socket takes one rune, which gives a fixed bonus and does not use an affix slot. The price depends on the rune: the Lesser ones are cheap. Once socketed, the rune cannot be taken out.') });
    }
    const pedra = /^(Body Armours|Helmets|Gloves|Boots)$|Shields$|^Targes$|^Bucklers$/.test(item.classeTexto) ? "Armourer's Scrap"
      : /^(Wands|Staves|Sceptres)$/.test(item.classeTexto) ? "Arcanist's Etcher"
      : /^(Life Flasks|Mana Flasks)$/.test(item.classeTexto) ? "Glassblower's Bauble"
      : cat === 'arma' && item.classeTexto !== 'Quivers' ? "Blacksmith's Whetstone" : null;
    if (pedra && item.qualidade < 20) {
      add({ grupo: 'melhorar', risco: 'nenhum', titulo: L(`Subir a qualidade (hoje ${item.qualidade}%)`, `Raise the quality (currently ${item.qualidade}%)`), moedas: [[pedra, 1]],
        texto: pedra === "Glassblower's Bauble" ? L('O Glassblower\'s Bauble melhora a qualidade do frasco. Texto do jogo: o frasco ganha 1% a mais de recuperação de vida e mana por ponto de qualidade, até o máximo padrão de 20%. Não há fonte confiável para quanto cada Bauble acrescenta. O preço abaixo é de uma unidade.', "The Glassblower's Bauble improves the quality of the flask. Game text: flasks gain 1% more Life and Mana recovery per point of quality, up to the default maximum of 20%. There is no reliable source for how much each Bauble adds. The price below is for one unit.") : L(`A qualidade vai até 20% e aumenta ${pedra === "Armourer's Scrap" ? 'a defesa' : pedra === "Arcanist's Etcher" ? 'os atributos da base' : 'o dano'} da base. O preço abaixo é de uma unidade; quantas são necessárias depende do item.`, `Quality goes up to 20% and increases the base's ${pedra === "Armourer's Scrap" ? 'defense' : pedra === "Arcanist's Etcher" ? 'attributes' : 'damage'}. The price below is for one unit; how many are needed depends on the item.`) });
    }
    const catJoia = item.classeTexto === 'Jewels';
    const cats = /^(Rings|Amulets|Jewels)$/.test(item.classeTexto) && item.raridade !== 'normal' ? catalisadoresPara(item) : [];
    if (cats.length) {
      const atual = item.catalisador ? L(` Hoje o item tem ${item.catalisador.valor}% de qualidade "${item.catalisador.tipo}"; aplicar outro tipo apaga essa qualidade.`, ` The item currently has ${item.catalisador.valor}% "${item.catalisador.tipo}" quality; applying another type wipes it.`) : '';
      add({ id: 'catalisador', grupo: 'melhorar', risco: 'nenhum', titulo: L('Catalisador que combina com os mods deste item', 'Catalyst that matches the mods on this item'), moedas: [[cats[0].nome, 1]], catalisadores: cats, receita: catJoia ? undefined : 'catalisadores',
        texto: L(`Cada catalisador dá qualidade que aumenta os mods de um tipo. A tabela abaixo cruza o tipo de cada catalisador com as etiquetas que o jogo mostra em cada mod deste item${catJoia ? ' (em joia, são os catalisadores Refined)' : ''}; o primeiro é o que alcança mais mods. O custo é de uma unidade, e chegar a 20% pede várias.${atual} O que foi conferido: num anel real com 20% de qualidade Attack, o jogo marcou como aumentados exatamente os mods com a etiqueta Attack. Para os outros tipos${catJoia ? ' e para joias' : ''} a mesma regra foi aplicada aqui, sem teste. Implícitos ficam fora da conta: não está claro se a qualidade vale para eles.`,
          `Each catalyst gives quality that increases the mods of one type. The table below matches each catalyst's type against the tags the game shows on each mod of this item${catJoia ? ' (on jewels, these are the Refined catalysts)' : ''}; the first one reaches the most mods. The cost is for one unit, and reaching 20% takes several.${atual} What has been checked: on a real ring with 20% Attack quality, the game marked as increased exactly the mods tagged Attack. For the other types${catJoia ? ' and for jewels' : ''} the same rule is applied here, untested. Implicits are left out of the count: it is unclear whether quality applies to them.`) });
    } else if (catJoia && item.raridade !== 'normal') {
      add({ grupo: 'melhorar', risco: 'nenhum', titulo: L('Fortalecer um tipo de mod com catalisadores Refined', 'Strengthen one type of mod with Refined catalysts'), faixa: '^Refined .* Catalyst$',
        texto: L('Em joia, a qualidade vem dos catalisadores Refined: cada um aumenta os mods de um tipo, e aplicar outro tipo apaga a qualidade anterior. Cole o item com Ctrl+Alt+C para o site dizer qual combina com os mods. O preço abaixo é de uma unidade.', 'On jewels, quality comes from Refined catalysts: each one increases the mods of one type, and applying another type wipes the previous quality. Paste the item with Ctrl+Alt+C so the site can tell which one matches the mods. The price below is for one unit.') });
    } else if (/^(Rings|Amulets)$/.test(item.classeTexto) && item.raridade !== 'normal') {
      add({ grupo: 'melhorar', risco: 'nenhum', titulo: item.catalisador ? L(`Catalisadores (hoje ${item.catalisador.valor}% de ${item.catalisador.tipo})`, `Catalysts (currently ${item.catalisador.valor}% ${item.catalisador.tipo})`) : L('Fortalecer um tipo de mod com catalisadores', 'Strengthen one type of mod with catalysts'), faixa: '^(?!Refined ).*Catalyst$', receita: 'catalisadores',
        texto: L('Cada catalisador aumenta a qualidade de um tipo de mod (vida, resistências, dano...). O preço abaixo é de uma unidade; para chegar a 20% são necessárias várias.', 'Each catalyst increases the quality of one type of mod (life, resistances, damage...). The price below is for one unit; reaching 20% takes several.') });
    }

    // Acima de 20% de qualidade: só os Vaal Infusers, que podem corromper.
    const infusor = /^(Rings|Amulets)$/.test(item.classeTexto) ? (item.catalisador && item.catalisador.valor >= 20 ? 'Vaal Catalysing Infuser' : null)
      : item.qualidade >= 20 && pedra ? { "Armourer's Scrap": "Vaal Armourer's Infuser", "Blacksmith's Whetstone": "Vaal Blacksmith's Infuser", "Arcanist's Etcher": "Vaal Arcanist's Infuser" }[pedra] : null;
    if (infusor) {
      add({ grupo: 'final', risco: 'definitivo', titulo: L('Passar da qualidade máxima, com chance de corromper', 'Go past maximum quality, with a chance to corrupt'), moedas: [[infusor, 1]], receita: 'acabamento',
        texto: L(`O ${infusor} leva a qualidade até 10% acima do máximo, com chance de corromper o item. O jogo não divulga essa chance. Use só com o item pronto: se corromper, as moedas comuns param de funcionar nele.`, `The ${infusor} takes quality up to 10% above the maximum, with a chance to corrupt the item. The game does not publish that chance. Use it only on a finished item: if it corrupts, regular currency stops working on it.`) });
    }
    if (item.raridade === 'raro') {
      add({ grupo: 'final', risco: 'definitivo', titulo: L('Santificar: mexer só nos números', 'Sanctify: change only the numbers'), moedas: [['Omen of Sanctification', 1], ['Divine Orb', 1]], receita: 'acabamento',
        texto: L('Com o Omen of Sanctification ativo, o próximo Divine Orb santifica o item raro: cada mod tem o valor multiplicado por algo entre 78% e 122% (texto do jogo). Pode melhorar ou piorar cada número, mas nunca troca os mods. O jogo avisa que a maior parte dos métodos de craft deixa de funcionar em item santificado, então é o último passo.', 'With the Omen of Sanctification active, the next Divine Orb sanctifies the Rare item: each mod has its value multiplied by something between 78% and 122% (game text). It can improve or worsen each number, but never changes the mods. The game warns that most crafting methods stop working on a sanctified item, so it is the last step.') });
    }
    add({ id: 'vaal', grupo: 'final', risco: 'definitivo', titulo: L('Corromper', 'Corrupt'), moedas: [['Vaal Orb', 1]], receita: 'acabamento',
      texto: L('O Vaal Orb muda o item de forma imprevisível e o corrompe; depois disso as moedas comuns de craft não funcionam mais nele. Segundo o guia de corrupção do Maxroll (atualizado para a 1.0), em item mágico ou raro o resultado é um destes: nada acontece; de 1 a 3 mods são sorteados de novo; o item ganha um encantamento de corrupção, fora dos seis afixos; ou vem um resultado especial: um socket além do limite (elmo, luvas, botas, peitoral, escudo, foco e armas de ataque) ou qualidade acima do máximo, até 23% (varinha e cajado). O jogo não divulga a chance de cada um. Só como último passo, com qualidade e sockets já feitos, em item que você aceita estragar.', 'The Vaal Orb changes the item unpredictably and corrupts it; after that regular crafting currency no longer works on it. According to the Maxroll corruption guide (updated for 1.0), on a Magic or Rare item the outcome is one of these: nothing happens; 1 to 3 mods are rerolled; the item gains a corruption enchantment, outside the six affixes; or a special outcome: a socket beyond the limit (helmet, gloves, boots, body armour, shield, focus and martial weapons) or quality above the maximum, up to 23% (wand and staff). The game does not publish the odds of each. Only as a last step, with quality and sockets already done, on an item you are willing to ruin.') });
    return o;
  }

  // Exemplo no formato do Ctrl+Alt+C, que informa tipo e tier de cada mod.
  const EXEMPLO = [
    'Item Class: Boots',
    'Rarity: Rare',
    'Dread Spur',
    'Advanced Iron Greaves',
    '--------',
    'Armour: 142 (augmented)',
    '--------',
    'Requires: Level 45, 60 Str',
    '--------',
    'Sockets: S ',
    '--------',
    'Item Level: 52',
    '--------',
    '+14% to Fire Resistance (rune)',
    '--------',
    '{ Prefix Modifier "Gazelle\'s" (Tier: 3) \u2014 Speed }',
    '25(25-25)% increased Movement Speed',
    '{ Prefix Modifier "Robust" (Tier: 4) \u2014 Life }',
    '+88(80-99) to maximum Life',
    '{ Suffix Modifier "of the Walrus" (Tier: 4) \u2014 Elemental, Cold, Resistance }',
    '+27(26-30)% to Cold Resistance',
    '{ Suffix Modifier "of the Lion" (Tier: 5) \u2014 Attribute }',
    '+19(17-20) to Strength'
  ].join('\n');

  // Mods exclusivos do Abyss que a base do item aceita, pelos dados do jogo.
  function dessacradosDe(item, dados) {
    if (!item || !dados || !dados.dessacradosBase) return [];
    const grupo = dados.dessacradosGrupos[dados.dessacradosBase[item.base]];
    // A chave vem do texto, para um link de plano continuar valendo quando os dados são regerados.
    const chave = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return 'Abyss_' + h.toString(16); };
    return (grupo || []).map(i => dados.dessacrados[i]).map(d => ({ lado: d[0], texto: d[1], nome: d[2], chave: chave(d[1]) }));
  }

  // Encantamentos que a corrupção pode dar a esta base, pelos dados do jogo.
  function corrupcaoDe(item, dados) {
    if (!item || !dados || !dados.corrupcaoBase) return [];
    return (dados.corrupcaoGrupos[dados.corrupcaoBase[item.base]] || []).map(i => dados.corrupcao[i]);
  }

  return { ler, sugerir, opcoes, modelo, essencesPara, emocoesPara, alloysPara, garantidosPara, bloodforgedPara, contaDePreco, bloodvialsPara, catalisadoresPara, omensDeLorde, lordeDe, ossoPara, forgemarkPara, dessacradosDe, corrupcaoDe, EXEMPLO };
})();
