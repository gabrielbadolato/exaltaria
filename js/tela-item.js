/*
 * Tela Colar item: lê o item copiado do jogo e mostra o que ainda dá para fazer nele.
 * Depende de js/app.js (UI) e js/item.js (LeitorItem).
 */
(function () {
  'use strict';
  const { app, esc, moeda, rico, precisa, numero, emExalted, imagemBase, imagemUnico,
    haPrecos, precoDe, emEx, emDivinos, somar, dataDosPrecos, linhaCusto, linkTrade, estado } = UI;

  /* ---------- colar item ---------- */

  function telaItem() {
    app.innerHTML = `
      <h1>${L('Colar item do jogo', 'Paste an item from the game')}</h1>
      <p class="subtitulo">${L('No jogo, passe o mouse sobre o item e aperte <b>Ctrl+Alt+C</b>. Depois cole aqui com <b>Ctrl+V</b>.', 'In the game, hover over the item and press <b>Ctrl+Alt+C</b>. Then paste it here with <b>Ctrl+V</b>.')}</p>
      <textarea id="item-texto" class="item-texto" rows="9" spellcheck="false"
        aria-label="${L('Texto do item copiado do jogo', 'Text of the item copied from the game')}" placeholder="Item Class: Boots&#10;Rarity: Rare&#10;..."></textarea>
      <p class="item-acoes">
        <button class="botao" data-item="analisar">${L('Analisar', 'Analyze')}</button>
        <button class="botao secundario" data-item="exemplo">${L('Ver um exemplo', 'See an example')}</button>
        <button class="botao secundario" data-item="limpar">${L('Limpar', 'Clear')}</button>
      </p>
      <p class="pergunta-ajuda">${L('O <b>Ctrl+Alt+C</b> copia o tipo e o tier de cada mod, e a análise fica exata. O <b>Ctrl+C</b> simples também funciona, mas aí o tipo é estimado. O texto fica só no seu navegador.', '<b>Ctrl+Alt+C</b> copies the type and tier of each mod, so the analysis is exact. Plain <b>Ctrl+C</b> also works, but then the type is estimated. The text stays in your browser only.')}</p>
      <div id="item-resultado" aria-live="polite"></div>`;
    document.getElementById('item-texto').value = estado.textoItem;
    if (estado.textoItem) analisarItem();
    precisa('dados', 'bases', 'precos', 'trade');
  }

  // Tudo o que o item ainda aceita, com o custo de cada opção pelos preços do dia.
  function blocoOpcoes(item) {
    const opcoes = LeitorItem.opcoes(item, typeof MOEDAS !== 'undefined' ? MOEDAS : null);
    if (!opcoes.length) return '';
    const temPrecos = haPrecos();
    const preco = precoDe, ex = emEx, comDivine = emDivinos, soma = somar;
    const RISCO = {
      nenhum: ['seguro', L('sem risco', 'no risk')], sorte: ['sorte', L('resultado aleatório', 'random result')],
      perde: ['perigo', L('pode perder um mod bom', 'can lose a good mod')], definitivo: ['perigo definitivo', L('irreversível', 'irreversible')]
    };
    const GRUPOS = [
      ['adicionar', L('Adicionar mods', 'Add mods')], ['melhorar', L('Melhorar sem mexer nos mods', 'Improve without touching the mods')],
      ['trocar', L('Trocar ou remover mods', 'Replace or remove mods')], ['final', L('Último passo', 'Last step')]
    ];

    const custo = linhaCusto;
    const extras = o => !o.com.length ? '' : `<ul class="com-omen">${o.com.map(([nome, efeito]) => {
      const p = preco(nome);
      const comPreco = `${moeda(nome)}${p === undefined ? '' : ` (+${ex(p)})`}`;
      return `<li>${L(`Com ${comPreco}: ${esc(efeito)}`, `With ${comPreco}: ${esc(efeito)}`)}</li>`;
    }).join('')}</ul>`;
    const essences = o => {
      if (!o.essences) return '';
      const linhas = o.essences.slice().sort((a, b) => (preco(a.nome) || 0) - (preco(b.nome) || 0)).map(e => {
        const p = preco(e.nome);
        return `<tr><td>${moeda(e.nome)}</td><td>${esc(e.texto).replace(/\n/g, '<br>')}${e.repetido ? `<br><small class="nota">${L('O item já tem um mod desse tipo. Segundo guias e relatos de jogadores, o jogo recusa a essence nesse caso.', 'The item already has a mod of this type. According to guides and player reports, the game refuses the essence in that case.')}</small>` : ''}</td>
          <td>${p === undefined ? L('sem preço', 'no price') : ex(p)}</td></tr>`;
      }).join('');
      const resumo = o.emocoes ? L(`Ver as ${o.essences.length} Liquid Emotions que funcionam nesta joia`, `Show the ${o.essences.length} Liquid Emotions that work on this jewel`)
        : o.comAlloys ? L(`Ver as ${o.essences.length} essences e Alloys que funcionam neste item`, `Show the ${o.essences.length} essences and Alloys that work on this item`)
        : L(`Ver as ${o.essences.length} essences que funcionam neste item`, `Show the ${o.essences.length} ${o.essences.length === 1 ? 'essence that works' : 'essences that work'} on this item`);
      return `<details class="possiveis lista-essences"><summary>${resumo}</summary>
        <table class="tiers"><thead><tr><th>${o.emocoes ? 'Liquid Emotion' : o.comAlloys ? L('Essence ou Alloy', 'Essence or Alloy') : 'Essence'}</th><th>${L('Mod garantido', 'Guaranteed mod')}</th><th>${L('Preço', 'Price')}</th></tr></thead><tbody>${linhas}</tbody></table></details>`;
    };
    const catalisadores = o => !o.catalisadores ? '' : `<table class="tiers"><thead><tr><th>${L('Catalisador', 'Catalyst')}</th><th>${L('Mods deste item que ele aumenta', 'Mods on this item it increases')}</th><th>${L('Preço', 'Price')}</th></tr></thead><tbody>${
      o.catalisadores.map(c => { const p = preco(c.nome); return `<tr><td>${moeda(c.nome)}<br><small>${esc(c.tipo)}</small></td><td>${c.mods.map(esc).join('<br>')}</td><td>${p === undefined ? L('sem preço', 'no price') : ex(p)}</td></tr>`; }).join('')}</tbody></table>`;
    const augments = o => {
      if (!o.runas || !o.runas.length) return '';
      const lista = o.runas.slice().sort((a, b) => (preco(a.nome) === undefined ? 1e9 : preco(a.nome)) - (preco(b.nome) === undefined ? 1e9 : preco(b.nome)));
      return `<details class="possiveis lista-essences"><summary>${L(`Ver os ${lista.length} augments (runas, soul cores, idols) que funcionam neste item`, `Show the ${lista.length} augments (runes, soul cores, idols) that work on this item`)}</summary>
        <table class="tiers"><thead><tr><th>Augment</th><th>${L('Efeito neste item', 'Effect on this item')}</th><th>${L('Nível', 'Level')}</th><th>${L('Preço', 'Price')}</th></tr></thead><tbody>${
        lista.map(x => `<tr><td>${moeda(x.nome)}</td><td>${esc(x.texto)}</td><td>${x.nivel || '-'}</td><td>${preco(x.nome) === undefined ? L('sem preço', 'no price') : ex(preco(x.nome))}</td></tr>`).join('')}</tbody></table>
        <p class="pergunta-ajuda">${L('Nível é o nível de personagem exigido. A lista vem do alvo escrito na ficha de cada augment. Depois de encaixado, ele não volta para o inventário; alguns também não podem ser trocados por outro, e a ficha diz isso.', 'Level is the required character level. The list comes from the target written on each augment. Once socketed, it does not come back to the inventory; some cannot be replaced by another either, and the tooltip says so.')}</p></details>`;
    };
    const dessacrados = o => {
      if (o.id !== 'osso' || typeof DADOS === 'undefined') return '';
      const lista = LeitorItem.dessacradosDe(item, DADOS);
      if (!lista.length) return '';
      const lado = (l, titulo) => {
        const mods = lista.filter(d => d.lado === l);
        return mods.length ? `<h5>${titulo} (${mods.length})</h5><ul>${mods.map(d => `<li>${esc(d.texto).replace(/\n/g, '<br>')} <small>${esc(d.nome)}</small></li>`).join('')}</ul>` : '';
      };
      const so = lista.every(d => d.lado === 's') ? L(' Nesta base são todos sufixos.', ' On this base they are all suffixes.') : '';
      return `<details class="possiveis"><summary>${L(`Ver os ${lista.length} mods exclusivos do Abyss que esta base aceita`, `Show the ${lista.length} Abyss-only mods this base accepts`)}</summary>
        ${lado('p', L('Prefixos', 'Prefixes'))}${lado('s', L('Sufixos', 'Suffixes'))}
        <p class="pergunta-ajuda">${L(`Lista tirada dos dados do jogo.${so} O jogo oferece três opções por vez e não divulga a chance de cada uma. Guias dizem que mods comuns também podem aparecer entre as opções; isso não foi conferido.`, `List taken from the game data.${so} The game offers three options at a time and does not publish the odds of each. Guides say regular mods can also show up among the options; that has not been checked.`)}</p></details>`;
    };
    const corrupcao = o => {
      if (o.id !== 'vaal' || typeof DADOS === 'undefined') return '';
      const lista = LeitorItem.corrupcaoDe(item, DADOS);
      if (!lista.length) return '';
      return `<details class="possiveis"><summary>${L(`Ver os ${lista.length} encantamentos de corrupção que esta base aceita`, `Show the ${lista.length} corruption enchantments this base accepts`)}</summary>
        <ul>${lista.map(t => `<li>${esc(t).replace(/\n/g, '<br>')}</li>`).join('')}</ul>
        <p class="pergunta-ajuda">${L('Lista tirada dos dados do jogo. O encantamento é só um dos resultados possíveis da corrupção, e qual deles vem é sorteio; o jogo não divulga as chances.', 'List taken from the game data. The enchantment is only one of the possible outcomes of corruption, and which one you get is random; the game does not publish the odds.')}</p></details>`;
    };
    const cartao = o => {
      const r = o.receita && RECEITAS.find(x => x.id === o.receita);
      const [classe, rotulo] = RISCO[o.risco];
      return `<div class="opcao-item">
        <h4>${esc(o.titulo)} <span class="risco ${classe}">${rotulo}</span></h4>
        <p>${rico(o.texto)}</p>${custo(o)}${extras(o)}${catalisadores(o)}${essences(o)}${augments(o)}${dessacrados(o)}${corrupcao(o)}
        ${r ? `<p class="link-receita"><a href="#/receita/${r.id}">${L(`Ver a receita: ${esc(r.titulo)}`, `See the recipe: ${esc(r.titulo)}`)}</a></p>` : ''}
      </div>`;
    };

    const simples = opcoes.filter(o => o.simples);
    const totalSimples = simples.some(o => o.moedas[0][0] === 'Exalted Orb') && temPrecos ? soma(simples.reduce((l, o) => l.concat(o.moedas), [])) : null;
    const moedasSimples = totalSimples === null ? '' : simples.reduce((l, o) => l.concat(o.moedas), []).map(([nome, qtd]) => `${qtd} × ${moeda(nome)}`).join(' + ');
    const resumo = totalSimples === null ? '' : `<div class="aviso"><p>${L(`<b>Para terminar pelo caminho mais simples:</b>
      ${moedasSimples},
      cerca de <b>${ex(totalSimples)}</b>${comDivine(totalSimples)}. Os mods que entram são aleatórios; as outras opções abaixo custam mais e dão mais controle.`, `<b>To finish the simplest way:</b>
      ${moedasSimples},
      about <b>${ex(totalSimples)}</b>${comDivine(totalSimples)}. The mods that land are random; the other options below cost more and give more control.`)}</p></div>`;

    let jaAbriu = false;
    const grupos = GRUPOS.map(([id, titulo]) => {
      const lista = opcoes.filter(o => o.grupo === id);
      if (!lista.length) return '';
      // Só o primeiro grupo nasce aberto: a tela ficava longa demais com todos.
      const aberto = !jaAbriu;
      jaAbriu = true;
      return `<details class="grupo-opcoes"${aberto ? ' open' : ''}><summary><span>${titulo}</span> <small>${lista.length === 1 ? L('1 opção', '1 option') : L(`${lista.length} opções`, `${lista.length} options`)}</small></summary>${lista.map(cartao).join('')}</details>`;
    }).join('');
    const data = dataDosPrecos();
    return `<h2>${L('Tudo o que ainda dá para fazer neste item, e quanto custa', 'Everything you can still do to this item, and what it costs')}</h2>
      <p class="pergunta-ajuda">${data}${L('Cada custo é o de <b>um uso</b>. Quase todo craft é sorteio e costuma pedir várias tentativas; o jogo não divulga as chances, então não há como estimar quantas. Nenhuma opção foi testada no jogo.', 'Each cost is for <b>one use</b>. Almost every craft is a random roll and usually takes several attempts; the game does not publish the odds, so there is no way to estimate how many. None of these options has been tested in game.')}</p>
      ${resumo}${grupos}`;
  }

  function analisarItem() {
    const caixa = document.getElementById('item-texto');
    const saida = document.getElementById('item-resultado');
    estado.textoItem = caixa.value;
    const item = LeitorItem.ler(estado.textoItem);
    if (item.erro) {
      saida.innerHTML = estado.textoItem.trim() ? `<div class="aviso"><p>${esc(item.erro)}</p></div>` : '';
      return;
    }
    if (item.foraDoSite) {
      const s0 = LeitorItem.sugerir(item)[0];
      saida.innerHTML = `<h2 class="titulo-item r-${item.raridade}">${esc(item.nome)}</h2><div class="aviso"><p><b>${esc(s0.titulo)}.</b> ${esc(s0.texto)}</p></div>`;
      return;
    }

    const RARIDADE = { normal: 'Normal', magico: L('Mágico', 'Magic'), raro: L('Raro', 'Rare'), unico: L('Único', 'Unique') };
    const TIPO = { prefixo: L('Prefixo', 'Prefix'), sufixo: L('Sufixo', 'Suffix'), ambos: L('Prefixo ou sufixo', 'Prefix or suffix') };
    const linhaMod = m => {
      const tipo = TIPO[m.tipo] || L('Não identificado', 'Not identified');
      const classe = m.tipo === 'prefixo' || m.tipo === 'sufixo' ? m.tipo : 'incerto';
      const tier = (m.tier ? ` · T${esc(m.tier)}` : '') +
        (m.fraturado ? L(' · fraturado', ' · fractured') : '') + (m.marca ? L(' · marca, falta reforjar', ' · mark, not reforged yet') : '') + (m.dessacrado ? (m.oculto ? L(' · dessacrado, não revelado', ' · desecrated, not revealed') : L(' · dessacrado', ' · desecrated')) : '') + (m.criado ? ' · essence' : '');
      let nota = '';
      if (m.totalTiers) {
        nota = L(`Tier ${esc(m.tier)} de ${m.totalTiers}${m.nivel ? `, mod de nível ${m.nivel}` : ''}.`,
          `Tier ${esc(m.tier)} of ${m.totalTiers}${m.nivel ? `, mod level ${m.nivel}` : ''}.`);
        if (m.tier === '1') nota += L(' É o melhor tier.', ' It is the best tier.');
        else if (m.maximoNoIlvl && String(m.maximoNoIlvl) === m.tier) nota += L(` É o máximo para item level ${item.ilvl}.`, ` It is the highest for item level ${item.ilvl}.`);
        else if (m.maximoNoIlvl) nota += L(` Este item level alcança até o T${m.maximoNoIlvl}.`, ` This item level reaches up to T${m.maximoNoIlvl}.`);
        if (m.tier !== '1') {
          const t1 = esc(m.melhor.texto.replace(/\n/g, ' / '));
          nota += L(` O T1 é "${t1}" e exige item level ${m.melhor.nivel}.`, ` T1 is "${t1}" and requires item level ${m.melhor.nivel}.`);
        }
      }
      return `<div class="linha lado-${classe}"><span class="mod">${m.linhas.map(esc).join('<br>')}
          ${nota ? `<small class="nota">${nota}</small>` : ''}</span>
        <span class="tipo ${classe}">${tipo}${tier}</span></div>`;
    };
    const listaPossiveis = (lado, lista, livres) => (!livres || !lista || !lista.length) ? '' : `
      <details class="possiveis"><summary>${lado === 'prefixo'
        ? L(`O que pode entrar no prefixo livre (${lista.length} opções)`, `What can land in the open prefix (${lista.length} options)`)
        : L(`O que pode entrar no sufixo livre (${lista.length} opções)`, `What can land in the open suffix (${lista.length} options)`)}</summary>
        <p class="pergunta-ajuda">${L(`Para cada mod, o melhor tier que o item level ${item.ilvl} alcança. O jogo não divulga as chances de cada um.`, `For each mod, the best tier that item level ${item.ilvl} reaches. The game does not publish the odds of each one.`)}</p>
        <ul>${lista.map(o => `<li>${esc(o.texto.replace(/\n/g, ' / '))} <small>${L(`T${o.tier} de ${o.total}`, `T${o.tier} of ${o.total}`)}</small></li>`).join('')}</ul>
      </details>`;
    const vagas = (lado, livres) => Array.from({ length: livres }, () =>
      `<div class="linha lado-${lado} vaga"><span class="mod vazio">${L('(espaço livre)', '(open slot)')}</span><span class="tipo livre">${lado === 'prefixo' ? L('Prefixo livre', 'Open prefix') : L('Sufixo livre', 'Open suffix')}</span></div>`).join('');

    // Prefixos e sufixos em blocos separados, cada um com a contagem do lado.
    const bloco = (lado, titulo, livres) => {
      const mods = item.mods.filter(m => m.tipo === lado);
      if (!mods.length && !livres) return '';
      return `<div class="grupo-lado ${lado}"><div class="titulo-lado"><b>${titulo}</b> <span>${L(`${mods.length} de ${item.limite}`, `${mods.length} of ${item.limite}`)}</span></div>
        ${mods.map(linhaMod).join('')}${vagas(lado, item.incertos ? 0 : livres)}</div>`;
    };
    const semLado = item.mods.filter(m => m.tipo !== 'prefixo' && m.tipo !== 'sufixo');
    const afixos = item.limite
      ? bloco('prefixo', L('Prefixos', 'Prefixes'), item.livresPrefixo) + bloco('sufixo', L('Sufixos', 'Suffixes'), item.livresSufixo) +
        (semLado.length ? `<div class="grupo-lado incerto"><div class="titulo-lado"><b>${L('Lado não identificado', 'Side not identified')}</b> <span>${semLado.length}</span></div>${semLado.map(linhaMod).join('')}</div>` : '') +
        `<p class="legenda-lado">${L((item.classeTexto === 'Jewels' ? 'Uma joia rara aceita 2 prefixos e 2 sufixos (segundo os guias). ' : 'Um item raro aceita 3 prefixos e 3 sufixos. ') + 'Vida, defesas e dano costumam ser <b class="cor-prefixo">prefixos</b>; resistências, atributos e velocidades de ataque e conjuração costumam ser <b class="cor-sufixo">sufixos</b>.', (item.classeTexto === 'Jewels' ? 'A Rare jewel takes 2 prefixes and 2 suffixes (according to guides). ' : 'A Rare item takes 3 prefixes and 3 suffixes. ') + 'Life, defenses and damage are usually <b class="cor-prefixo">prefixes</b>; resistances, attributes and attack and cast speed are usually <b class="cor-sufixo">suffixes</b>.')}</p>`
      : '';
    const extras = item.extras.length
      ? `<hr><div class="linha-titulo">${L('Fora dos afixos (implícitos, runas, encantamentos)', 'Outside the affixes (implicits, runes, enchantments)')}</div>
         ${item.extras.map(m => `<div class="linha"><span class="mod extra">${m.linhas.map(esc).join('<br>')}</span></div>`).join('')}`
      : '';

    const avisos = [];
    if (item.limite && item.mods.some(m => !m.certo)) {
      avisos.push(L('O tipo de cada mod foi estimado pelo texto. Para a informação exata, copie o item com Ctrl+Alt+C.', 'The type of each mod was estimated from the text. For exact information, copy the item with Ctrl+Alt+C.'));
    }
    if (item.incertos) {
      avisos.push(L(`${item.incertos === 1 ? '1 mod não pôde ser classificado' : `${item.incertos} mods não puderam ser classificados`} com certeza, então a conta de espaços livres por lado é um máximo.`, `${item.incertos} ${item.incertos === 1 ? 'mod' : 'mods'} could not be classified with certainty, so the count of open slots per side is a maximum.`));
    }
    if (item.mods.some(m => m.tier)) {
      avisos.push(L('Sobre o tier: quanto menor o número, mais forte o mod. T1 é o melhor.', 'About tiers: the lower the number, the stronger the mod. T1 is the best.'));
    }
    if (item.catalisador && !item.detalhado && item.mods.some(m => m.tier)) {
      avisos.push(L(`O item tem ${item.catalisador.valor}% de qualidade de catalisador (${item.catalisador.tipo}), que aumenta os valores de alguns mods. No Ctrl+C simples o tier é deduzido do valor, então pode aparecer melhor do que é. Copie com Ctrl+Alt+C para o tier exato.`, `The item has ${item.catalisador.valor}% catalyst quality (${item.catalisador.tipo}), which increases the values of some mods. With plain Ctrl+C the tier is inferred from the value, so it can look better than it is. Copy with Ctrl+Alt+C for the exact tier.`));
    }
    if (item.excesso) {
      avisos.push(L('A contagem passou do limite da raridade. O item deve ter um mod híbrido, que ocupa duas linhas mas conta como um.', 'The count went over the rarity limit. The item probably has a hybrid mod, which takes two lines but counts as one.'));
    }

    const sugestoes = LeitorItem.sugerir(item).map(s => {
      const r = s.receita && RECEITAS.find(x => x.id === s.receita);
      const link = r ? `<a href="#/receita/${r.id}">${L(`Ver a receita: ${esc(r.titulo)}`, `See the recipe: ${esc(r.titulo)}`)}</a>` : '';
      return `<li><b>${rico(s.titulo)}</b><br>${rico(s.texto)} ${link}</li>`;
    }).join('');

    saida.innerHTML = `
      <h2 class="titulo-item r-${item.raridade}">${esc(item.nome)}</h2>
      <dl class="ficha">
        <div><dt>${L('Raridade', 'Rarity')}</dt><dd>${RARIDADE[item.raridade]}</dd></div>
        <div><dt>Item level</dt><dd>${item.ilvl}</dd></div>
        ${item.limite ? `<div><dt>${L('Prefixos', 'Prefixes')}</dt><dd>${L(`${item.prefixos} de ${item.limite}`, `${item.prefixos} of ${item.limite}`)}</dd></div>
        <div><dt>${L('Sufixos', 'Suffixes')}</dt><dd>${L(`${item.sufixos} de ${item.limite}`, `${item.sufixos} of ${item.limite}`)}</dd></div>` : ''}
      </dl>
      <div class="item-com-arte">${(item.raridade === 'unico' ? imagemUnico(item.nome) : imagemBase(item.base)).replace('class="arte-base"', 'class="arte-base grande"')}
      <div class="item-exemplo lido">${afixos || `<div class="linha"><span class="mod vazio">${L('Sem afixos', 'No affixes')}</span></div>`}${extras}</div></div>
      ${item.possiveis ? listaPossiveis('prefixo', item.possiveis.prefixo, item.livresPrefixo) + listaPossiveis('sufixo', item.possiveis.sufixo, item.livresSufixo) : ''}
      ${avisos.map(a => `<div class="aviso"><p>${esc(a)}</p></div>`).join('')}
      <h2>${L('Por onde seguir', 'Where to go next')}</h2>
      <ol class="lista-simples sugestoes">${sugestoes}</ol>
      ${atalhos(item)}
      <p class="item-acoes"><button class="botao secundario" data-salvar-item>${L('Salvar este item', 'Save this item')}</button></p>
      ${blocoOpcoes(item)}`;
  }

  // Os dois atalhos depois da análise, lado a lado: planejar o item e ver por quanto vendem peças parecidas.
  function atalhos(item) {
    const planejavel = item.base && item.limite !== undefined && item.raridade !== 'unico' && !item.corrompido && !/^(Charms|Life Flasks|Mana Flasks)$/.test(item.classeTexto || '');
    const pronta = item.raridade === 'unico' || item.raridade === 'normal' || !item.mods.length ? null
      : linkTrade(item, item.mods.filter(m => !m.marca).map(m => ({ linhas: m.linhas, fator: 0.8, tipo: m.fraturado ? 'f' : m.dessacrado ? 'd' : m.criado ? 'c' : '' })));
    if (!planejavel && !pronta) return '';
    return `<div class="atalhos">
      ${planejavel ? `<div class="chamada"><div><strong>${L('Sabe quais mods quer neste item?', 'Know which mods you want on this item?')}</strong>
        <span>${L('O planejador monta os passos, o custo e o que fazer se der errado.', 'The planner lays out the steps, the cost and what to do if it goes wrong.')}</span></div>
        <a class="botao" href="#/planejar" data-planejar="colado">${L('Planejar este item', 'Plan this item')} →</a></div>` : ''}
      ${pronta ? `<div class="chamada discreta"><div><strong>${L('Quanto vale uma peça parecida?', 'What is a similar piece worth?')}</strong>
        <span>${L(`A busca oficial de trade abre com ${pronta.dentro} ${pronta.dentro === 1 ? 'mod' : 'mods'} deste item${pronta.fora ? ` (${pronta.fora} de fora)` : ''}, a partir de 80% dos seus valores, da mais barata para a mais cara. Se vier vazia, baixe os mínimos lá.`, `The official trade search opens with ${pronta.dentro} ${pronta.dentro === 1 ? 'mod' : 'mods'} from this item${pronta.fora ? ` (${pronta.fora} left out)` : ''}, from 80% of your values, cheapest first. If it comes back empty, lower the minimums there.`)}</span></div>
        <a class="botao secundario" href="${esc(pronta.url)}" target="_blank" rel="noopener">${L('Buscar no trade', 'Search on trade')} ↗</a></div>` : ''}
    </div>`;
  }

  app.addEventListener('click', e => {
    const acao = e.target.closest('[data-item]');
    if (acao) {
      const caixa = document.getElementById('item-texto');
      if (acao.dataset.item === 'exemplo') caixa.value = LeitorItem.EXEMPLO;
      if (acao.dataset.item === 'limpar') caixa.value = '';
      analisarItem();
      // O resultado nasce abaixo da caixa de texto: leva a pessoa até ele.
      const saida = document.getElementById('item-resultado');
      if (acao.dataset.item !== 'limpar' && saida && saida.firstElementChild) saida.scrollIntoView({ block: 'start' });
    }
  });

  app.addEventListener('click', e => {
    const salvar = e.target.closest('[data-salvar-item]');
    if (!salvar) return;
    const item = LeitorItem.ler(estado.textoItem);
    const nome = item.nome && item.base && item.nome !== item.base ? `${item.nome} (${item.base})` : item.nome || item.base || L('Item', 'Item');
    const ok = UI.salvos && UI.salvos.salvar('item', nome, estado.textoItem);
    salvar.outerHTML = ok ? `<a class="botao secundario" href="#/salvos">${L('Salvo. Ver os salvos', 'Saved. See saved')} →</a>` : `<span class="pergunta-ajuda">${UI.salvos && UI.salvos.cheio() ? L('A lista de salvos está cheia. Apague algo na tela Salvos.', 'The saved list is full. Delete something on the Saved screen.') : L('O navegador não deixou gravar.', 'The browser did not allow saving.')}</span>`;
  });

  // Analisa assim que o texto é colado ou editado.
  app.addEventListener('input', e => {
    if (e.target.id === 'item-texto') analisarItem();
  });

  UI.telas.item = telaItem;
})();
