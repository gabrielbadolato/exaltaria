/*
 * Tela Planejar: escolha dos mods desejados e o plano com custos.
 * Depende de js/app.js (UI), js/item.js (LeitorItem) e js/plano.js (Planejador).
 */
(function () {
  'use strict';
  const { app, esc, moeda, rico, precisa, numero, emExalted, imagemBase,
    haPrecos, precoDe, emEx, emDivinos, somar, dataDosPrecos, linhaCusto, linkTrade, estado } = UI;

  /* ---------- planejador ---------- */

  // desejos: nome da família -> pior tier aceito (0 = qualquer um).
  const planoAtual = { origem: 'base', classe: 'Boots', base: '', ilvl: 82, desejos: new Map(), descartar: new Set(), filtro: '' };
  // Última comparação feita em "Cole o item como ficou": vale enquanto o item colado for o mesmo.
  let ultimaComparacao = null;
  const CLASSES_SEM_PLANO = /^(Charms|Life Flasks|Mana Flasks)$/;

  // O plano inteiro cabe no endereço, para poder ser compartilhado.
  const paraB64 = t => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function deB64(t) {
    try { return decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/')))); } catch (e) { return ''; }
  }
  function enderecoDoPlano() {
    const d = [...planoAtual.desejos].map(([n, t]) => t ? `${n}.${t}` : n).join(',') || '-';
    if (planoAtual.origem === 'colado') return `#/planejar/i/${paraB64(estado.textoItem)}/${d}/${[...planoAtual.descartar].join('.') || '-'}`;
    return `#/planejar/b/${encodeURIComponent(planoAtual.classe)}/${encodeURIComponent(planoAtual.base)}/${planoAtual.ilvl}/${d}`;
  }
  // Lê as partes do endereço de um plano, sem mexer em nada. Devolve null se não der para ler.
  function lerPedido(partes) {
    const texto = t => { try { return decodeURIComponent(t || ''); } catch (e) { return ''; } };
    const desejos = t => new Map((t && t !== '-' ? t.split(',') : []).map(x => {
      const [nome, tier] = x.split('.');
      return [nome, Math.max(0, parseInt(tier, 10) || 0)];
    }).filter(([nome]) => /^\w+$/.test(nome)));
    if (partes[0] === 'b') {
      const classe = texto(partes[1]);
      if (!DADOS.classes[classe] || CLASSES_SEM_PLANO.test(classe)) return null;
      const ilvl = parseInt(partes[3], 10);
      return { origem: 'base', classe, base: texto(partes[2]), ilvl: ilvl >= 1 && ilvl <= 100 ? ilvl : 82, desejos: desejos(partes[4]), descartar: new Set() };
    }
    if (partes[0] === 'i') {
      const colado = deB64(partes[1] || '');
      if (LeitorItem.ler(colado).erro) return null;
      return { origem: 'colado', colado, desejos: desejos(partes[2]),
        descartar: new Set((partes[3] && partes[3] !== '-' ? partes[3].split('.') : []).map(Number).filter(n => n >= 0)) };
    }
    return null;
  }
  function lerEnderecoDoPlano(partes) {
    const p = lerPedido(partes);
    if (!p) return;
    if (p.origem === 'colado') estado.textoItem = p.colado;
    delete p.colado;
    Object.assign(planoAtual, p);
  }
  // O plano de um endereço salvo, sem tocar na tela Planejar: usado pela tela Salvos.
  UI.planoDoEndereco = endereco => {
    if (typeof DADOS === 'undefined') return null;
    const p = lerPedido(String(endereco).replace(/^#\/planejar\//, '').split('/'));
    if (!p) return null;
    const item = p.origem === 'colado' ? LeitorItem.ler(p.colado) : Planejador.itemDaBase(p.classe, p.base, p.ilvl);
    return Planejador.planejar({ item, desejos: [...p.desejos].map(([nome, tier]) => ({ nome, tier })), descartar: [...p.descartar] }, DADOS, MOEDAS, haPrecos() ? PRECOS : null);
  };

  // Bases da classe em grupos: por tipo de defesa nas armaduras, com as variantes Runeforged e Runemastered
  // no fim; dentro de cada grupo, a de nível exigido mais alto primeiro (é a de defesa ou dano mais alto).
  function gruposDeBases(nomes) {
    const fichas = typeof BASES !== 'undefined' ? BASES : {};
    const DEFESAS = /^(Armour|Evasion Rating|Energy Shield)$/;
    const grupos = new Map();
    nomes.forEach(nome => {
      const f = fichas[nome] || {};
      const linhas = (f.a || []).map(l => l.split(': '));
      const defesas = linhas.filter(l => DEFESAS.test(l[0]));
      const variante = /^(Runeforged|Runemastered) /.test(nome);
      const titulo = variante ? L('Variantes Runeforged e Runemastered', 'Runeforged and Runemastered variants')
        : defesas.length ? defesas.map(l => l[0]).join(' + ') : L('Outras', 'Other');
      const nivel = f.r ? f.r[0] : 0;
      const valores = (defesas.length ? defesas : linhas.filter(l => l[0] === 'Physical Damage')).map(l => `${l[0]} ${l[1]}`);
      const nota = [nivel ? L(`nível ${nivel}`, `level ${nivel}`) : ''].concat(valores).filter(Boolean).join(', ');
      if (!grupos.has(titulo)) grupos.set(titulo, { titulo, variante, bases: [] });
      grupos.get(titulo).bases.push({ nome, nivel, nota });
    });
    // Uma defesa só primeiro, depois as híbridas; variantes no fim.
    const ORDEM = ['Armour', 'Evasion Rating', 'Energy Shield'];
    const peso = g => g.variante ? 99 : g.titulo.split(' + ').length * 10 + (ORDEM.indexOf(g.titulo) + 1 || 5);
    const lista = [...grupos.values()].sort((a, b) => peso(a) - peso(b));
    lista.forEach(g => g.bases.sort((a, b) => b.nivel - a.nivel || (a.nome < b.nome ? -1 : 1)));
    return lista;
  }

  function itemDoPlano() {
    if (planoAtual.origem === 'colado') {
      const item = LeitorItem.ler(estado.textoItem);
      if (!item.erro && item.base) return item;
      planoAtual.origem = 'base';
    }
    return Planejador.itemDaBase(planoAtual.classe, planoAtual.base, planoAtual.ilvl);
  }

  function telaPlanejar(partes) {
    precisa('dados', 'bases', 'precos', 'trade');
    if (typeof DADOS === 'undefined') {
      app.innerHTML = `<h1>${L('Planejar um item', 'Plan an item')}</h1><p class="subtitulo">${L('Carregando os dados do jogo...', 'Loading game data...')}</p>`;
      return;
    }
    if (partes && partes.length) lerEnderecoDoPlano(partes);
    const colado = LeitorItem.ler(estado.textoItem);
    const temColado = !colado.erro && colado.base;
    if (planoAtual.origem === 'colado' && !temColado) planoAtual.origem = 'base';
    const classes = Object.keys(DADOS.classes).filter(c => !CLASSES_SEM_PLANO.test(c)).sort();
    const nomes = Object.keys(DADOS.classes[planoAtual.classe]).sort();
    const grupos = gruposDeBases(nomes);
    if (!nomes.includes(planoAtual.base)) planoAtual.base = grupos[0].bases[0].nome;
    const opcoesBase = grupos.map(g => {
      const ops = g.bases.map(b => `<option value="${esc(b.nome)}"${b.nome === planoAtual.base ? ' selected' : ''}>${esc(b.nome)}${b.nota ? ` (${esc(b.nota)})` : ''}</option>`).join('');
      return grupos.length > 1 ? `<optgroup label="${esc(g.titulo)}">${ops}</optgroup>` : ops;
    }).join('');
    const opcoes = (lista, atual) => lista.map(n => `<option${n === atual ? ' selected' : ''}>${esc(n)}</option>`).join('');
    const aba = (id, rotulo) => `<button class="botao ${planoAtual.origem === id ? '' : 'secundario'}" data-planejar="${id}">${rotulo}</button>`;
    app.innerHTML = `
      <h1>${L('Planejar um item', 'Plan an item')}</h1>
      <p class="subtitulo">${L('Diga quais mods você quer, e em que tier, e veja a sequência de passos, o método mais controlado para cada mod e o custo pelos preços do dia.', "Say which mods you want, and at what tier, and see the sequence of steps, the most controlled method for each mod and the cost at today's prices.")}</p>
      <p class="item-acoes">${aba('base', L('Começar de uma base branca', 'Start from a white base'))}
        ${temColado ? aba('colado', L('Usar o item colado', 'Use the pasted item')) : `<a class="botao secundario" href="#/item">${L('Colar um item que eu já tenho', 'Paste an item I already have')}</a>`}</p>
      ${planoAtual.origem === 'base' ? `<div class="filtros">
        <label>${L('Classe', 'Class')}<select id="plano-classe">${opcoes(classes, planoAtual.classe)}</select></label>
        <label>Base<select id="plano-base">${opcoesBase}</select></label>
        ${nomes.length > 8 ? `<label>${L('Procurar base', 'Search base')}<input type="search" data-filtra="plano-base" placeholder="${L('parte do nome', 'part of the name')}"></label>` : ''}
        <label>Item level<input id="plano-ilvl" type="number" min="1" max="100" value="${planoAtual.ilvl}"></label>
      </div>` : ''}
      <div id="plano-escolhas"></div>
      <div id="plano-resultado" aria-live="polite"></div>`;
    desenharEscolhas();
  }

  function desenharEscolhas() {
    const item = itemDoPlano();
    const familias = Planejador.familias(item, DADOS);
    const presentes = new Set(item.mods.map(m => m.familia).filter(Boolean));
    const comEssence = item.raridade === 'raro' ? [] : LeitorItem.essencesPara(item, MOEDAS, 'magico').map(e => LeitorItem.modelo(e.texto));
    const RARIDADE = { normal: L('normal (branco)', 'Normal (white)'), magico: L('mágico', 'Magic'), raro: L('raro', 'Rare'), unico: L('único', 'Unique') };
    const atuais = item.mods.length ? `<h2>${L('Mods que o item já tem', 'Mods the item already has')}</h2>
      <p class="pergunta-ajuda">${L('Desmarque os que você não faz questão de manter.', 'Uncheck the ones you do not need to keep.')}</p>
      <div class="lista-mods">${item.mods.map((m, i) => `<label class="mod-opcao">
        <input type="checkbox" data-manter="${i}" ${planoAtual.descartar.has(i) ? '' : 'checked'} ${m.fraturado ? 'disabled' : ''}>
        <span><span class="selo-lado ${m.tipo === 'prefixo' || m.tipo === 'sufixo' ? m.tipo : 'incerto'}">${m.tipo === 'prefixo' ? L('Prefixo', 'Prefix') : m.tipo === 'sufixo' ? L('Sufixo', 'Suffix') : L('Lado não identificado', 'Side not identified')}</span> ${m.linhas.map(esc).join(' / ')} <small>${m.tier ? `T${esc(m.tier)}` : ''}${m.fraturado ? L(' · fraturado', ' · fractured') : ''}${m.dessacrado ? L(' · dessacrado', ' · desecrated') : ''}</small></span></label>`).join('')}</div>` : '';
    const coluna = (titulo, lado) => {
      const linhas = familias.filter(f => f.lado === lado).map(f => {
        const tem = presentes.has(f.nome);
        const fora = f.tier === null;
        const livre = !tem && !fora;
        const nota = tem ? L('o item já tem', 'the item already has it') : fora ? L(`precisa de item level ${f.nivelMinimo}`, `needs item level ${f.nivelMinimo}`) : L(`até T${f.tier} de ${f.total}`, `up to T${f.tier} of ${f.total}`);
        const atual = planoAtual.desejos.get(f.nome) || 0;
        // Tiers que este item level alcança; o pior deles equivale a "qualquer tier".
        const tiers = [];
        for (let t = f.tier; livre && t < f.total; t++) tiers.push(t);
        const escolha = tiers.length ? `<select class="tier-min" data-tier="${esc(f.nome)}" aria-label="${L(`Tier mínimo de ${esc(f.texto)}`, `Minimum tier for ${esc(f.texto)}`)}">
            <option value="0">${L('qualquer tier', 'any tier')}</option>
            ${tiers.map(t => `<option value="${t}"${t === atual ? ' selected' : ''} title="${esc(f.tiers[t - 1].texto)}">${t === 1 ? L('só T1', 'T1 only') : L(`T${t} ou melhor`, `T${t} or better`)}</option>`).join('')}
          </select>` : '';
        return `<div class="mod-linha"><label class="mod-opcao${livre ? '' : ' fora'}">
          <input type="checkbox" data-desejo="${esc(f.nome)}" ${planoAtual.desejos.has(f.nome) && livre ? 'checked' : ''} ${livre ? '' : 'disabled'}>
          <span>${esc(f.texto.replace(/\n/g, ' / '))} <small>${nota}</small>${livre && comEssence.includes(f.modelo) ? ' <span class="risco seguro">' + L('essence garante', 'guaranteed by essence') + '</span>' : ''}</span></label>${escolha}</div>`;
      }).join('');
      return `<div><h3 class="cor-${lado}">${titulo}</h3><div class="lista-mods">${linhas}</div></div>`;
    };
    // Mod exclusivo do Abyss: no máximo um, e só entra por osso.
    const dess = LeitorItem.dessacradosDe(item, DADOS);
    const abyssAtual = [...planoAtual.desejos.keys()].find(n => /^Abyss_/.test(n)) || '';
    const grupoAbyss = (l, titulo) => {
      const mods = dess.filter(d => d.lado === l);
      return mods.length ? `<optgroup label="${titulo}">${mods.map(d => `<option value="${d.chave}"${d.chave === abyssAtual ? ' selected' : ''}>${esc(d.texto.replace(/\n/g, ' / '))}</option>`).join('')}</optgroup>` : '';
    };
    const abyss = dess.length && LeitorItem.ossoPara(item) && !item.temDessacrado ? `<details class="possiveis opcional"${abyssAtual ? ' open' : ''}><summary>${L('Mod exclusivo do Abyss (opcional)', 'Abyss-only mod (optional)')}</summary>
      <p class="pergunta-ajuda">${L('Estes mods só entram por osso, e um item só guarda um mod dessacrado por vez: escolha no máximo um. Ele ocupa um espaço de prefixo ou de sufixo como os outros.', 'These mods only come from a bone, and an item only holds one desecrated mod at a time: choose one at most. It takes a prefix or suffix slot like the others.')}</p>
      <p><select id="plano-abyss" class="escolha-abyss" aria-label="${L('Mod exclusivo do Abyss', 'Abyss-only mod')}"><option value="">${L('nenhum', 'none')}</option>${grupoAbyss('p', L('Prefixos', 'Prefixes'))}${grupoAbyss('s', L('Sufixos', 'Suffixes'))}</select></p></details>` : '';
    // Mod garantido por Alloy ou Liquid Emotion: no máximo um, porque conta como crafted.
    const gar = item.criados >= (item.criadosMax || 1) ? [] : LeitorItem.garantidosPara(item, MOEDAS).filter(g => !g.repetido);
    const garAtual = [...planoAtual.desejos.keys()].find(n => /^Garantido_/.test(n)) || '';
    const grupoGar = (l, titulo) => {
      const mods = gar.filter(g => g.lado === l).sort((a, b) => a.nome.localeCompare(b.nome));
      return mods.length ? `<optgroup label="${titulo}">${mods.map(g => `<option value="${g.chave}"${g.chave === garAtual ? ' selected' : ''}>${esc(g.nome)}: ${esc(g.texto.replace(/\n/g, ' / '))}${g.fraturado ? L(' (fraturado)', ' (fractured)') : ''}</option>`).join('')}</optgroup>` : '';
    };
    const emJoia = item.classeTexto === 'Jewels';
    const garantido = gar.length ? `<details class="possiveis opcional"${garAtual ? ' open' : ''}><summary>${emJoia ? L('Mod garantido por Liquid Emotion (opcional)', 'Mod guaranteed by a Liquid Emotion (optional)') : L('Mod garantido por Alloy (opcional)', 'Mod guaranteed by an Alloy (optional)')}</summary>
      <p class="pergunta-ajuda">${emJoia
        ? L('Cada Liquid Emotion troca um mod aleatório da joia rara por um mod fixo, que depende da pedra da base. Ele conta como crafted: escolha no máximo um.', 'Each Liquid Emotion replaces a random mod on the Rare jewel with a fixed mod, which depends on the base gem. It counts as crafted: choose one at most.')
        : L('Cada Alloy troca um mod aleatório do item raro por um mod fixo, que não sai de outro jeito. Ele conta como crafted, como o de essence: escolha no máximo um, e o plano deixa de usar essence.', 'Each Alloy replaces a random mod on the Rare item with a fixed mod, which cannot be had any other way. It counts as crafted, like an essence mod: choose one at most, and the plan stops using essences.')}</p>
      <p><select id="plano-garantido" class="escolha-abyss" aria-label="${L('Mod garantido', 'Guaranteed mod')}"><option value="">${L('nenhum', 'none')}</option>${grupoGar('prefixo', L('Prefixos', 'Prefixes'))}${grupoGar('sufixo', L('Sufixos', 'Suffixes'))}</select></p></details>` : '';
    document.getElementById('plano-escolhas').innerHTML = `
      <h2 class="titulo-item r-${item.raridade}">${imagemBase(item.base)}${esc(item.nome)}</h2>
      <p class="pergunta-ajuda">${L(`Item ${RARIDADE[item.raridade]}, item level ${item.ilvl}. Os valores abaixo são o melhor tier que esse item level alcança.`, `${RARIDADE[item.raridade]} item, item level ${item.ilvl}. The values below are the best tier this item level reaches.`)}</p>
      ${atuais}
      <h2>${L('Mods que você quer', 'Mods you want')}</h2>
      <p class="pergunta-ajuda">${L((planoAtual.classe === 'Jewels' && planoAtual.origem !== 'colado' ? 'Uma joia rara aceita 2 prefixos e 2 sufixos. ' : 'Um item raro aceita 3 prefixos e 3 sufixos (joia: 2 e 2). ') + 'Ao lado de cada mod, escolha o pior tier que você aceita: com isso o plano passa a usar as moedas Greater e Perfect.', (planoAtual.classe === 'Jewels' && planoAtual.origem !== 'colado' ? 'A Rare jewel takes 2 prefixes and 2 suffixes. ' : 'A Rare item takes 3 prefixes and 3 suffixes (jewels: 2 and 2). ') + 'Next to each mod, choose the worst tier you accept: with that, the plan starts using the Greater and Perfect currencies.')}</p>
      <p class="filtro-mods"><input id="plano-filtro" type="search" value="${esc(planoAtual.filtro)}" placeholder="${L('Filtrar: life, resistance, speed...', 'Filter: life, resistance, speed...')}" aria-label="${L('Filtrar a lista de mods pelo texto', 'Filter the list of mods by text')}"></p>
      <div class="colunas-mods">${coluna(L('Prefixos', 'Prefixes'), 'prefixo')}${coluna(L('Sufixos', 'Suffixes'), 'sufixo')}</div>
      ${abyss}
      ${garantido}
      <p id="plano-filtro-vazio" class="pergunta-ajuda" hidden>${L('Nenhum mod desta base tem esse texto. Os nomes dos mods estão em inglês, como no jogo.', 'No mod on this base has that text. Mod names are in English, as in the game.')}</p>
      <div class="barra-plano" id="barra-plano"><span id="barra-plano-texto"></span> <a class="botao" href="#plano-resultado" data-ver-plano>${L('Ver o plano', 'See the plan')} ↓</a></div>`;
    filtrarMods();
    desenharPlano();
  }

  // Esconde os mods que não têm o texto digitado; os já marcados continuam à vista.
  function filtrarMods() {
    const termo = planoAtual.filtro.trim().toLowerCase();
    let visiveis = 0;
    document.querySelectorAll('.colunas-mods .mod-linha').forEach(linha => {
      const mostra = !termo || linha.textContent.toLowerCase().includes(termo) || linha.querySelector('[data-desejo]').checked;
      linha.hidden = !mostra;
      if (mostra) visiveis++;
    });
    const vazio = document.getElementById('plano-filtro-vazio');
    if (vazio) vazio.hidden = visiveis > 0;
  }

  // Último passo opcional do plano: santificar ou corromper. Fica fora do custo.
  function apostaFinal(item) {
    const preco = nome => haPrecos() && PRECOS.itens[nome] !== undefined ? ` (${emEx(PRECOS.itens[nome])})` : '';
    const lista = LeitorItem.corrupcaoDe(item, DADOS);
    return `<details class="possiveis opcional"><summary>${L('Opcional: aposta final', 'Optional: final gamble')}</summary>
      <div class="opcao-item"><p>${L('Com o item pronto, dá para arriscar um último ganho. As duas apostas são definitivas, podem piorar o item e não entram no custo acima.', 'With the item finished, you can risk one last gain. Both gambles are final, can make the item worse and are not part of the cost above.')}</p>
      <ul class="com-omen">
        <li>${L(`<b>Santificar</b>: ${moeda('Omen of Sanctification')}${preco('Omen of Sanctification')} e ${moeda('Divine Orb')}${preco('Divine Orb')}. Multiplica o valor de cada mod por algo entre 78% e 122%; nunca troca os mods.`, `<b>Sanctify</b>: ${moeda('Omen of Sanctification')}${preco('Omen of Sanctification')} and ${moeda('Divine Orb')}${preco('Divine Orb')}. Multiplies each mod's value by something between 78% and 122%; never changes the mods.`)}</li>
        <li>${L(`<b>Corromper</b>: ${moeda('Vaal Orb')}${preco('Vaal Orb')}. Pode dar um encantamento ou um socket a mais, mexer nos números ou sortear os mods de novo. O jogo não divulga as chances.`, `<b>Corrupt</b>: ${moeda('Vaal Orb')}${preco('Vaal Orb')}. It can give an enchantment or an extra socket, change the numbers or reroll the mods. The game does not publish the odds.`)}</li>
      </ul>
      ${lista.length ? `<details class="possiveis"><summary>${L(`Ver os ${lista.length} encantamentos de corrupção que esta base aceita`, `Show the ${lista.length} corruption enchantments this base accepts`)}</summary><ul>${lista.map(t => `<li>${esc(t).replace(/\n/g, '<br>')}</li>`).join('')}</ul></details>` : ''}
      <p class="link-receita"><a href="#/receita/acabamento">${L('Ver a receita: Aposta final: santificar ou corromper', 'See the recipe: Final gamble: sanctify or corrupt')}</a></p></div></details>`;
  }

  function desenharPlano() {
    const saida = document.getElementById('plano-resultado');
    if (!saida) return;
    const item = itemDoPlano();
    history.replaceState(null, '', enderecoDoPlano());
    const barra = document.getElementById('barra-plano-texto');
    if (barra) {
      const n = planoAtual.desejos.size;
      barra.textContent = n === 0 ? L('Marque os mods que você quer.', 'Check the mods you want.') : n === 1 ? L('1 mod escolhido.', '1 mod chosen.') : L(`${n} mods escolhidos.`, `${n} mods chosen.`);
      document.querySelector('[data-ver-plano]').hidden = n === 0;
    }
    const plano = Planejador.planejar({
      item, desejos: [...planoAtual.desejos].map(([nome, tier]) => ({ nome, tier })), descartar: [...planoAtual.descartar]
    }, DADOS, MOEDAS, haPrecos() ? PRECOS : null);
    const TIPO = {
      garantido: ['seguro', L('garantido', 'guaranteed')], escolha: ['sorte', L('você escolhe entre três', 'you pick one of three')],
      sorteio: ['sorte', L('sorteio', 'random roll')], risco: ['perigo', L('pode perder um mod bom', 'can lose a good mod')]
    };
    const comPreco = (n, texto) => precoDe(n) === undefined ? '' : ` (${texto.replace('#', emEx(precoDe(n)))})`;
    const valor = lista => { const t = somar(lista); return t === null ? L('sem preço hoje', 'no price today') : `${emEx(t)}${emDivinos(t)}`; };
    const falha = p => {
      const f = p.seFalhar;
      if (!f) return '';
      const saidas = f.saidas.map(x => `<li><b>${esc(x.rotulo)}:</b> ${x.moedas.map(([n, q]) => `${q} × ${moeda(n)}`).join(' + ')} = ${valor(x.moedas)}.
        ${rico(x.nota)}${x.com.map(n => comPreco(n, L(' O omen custa mais #.', ' The omen costs # more.')).replace(/^ \(|\)$/g, '')).join('')}</li>`).join('');
      const recomeco = f.recomeco && haPrecos() && somar(f.recomeco) !== null ? `<li>${L(`<b>Recomeçar em outra base:</b> repetir os passos até aqui custa ${valor(f.recomeco)} por passada, sem contar a base.`, `<b>Start over on another base:</b> repeating the steps so far costs ${valor(f.recomeco)} per pass, not counting the base.`)}</li>` : '';
      return `<details class="se-falhar"><summary>${L('E se der errado?', 'What if it goes wrong?')}</summary><p>${rico(f.texto)}</p>${saidas || recomeco ? `<ul>${saidas}${recomeco}</ul>` : ''}</details>`;
    };
    const runas = p => {
      if (!p.runas || !p.runas.length) return '';
      const porPreco = p.runas.slice().sort((a, b) => (precoDe(a.nome) === undefined ? 1e9 : precoDe(a.nome)) - (precoDe(b.nome) === undefined ? 1e9 : precoDe(b.nome)));
      const linha = x => `<tr><td>${moeda(x.nome)}</td><td>${esc(x.texto)}</td><td>${x.nivel || '-'}</td><td>${precoDe(x.nome) === undefined ? L('sem preço', 'no price') : emEx(precoDe(x.nome))}</td></tr>`;
      const tabela = (lista) => `<table class="tiers"><thead><tr><th>${L('Augment', 'Augment')}</th><th>${L('Efeito neste item', 'Effect on this item')}</th><th>${L('Nível', 'Level')}</th><th>${L('Preço', 'Price')}</th></tr></thead><tbody>${lista.map(linha).join('')}</tbody></table>`;
      const cobrem = porPreco.filter(x => x.cobre);
      return `${cobrem.length ? `<p>${L('<b>Runas que dão um mod que você pediu</b>, caso ele não saia no craft:', '<b>Runes that give a mod you asked for</b>, in case it does not land during the craft:')}</p>${tabela(cobrem)}` : ''}
        <details class="possiveis lista-essences"><summary>${L(`Ver os ${porPreco.length} augments (runas, soul cores, idols) que funcionam neste item`, `Show the ${porPreco.length} augments (runes, soul cores, idols) that work on this item`)}</summary>${tabela(porPreco)}
        <p class="pergunta-ajuda">${L('Nível é o nível de personagem exigido. Runas iguais somam o efeito. Depois de encaixado, o augment não volta para o inventário; alguns (como os soul cores de Atziri) também não podem ser trocados por outro, e a ficha de cada um diz isso. A lista vem do alvo escrito na ficha de cada augment.', 'Level is the required character level. Identical runes stack. Once socketed, an augment does not come back to the inventory; some (such as Atziri\'s soul cores) cannot be replaced by another either, and each one\'s tooltip says so. The list comes from the target written on each augment.')}</p></details>`;
    };
    // Plano que está nos Salvos: cada passo ganha a caixa de "feito", a mesma da tela Salvos.
    const salvo = UI.salvos && UI.salvos.doEndereco(enderecoDoPlano());
    const chaves = salvo ? UI.salvos.chavesDe(plano) : [];
    const feitos = salvo ? UI.salvos.feitosDe(salvo, chaves) : new Set();
    const cartao = (p, i) => {
      const chave = chaves[plano.passos.indexOf(p)];
      const feito = feitos.has(chave);
      const caixa = salvo ? `<label class="feito-plano"><input type="checkbox" data-feito-plano="${esc(chave)}" data-salvo-id="${esc(salvo.id)}" ${feito ? 'checked' : ''}> ${L('Feito', 'Done')}</label>` : '';
      const r = p.receita && RECEITAS.find(x => x.id === p.receita);
      const [classe, rotulo] = TIPO[p.tipo];
      const extras = p.com.map(([n, efeito]) => `<li>${L(`Com ${moeda(n)}${comPreco(n, '+# cada')}: ${esc(efeito)}`, `With ${moeda(n)}${comPreco(n, '+# each')}: ${esc(efeito)}`)}</li>`)
        .concat(p.alternativas.map(([n, efeito]) => `<li>${L(`Ou ${moeda(n)}${comPreco(n, '# cada')}: ${esc(efeito)}`, `Or ${moeda(n)}${comPreco(n, '# each')}: ${esc(efeito)}`)}</li>`)).join('');
      return `<div class="opcao-item${feito ? ' passo-feito' : ''}">
        <h4><span class="numero-passo">${i + 1}</span> ${esc(p.titulo)} <span class="risco ${classe}">${rotulo}</span>${caixa}</h4>
        <p>${rico(p.texto)}</p>${linhaCusto(p)}
        ${extras ? `<ul class="com-omen">${extras}</ul>` : ''}
        ${falha(p)}${runas(p)}
        ${r ? `<p class="link-receita"><a href="#/receita/${r.id}">${L(`Ver a receita: ${esc(r.titulo)}`, `See the recipe: ${esc(r.titulo)}`)}</a></p>` : ''}
      </div>`;
    };
    // Item que já tem mods: consertar ou fazer de novo numa base branca igual?
    const comparacao = (planoAtualDoItem, craft, total) => {
      const zero = Planejador.doZero({
        item, desejos: [...planoAtual.desejos].map(([nome, tier]) => ({ nome, tier })), descartar: [...planoAtual.descartar]
      }, DADOS, MOEDAS, haPrecos() ? PRECOS : null);
      if (!zero || !haPrecos() || zero.plano.problemas.length || !zero.plano.passos.length) return '';
      const craftZero = zero.plano.passos.filter(p => !p.acabamento);
      const totalZero = somar(craftZero.reduce((l, p) => l.concat(p.moedas), [])) || 0;
      const conta = (lista, tipos) => lista.filter(p => tipos.includes(p.tipo)).length;
      const link = `#/planejar/b/${encodeURIComponent(zero.classe)}/${encodeURIComponent(zero.base)}/${zero.ilvl}/${zero.desejos.map(d => d.tier ? `${d.nome}.${d.tier}` : d.nome).join(',')}`;
      const linha = (rotulo, a, b) => `<tr><td>${rotulo}</td><td>${a}</td><td>${b}</td></tr>`;
      return `<h3>${L('Consertar este item ou começar de novo?', 'Fix this item or start over?')}</h3>
        <table class="tiers"><thead><tr><th></th><th>${L('Consertar este item', 'Fix this item')}</th><th>${L('Base branca igual', 'New white base of the same kind')}</th></tr></thead><tbody>
          ${linha(L('Custo de uma passada', 'Cost of one pass'), `${emEx(total)}${emDivinos(total)}`, L(`${emEx(totalZero)}${emDivinos(totalZero)}, sem contar a base`, `${emEx(totalZero)}${emDivinos(totalZero)}, not counting the base`))}
          ${linha(L('Passos garantidos', 'Guaranteed steps'), conta(craft, ['garantido']), conta(craftZero, ['garantido']))}
          ${linha(L('Passos de sorteio ou escolha', 'Random roll or choice steps'), conta(craft, ['sorteio', 'escolha']), conta(craftZero, ['sorteio', 'escolha']))}
          ${linha(L('Passos que podem tirar um mod bom', 'Steps that can remove a good mod'), conta(craft, ['risco']), conta(craftZero, ['risco']))}
        </tbody></table>
        <p class="pergunta-ajuda">${L(`Na base branca, os mods que o item já tem também precisam sair de novo, nos mesmos tiers${zero.semFamilia ? ` (${zero.semFamilia === 1 ? '1 mod do item não entra nessa conta, porque não está' : `${zero.semFamilia} mods do item não entram nessa conta, porque não estão`} nos dados da base)` : ''}. Como o jogo não divulga as chances, não dá para dizer qual caminho sai mais barato no total: cada passo de sorteio a mais multiplica as tentativas, e um passo que pode tirar um mod bom põe em risco o que o item já tem. <a href="${link}">Abrir o plano da base branca</a>`, `On the white base, the mods the item already has also need to land again, at the same tiers${zero.semFamilia ? ` (${zero.semFamilia === 1 ? "1 of the item's mods is" : `${zero.semFamilia} of the item's mods are`} left out of this count, because they are not in the base's data)` : ''}. Since the game does not publish the odds, there is no telling which path ends up cheaper overall: each extra random roll step multiplies the attempts, and a step that can remove a good mod puts what the item already has at risk. <a href="${link}">Open the white base plan</a>`)}</p>`;
    };
    // O que mudou desde o plano anterior, quando a pessoa colou o item depois de um passo.
    const mudou = () => {
      const u = ultimaComparacao;
      if (!u || planoAtual.origem !== 'colado' || u.texto !== estado.textoItem) return '';
      const r = u.r;
      const fams = Planejador.familias(item, DADOS);
      const nomeDe = d => { const f = fams.find(x => x.nome === d.nome); return f ? `"${esc(f.texto.replace(/\n/g, ' / '))}"` : /^Garantido_/.test(d.nome) ? L('o mod garantido', 'the guaranteed mod') : L('o mod do Abyss', 'the Abyss mod'); };
      const lado = t => t === 'prefixo' ? L('prefixo', 'prefix') : t === 'sufixo' ? L('sufixo', 'suffix') : L('lado não identificado', 'side not identified');
      const linhas = []
        .concat(r.entraram.map(x => `<li><b>${L('Entrou', 'Landed')}:</b> "${esc(x.texto)}"${x.tier ? ` (T${esc(x.tier)})` : ''}${x.abaixo ? L(`. Você tinha pedido T${x.pedido} ou melhor; como o mesmo mod não entra duas vezes, para melhorar o tier é preciso tirá-lo antes.`, `. You had asked for T${x.pedido} or better; since the same mod cannot land twice, improving the tier means removing it first.`) : ''}</li>`))
        .concat(r.extras.map(x => `<li><b>${L('Entrou sem você pedir', 'Landed without being asked for')}:</b> "${esc(x.texto)}" (${lado(x.tipo)}${x.tier ? `, T${esc(x.tier)}` : ''})</li>`))
        .concat(r.perdidos.map(x => `<li><b>${L('Saiu', 'Removed')}:</b> "${esc(x.texto)}"</li>`))
        .concat(r.faltam.length ? [`<li><b>${L('Ainda falta', 'Still missing')}:</b> ${r.faltam.map(nomeDe).join(L(' e ', ' and '))}</li>`] : []);
      const nada = !r.entraram.length && !r.extras.length && !r.perdidos.length;
      const fecho = nada ? L('O item colado tem os mesmos mods de antes. O plano abaixo continua valendo.', 'The pasted item has the same mods as before. The plan below still stands.')
        : !r.faltam.length ? L('Tudo o que você pediu está no item. Para ver o que ele ainda aceita (runas, qualidade, corrupção), abra o <a href="#/item">Colar item</a>.', 'Everything you asked for is on the item. To see what it still accepts (runes, quality, corruption), open <a href="#/item">Paste item</a>.')
        : plano.problemas.length ? L('O item ficou sem espaço para o que falta. Em "Mods que o item já tem", desmarque os que você aceita perder: o plano passa a mostrar como abrir espaço e o risco de cada passo.', 'The item has no room left for what is missing. Under "Mods the item already has", uncheck the ones you accept losing: the plan then shows how to open a slot and the risk of each step.')
        : L('O plano abaixo já é o do que falta, a partir do item como ele está agora.', 'The plan below is already for what is missing, starting from the item as it is now.') +
          (r.extras.length ? L(' Os mods que entraram sem você pedir estão marcados para manter: se não quiser algum, desmarque em "Mods que o item já tem".', ' The mods that landed without being asked for are set to be kept: if you do not want one, uncheck it under "Mods the item already has".') : '');
      return `<div class="aviso" id="plano-mudou"><h3>${L('O que mudou no item', 'What changed on the item')}</h3>${linhas.length ? `<ul class="com-omen">${linhas.join('')}</ul>` : ''}<p>${fecho}</p></div>`;
    };
    const colar = `<details class="possiveis opcional"><summary>${L('Já fez algum passo? Cole o item como ficou', 'Done a step already? Paste the item as it is now')}</summary>
      <p class="pergunta-ajuda">${L('No jogo, aponte para o item e aperte Ctrl+Alt+C. O site compara com o que você pediu, diz o que entrou e refaz o plano a partir dele.', 'In game, hover the item and press Ctrl+Alt+C. The site compares it with what you asked for, says what landed and rebuilds the plan from it.')}</p>
      <textarea id="plano-colado" class="item-texto" rows="6" spellcheck="false" aria-label="${L('Texto do item depois do passo', 'Item text after the step')}"></textarea>
      <p class="item-acoes"><button class="botao" data-colar-resultado>${L('Comparar e continuar o plano', 'Compare and continue the plan')}</button> <span id="plano-colado-msg" class="pergunta-ajuda" aria-live="polite"></span></p></details>`;
    const problemas = plano.problemas.map(t => `<div class="aviso problema"><p>${esc(t)}</p></div>`).join('');
    const avisos = plano.avisos.map(t => `<div class="aviso"><p>${esc(t)}</p></div>`).join('');
    // Item de campanha: subir um tier de um mod que fica, com Upgrading Forgemark. Fora da conta do plano.
    const up = plano.upgrading;
    const subir = !up ? '' : `<details class="possiveis opcional"><summary>${L('Opcional: subir um tier de um mod que fica', 'Optional: raise the tier of a mod that stays')}</summary>
      <div class="opcao-item"><h4>${L('Upgrading Forgemark', 'Upgrading Forgemark')} <span class="risco perigo">${L('irreversível', 'irreversible')}</span></h4>
      <p>${rico(L(`Este item tem item level ${item.ilvl}, então aceita o ${up.moeda}: ele põe um Upgrading Forgemark no mod que você escolher e, na Reforging Bench, esse mod sobe um tier, sem sorteio de mod novo. Só funciona em item até item level 35.`,
        `This item is item level ${item.ilvl}, so it accepts the ${up.moeda}: it puts an Upgrading Forgemark on the mod you choose and, at the Reforging Bench, that mod goes up one tier, with no new mod rolled. It only works on items up to item level 35.`))}</p>
      <ul class="materiais">${up.mods.map(m => `<li>${esc(L(`"${m.texto}" (T${m.tier})`, `"${m.texto}" (T${m.tier})`))}${m.acima ? esc(L(` subiria para "${m.acima}" (T${m.tier - 1}, mod de nível ${m.nivel})`, ` would go up to "${m.acima}" (T${m.tier - 1}, mod level ${m.nivel})`)) : ''}</li>`).join('')}</ul>
      <p>${rico(L('Isso vem do texto do jogo e de relatos do fórum oficial; não testado no jogo. Não está claro se o tier novo precisa caber no item level do item, nem se o mod fica fraturado depois. A marca não dá para desfazer, e há relatos de item que ficou preso com a marca sem conseguir reforjar. Reforje antes de usar qualquer outra moeda no item.',
        'This comes from the game text and from reports on the official forum; untested in game. It is unclear whether the new tier has to fit the item level of the item, nor whether the mod ends up fractured. The mark cannot be undone, and there are reports of items stuck with the mark and unable to reforge. Reforge before using any other currency on the item.'))}</p>
      ${linhaCusto({ moedas: [[up.moeda, 1]], com: [] })}
      <p class="link-receita"><a href="#/receita/forgemark">${L('Ver a receita de Forgemark', 'See the Forgemark recipe')}</a></p></div>`;
    let corpo = '';
    if (plano.passos.length) {
      const craft = plano.passos.filter(p => !p.acabamento);
      const acabamento = plano.passos.filter(p => p.acabamento);
      const total = somar(craft.reduce((l, p) => l.concat(p.moedas), [])) || 0;
      const omens = somar(craft.reduce((l, p) => l.concat(p.com.filter(c => /Exaltation|Necromancy/.test(c[0])).map(c => [c[0], /Exaltation/.test(c[0]) ? p.moedas[0][1] : 1])), [])) || 0;
      const conta = t => craft.filter(p => p.tipo === t).length;
      const resumo = haPrecos() && craft.length ? `<dl class="ficha">
        <div class="destaque"><dt>${L('Uma passada, sem omens', 'One pass, without omens')}</dt><dd>${emEx(total)}${emDivinos(total)}</dd></div>
        ${omens ? `<div><dt>${L('Com os omens de lado', 'With the side omens')}</dt><dd>${emEx(total + omens)}${emDivinos(total + omens)}</dd></div>` : ''}
        <div><dt>${L('Passos garantidos', 'Guaranteed steps')}</dt><dd>${L(`${conta('garantido')} de ${craft.length}`, `${conta('garantido')} of ${craft.length}`)}</dd></div>
        <div><dt>${L('Passos de sorteio ou risco', 'Random roll or risk steps')}</dt><dd>${L(`${conta('sorteio') + conta('risco') + conta('escolha')} de ${craft.length}`, `${conta('sorteio') + conta('risco') + conta('escolha')} of ${craft.length}`)}</dd></div>
      </dl>` : '';
      const pronta = linkTrade(item, plano.busca || []);
      const busca = `https://www.pathofexile.com/trade2/search/poe2/${haPrecos() ? encodeURIComponent(PRECOS.liga) : ''}`;
      const semTier = pronta && !(plano.busca || []).some(b => b.min);
      const lista = `<ul class="materiais">${(plano.procurar || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
      const trade = !haPrecos() || !plano.procurar || !plano.procurar.length ? '' : pronta ? `<div class="chamada"><div><h3>${L('Antes de gastar: compare com uma peça pronta', 'Before you spend: compare with a finished piece')}</h3>
        <p>${L('Se uma peça pronta custar menos que algumas passadas do plano, comprar costuma ser melhor. A busca oficial de trade abre com a categoria e os mods deste plano, da mais barata para a mais cara.', 'If a finished piece costs less than a few passes of the plan, buying is usually better. The official trade search opens with the category and the mods of this plan, cheapest first.')}</p>
        <p><a class="botao" href="${esc(pronta.url)}" target="_blank" rel="noopener">${L('Abrir a busca já preenchida', 'Open the pre-filled search')}</a></p>
        <p class="pergunta-ajuda">${L(`O link leva ${pronta.dentro} ${pronta.dentro === 1 ? 'linha de mod' : 'linhas de mod'}${pronta.fora ? ` (${pronta.fora} ${pronta.fora === 1 ? 'ficou' : 'ficaram'} de fora, sem código de busca)` : ''}.`, `The link carries ${pronta.dentro} mod ${pronta.dentro === 1 ? 'line' : 'lines'}${pronta.fora ? ` (${pronta.fora} left out, no search code)` : ''}.`)}${semTier ? L(' Sem tier mínimo, as primeiras peças terão valores baixos: escolha o tier mínimo de cada mod acima para comparar com algo equivalente.', ' Without a minimum tier, the first pieces will have low values: choose the minimum tier of each mod above to compare with something equivalent.') : ''}</p>
        <details class="possiveis"><summary>${L('Ver os mods da busca', 'Show the mods in the search')}</summary>${lista}</details></div></div>`
        : `<h3>${L('Antes de gastar: compare com uma peça pronta', 'Before you spend: compare with a finished piece')}</h3>
        <p>${L(`Preço de item pronto só no trade. Abra a <a href="${busca}" target="_blank" rel="noopener">busca oficial de trade</a>, escolha a categoria (${esc(item.classeTexto)}), raridade Rare e procure por estes mods. Se uma peça pronta custar menos que algumas passadas do plano, comprar costuma ser melhor.`, `Finished-item prices are only on trade. Open the <a href="${busca}" target="_blank" rel="noopener">official trade search</a>, choose the category (${esc(item.classeTexto)}), rarity Rare and search for these mods. If a finished piece costs less than a few passes of the plan, buying is usually better.`)}</p>${lista}`;
      corpo = `<h2>${L('O plano', 'The plan')}</h2>${resumo}
        ${trade}
        ${craft.map(cartao).join('')}
        ${acabamento.length ? `<h3>${L('Acabamento, sem risco', 'Finishing touches, no risk')}</h3>${acabamento.map((p, i) => cartao(p, craft.length + i)).join('')}` : ''}
        ${subir}
        ${apostaFinal(item)}
        <p class="pergunta-ajuda">${dataDosPrecos()}${L('O custo é o de <b>uma passada</b> por todos os passos. Passos de sorteio costumam pedir várias tentativas, e o jogo não divulga as chances, então não há como estimar o custo total. O plano segue as regras do texto do jogo e de guias da versão 1.0; não foi testado no jogo.', 'The cost is for <b>one pass</b> through all the steps. Random roll steps usually take several attempts, and the game does not publish the odds, so there is no way to estimate the total cost. The plan follows the rules in the game text and in version 1.0 guides; it has not been tested in game.')}</p>
        ${comparacao(plano, craft, total)}
        ${colar}
        <p class="item-acoes">${salvo ? `<a class="botao secundario" href="#/salvos" data-conta-feitos>${L(`Nos seus salvos: ${feitos.size} de ${plano.passos.length} passos feitos`, `In your saved list: ${feitos.size} of ${plano.passos.length} steps done`)} →</a>` : `<button class="botao" data-salvar-plano>${L('Salvar este plano', 'Save this plan')}</button>`} <button class="botao secundario" data-copiar-plano>${L('Copiar o link deste plano', 'Copy the link to this plan')}</button></p>`;
    }
    saida.innerHTML = mudou() + problemas + avisos + corpo;
  }

  app.addEventListener('change', e => {
    const caixa = e.target.closest('[data-feito-plano]');
    if (!caixa || !UI.salvos) return;
    const item = itemDoPlano();
    const plano = Planejador.planejar({ item, desejos: [...planoAtual.desejos].map(([nome, tier]) => ({ nome, tier })), descartar: [...planoAtual.descartar] }, DADOS, MOEDAS, haPrecos() ? PRECOS : null);
    UI.salvos.marcar(caixa.dataset.salvoId, plano, caixa.dataset.feitoPlano, caixa.checked);
    // Atualiza só o cartão e a contagem, para não fechar o que a pessoa abriu na tela.
    caixa.closest('.opcao-item').classList.toggle('passo-feito', caixa.checked);
    const conta = document.querySelector('[data-conta-feitos]');
    const n = document.querySelectorAll('[data-feito-plano]:checked').length;
    if (conta) conta.textContent = L(`Nos seus salvos: ${n} de ${plano.passos.length} passos feitos`, `In your saved list: ${n} of ${plano.passos.length} steps done`) + ' →';
  });

  app.addEventListener('click', e => {
    const origem = e.target.closest('[data-planejar]');
    if (origem) {
      planoAtual.origem = origem.dataset.planejar;
      planoAtual.desejos.clear();
      planoAtual.descartar.clear();
      if (location.hash.startsWith('#/planejar')) telaPlanejar();
      return;
    }
    const ver = e.target.closest('[data-ver-plano]');
    if (ver) {
      e.preventDefault();
      document.getElementById('plano-resultado').scrollIntoView({ block: 'start' });
      return;
    }
    const salvar = e.target.closest('[data-salvar-plano]');
    if (salvar) {
      const item = itemDoPlano();
      const n = planoAtual.desejos.size;
      const nome = `${item.base || item.nome || planoAtual.classe}: ${L(n === 1 ? '1 mod' : `${n} mods`, n === 1 ? '1 mod' : `${n} mods`)}`;
      const ok = UI.salvos && UI.salvos.salvar('plano', nome, enderecoDoPlano());
      if (ok) { desenharPlano(); return; }
      salvar.outerHTML = ok ? '' : `<span class="pergunta-ajuda">${UI.salvos && UI.salvos.cheio() ? L('A lista de salvos está cheia. Apague algo na tela Salvos.', 'The saved list is full. Delete something on the Saved screen.') : L('O navegador não deixou gravar. Use o link do plano.', 'The browser did not allow saving. Use the plan link.')}</span>`;
      return;
    }
    const colarResultado = e.target.closest('[data-colar-resultado]');
    if (colarResultado) {
      const texto = document.getElementById('plano-colado').value.trim();
      const msg = document.getElementById('plano-colado-msg');
      const depois = LeitorItem.ler(texto);
      if (!texto || depois.erro || !depois.base) {
        msg.textContent = L('Não consegui ler esse item. No jogo, aponte para ele, aperte Ctrl+Alt+C e cole o texto inteiro.', 'I could not read that item. In game, hover it, press Ctrl+Alt+C and paste the whole text.');
        return;
      }
      const antes = itemDoPlano();
      const r = Planejador.comparar(antes, depois, [...planoAtual.desejos].map(([nome, tier]) => ({ nome, tier })), [...planoAtual.descartar]);
      if (!r.mesmaBase) {
        msg.textContent = L(`Este item é ${depois.base} e o plano é de ${antes.base}. Para planejar outro item, use o Colar item.`, `This item is a ${depois.base} and the plan is for a ${antes.base}. To plan another item, use Paste item.`);
        return;
      }
      ultimaComparacao = { texto, r };
      estado.textoItem = texto;
      planoAtual.origem = 'colado';
      planoAtual.desejos = new Map(r.faltam.map(d => [d.nome, d.tier]));
      planoAtual.descartar = new Set();
      telaPlanejar();
      setTimeout(() => { const topo = document.getElementById('plano-mudou'); if (topo) topo.scrollIntoView({ block: 'start' }); }, 0);
      return;
    }
    const copiar = e.target.closest('[data-copiar-plano]');
    if (copiar) {
      const fim = ok => { copiar.textContent = ok ? L('Link copiado', 'Link copied') : L('Copie o endereço da barra do navegador', "Copy the address from the browser's address bar"); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(() => fim(true), () => fim(false)); else fim(false);
      return;
    }
  });

  app.addEventListener('input', e => {
    if (e.target.id === 'plano-filtro') { planoAtual.filtro = e.target.value; filtrarMods(); }
    if (e.target.id === 'plano-ilvl') {
      const n = parseInt(e.target.value, 10);
      if (n >= 1 && n <= 100) { planoAtual.ilvl = n; planoAtual.desejos.clear(); desenharEscolhas(); }
    }
  });

  app.addEventListener('change', e => {
    if (e.target.id === 'plano-classe') { planoAtual.classe = e.target.value; planoAtual.base = ''; planoAtual.desejos.clear(); return telaPlanejar(); }
    if (e.target.id === 'plano-base') { planoAtual.base = e.target.value; planoAtual.desejos.clear(); return desenharEscolhas(); }
    if (e.target.id === 'plano-garantido') {
      [...planoAtual.desejos.keys()].filter(n => /^Garantido_/.test(n)).forEach(n => planoAtual.desejos.delete(n));
      if (e.target.value) planoAtual.desejos.set(e.target.value, 0);
      return desenharPlano();
    }
    if (e.target.id === 'plano-abyss') {
      [...planoAtual.desejos.keys()].filter(n => /^Abyss_/.test(n)).forEach(n => planoAtual.desejos.delete(n));
      if (e.target.value) planoAtual.desejos.set(e.target.value, 0);
      return desenharPlano();
    }
    if (e.target.dataset.desejo) {
      const nome = e.target.dataset.desejo;
      const tier = e.target.closest('.mod-linha').querySelector('.tier-min');
      if (e.target.checked) planoAtual.desejos.set(nome, tier ? Number(tier.value) : 0); else planoAtual.desejos.delete(nome);
      return desenharPlano();
    }
    if (e.target.dataset.tier) {
      planoAtual.desejos.set(e.target.dataset.tier, Number(e.target.value));
      e.target.closest('.mod-linha').querySelector('[data-desejo]').checked = true;
      return desenharPlano();
    }
    if (e.target.dataset.manter) {
      planoAtual.descartar[e.target.checked ? 'delete' : 'add'](Number(e.target.dataset.manter));
      return desenharPlano();
    }
  });

  UI.telas.planejar = telaPlanejar;
})();
