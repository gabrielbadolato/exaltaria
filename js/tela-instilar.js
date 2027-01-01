// Tela Instilar: escolher uma notável da árvore e ver as três Liquid Emotions que a põem num amuleto.
// A lista (js/instilar.js, gerada) vem da página Liquid Emotions do poe2db. O site só procura, filtra
// e soma o preço das três emoções; não testou nenhuma receita no jogo.
(function () {
  const { app, esc, moeda, precisa, haPrecos, precoDe, emEx, poucoNegociadas } = UI;
  const POR_VEZ = 30;
  const estado = { busca: '', emocao: '', so: false, ordem: 'nome', mostrar: POR_VEZ };

  // Uma linha de INSTILAR.lista vira { nome, emocoes, efeito, so }.
  function receitas() {
    return INSTILAR.lista.map(r => ({ nome: r[0], emocoes: r[1].map(i => INSTILAR.emocoes[i]), efeito: r[2], so: !!r[3] }));
  }

  // Filtra por texto (nome ou efeito, todas as palavras), por emoção e por "só fora da árvore"; ordena por nome ou custo.
  function filtrar(lista, f, preco) {
    const palavras = (f.busca || '').toLowerCase().split(/\s+/).filter(Boolean);
    const custo = r => {
      const v = r.emocoes.map(preco);
      return v.some(x => x === undefined) ? undefined : v.reduce((a, b) => a + b, 0);
    };
    const saida = lista.filter(r => {
      if (f.so && !r.so) return false;
      if (f.emocao && !r.emocoes.includes(f.emocao)) return false;
      const texto = (r.nome + ' ' + r.efeito.join(' ')).toLowerCase();
      return palavras.every(p => texto.includes(p));
    }).map(r => Object.assign({ custo: custo(r) }, r));
    if (f.ordem === 'custo') {
      saida.sort((a, b) => (a.custo === undefined) - (b.custo === undefined) || (a.custo || 0) - (b.custo || 0) || (a.nome < b.nome ? -1 : 1));
    }
    return saida;
  }

  function cartao(r) {
    const custo = !haPrecos() ? L('Carregando preços…', 'Loading prices…')
      : r.custo === undefined ? L('sem preço hoje para alguma das emoções', 'no price today for one of the emotions')
      : `<b>${emEx(r.custo)}</b>${poucoNegociadas(r.emocoes).length ? ` <span class="pouco-negociada">${L('(emoção pouco negociada, o preço oscila)', '(thinly traded emotion, the price swings)')}</span>` : ''}`;
    return `<div class="opcao-item instilar-cartao">
      <h4>${esc(r.nome)}${r.so ? ` <span class="instilar-so">${L('só por instilar', 'instilling only')}</span>` : ''}</h4>
      <p class="instilar-efeito">${r.efeito.map(esc).join('<br>')}</p>
      <p class="instilar-ordem"><b>${L('Emoções, na ordem:', 'Emotions, in order:')}</b> ${r.emocoes.map((e, i) => `${i + 1}. ${moeda(e)}`).join(' ')}</p>
      <p class="custo-opcao"><b>${L('Custo das três:', 'Cost of the three:')}</b> ${custo}</p>
    </div>`;
  }

  function desenharLista() {
    const alvo = document.getElementById('instilar-lista');
    if (!alvo) return;
    const achadas = filtrar(receitas(), estado, n => (haPrecos() ? precoDe(n) : undefined));
    const visiveis = achadas.slice(0, estado.mostrar);
    alvo.innerHTML = `<p class="pergunta-ajuda" aria-live="polite">${achadas.length
      ? (achadas.length === visiveis.length ? L(achadas.length === 1 ? '1 notável.' : `${achadas.length} notáveis.`, achadas.length === 1 ? '1 notable.' : `${achadas.length} notables.`) : L(`${achadas.length} notáveis. Mostrando ${visiveis.length}.`, `${achadas.length} notables. Showing ${visiveis.length}.`))
      : L('Nenhuma notável com esse filtro. A busca é pelo texto em inglês, como no jogo.', 'No notable matches that filter.')}</p>
      ${visiveis.map(cartao).join('')}
      ${achadas.length > visiveis.length ? `<p><button class="botao secundario" data-instilar="mais">${L('Mostrar mais', 'Show more')}</button></p>` : ''}`;
  }

  function telaInstilar() {
    precisa('instilar', 'precos');
    if (typeof INSTILAR === 'undefined') {
      app.innerHTML = `<h1>${L('Instilar amuleto', 'Instill an amulet')}</h1><p class="subtitulo">${L('Carregando a lista...', 'Loading the list...')}</p>`;
      return;
    }
    const total = INSTILAR.lista.length, fora = INSTILAR.lista.filter(r => r[3]).length;
    app.innerHTML = `
      <h1>${L('Instilar amuleto', 'Instill an amulet')}</h1>
      <p class="subtitulo">${L('Três Liquid Emotions põem num amuleto uma notável da árvore de passivas, sem gastar ponto e sem precisar chegar até ela. Procure a notável e veja quais emoções usar.',
        'Three Liquid Emotions put a notable from the passive tree on an amulet, without spending a point and without pathing to it. Search for the notable and see which emotions to use.')}</p>
      <div class="aviso">
        <p>${L(`Lista do poe2db (dados do jogo): ${total} notáveis, ${fora} delas fora da árvore. Só a receita de Honed Blade foi conferida no jogo, então veja na janela qual notável vai sair antes de confirmar.`,
          `List from poe2db (game data): ${total} notables, ${fora} of them off the tree. Only the Honed Blade recipe has been checked in game, so look at which notable the window shows before you confirm.`)}</p>
        <details><summary>${L('Como instilar', 'How to instill')}</summary>
        <p>${L('Texto do jogo: instilar uma notável que você já pegou na árvore não dá o efeito de novo.', 'Game text: instilling a notable you have already allocated on the tree does not grant its effect a second time.')}</p>
        <p>${L('Onde: no Decanter of Madness, em The Withered Willow, com Elder Madox. Ele abre na missão "Strange Reflection", que pede derrotar 5 chefes de mapas Delirious (texto da missão nos dados do jogo). Ponha o amuleto no Decanter e as três emoções na ordem da receita. Clicar com o botão direito na emoção hoje só serve para joia.',
          'Where: at the Decanter of Madness, in The Withered Willow, with Elder Madox. It opens during the quest "Strange Reflection", which asks you to defeat 5 Delirious map bosses (quest text in the game data). Put the amulet in the Decanter and the three emotions in the recipe order. Right-clicking an emotion now only works for jewels.')}</p>
        <p>${L('Pelos textos do jogo: instilar de novo substitui a notável que o amuleto já tem (o jogo avisa antes); item corrompido ou espelhado não pode ser instilado; e as emoções Ancient só servem em joias Time-Lost, não em amuleto. Nada disso foi testado.', 'From the game text: instilling again replaces the notable the amulet already has (the game warns first); a Corrupted or Mirrored item cannot be instilled; and Ancient emotions only work on Time-Lost jewels, not on amulets. None of this has been tested.')}</p>
        </details>
      </div>
      <div class="filtros">
        <label>${L('Procurar', 'Search')}<input id="instilar-busca" type="search" value="${esc(estado.busca)}" placeholder="${L('nome ou efeito: life, attack speed...', 'name or effect: life, attack speed...')}"></label>
        <label>${L('Usa a emoção', 'Uses the emotion')}<select id="instilar-emocao"><option value="">${L('qualquer uma', 'any')}</option>${
          INSTILAR.emocoes.map(e => `<option${e === estado.emocao ? ' selected' : ''}>${esc(e)}</option>`).join('')}</select></label>
        <label>${L('Ordem', 'Order')}<select id="instilar-ordem"><option value="nome"${estado.ordem === 'nome' ? ' selected' : ''}>${L('nome', 'name')}</option><option value="custo"${estado.ordem === 'custo' ? ' selected' : ''}>${L('mais barata primeiro', 'cheapest first')}</option></select></label>
        <label class="instilar-caixa"><input id="instilar-so" type="checkbox"${estado.so ? ' checked' : ''}> ${L('Só as que não estão na árvore', 'Only the ones not on the tree')}</label>
      </div>
      <div id="instilar-lista"></div>`;
    desenharLista();
  }

  const mudou = e => {
    const id = e.target && e.target.id;
    if (id === 'instilar-busca') estado.busca = e.target.value;
    else if (id === 'instilar-emocao') estado.emocao = e.target.value;
    else if (id === 'instilar-ordem') estado.ordem = e.target.value;
    else if (id === 'instilar-so') estado.so = e.target.checked;
    else return;
    estado.mostrar = POR_VEZ;
    desenharLista();
  };
  app.addEventListener('input', mudou);
  app.addEventListener('change', mudou);
  app.addEventListener('click', e => {
    if (!e.target.closest || !e.target.closest('[data-instilar="mais"]')) return;
    estado.mostrar += POR_VEZ;
    desenharLista();
  });

  UI.telas.instilar = telaInstilar;
  UI.instilar = { filtrar, receitas };
})();
