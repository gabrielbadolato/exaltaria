(function () {
  'use strict';

  const app = document.getElementById('app');
  const dica = document.getElementById('dica');
  const CHAVE_PROGRESSO = 'exaltaria:progresso';

  // Respostas do assistente; vivem só enquanto a página está aberta.
  const escolha = { item: null, objetivo: null, orcamento: null };

  /* ---------- utilidades ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // Converte {{id}} e {{id|texto}} em termos clicáveis do glossário.
  // Ícone de moeda copiado do poe.ninja para img/moedas. Se o arquivo não existir, some.
  function icone(nome) {
    const arquivo = nome.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `<img class="icone" src="img/moedas/${arquivo}.webp" alt="" loading="lazy" onerror="this.remove()">`;
  }

  // Nome de moeda com ícone e ficha ao passar o mouse.
  function moeda(nome, rotulo) {
    return `<span class="moeda" tabindex="0" role="button" data-moeda="${esc(nome)}">${icone(nome)}${rotulo || esc(nome)}</span>`;
  }

  // Encontra nomes de moedas em um texto já escapado. Nomes longos primeiro,
  // para "Greater Exalted Orb" não virar "Exalted Orb".
  let padraoMoedas = null;
  const nomePorEscapado = {};
  function ligarMoedas(html) {
    if (typeof MOEDAS === 'undefined') return html;
    if (!padraoMoedas) {
      const nomes = Object.keys(MOEDAS).sort((a, b) => b.length - a.length);
      nomes.forEach(n => { nomePorEscapado[esc(n)] = n; });
      const alternativas = nomes.map(n => esc(n).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
      padraoMoedas = new RegExp(`\\b(${alternativas})(s?)\\b`, 'g');
    }
    return html.replace(padraoMoedas, (tudo, nome) => moeda(nomePorEscapado[nome], tudo));
  }

  function rico(texto) {
    const html = esc(texto).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
    return html.split(/(\{\{[^}]+\}\})/).map((parte, i) => {
      if (i % 2 === 0) return ligarMoedas(parte);
      const [id, rotulo] = parte.slice(2, -2).split('|');
      const termo = GLOSSARIO[id];
      if (!termo) return rotulo || id;
      return `<span class="termo" tabindex="0" role="button" data-termo="${id}">${termo.icone ? icone(termo.icone) : ''}${rotulo || id}</span>`;
    }).join('');
  }

  function lerProgresso() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_PROGRESSO)) || {};
    } catch (e) {
      return {};
    }
  }

  function salvarProgresso(p) {
    try {
      localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(p));
    } catch (e) { /* sem armazenamento: o checklist só não persiste */ }
  }

  // Datas dos arquivos gerados vêm como aaaa-mm-dd.
  const dataCurta = iso => LINGUA === 'en' ? iso : iso.split('-').reverse().join('/');

  const nomeItem = id => ITENS.find(i => i.id === id).nome;
  const nomeOrcamento = id => ORCAMENTOS.find(o => o.id === id).nome;

  function etiquetas(r, extra) {
    return `<div class="etiquetas">
      ${extra || ''}
      <span class="etiqueta metodo">${esc(r.metodo)}</span>
      <span class="etiqueta">${esc(r.dificuldade)}</span>
      <span class="etiqueta">${L(`${r.passos.length} passos`, `${r.passos.length} steps`)}</span>
      ${r.fase === 'campanha' ? `<span class="etiqueta">${L('Campanha (item level até 64)', 'Campaign (item level up to 64)')}</span>` : ''}
      ${custoReceita(r) === null ? '' : `<span class="etiqueta custo-hoje">${L(`cerca de ${emEx(custoReceita(r))} por tentativa`, `about ${emEx(custoReceita(r))} per attempt`)}</span>`}
    </div>`;
  }

  function cartaoReceita(r, extra) {
    return `<a class="receita-item com-figura" href="#/receita/${r.id}">
      ${figura(r)}<div class="opcao-texto"><h3>${esc(r.titulo)}</h3>
      <p>${esc(r.resumo)}</p>
      ${etiquetas(r, extra)}</div>
    </a>`;
  }

  /* ---------- assistente ---------- */

  // Custo de uma tentativa pelos preços do dia (null enquanto os preços não chegam ou se falta algum).
  function custoReceita(r) {
    return r.moedas && typeof PRECOS !== 'undefined' ? somar(r.moedas) : null;
  }
  // Faixa de orçamento de um custo: até 12 ex é baixo, até um Divine Orb é médio, acima disso é alto.
  const FAIXAS = ['baixo', 'medio', 'alto'];
  const faixaDoCusto = t => t <= 12 ? 0 : t <= PRECOS.exaltedPorDivine ? 1 : 2;
  // A receita cabe no orçamento se foi escrita para ele e se o custo de hoje não passa da faixa escolhida.
  function cabeNoOrcamento(r) {
    if (!r.orcamentos.includes(escolha.orcamento)) return false;
    const custo = custoReceita(r);
    return custo === null || faixaDoCusto(custo) <= FAIXAS.indexOf(escolha.orcamento);
  }

  function buscarReceitas() {
    const candidatas = RECEITAS.filter(r =>
      r.itens.includes(escolha.item) && r.objetivos.includes(escolha.objetivo));
    // Receita de campanha perde o desempate: o site não sabe em que fase a pessoa está.
    const nota = r =>
      (cabeNoOrcamento(r) ? 2 : 0) +
      (r.objetivos[0] === escolha.objetivo ? 1 : 0) -
      (r.fase === 'campanha' ? 1.5 : 0);
    return candidatas.sort((a, b) => nota(b) - nota(a));
  }

  function telaAssistente() {
    const etapa = !escolha.item ? 0 : !escolha.objetivo ? 1 : !escolha.orcamento ? 2 : 3;

    const trilha = `<ol class="passos-assistente" aria-label="${L(`Etapa ${Math.min(etapa + 1, 3)} de 3`, `Step ${Math.min(etapa + 1, 3)} of 3`)}">
      ${[0, 1, 2].map(i => `<li class="${i < etapa ? 'feito' : ''}"></li>`).join('')}
    </ol>`;

    const escolhas = [];
    if (escolha.item) escolhas.push(['item', nomeItem(escolha.item)]);
    if (escolha.objetivo) escolhas.push(['objetivo', OBJETIVOS[escolha.objetivo].nome]);
    if (escolha.orcamento) escolhas.push(['orcamento', L('Orçamento ' + nomeOrcamento(escolha.orcamento).toLowerCase(), nomeOrcamento(escolha.orcamento) + ' budget')]);
    const resumo = escolhas.length
      ? `<div class="escolhas">${escolhas.map(([campo, texto]) =>
          `<button class="escolha" data-voltar="${campo}" title="${L('Trocar esta resposta', 'Change this answer')}">${esc(texto)} ✕</button>`).join('')}</div>`
      : '';

    let corpo;
    if (etapa === 0) {
      corpo = pergunta(L('Qual item você quer craftar?', 'Which item do you want to craft?'),
        L('Escolha a peça. Na dúvida, comece por uma armadura: é onde errar custa menos.', 'Pick the piece. If in doubt, start with a piece of armour: that is where mistakes cost the least.'),
        ITENS.map(i => opcao('item', i.id, i.nome, i.desc, i)));
    } else if (etapa === 1) {
      corpo = pergunta(L('O que você quer nesse item?', 'What do you want on this item?'), L('Escolha o objetivo principal.', 'Pick the main goal.'),
        OBJETIVOS_POR_ITEM[escolha.item].map(id => opcao('objetivo', id, OBJETIVOS[id].nome, OBJETIVOS[id].desc, OBJETIVOS[id])));
    } else if (etapa === 2) {
      corpo = pergunta(L('Quanto você pode gastar?', 'How much can you spend?'), L('Uma estimativa basta. Dá para trocar depois.', 'A rough estimate is enough. You can change it later.'),
        ORCAMENTOS.map(o => opcao('orcamento', o.id, o.nome, o.desc, o)));
    } else {
      corpo = resultado();
    }

    const intro = etapa === 0
      ? L(`<h1>Craft no Path of Exile 2, do primeiro orb ao item pronto</h1>
         <p class="subtitulo">Três jeitos de usar o site, conforme o que você já sabe.</p>
         <div class="opcoes caminhos">
           <a class="caminho com-figura" href="#/item">${figura({ arte: 'armours-helmets-basetypes-helmetintstr01.webp' })}<span class="opcao-texto"><strong>Tenho um item</strong><span>Cole o item copiado do jogo e veja o que ainda dá para fazer nele, com o custo de cada opção.</span></span></a>
           <a class="caminho com-figura" href="#/planejar">${figura({ icone: 'Omen of Sinistral Exaltation' })}<span class="opcao-texto"><strong>Sei os mods que quero</strong><span>Escolha a base, os mods e o tier. O planejador monta os passos e o custo.</span></span></a>
           <a class="caminho com-figura" href="#/fundamentos">${figura({ icone: 'Orb of Transmutation' })}<span class="opcao-texto"><strong>Nunca craftei</strong><span>Leia o básico em cinco minutos, ou responda as três perguntas abaixo.</span></span></a>
         </div>
         <h2>Não sabe por onde começar?</h2>
         <p class="subtitulo">Responda três perguntas e receba uma receita passo a passo, com a explicação de cada etapa.</p>`,
        `<h1>Crafting in Path of Exile 2, from your first orb to a finished item</h1>
         <p class="subtitulo">Three ways to use the site, depending on what you already know.</p>
         <div class="opcoes caminhos">
           <a class="caminho com-figura" href="#/item">${figura({ arte: 'armours-helmets-basetypes-helmetintstr01.webp' })}<span class="opcao-texto"><strong>I have an item</strong><span>Paste the item copied from the game and see what can still be done to it, with the cost of each option.</span></span></a>
           <a class="caminho com-figura" href="#/planejar">${figura({ icone: 'Omen of Sinistral Exaltation' })}<span class="opcao-texto"><strong>I know the mods I want</strong><span>Pick the base, the mods and the tier. The planner lays out the steps and the cost.</span></span></a>
           <a class="caminho com-figura" href="#/fundamentos">${figura({ icone: 'Orb of Transmutation' })}<span class="opcao-texto"><strong>I have never crafted</strong><span>Read the basics in five minutes, or answer the three questions below.</span></span></a>
         </div>
         <h2>Not sure where to start?</h2>
         <p class="subtitulo">Answer three questions and get a step-by-step recipe, with an explanation of each step.</p>`)
      : '';

    app.innerHTML = intro + trilha + resumo + corpo;
  }

  function pergunta(titulo, ajuda, opcoes) {
    return `<h2 class="pergunta">${esc(titulo)}</h2>
      <p class="pergunta-ajuda">${esc(ajuda)}</p>
      <div class="opcoes">${opcoes.join('')}</div>`;
  }

  // Figura de um cartão de escolha: arte de uma base (arquivo em img/bases) ou ícone de moeda.
  function figura(o) {
    if (o.arte) return `<img class="figura" src="img/bases/${o.arte}" alt="" loading="lazy" onerror="this.remove()">`;
    return o.icone ? icone(o.icone).replace('class="icone"', 'class="figura moeda-figura"') : '';
  }

  function opcao(campo, valor, nome, desc, dados) {
    return `<button class="opcao com-figura" data-campo="${campo}" data-valor="${valor}">
      ${figura(dados || {})}<span class="opcao-texto"><strong>${esc(nome)}</strong><span>${esc(desc)}</span></span>
    </button>`;
  }

  function resultado() {
    const receitas = buscarReceitas();
    if (!receitas.length) {
      return L(`<h2>Ainda não há receita para essa combinação</h2>
        <p>Veja <a href="#/receitas">todas as receitas</a> ou troque uma das respostas acima.</p>`,
        `<h2>There is no recipe for this combination yet</h2>
        <p>See <a href="#/receitas">all recipes</a> or change one of the answers above.</p>`);
    }
    precisa('precos');
    const cabeOrcamento = cabeNoOrcamento(receitas[0]);
    const custos = receitas.map(custoReceita).filter(c => c !== null);
    // Sem receita na faixa: ou todas custam menos que o orçamento (sobra dinheiro), ou todas custam mais.
    const sobra = custos.length === receitas.length && custos.every(c => faixaDoCusto(c) < FAIXAS.indexOf(escolha.orcamento));
    const aviso = cabeOrcamento ? '' : `<div class="aviso"><p>${sobra ? L(`
      Para este objetivo não há receita mais cara: as abaixo resolvem gastando menos que o seu orçamento.
      Para ir além, use o <a href="#/planejar">Planejar</a> e peça tiers mais altos dos mesmos mods.`, `
      There is no more expensive recipe for this goal: the ones below do the job for less than your budget.
      To go further, use <a href="#/planejar">Plan</a> and ask for higher tiers of the same mods.`) : L(`
      Nenhuma receita desta combinação cabe no orçamento ${esc(nomeOrcamento(escolha.orcamento).toLowerCase())} pelos preços de hoje.
      As receitas abaixo são as mais próximas; o custo de cada uma está no cartão.`, `
      No recipe in this combination fits a ${esc(nomeOrcamento(escolha.orcamento).toLowerCase())} budget at today's prices.
      The recipes below are the closest; each card shows its cost.`)}</p></div>`;
    const lista = receitas.map((r, i) =>
      cartaoReceita(r, i === 0 ? `<span class="etiqueta melhor">${L('Recomendada', 'Recommended')}</span>` : '')).join('');
    return `<h2>${receitas.length === 1 ? L('Sua receita', 'Your recipe') : L('Suas receitas', 'Your recipes')}</h2>
      ${aviso}
      <div class="lista-receitas">${lista}</div>
      <p style="margin-top:22px"><button class="botao secundario" data-voltar="item">${L('Começar de novo', 'Start over')}</button></p>`;
  }

  /* ---------- receita ---------- */

  function telaReceita(id) {
    const r = RECEITAS.find(x => x.id === id);
    if (!r) return telaNaoEncontrada();

    const feitos = lerProgresso()[id] || [];
    const total = r.passos.length;
    const qtd = feitos.filter(Boolean).length;

    const passos = r.passos.map((p, i) => {
      const feito = !!feitos[i];
      const bloco = (classe, rotulo, texto) =>
        texto ? `<p class="bloco ${classe}"><b>${rotulo}</b> ${rico(texto)}</p>` : '';
      return `<li class="passo ${feito ? 'feito' : ''}">
        <input class="passo-marca" type="checkbox" id="passo-${i}" data-passo="${i}" ${feito ? 'checked' : ''}>
        <label class="passo-titulo" for="passo-${i}">${i + 1}. ${esc(p.titulo)}</label>
        <p>${rico(p.texto)}</p>
        ${bloco('', L('Por quê:', 'Why:'), p.porque)}
        ${bloco('sucesso', L('Deu certo:', 'It worked:'), p.sucesso)}
        ${bloco('falha', L('Não deu:', 'It failed:'), p.falha)}
      </li>`;
    }).join('');

    app.innerHTML = `
      <a class="voltar" href="#/receitas">${L('← Todas as receitas', '← All recipes')}</a>
      <h1 class="titulo-receita">${figura(r)}<span>${esc(r.titulo)}</span></h1>
      <p class="subtitulo">${esc(r.resumo)}</p>
      ${etiquetas(r)}

      <dl class="ficha">
        <div><dt>${L('Serve para', 'Works for')}</dt><dd>${r.itens.map(nomeItem).map(esc).join('; ')}</dd></div>
        <div><dt>${L('Custo', 'Cost')}</dt><dd>${esc(r.custo)}</dd></div>
      </dl>

      ${r.alvo ? `<section class="alvo">
        <h2>${L('Resultado desejado', 'Desired outcome')}</h2>
        <dl>
          <div><dt>${L('Você quer chegar em', 'What you are aiming for')}</dt><dd>${rico(r.alvo.quer)}</dd></div>
          <div class="bom"><dt>${L('Já está bom quando', 'Good enough when')}</dt><dd>${rico(r.alvo.pronto)}</dd></div>
          ${r.alvo.desista ? `<div class="ruim"><dt>${L('Pare ou troque de base quando', 'Stop or switch bases when')}</dt><dd>${rico(r.alvo.desista)}</dd></div>` : ''}
        </dl>
        <p class="pergunta-ajuda">${L('Critérios de referência, tirados de guias e dos dados do jogo. Ainda não foram testados no jogo.', 'Rule-of-thumb criteria, taken from guides and game data. Not yet tested in the game.')}</p>
      </section>` : ''}

      <h2>${L('O que você precisa', 'What you need')}</h2>
      <ul class="materiais">${r.materiais.map(m => `<li>${rico(m)}</li>`).join('')}</ul>

      <h2>${L('Passo a passo', 'Step by step')}</h2>
      <div class="progresso">
        <span id="contagem">${L(`${qtd} de ${total} passos`, `${qtd} of ${total} steps`)}</span>
        <div class="barra"><i id="barra" style="width:${(qtd / total) * 100}%"></i></div>
        <button class="limpar" data-limpar="${r.id}">${L('Limpar', 'Clear')}</button>
      </div>
      <ol class="passos" data-receita="${r.id}">${passos}</ol>

      ${blocoTiers(r)}
      ${blocoCusto(r)}

      <h2>${L('Erros comuns', 'Common mistakes')}</h2>
      <ul class="lista-simples">${r.erros.map(e => `<li>${rico(e)}</li>`).join('')}</ul>

      <h2>${L('Depois disso', 'After this')}</h2>
      <p>${rico(r.proximo)}</p>`;
  }

  const numero = (n, casas) => n.toLocaleString(LINGUA === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const emExalted = n => n >= 10 ? numero(n, 0) : n >= 1 ? numero(n, 1) : numero(n, 2);

  // Tabelas de tiers tiradas dos dados do jogo, para os valores não desatualizarem.
  function blocoTiers(r) {
    if (!r.tiers) return '';
    precisa('dados', 'bases');
    if (typeof DADOS === 'undefined') return '';
    const tabelas = r.tiers.map(t => {
      const pool = DADOS.pools[(DADOS.classes[t.classe] || {})[t.base]];
      const ids = pool && (pool.p[t.familia] || pool.s[t.familia]);
      if (!ids) return '';
      const linhas = ids.map((id, i) => {
        const m = DADOS.mods[id];
        return `<tr><td>T${i + 1}</td><td>${esc(m[2].replace(/\n/g, ' / '))}</td><td>${m[1]}</td></tr>`;
      }).join('');
      return `<h3 class="titulo-tiers">${imagemBase(t.base)}<span>${esc(t.titulo)} <small>${esc(t.base)}</small></span></h3>
        <table class="tiers"><thead><tr><th>Tier</th><th>${L('Valor', 'Value')}</th><th>${L('Item level mínimo', 'Minimum item level')}</th></tr></thead><tbody>${linhas}</tbody></table>`;
    }).join('');
    return tabelas ? `<h2>${L('Tiers nos dados do jogo', 'Tiers in the game data')}</h2>
      <p class="pergunta-ajuda">${L(`O item level da base decide até que tier ela alcança. Dados de ${esc(dataCurta(DADOS.gerado))}.`, `The item level of the base decides how high a tier it can reach. Data from ${esc(dataCurta(DADOS.gerado))}.`)}</p>${tabelas}` : '';
  }

  function blocoCusto(r) {
    if (!r.moedas) return '';
    precisa('precos');
    if (typeof PRECOS === 'undefined') return '';
    return tabelaCusto(r.moedas, L('Custo estimado de uma tentativa', 'Estimated cost of one attempt'), !r.moedasOpcao) +
      (r.moedasOpcao ? tabelaCusto(r.moedasOpcao.moedas, r.moedasOpcao.titulo, true) : '');
  }

  function tabelaCusto(moedas, titulo, comNota) {
    let total = 0;
    let semPreco = false;
    const linhas = moedas.map(([nome, qtd]) => {
      const preco = PRECOS.itens[nome];
      if (preco === undefined) semPreco = true; else total += preco * qtd;
      return `<tr><td>${moeda(nome)}</td><td>${qtd}</td><td>${preco === undefined ? L('sem preço', 'no price') : emExalted(preco)}</td>
        <td>${preco === undefined ? '' : emExalted(preco * qtd)}</td></tr>`;
    }).join('');
    const emDivine = total >= PRECOS.exaltedPorDivine ? L(` (cerca de ${numero(total / PRECOS.exaltedPorDivine, 1)} Divine Orbs)`, ` (about ${numero(total / PRECOS.exaltedPorDivine, 1)} Divine Orbs)`) : '';
    return `<h2>${esc(titulo)}</h2>
      <table class="tiers"><thead><tr><th>${L('Moeda', 'Currency')}</th><th>${L('Qtd.', 'Qty')}</th><th>${L('Preço', 'Price')}</th><th>Subtotal</th></tr></thead>
        <tbody>${linhas}</tbody>
        <tfoot><tr><td colspan="3">${semPreco ? L('Total (sem os itens sem preço)', 'Total (excluding the items with no price)') : 'Total'}</td><td>${emExalted(total)} Exalted${emDivine}</td></tr></tfoot></table>
      ${!comNota ? '' : `<p class="pergunta-ajuda">${L(`Preços em Exalted Orbs, do poe.ninja em ${esc(dataCurta(PRECOS.gerado))}, liga ${esc(PRECOS.liga)}. As quantidades são uma estimativa para uma tentativa; a maioria dos crafts pede várias.`,
        `Prices in Exalted Orbs, from poe.ninja on ${esc(dataCurta(PRECOS.gerado))}, ${esc(PRECOS.liga)} league. The quantities are an estimate for one attempt; most crafts take several.`)}</p>`}`;
  }

  function marcarPasso(caixa) {
    const lista = caixa.closest('.passos');
    const id = lista.dataset.receita;
    const receita = RECEITAS.find(x => x.id === id);
    const progresso = lerProgresso();
    const feitos = progresso[id] || [];
    feitos[Number(caixa.dataset.passo)] = caixa.checked;
    progresso[id] = feitos;
    salvarProgresso(progresso);

    caixa.closest('.passo').classList.toggle('feito', caixa.checked);
    const qtd = feitos.filter(Boolean).length;
    document.getElementById('contagem').textContent = L(`${qtd} de ${receita.passos.length} passos`, `${qtd} of ${receita.passos.length} steps`);
    document.getElementById('barra').style.width = (qtd / receita.passos.length) * 100 + '%';
  }

  /* ---------- outras telas ---------- */

  app.addEventListener('click', e => {
    const filtro = e.target.closest('[data-filtro-receita]');
    if (filtro) { filtroReceitas = filtro.dataset.filtroReceita; telaReceitas(); }
  });
  // Campo "Procurar base": filtra as opções do seletor ao lado e escolhe a primeira que sobra.
  app.addEventListener('input', e => {
    const alvo = e.target.dataset.filtra && document.getElementById(e.target.dataset.filtra);
    if (!alvo) return;
    if (!alvo.todas) alvo.todas = Array.from(alvo.options, o => o.value);
    const termo = e.target.value.trim().toLowerCase();
    const achadas = alvo.todas.filter(n => n.toLowerCase().includes(termo));
    e.target.classList.toggle('sem-resultado', !achadas.length);
    if (!achadas.length) return;
    const antes = alvo.value;
    alvo.innerHTML = achadas.map(n => `<option${n === antes ? ' selected' : ''}>${esc(n)}</option>`).join('');
    if (alvo.value !== antes) alvo.dispatchEvent(new Event('change', { bubbles: true }));
  });
  app.addEventListener('input', e => {
    if (e.target.id !== 'glossario-filtro') return;
    const termo = e.target.value.trim().toLowerCase();
    let visiveis = 0;
    document.querySelectorAll('.glossario > div').forEach(d => {
      d.hidden = !!termo && !d.textContent.toLowerCase().includes(termo);
      if (!d.hidden) visiveis++;
    });
    document.getElementById('glossario-vazio').hidden = visiveis > 0;
  });

  // A mesma moeda ou termo aparece muitas vezes numa tela. Só a primeira ocorrência fica no
  // caminho do Tab; as outras continuam abrindo a ficha com o mouse ou o toque.
  let limpezaMarcada = false;
  new MutationObserver(() => {
    if (limpezaMarcada) return;
    limpezaMarcada = true;
    setTimeout(() => {
      limpezaMarcada = false;
      const vistos = new Set();
      app.querySelectorAll('.moeda[data-moeda], .termo[data-termo]').forEach(el => {
        const chave = el.dataset.moeda ? 'm:' + el.dataset.moeda : 't:' + el.dataset.termo;
        const repetido = vistos.has(chave);
        vistos.add(chave);
        if (el.tabIndex !== (repetido ? -1 : 0)) el.tabIndex = repetido ? -1 : 0;
      });
        }, 0);
  }).observe(app, { childList: true, subtree: true });

  let filtroReceitas = '';
  function telaReceitas() {
    precisa('precos');
    const lista = RECEITAS.filter(r => !filtroReceitas || r.itens.includes(filtroReceitas));
    app.innerHTML = `<h1>${L('Receitas', 'Recipes')}</h1>
      <p class="subtitulo">${L('Todas as receitas do catálogo, das mais simples às mais trabalhosas.', 'Every recipe in the catalog, from the simplest to the most laborious.')}</p>
      <div class="escolhas" role="group" aria-label="${L('Filtrar por tipo de item', 'Filter by item type')}">
        ${[{ id: '', nome: L('Todas', 'All') }].concat(ITENS).map(i => `<button type="button" class="escolha${filtroReceitas === i.id ? ' ativa' : ''}" data-filtro-receita="${i.id}" aria-pressed="${filtroReceitas === i.id}">${esc(i.nome)}</button>`).join('')}
      </div>
      <p class="pergunta-ajuda">${L(`${lista.length} de ${RECEITAS.length} receitas`, `${lista.length} of ${RECEITAS.length} recipes`)}</p>
      <div class="lista-receitas">${lista.map(r => cartaoReceita(r)).join('')}</div>`;
  }

  function telaNovidades() {
    app.innerHTML = `<h1>${L('Novidades', "What's new")}</h1>
      <p class="subtitulo">${L('O que mudou no site, do mais novo para o mais antigo.', 'What changed on the site, newest first.')}</p>
      <div class="novidades">${NOVIDADES.map(n => `<section class="novidade">
        <h2><span>${esc(n.titulo)}</span> <time datetime="${n.data}">${dataCurta(n.data)}</time></h2>
        <ul class="lista-simples">${n.mudancas.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
      </section>`).join('')}</div>
      <p class="pergunta-ajuda">${L('Os preços e os dados do jogo são atualizados todo dia e não entram nesta lista.', 'Prices and game data are refreshed every day and are not listed here.')}</p>`;
  }

  function telaGlossario() {
    const termos = Object.values(GLOSSARIO).sort((a, b) => a.nome.localeCompare(b.nome, LINGUA === 'en' ? 'en' : 'pt-BR'));
    app.innerHTML = `<h1>${L('Glossário', 'Glossary')}</h1>
      <p class="subtitulo">${L('Os termos que aparecem nas receitas. Nomes de moedas ficam em inglês, como no jogo.', 'The terms that show up in the recipes. Currency names are written as they appear in the game.')}</p>
      <p class="filtro-mods"><input id="glossario-filtro" type="search" placeholder="${L('Procurar um termo...', 'Search for a term...')}" aria-label="${L('Procurar no glossário', 'Search the glossary')}"></p>
      <p id="glossario-vazio" class="pergunta-ajuda" hidden>${L('Nenhum termo com esse texto.', 'No term matches that text.')}</p>
      <dl class="glossario">${termos.map(t =>
        `<div><dt>${t.icone ? icone(t.icone) : ''}${esc(t.nome)}</dt><dd>${esc(t.texto)}</dd></div>`).join('')}</dl>`;
  }

  function telaFundamentos() {
    app.innerHTML = L(`
      <h1>Comece aqui</h1>
      <p class="subtitulo">Cinco minutos de leitura que tornam todas as receitas fáceis de seguir.</p>

      <h2>1. Todo item é uma base com afixos</h2>
      <p>${rico('A {{base}} define o tipo do item e seus valores de defesa ou dano. Os {{afixo|afixos}} são as linhas de bônus sorteadas por cima dela. Craftar é controlar quais afixos o item tem.')}</p>

      <h2>2. Afixos são prefixos ou sufixos</h2>
      <p>${rico('Um item raro tem no máximo 3 {{prefixo|prefixos}} e 3 {{sufixo|sufixos}}. Saber de que tipo é cada mod é a base de tudo, porque um espaço de prefixo não aceita um sufixo.')}</p>
      <div class="item-exemplo" aria-label="Exemplo de item raro">
        <img class="arte-exemplo" src="img/bases/armours-helmets-basetypes-helmetintstr01.webp" alt="" onerror="this.remove()">
        <div class="nome">Elmo raro de exemplo</div>
        <hr>
        <div class="grupo-lado prefixo"><div class="titulo-lado"><b>Prefixos</b> <span>2 de 3</span></div>
          <div class="linha"><span class="mod">+92 de Vida máxima</span><span class="tipo prefixo">Prefixo</span></div>
          <div class="linha"><span class="mod">+68 de Armour</span><span class="tipo prefixo">Prefixo</span></div>
          <div class="linha vaga"><span class="mod vazio">(espaço livre)</span><span class="tipo livre">Prefixo livre</span></div>
        </div>
        <div class="grupo-lado sufixo"><div class="titulo-lado"><b>Sufixos</b> <span>2 de 3</span></div>
          <div class="linha"><span class="mod">+31% de Resistência a Fogo</span><span class="tipo sufixo">Sufixo</span></div>
          <div class="linha"><span class="mod">+24% de Resistência a Frio</span><span class="tipo sufixo">Sufixo</span></div>
          <div class="linha vaga"><span class="mod vazio">(espaço livre)</span><span class="tipo livre">Sufixo livre</span></div>
        </div>
      </div>
      <table>
        <thead><tr><th>Prefixos comuns</th><th>Sufixos comuns</th></tr></thead>
        <tbody>
          <tr><td>Vida e mana</td><td>Resistências</td></tr>
          <tr><td>Armour, evasion, energy shield</td><td>Atributos (força, destreza, inteligência)</td></tr>
          <tr><td>Dano da arma e dano de magia</td><td>Velocidade de ataque e de conjuração</td></tr>
          <tr><td>Velocidade de movimento</td><td>Chance de crítico</td></tr>
          <tr><td>Precisão (accuracy)</td><td>Regeneração e roubo de vida</td></tr>
        </tbody>
      </table>
      <div class="aviso"><p>Segure <b>Alt</b> sobre qualquer item no jogo para ver o tipo e o tier de cada linha. Ou copie o item e use a tela <a href="#/item">Colar item</a>, que mostra tudo isso e o que ainda cabe nele.</p></div>

      <h2>3. A raridade é uma escada</h2>
      <p>${rico('A {{raridade}} diz quantos afixos cabem, e cada moeda básica sobe um degrau ou preenche um espaço:')}</p>
      <table>
        <thead><tr><th>Moeda</th><th>O que faz</th></tr></thead>
        <tbody>
          <tr><td>Orb of Transmutation</td><td>Normal vira mágico, com 1 mod</td></tr>
          <tr><td>Orb of Augmentation</td><td>Adiciona o segundo mod ao mágico</td></tr>
          <tr><td>Regal Orb</td><td>Mágico vira raro, com mais 1 mod</td></tr>
          <tr><td>Exalted Orb</td><td>Adiciona 1 mod ao raro, até completar 6</td></tr>
        </tbody>
      </table>

      <h2>4. Não existe desfazer</h2>
      <p>${rico('O Path of Exile 2 não tem moeda para limpar um item nem bancada para escolher um mod. O que entra no item fica, a não ser que um {{chaos|Chaos Orb}} ou um {{annulment|Orb of Annulment}} remova algo ao acaso. Por isso o craft aqui funciona assim: tentar em várias {{base|bases}} baratas, descartar cedo as que começam mal e investir só nas que começam bem.')}</p>

      <h2>5. Garanta o que der para garantir</h2>
      <ul class="lista-simples">
        <li>${rico('<b>{{essence|Essences}}</b> garantem um mod específico ao transformar o item mágico em raro.')}</li>
        <li>${rico('<b>{{runa|Runas}}</b> dão um bônus fixo em cada {{socket}}, sem sorteio.')}</li>
        <li>${rico('<b>{{omen|Omens}}</b> limitam o que a próxima moeda pode fazer, como adicionar só sufixos.')}</li>
        <li>${rico('<b>{{osso|Ossos do Abyss}}</b> deixam você escolher um mod entre três opções.')}</li>
        <li>${rico('<b>{{maiores|Moedas Greater e Perfect}}</b> eliminam os tiers mais fracos do sorteio.')}</li>
      </ul>

      <h2>6. Item level importa</h2>
      <p>${rico('O {{ilvl}} da base decide quais tiers podem aparecer. Com item level 82, todos os tiers do jogo ficam disponíveis. Prefira sempre a base de nível mais alto que você tiver, e lembre que as moedas {{maiores|Greater e Perfect}} só fazem sentido em itens de nível alto.')}</p>

      <h2>7. Às vezes o melhor craft é comprar</h2>
      <p>${rico('No começo, comprar uma peça pronta no {{trade}} costuma sair mais barato do que craftar. Craftar compensa quando você quer uma combinação específica, ou quando já tem as moedas paradas.')}</p>

      <p style="margin-top:28px"><a class="botao" href="#/">Ir para o assistente</a></p>`, `
      <h1>Start here</h1>
      <p class="subtitulo">Five minutes of reading that make every recipe easy to follow.</p>

      <h2>1. Every item is a base with affixes</h2>
      <p>${rico('The {{base}} defines the type of the item and its defense or damage values. The {{afixo|affixes}} are the bonus lines rolled on top of it. Crafting is controlling which affixes the item has.')}</p>

      <h2>2. Affixes are prefixes or suffixes</h2>
      <p>${rico('A Rare item has at most 3 {{prefixo|prefixes}} and 3 {{sufixo|suffixes}}. Knowing which type each mod is underlies everything else, because a prefix slot does not accept a suffix.')}</p>
      <div class="item-exemplo" aria-label="Example of a Rare item">
        <img class="arte-exemplo" src="img/bases/armours-helmets-basetypes-helmetintstr01.webp" alt="" onerror="this.remove()">
        <div class="nome">Example Rare helmet</div>
        <hr>
        <div class="grupo-lado prefixo"><div class="titulo-lado"><b>Prefixes</b> <span>2 of 3</span></div>
          <div class="linha"><span class="mod">+92 to maximum Life</span><span class="tipo prefixo">Prefix</span></div>
          <div class="linha"><span class="mod">+68 to Armour</span><span class="tipo prefixo">Prefix</span></div>
          <div class="linha vaga"><span class="mod vazio">(open slot)</span><span class="tipo livre">Open prefix</span></div>
        </div>
        <div class="grupo-lado sufixo"><div class="titulo-lado"><b>Suffixes</b> <span>2 of 3</span></div>
          <div class="linha"><span class="mod">+31% to Fire Resistance</span><span class="tipo sufixo">Suffix</span></div>
          <div class="linha"><span class="mod">+24% to Cold Resistance</span><span class="tipo sufixo">Suffix</span></div>
          <div class="linha vaga"><span class="mod vazio">(open slot)</span><span class="tipo livre">Open suffix</span></div>
        </div>
      </div>
      <table>
        <thead><tr><th>Common prefixes</th><th>Common suffixes</th></tr></thead>
        <tbody>
          <tr><td>Life and mana</td><td>Resistances</td></tr>
          <tr><td>Armour, evasion, energy shield</td><td>Attributes (strength, dexterity, intelligence)</td></tr>
          <tr><td>Weapon damage and spell damage</td><td>Attack speed and cast speed</td></tr>
          <tr><td>Movement speed</td><td>Critical hit chance</td></tr>
          <tr><td>Accuracy</td><td>Life regeneration and life leech</td></tr>
        </tbody>
      </table>
      <div class="aviso"><p>Hold <b>Alt</b> over any item in the game to see the type and tier of each line. Or copy the item and use the <a href="#/item">Paste item</a> screen, which shows all of that and what still fits on it.</p></div>

      <h2>3. Rarity is a ladder</h2>
      <p>${rico('The {{raridade|rarity}} says how many affixes fit, and each basic currency climbs one rung or fills one slot:')}</p>
      <table>
        <thead><tr><th>Currency</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td>Orb of Transmutation</td><td>Normal becomes Magic, with 1 mod</td></tr>
          <tr><td>Orb of Augmentation</td><td>Adds the second mod to a Magic item</td></tr>
          <tr><td>Regal Orb</td><td>Magic becomes Rare, with 1 more mod</td></tr>
          <tr><td>Exalted Orb</td><td>Adds 1 mod to a Rare item, up to 6 in total</td></tr>
        </tbody>
      </table>

      <h2>4. There is no undo</h2>
      <p>${rico('Path of Exile 2 has no currency to wipe an item and no bench to pick a mod. What goes onto the item stays, unless a {{chaos|Chaos Orb}} or an {{annulment|Orb of Annulment}} removes something at random. That is why crafting here works like this: try on several cheap {{base|bases}}, discard early the ones that start badly and invest only in the ones that start well.')}</p>

      <h2>5. Guarantee whatever you can guarantee</h2>
      <ul class="lista-simples">
        <li>${rico('<b>{{essence|Essences}}</b> guarantee a specific mod when turning a Magic item into a Rare one.')}</li>
        <li>${rico('<b>{{runa|Runes}}</b> give a fixed bonus in each {{socket}}, with no random roll.')}</li>
        <li>${rico('<b>{{omen|Omens}}</b> limit what the next currency can do, such as adding only suffixes.')}</li>
        <li>${rico('<b>{{osso|Abyss bones}}</b> let you choose one mod out of three options.')}</li>
        <li>${rico('<b>{{maiores|Greater and Perfect currencies}}</b> remove the weakest tiers from the roll.')}</li>
      </ul>

      <h2>6. Item level matters</h2>
      <p>${rico('The {{ilvl|item level}} of the base decides which tiers can show up. At item level 82, every tier in the game is available. Always prefer the highest-level base you have, and remember that {{maiores|Greater and Perfect}} currencies only make sense on high-level items.')}</p>

      <h2>7. Sometimes the best craft is to buy</h2>
      <p>${rico('Early on, buying a finished piece through {{trade}} usually costs less than crafting. Crafting pays off when you want a specific combination, or when you already have the currency sitting idle.')}</p>

      <p style="margin-top:28px"><a class="botao" href="#/">Go to the wizard</a></p>`);
  }

  // Dados do jogo e preços são arquivos grandes: só são baixados nas telas que usam.
  const pedidos = {};
  function carregar(arquivo) {
    if (!pedidos[arquivo]) {
      pedidos[arquivo] = new Promise(resolver => {
        const el = document.createElement('script');
        el.src = `js/${arquivo}.js?v=66`;
        el.onload = () => resolver(true);
        el.onerror = () => resolver(false);
        document.head.appendChild(el);
      });
    }
    return pedidos[arquivo];
  }
  // Baixa o que faltar e redesenha a tela atual quando chegar.
  function precisa(...arquivos) {
    const globais = {
      dados: () => typeof DADOS !== 'undefined',
      precos: () => typeof PRECOS !== 'undefined',
      bases: () => typeof BASES !== 'undefined',
      trade: () => typeof TRADE !== 'undefined'
    };
    const faltam = arquivos.filter(a => !globais[a]());
    if (!faltam.length) return;
    const aqui = location.hash;
    Promise.all(faltam.map(carregar)).then(() => { if (location.hash === aqui) desenhar(); });
  }

  // Preços e custo de uma opção ou de um passo: usados por Colar item e por Planejar.
  const haPrecos = () => typeof PRECOS !== 'undefined';
  const precoDe = nome => haPrecos() ? PRECOS.itens[nome] : undefined;
  const emEx = n => `${emExalted(n)} ex`;
  const emDivinos = n => haPrecos() && n >= PRECOS.exaltedPorDivine ? L(` (cerca de ${numero(n / PRECOS.exaltedPorDivine, 1)} Divine)`, ` (about ${numero(n / PRECOS.exaltedPorDivine, 1)} Divine)`) : '';
  const somar = lista => lista.reduce((t, [nome, qtd]) => t === null || precoDe(nome) === undefined ? null : t + precoDe(nome) * qtd, 0);
  const dataDosPrecos = () => haPrecos() ? L(`Preços em Exalted Orbs (ex), do poe.ninja em ${esc(dataCurta(PRECOS.gerado))}, liga ${esc(PRECOS.liga)}. `, `Prices in Exalted Orbs (ex), from poe.ninja on ${esc(dataCurta(PRECOS.gerado))}, ${esc(PRECOS.liga)} league. `) : '';
  function linhaCusto(o) {
    if (o.semCusto) return '';
    if (!haPrecos()) return `<p class="custo-opcao">${L('Carregando preços…', 'Loading prices…')}</p>`;
    const faixa = (valores, fim) => valores.length
      ? `<p class="custo-opcao">${L(`<b>Custo:</b> de ${emEx(Math.min(...valores))} a ${emEx(Math.max(...valores))}${fim}`, `<b>Cost:</b> ${emEx(Math.min(...valores))} to ${emEx(Math.max(...valores))}${fim}`)}</p>` : '';
    if (o.essences) return faixa(o.essences.map(e => precoDe(e.nome)).filter(v => v !== undefined), o.emocoes ? L(', conforme a emoção.', ', depending on the emotion.') : L(', conforme a essence.', ', depending on the essence.'));
    if (o.faixa) {
      const re = new RegExp(o.faixa);
      return faixa(Object.keys(PRECOS.itens).filter(n => re.test(n)).map(precoDe), L(' cada, conforme o tipo.', ' each, depending on the type.'));
    }
    if (!o.moedas.length) return '';
    const total = somar(o.moedas);
    const partes = o.moedas.map(([nome, qtd]) => `${qtd} × ${moeda(nome)}`).join(' + ');
    return `<p class="custo-opcao"><b>${L(`Custo${o.porTentativa ? ` ${o.porTentativa}` : ''}:`, `Cost${o.porTentativa ? ` ${o.porTentativa}` : ''}:`)}</b> ${partes} = ${total === null ? L('sem preço hoje', 'no price today') : `<b>${emEx(total)}</b>${emDivinos(total)}`}</p>`;
  }

  /* ---------- fichas de bases e moedas ---------- */

  function fichaBase(nome) {
    return typeof BASES !== 'undefined' && nome ? BASES[nome] : null;
  }

  // Imagem pequena da base, com a ficha ao passar o mouse.
  function imagemBase(nome) {
    const b = fichaBase(nome);
    if (!b || !b.i) return '';
    return `<img class="arte-base" src="img/bases/${b.i}" alt="" tabindex="0" role="button" aria-label="${L(`Ficha da base ${esc(nome)}`, `Details of the base ${esc(nome)}`)}" data-base="${esc(nome)}" onerror="this.remove()">`;
  }

  // Imagem de um item único, achada pelo nome (o texto colado traz "Nome" e a base juntos).
  function imagemUnico(nomeItem) {
    if (typeof UNICOS === 'undefined' || !nomeItem) return '';
    let melhor = '';
    Object.keys(UNICOS).forEach(n => { if (nomeItem.includes(n) && n.length > melhor.length) melhor = n; });
    return melhor ? `<img class="arte-base" src="img/unicos/${UNICOS[melhor]}" alt="" onerror="this.remove()">` : '';
  }

  function corpoBase(nome) {
    const b = fichaBase(nome);
    if (!b) return '';
    const req = b.r ? [['Level', b.r[0]], ['Str', b.r[1]], ['Dex', b.r[2]], ['Int', b.r[3]]]
      .filter(([, v]) => v > 1).map(([r, v]) => r === 'Level' ? `Level ${v}` : `${v} ${r}`).join(', ') : '';
    return `<b>${esc(nome)}</b>
      ${(b.a || []).map(l => `<span class="linha-ficha">${esc(l)}</span>`).join('')}
      ${req ? `<span class="linha-ficha fraca">Requires: ${esc(req)}</span>` : ''}
      ${(b.m || []).map(l => `<span class="linha-ficha implicito">${esc(l).replace(/\n/g, '<br>')}</span>`).join('')}`;
  }

  function cartaoBase(nome) {
    const b = fichaBase(nome);
    if (!b) return '';
    return `<div class="cartao-base">
      ${b.i ? `<img src="img/bases/${b.i}" alt="" onerror="this.remove()">` : ''}
      <div>${corpoBase(nome)}</div></div>`;
  }

  function corpoMoeda(nome) {
    const m = (typeof MOEDAS !== 'undefined' && MOEDAS[nome]) || ['', ''];
    const preco = typeof PRECOS !== 'undefined' ? PRECOS.itens[nome] : undefined;
    return `<b>${icone(nome)}${esc(nome)}</b>
      ${m[0] ? `<span class="linha-ficha">${esc(m[0]).replace(/\n/g, ' ')}</span>` : ''}
      ${m[3] ? `<span class="linha-ficha fraca">Requires: Level ${m[3]}</span>` : ''}
      ${(m[2] || []).map(([alvo, texto]) => `<span class="linha-ficha efeito${alvo.startsWith('Bonded') ? ' fraca' : ''}"><i>${esc(alvo)}:</i> ${esc(texto)}</span>`).join('')}
      ${(m[2] || []).some(([alvo]) => alvo.startsWith('Bonded')) ? `<span class="linha-ficha fraca">${L('As linhas Bonded só valem com a passiva Wisdom of the Maji, da ascensão Shaman (Druid). Em idols, valem também com um Fox Idol no mesmo peitoral.', 'The Bonded lines only apply with the Wisdom of the Maji passive, from the Shaman ascendancy (Druid). On idols, they also apply with a Fox Idol in the same body armour.')}</span>` : ''}
      ${m[1] ? `<span class="linha-ficha fraca">${esc(m[1])}</span>` : ''}
      ${preco !== undefined ? `<span class="linha-ficha preco">${L(`Preço: ${emExalted(preco)} Exalted`, `Price: ${emExalted(preco)} Exalted`)}</span>` : ''}`;
  }

  /* ---------- explorador de bases ---------- */

  const baseEscolhida = { classe: 'Boots', nome: '', ilvl: 82 };

  function telaBases() {
    precisa('dados', 'bases');
    if (typeof DADOS === 'undefined') {
      app.innerHTML = `<h1>Bases</h1><p class="subtitulo">${L('Carregando os dados do jogo...', 'Loading game data...')}</p>`;
      return;
    }
    const classes = Object.keys(DADOS.classes).sort();
    const nomes = Object.keys(DADOS.classes[baseEscolhida.classe]).sort();
    if (!nomes.includes(baseEscolhida.nome)) baseEscolhida.nome = nomes[0];
    const opcoes = (lista, atual) => lista.map(n => `<option${n === atual ? ' selected' : ''}>${esc(n)}</option>`).join('');
    app.innerHTML = `
      <h1>Bases</h1>
      <p class="subtitulo">${L('Escolha uma base e um item level para ver o que pode sair nela, antes de gastar moedas.', 'Pick a base and an item level to see what can roll on it, before you spend currency.')}</p>
      <div class="filtros">
        <label>${L('Classe', 'Class')}<select id="base-classe">${opcoes(classes, baseEscolhida.classe)}</select></label>
        <label>Base<select id="base-nome">${opcoes(nomes, baseEscolhida.nome)}</select></label>
        ${nomes.length > 8 ? `<label>${L('Procurar base', 'Search base')}<input type="search" data-filtra="base-nome" placeholder="${L('parte do nome', 'part of the name')}"></label>` : ''}
        <label>Item level<input id="base-ilvl" type="number" min="1" max="100" value="${baseEscolhida.ilvl}"></label>
      </div>
      <div id="base-resultado"></div>`;
    desenharBase();
  }

  function desenharBase() {
    const { classe, nome, ilvl } = baseEscolhida;
    const pool = DADOS.pools[DADOS.classes[classe][nome]];
    const lado = (titulo, familias) => {
      const linhas = Object.keys(familias).map(f => {
        const tiers = familias[f].map(id => DADOS.mods[id]);
        const pos = tiers.findIndex(t => t[1] <= ilvl);
        const melhor = tiers[0];
        if (pos < 0) {
          return `<tr class="fora"><td>${esc(tiers[tiers.length - 1][2].replace(/\n/g, ' / '))}</td><td>${L('não sai', 'cannot roll')}</td><td>${L(`precisa de item level ${tiers[tiers.length - 1][1]}`, `needs item level ${tiers[tiers.length - 1][1]}`)}</td></tr>`;
        }
        const obs = pos === 0 ? L('é o melhor tier', 'this is the best tier') : L(`T1 exige item level ${melhor[1]}`, `T1 requires item level ${melhor[1]}`);
        return `<tr><td>${esc(tiers[pos][2].replace(/\n/g, ' / '))}</td><td>${L(`T${pos + 1} de ${tiers.length}`, `T${pos + 1} of ${tiers.length}`)}</td><td>${obs}</td></tr>`;
      }).join('');
      return `<h2>${titulo} (${Object.keys(familias).length})</h2>
        <table class="tiers"><thead><tr><th>${L('Melhor valor neste item level', 'Best value at this item level')}</th><th>Tier</th><th>${L('Observação', 'Note')}</th></tr></thead><tbody>${linhas}</tbody></table>`;
    };
    document.getElementById('base-resultado').innerHTML = cartaoBase(nome) +
      lado(L('Prefixos possíveis', 'Possible prefixes'), pool.p) + lado(L('Sufixos possíveis', 'Possible suffixes'), pool.s) +
      `<p class="pergunta-ajuda">${L('Um item raro aceita 3 prefixos e 3 sufixos. O jogo não divulga a chance de cada mod.', 'A Rare item takes 3 prefixes and 3 suffixes. The game does not publish the odds of each mod.')}</p>`;
  }

  function telaNaoEncontrada() {
    app.innerHTML = `<h1>${L('Página não encontrada', 'Page not found')}</h1>
      <p><a class="botao" href="#/">${L('Voltar ao assistente', 'Back to the wizard')}</a></p>`;
  }

  /* ---------- idioma da casca (index.html) ---------- */

  // Os textos fixos do index.html estão em português; em inglês são trocados aqui.
  function traduzirCasca() {
    if (LINGUA === 'en') {
      document.documentElement.lang = 'en';
      document.title = 'Exaltaria: learn to craft in Path of Exile 2';
      const descricao = document.querySelector('meta[name="description"]');
      if (descricao) descricao.setAttribute('content', 'A step-by-step guide for people who do not know how to craft in Path of Exile 2.');
      const nav = {
        inicio: 'Home', item: 'Paste item', planejar: 'Plan', salvos: 'Saved', bases: 'Bases',
        fundamentos: 'Start here', receitas: 'Recipes', glossario: 'Glossary', feedback: 'Feedback', novidades: "What's new"
      };
      Object.keys(nav).forEach(id => {
        const a = document.querySelector(`[data-nav="${id}"]`);
        if (a) a.textContent = nav[id];
      });
      const rodape = document.querySelectorAll('.rodape p');
      if (rodape[0]) rodape[0].textContent = 'Fan project, not affiliated with Grinding Gear Games. Path of Exile is a trademark of Grinding Gear Games.';
      if (rodape[1]) rodape[1].textContent = 'Made for Path of Exile 2, version 1.0. The recipes are a starting point: check in the game before you spend a lot.';
    }
    const menu = document.querySelector('.menu');
    if (!menu) return;
    menu.setAttribute('aria-label', L('Principal', 'Main'));
    const outra = LINGUA === 'en' ? 'pt' : 'en';
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'troca-lingua';
    botao.textContent = outra.toUpperCase();
    botao.lang = outra;
    botao.setAttribute('aria-label', outra === 'en' ? 'Switch to English' : 'Mudar para português');
    botao.addEventListener('click', () => trocarLingua(outra));
    menu.appendChild(botao);
  }
  traduzirCasca();

  /* ---------- rotas e eventos ---------- */

  function desenhar() {
    const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const pagina = partes[0] || 'inicio';
    if (pagina === 'inicio') telaAssistente();
    else if (pagina === 'fundamentos') telaFundamentos();
    else if (pagina === 'receitas') telaReceitas();
    else if (pagina === 'receita') telaReceita(partes[1]);
    else if (pagina === 'glossario') telaGlossario();
    else if (pagina === 'bases') telaBases();
    else if (pagina === 'novidades') telaNovidades();
    else if (UI.telas[pagina]) UI.telas[pagina](partes.slice(1));
    else telaNaoEncontrada();
    return pagina === 'receita' ? 'receitas' : pagina;
  }

  function rota() {
    esconderDica();
    const menu = desenhar();
    document.querySelectorAll('.menu a').forEach(a => {
      a.classList.toggle('ativo', a.dataset.nav === menu);
      if (a.dataset.nav === menu) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    // Trocou de tela (não só o estado dentro dela): o foco vai para o conteúdo, para quem navega por teclado ou leitor de tela.
    const tela = location.hash.split('/')[1] || '';
    if (telaAnterior !== null && tela !== telaAnterior) app.focus({ preventScroll: true });
    telaAnterior = tela;
  }
  let telaAnterior = null;
  const pular = document.querySelector('[data-pular]');
  if (pular) {
    pular.textContent = L('Pular para o conteúdo', 'Skip to content');
    pular.addEventListener('click', e => { e.preventDefault(); app.focus(); });
  }

  const COM_DICA = '.termo, [data-moeda], [data-base]';
  let alvoDaDica = null;

  function mostrarDica(alvo) {
    // Leitores de tela anunciam a ficha junto com o termo.
    if (alvoDaDica && alvoDaDica !== alvo) alvoDaDica.removeAttribute('aria-describedby');
    alvo.setAttribute('aria-describedby', 'dica');
    alvoDaDica = alvo;
    if (alvo.dataset.moeda) {
      dica.innerHTML = corpoMoeda(alvo.dataset.moeda);
      // O preço chega depois, se o arquivo de preços ainda não foi baixado.
      if (typeof PRECOS === 'undefined') {
        carregar('precos').then(() => { if (alvoDaDica === alvo && !dica.hidden) mostrarDica(alvo); });
      }
    } else if (alvo.dataset.base) {
      dica.innerHTML = corpoBase(alvo.dataset.base);
    } else {
      const termo = GLOSSARIO[alvo.dataset.termo];
      if (!termo) return;
      dica.innerHTML = `<b>${esc(termo.nome)}</b>${esc(termo.texto)}`;
    }
    dica.hidden = false;
    const r = alvo.getBoundingClientRect();
    const largura = dica.offsetWidth;
    let x = r.left + window.scrollX;
    const limite = window.scrollX + document.documentElement.clientWidth - largura - 12;
    x = Math.max(12, Math.min(x, limite));
    let y = r.bottom + window.scrollY + 6;
    if (r.bottom + dica.offsetHeight + 12 > window.innerHeight) {
      y = r.top + window.scrollY - dica.offsetHeight - 6;
    }
    dica.style.left = x + 'px';
    dica.style.top = y + 'px';
  }

  function esconderDica() {
    alvoDaDica = null;
    dica.hidden = true;
  }

  app.addEventListener('click', e => {
    const op = e.target.closest('.opcao');
    if (op) {
      escolha[op.dataset.campo] = op.dataset.valor;
      return telaAssistente();
    }
    const volta = e.target.closest('[data-voltar]');
    if (volta) {
      // Trocar uma resposta invalida as que vieram depois dela.
      const ordem = ['item', 'objetivo', 'orcamento'];
      ordem.slice(ordem.indexOf(volta.dataset.voltar)).forEach(c => { escolha[c] = null; });
      return telaAssistente();
    }
    const limpar = e.target.closest('[data-limpar]');
    if (limpar) {
      const progresso = lerProgresso();
      delete progresso[limpar.dataset.limpar];
      salvarProgresso(progresso);
      return telaReceita(limpar.dataset.limpar);
    }
  });

  app.addEventListener('input', e => {
    if (e.target.id === 'base-ilvl') {
      const n = parseInt(e.target.value, 10);
      if (n >= 1 && n <= 100) { baseEscolhida.ilvl = n; desenharBase(); }
    }
  });

  app.addEventListener('change', e => {
    if (e.target.id === 'base-classe') { baseEscolhida.classe = e.target.value; baseEscolhida.nome = ''; return telaBases(); }
    if (e.target.id === 'base-nome') { baseEscolhida.nome = e.target.value; return desenharBase(); }
    if (e.target.matches('.passo-marca')) marcarPasso(e.target);
  });

  // Dicas do glossário: mouse, foco e toque.
  document.addEventListener('mouseover', e => {
    const t = e.target.closest(COM_DICA);
    if (t) mostrarDica(t);
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(COM_DICA)) esconderDica();
  });
  document.addEventListener('focusin', e => {
    const t = e.target.closest(COM_DICA);
    if (t) mostrarDica(t);
  });
  document.addEventListener('focusout', e => {
    if (e.target.closest(COM_DICA)) esconderDica();
  });
  document.addEventListener('click', e => {
    const t = e.target.closest(COM_DICA);
    if (t) mostrarDica(t); else esconderDica();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') esconderDica();
  });

  // O que as telas em arquivos separados (js/tela-*.js) usam daqui.
  // Troca números e faixas por #. Tem de dar o mesmo que modelo() em ferramentas/gerar_trade.py.
  const modeloTrade = l => l.replace(/\(-?[\d.]+[-–—]-?[\d.]+\)/g, '#').replace(/-?\d+(?:\.\d+)?/g, '#').replace(/\+#/g, '#').replace(/\s+/g, ' ').trim().toLowerCase();

  // Monta o endereço da busca oficial de trade com a categoria e os mods pedidos.
  // busca: [{ linhas, min (true: usa o piso da faixa do texto), fator (fração do valor da linha),
  //          tipo ('f' fraturado, 'd' dessacrado, 'c' de essence) }]
  function linkTrade(item, busca) {
    if (typeof TRADE === 'undefined' || !haPrecos() || !busca.length) return null;
    const e = { type: 'and', filters: [] };
    const grupos = [e];
    let dentro = 0, fora = 0;
    const OUTRO = { f: 'fractured', d: 'desecrated', c: 'crafted' };
    busca.forEach(b => b.linhas.forEach(l => {
      const m = modeloTrade(l);
      const ids = TRADE.stats[m];
      if (!ids) { fora++; return; }
      const simples = m.split('#').length === 2 && !/reduced/.test(m);
      const faixa = l.match(/\((-?[\d.]+)[-–—]/);
      const valor = l.match(/-?\d+(?:\.\d+)?/);
      const min = !simples ? null : b.min && faixa ? Number(faixa[1]) : b.fator && valor && Number(valor[0]) > 0 ? Math.floor(Number(valor[0]) * b.fator) : null;
      const filtros = [];
      ids.forEach(n => {
        const prefixos = ['explicit'].concat(b.tipo && (TRADE.tipos[n] || '').includes(b.tipo) ? [OUTRO[b.tipo]] : []);
        prefixos.forEach(p => filtros.push(Object.assign({ id: `${p}.stat_${n}` }, min === null ? {} : { value: { min } })));
      });
      if (filtros.length === 1) e.filters.push(filtros[0]);
      else grupos.push({ type: 'count', value: { min: 1 }, filters: filtros });
      dentro++;
    }));
    if (!dentro) return null;
    const tipo = { rarity: { option: 'nonunique' } };
    if (TRADE.categorias[item.classeTexto]) tipo.category = { option: TRADE.categorias[item.classeTexto] };
    const q = { query: { status: { option: 'online' }, stats: grupos, filters: { type_filters: { filters: tipo } } }, sort: { price: 'asc' } };
    return { dentro, fora, url: `https://www.pathofexile.com/trade2/search/poe2/${encodeURIComponent(PRECOS.liga)}?q=${encodeURIComponent(JSON.stringify(q))}` };
  }

  const UI = window.UI = {
    app, esc, moeda, rico, icone, precisa, numero, emExalted, imagemBase, imagemUnico,
    haPrecos, precoDe, emEx, emDivinos, somar, dataDosPrecos, linhaCusto, linkTrade,
    estado: { textoItem: '' }, // o item colado é compartilhado entre Colar item e Planejar
    telas: {} // nome da rota -> função que desenha a tela
  };

  window.addEventListener('hashchange', rota);
  // As telas separadas são carregadas depois deste arquivo: a primeira rota espera por elas.
  document.addEventListener('DOMContentLoaded', rota);

  // O GitHub Pages deixa o navegador guardar o index.html por 10 minutos, então quem volta ao site
  // pode ver a versão anterior. Confere a versão publicada e recarrega (uma vez) ou avisa.
  const VERSAO = Number(((document.querySelector('script[src*="js/app.js"]') || {}).src || '').split('v=')[1]) || 0;
  let ultimaConferencia = 0;
  function conferirVersao(aoAbrir) {
    if (!/^https?:$/.test(location.protocol) || Date.now() - ultimaConferencia < 5 * 60 * 1000) return;
    ultimaConferencia = Date.now();
    fetch('index.html?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(html => {
      const m = html.match(/app\.js\?v=(\d+)/);
      if (!m || !VERSAO || Number(m[1]) <= VERSAO) return;
      let tentou = null;
      try { tentou = sessionStorage.getItem('exaltaria-recarregou'); } catch (e) { /* sem armazenamento */ }
      if (aoAbrir && tentou !== m[1]) {
        try { sessionStorage.setItem('exaltaria-recarregou', m[1]); } catch (e) { return; }
        location.reload();
        return;
      }
      if (document.getElementById('versao-nova')) return;
      const aviso = document.createElement('div');
      aviso.id = 'versao-nova';
      aviso.setAttribute('role', 'status');
      aviso.innerHTML = `<span>${L('Há uma versão mais nova do site.', 'A newer version of the site is available.')}</span> <button class="botao" type="button">${L('Atualizar', 'Reload')}</button>`;
      aviso.querySelector('button').addEventListener('click', () => location.reload());
      document.body.appendChild(aviso);
    }).catch(() => { /* sem rede: tenta de novo depois */ });
  }
  document.addEventListener('DOMContentLoaded', () => conferirVersao(true));
  window.addEventListener('hashchange', () => conferirVersao(false));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) conferirVersao(false); });
})();
