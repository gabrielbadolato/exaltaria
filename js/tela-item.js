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
        return `<tr><td>${moeda(e.nome)}</td><td>${esc(e.texto).replace(/\n/g, '<br>')}${e.lado && /Alloy$/.test(e.nome) ? `<br><small class="nota">${e.lado === 'prefixo' ? L('prefixo', 'prefix') : L('sufixo', 'suffix')}${e.nivelPersonagem ? L(`, exige personagem de nível ${e.nivelPersonagem}`, `, requires character level ${e.nivelPersonagem}`) : ''} ${L('(tabela do poe2db)', '(poe2db table)')}</small>` : ''}${e.repetido ? `<br><small class="nota">${L('O item já tem um mod desse tipo. Segundo guias e relatos de jogadores, o jogo recusa a essence nesse caso, com a mensagem "This item already has a mod of this type".', 'The item already has a mod of this type. According to guides and player reports, the game refuses the essence in that case, with the message "This item already has a mod of this type".')}</small>` : ''}</td>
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
    // Efeito e receita da notável que o amuleto já tem, pela lista do poe2db.
    const instilada = o => {
      if (!o.instilada || typeof INSTILAR === 'undefined') return '';
      const achadas = UI.instilar.receitas().filter(r => r.nome === o.instilada);
      if (!achadas.length) return `<p class="pergunta-ajuda">${L('Essa notável não está na lista do poe2db que o site usa.', 'That notable is not in the poe2db list the site uses.')}</p>`;
      return achadas.map(r => `<p><b>${L('Efeito:', 'Effect:')}</b> ${r.efeito.map(esc).join('; ')}<br><b>${L('Emoções da receita, na ordem:', 'Recipe emotions, in order:')}</b> ${r.emocoes.map((e, i) => `${i + 1}. ${moeda(e)}`).join(' ')}</p>`).join('') +
        (achadas.length > 1 ? `<p class="pergunta-ajuda">${L('Há mais de uma notável com esse nome; o efeito diz qual é a do seu amuleto.', 'More than one notable has this name; the effect tells which one is on your amulet.')}</p>` : '');
    };
    const forjados = o => {
      if (!o.bloodforged || !o.bloodforged.length) return '';
      const comAtributo = o.bloodforged.some(m => m.atributos);
      const comVial = new Set(o.bloodforged.map(m => m.vials)).size > 1;
      const nomeVial = t => t ? t.split(',').map(v => v.replace('Bloodvial of ', '')).join(L(' ou ', ' or ')) : '?';
      const nomeAtributo = t => t.split(',').map(a => a.split('_').map(x => ({ str: 'Str', dex: 'Dex', int: 'Int' })[x]).join('/')).join(', ');
      return `<table class="tiers"><thead><tr><th>${L('Mod Bloodforged possível', 'Possible Bloodforged mod')}</th>${comAtributo ? `<th>${L('Bases', 'Bases')}</th>` : ''}${comVial ? '<th>Bloodvial</th>' : ''}</tr></thead><tbody>${
        o.bloodforged.map(m => `<tr><td>${esc(m.texto).replace(/\n/g, '<br>')}</td>${comAtributo ? `<td>${m.atributos ? esc(nomeAtributo(m.atributos)) : L('todas', 'all')}</td>` : ''}${comVial ? `<td>${esc(nomeVial(m.vials))}</td>` : ''}</tr>`).join('')}</tbody></table>
        <p class="pergunta-ajuda">${L('O jogo não divulga a chance de cada um.', 'The game does not publish the chance of each one.')}${comAtributo ? L(' "Bases" diz em quais bases, pelo atributo exigido, o mod pode sair.', ' "Bases" says on which bases, by required attribute, the mod can come up.') : ''}</p>`;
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
    // Texto longo: as primeiras frases ficam à vista e o resto vai para "Ler mais".
    const textoDe = texto => {
      if (texto.length <= 340) return `<p>${rico(texto)}</p>`;
      const frases = texto.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú"“(])/);
      let n = 0, tam = 0;
      while (n < frases.length && tam < 180) tam += frases[n++].length + 1;
      if (n >= frases.length) return `<p>${rico(texto)}</p>`;
      return `<p>${rico(frases.slice(0, n).join(' '))}</p>
        <details class="ler-mais"><summary>${L('Ler mais', 'Read more')}</summary><p>${rico(frases.slice(n).join(' '))}</p></details>`;
    };
    const cartao = o => {
      const r = o.receita && RECEITAS.find(x => x.id === o.receita);
      const [classe, rotulo] = RISCO[o.risco];
      return `<div class="opcao-item">
        <h4>${esc(o.titulo)} <span class="risco ${classe}">${rotulo}</span></h4>
        ${textoDe(o.texto)}${custo(o)}${extras(o)}${catalisadores(o)}${essences(o)}${augments(o)}${forjados(o)}${dessacrados(o)}${corrupcao(o)}
        ${instilada(o)}
        ${o.tela === 'instilar' ? `<p class="link-receita"><a href="#/instilar">${L('Abrir a tela Instilar', 'Open the Instill screen')}</a></p>` : ''}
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
    // A receita da notável já instilada vem da lista da tela Instilar, baixada só quando o item tem uma.
    if (item.instilada) precisa('instilar');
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
          ${nota ? `<details class="nota-tier"><summary>${L('sobre o tier', 'about the tier')}</summary><small class="nota">${nota}</small></details>` : ''}</span>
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
      ? `<hr><div class="linha-titulo">${L('Fora dos afixos (implícitos, runas, encantamentos, notável instilada)', 'Outside the affixes (implicits, runes, enchantments, instilled notable)')}</div>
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

    // A primeira sugestão do leitor é o próximo passo; as outras são alternativas e observações.
    const sugestoes = LeitorItem.sugerir(item).map(s => {
      const r = s.receita && RECEITAS.find(x => x.id === s.receita);
      const link = r ? `<a href="#/receita/${r.id}">${L(`Ver a receita: ${esc(r.titulo)}`, `See the recipe: ${esc(r.titulo)}`)}</a>` : '';
      return `<b>${rico(s.titulo)}</b><br>${rico(s.texto)} ${link}`;
    });
    const proximo = sugestoes.length ? `<div class="proximo-passo"><small>${L('Próximo passo', 'Next step')}</small><p>${sugestoes[0]}</p></div>` : '';
    const outras = sugestoes.length > 1 ? `<details class="possiveis outros-caminhos"><summary>${L(`Outros caminhos (${sugestoes.length - 1})`, `Other paths (${sugestoes.length - 1})`)}</summary>
      <ul class="lista-simples sugestoes">${sugestoes.slice(1).map(x => `<li>${x}</li>`).join('')}</ul></details>` : '';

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
      ${proximo}${outras}
      ${atalhos(item)}
      <p class="item-acoes"><button class="botao secundario" data-salvar-item>${L('Salvar este item', 'Save this item')}</button></p>
      ${blocoOpcoes(item)}
      ${blocoEstimativa(item)}`;
  }

  // O atalho depois da análise: planejar o item. A estimativa de preço fica recolhida no fim da tela.
  function atalhos(item) {
    const planejavel = item.base && item.limite !== undefined && item.raridade !== 'unico' && !item.corrompido && !/^(Charms|Life Flasks|Mana Flasks)$/.test(item.classeTexto || '');
    if (!planejavel) return '';
    return `<div class="atalhos">
      ${planejavel ? `<div class="chamada"><div><strong>${L('Sabe quais mods quer neste item?', 'Know which mods you want on this item?')}</strong>
        <span>${L('O planejador monta os passos, o custo e o que fazer se der errado.', 'The planner lays out the steps, the cost and what to do if it goes wrong.')}</span></div>
        <a class="botao" href="#/planejar" data-planejar="colado">${L('Planejar este item', 'Plan this item')} →</a></div>` : ''}
    </div>`;
  }

  /*
   * Estimativa de preço assistida. O site não lê o trade oficial (ele bloqueia acesso automático):
   * a pessoa escolhe os mods que dão valor, abre a busca, digita os preços que viu e o site faz a conta.
   * O que foi digitado vale enquanto o item colado for o mesmo; nada é guardado.
   */
  const est = { texto: null, fora: new Set(), fator: 0.8, barato: '', teto: '', moeda: 'Exalted Orb', n: '' };
  const MOEDAS_DE_PRECO = ['Exalted Orb', 'Divine Orb', 'Chaos Orb'];
  const modsDaBusca = item => item.mods.filter(m => !m.marca);
  function buscaDaEstimativa(item) {
    const mods = modsDaBusca(item).filter((m, i) => !est.fora.has(i));
    return linkTrade(item, mods.map(m => ({ linhas: m.linhas, fator: est.fator, tipo: m.fraturado ? 'f' : m.dessacrado ? 'd' : m.criado ? 'c' : '' })));
  }
  function linhaDaBusca(item) {
    const b = buscaDaEstimativa(item);
    if (!b) return `<span class="pergunta-ajuda">${L('Marque pelo menos um mod que a busca de trade reconheça.', 'Check at least one mod the trade search recognizes.')}</span>`;
    return `<a class="botao secundario" href="${esc(b.url)}" target="_blank" rel="noopener">${L('Buscar no trade', 'Search on trade')} ↗</a>
      <span class="pergunta-ajuda">${L(`${b.dentro} ${b.dentro === 1 ? 'linha de mod' : 'linhas de mod'} na busca${b.fora ? `; ${b.fora} sem equivalente na busca ${b.fora === 1 ? 'ficou' : 'ficaram'} de fora` : ''}. Da mais barata para a mais cara.`,
        `${b.dentro} mod ${b.dentro === 1 ? 'line' : 'lines'} in the search${b.fora ? `; ${b.fora} with no match in the search ${b.fora === 1 ? 'was' : 'were'} left out` : ''}. Cheapest first.`)}</span>`;
  }
  function saidaDaEstimativa() {
    const r = LeitorItem.contaDePreco(est, precoDe);
    if (!r) return '';
    const div = precoDe('Divine Orb');
    const v = x => emEx(x) + (div && x >= div ? L(` (cerca de ${numero(x / div, 1)} Divine)`, ` (about ${numero(x / div, 1)} Divine)`) : '');
    const linhas = [r.umSo || r.baixo === r.alto
      ? L(`Preço anunciado: <b>${v(r.baixo)}</b>.`, `Listed price: <b>${v(r.baixo)}</b>.`)
      : L(`Peças parecidas estão anunciadas entre <b>${v(r.baixo)}</b> e <b>${v(r.alto)}</b>.`, `Similar pieces are listed between <b>${v(r.baixo)}</b> and <b>${v(r.alto)}</b>.`)];
    if (r.umSo) linhas.push(L('Com um preço só, a estimativa é fraca: o primeiro da lista às vezes é um anúncio que o vendedor não honra. Preencha também o décimo.', 'With a single price the estimate is weak: the first listing is sometimes one the seller does not honour. Fill in the tenth as well.'));
    if (r.larga) linhas.push(L('O décimo custa mais de três vezes o mais barato. Ou os primeiros anúncios não são para valer, ou a busca mistura peças muito diferentes: aperte a busca (suba o mínimo dos valores) e compare.', 'The tenth costs more than three times the cheapest. Either the first listings are not real, or the search mixes very different pieces: tighten the search (raise the minimum values) and compare.'));
    if (r.poucos) linhas.push(L('Com menos de 10 resultados, a faixa diz pouco. Afrouxe a busca (desmarque o mod menos importante ou baixe o mínimo) para ver o que o mercado paga por algo próximo.', 'With fewer than 10 results the range says little. Loosen the search (uncheck the least important mod or lower the minimum) to see what the market pays for something close.'));
    linhas.push(L('Isto é preço anunciado, não preço de venda. Quem quer vender rápido costuma anunciar perto do mais barato que pareça para valer.', 'This is the listed price, not the sale price. People who want a quick sale usually list close to the cheapest listing that looks real.'));
    return linhas.map(l => `<p>${l}</p>`).join('');
  }
  function blocoEstimativa(item) {
    if (item.raridade === 'unico' || item.raridade === 'normal' || !item.mods.length || !haPrecos() || typeof TRADE === 'undefined') return '';
    if (est.texto !== estado.textoItem) Object.assign(est, { texto: estado.textoItem, fora: new Set(), fator: 0.8, barato: '', teto: '', n: '' });
    if (!linkTrade(item, modsDaBusca(item).map(m => ({ linhas: m.linhas })))) return '';
    const fatores = [[1, L('iguais ou melhores que os deste item', "equal to or better than this item's")], [0.9, L('a partir de 90% dos deste item', "from 90% of this item's")], [0.8, L('a partir de 80% dos deste item', "from 80% of this item's")], [0.7, L('a partir de 70% dos deste item', "from 70% of this item's")], [0, L('qualquer valor', 'any value')]];
    const aberta = est.barato || est.teto || est.fora.size;
    return `<details class="grupo-opcoes estimativa" id="estimativa"${aberta ? ' open' : ''}>
      <summary><span>${L('Quanto vale este item?', 'What is this item worth?')}</span> <small>${L('estimativa pelo trade', 'estimate from trade')}</small></summary>
      <div class="opcao-item"><p>${L('Marque os mods que dão valor à peça, abra a busca de trade e digite os preços que aparecerem. A conversão usa as cotações do dia do poe.ninja.', 'Tick the mods that give the piece its value, open the trade search and type in the prices that show up. The conversion uses today\'s poe.ninja rates.')}</p>
      <p class="pergunta-ajuda">${L('1. Mods que entram na busca. Desmarque os que não importam: com menos mods, aparecem mais peças.', '1. Mods that go into the search. Uncheck the ones that do not matter: with fewer mods, more pieces show up.')}</p>
      <div class="lista-mods">${modsDaBusca(item).map((m, i) => `<label class="mod-opcao"><input type="checkbox" data-est-mod="${i}"${est.fora.has(i) ? '' : ' checked'}><span>${esc(m.linhas.join(' / '))}${m.tier ? ` <small>T${esc(String(m.tier))}</small>` : ''}</span></label>`).join('')}</div>
      <div class="filtros"><label>${L('2. Valores dos mods', '2. Mod values')}<select data-est="fator">${fatores.map(([f, r]) => `<option value="${f}"${f === est.fator ? ' selected' : ''}>${r}</option>`).join('')}</select></label></div>
      <p id="est-busca">${linhaDaBusca(item)}</p>
      <p class="pergunta-ajuda">${L('3. O que apareceu na busca. Use a moeda em que a maioria dos anúncios está.', '3. What the search showed. Use the currency most listings are in.')}</p>
      <div class="filtros">
        <label>${L('Preço do mais barato', 'Price of the cheapest')}<input type="number" min="0" step="any" inputmode="decimal" data-est="barato" value="${esc(est.barato)}"></label>
        <label>${L('Preço do décimo (ou do último, se vierem menos)', 'Price of the tenth (or the last, if fewer came up)')}<input type="number" min="0" step="any" inputmode="decimal" data-est="teto" value="${esc(est.teto)}"></label>
        <label>${L('Moeda', 'Currency')}<select data-est="moeda">${MOEDAS_DE_PRECO.map(n => `<option${n === est.moeda ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>${L('Quantos resultados (opcional)', 'How many results (optional)')}<input type="number" min="0" step="1" inputmode="numeric" data-est="n" value="${esc(est.n)}"></label>
      </div>
      <div id="est-saida" aria-live="polite">${saidaDaEstimativa()}</div>
    </div></details>`;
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
    const nome = item.nome && item.base && !item.nome.includes(item.base) ? `${item.nome} (${item.base})` : item.nome || item.base || L('Item', 'Item');
    const ok = UI.salvos && UI.salvos.salvar('item', nome, estado.textoItem);
    salvar.outerHTML = ok ? `<a class="botao secundario" href="#/salvos">${L('Salvo. Ver os salvos', 'Saved. See saved')} →</a>` : `<span class="pergunta-ajuda">${UI.salvos && UI.salvos.cheio() ? L('A lista de salvos está cheia. Apague algo na tela Salvos.', 'The saved list is full. Delete something on the Saved screen.') : L('O navegador não deixou gravar.', 'The browser did not allow saving.')}</span>`;
  });

  // Analisa assim que o texto é colado ou editado.
  app.addEventListener('input', e => {
    if (e.target.id === 'item-texto') return analisarItem();
    const campo = e.target.dataset && e.target.dataset.est;
    if (campo === 'barato' || campo === 'teto' || campo === 'n') {
      est[campo] = e.target.value;
      document.getElementById('est-saida').innerHTML = saidaDaEstimativa();
    }
  });
  app.addEventListener('change', e => {
    const d = e.target.dataset || {};
    if (d.estMod === undefined && d.est !== 'fator' && d.est !== 'moeda') return;
    if (d.estMod !== undefined) { const i = Number(d.estMod); if (e.target.checked) est.fora.delete(i); else est.fora.add(i); }
    if (d.est === 'fator') est.fator = Number(e.target.value);
    if (d.est === 'moeda') est.moeda = e.target.value;
    if (d.est === 'moeda') { document.getElementById('est-saida').innerHTML = saidaDaEstimativa(); return; }
    // A busca mudou: os preços digitados eram de outra busca.
    const item = LeitorItem.ler(estado.textoItem);
    document.getElementById('est-busca').innerHTML = linhaDaBusca(item);
  });

  UI.telas.item = telaItem;
})();
