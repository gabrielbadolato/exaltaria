/*
 * Tela Salvos: planos e itens guardados no navegador de quem usa (localStorage), sem conta.
 * Um plano salvo é o endereço dele (o Planejar guarda tudo no hash); um item salvo é o texto colado.
 * Exporta UI.salvos para o Planejar e o Colar item. Depende de js/app.js (UI).
 */
(function () {
  'use strict';
  const { app, esc, estado, moeda, precisa, haPrecos, precoDe, emEx, emDivinos, somar } = UI;
  const CHAVE = 'exaltaria-salvos';
  const MAXIMO = 200;

  function listar() {
    try {
      const l = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(l) ? l.filter(x => x && x.id && (x.tipo === 'plano' || x.tipo === 'item')) : [];
    } catch (e) { return []; }
  }
  function gravar(lista) {
    try { localStorage.setItem(CHAVE, JSON.stringify(lista.slice(0, MAXIMO))); return true; } catch (e) { return false; }
  }
  // Salvar de novo o mesmo plano ou item atualiza a data em vez de duplicar.
  function salvar(tipo, nome, valor) {
    const lista = listar();
    const igual = lista.find(x => x.tipo === tipo && x.valor === valor);
    if (igual) { igual.quando = Date.now(); return gravar(lista); }
    if (lista.length >= MAXIMO) return false;
    lista.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), tipo, nome: String(nome).slice(0, 80), valor, quando: Date.now() });
    return gravar(lista);
  }
  // Junta uma cópia de segurança com a lista atual, sem duplicar. Devolve [lista nova, quantos entraram, quantos eram válidos].
  function juntar(lista, copia) {
    const novos = (copia && Array.isArray(copia.salvos) ? copia.salvos : []).filter(x => x && (x.tipo === 'plano' || x.tipo === 'item') &&
      typeof x.valor === 'string' && typeof x.nome === 'string' && (x.tipo !== 'plano' || x.valor.startsWith('#/planejar/')));
    const saida = lista.slice();
    let entrou = 0;
    novos.forEach(x => {
      if (saida.some(s => s.tipo === x.tipo && s.valor === x.valor)) return;
      saida.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) + entrou, tipo: x.tipo, nome: x.nome.slice(0, 80), valor: x.valor, quando: Number(x.quando) || Date.now(),
        nota: typeof x.nota === 'string' ? x.nota.slice(0, 600) : '', feitos: Array.isArray(x.feitos) ? x.feitos.filter(f => Number.isInteger(f) || typeof f === 'string').slice(0, 40) : [], foraDaLista: !!x.foraDaLista });
      entrou++;
    });
    return [saida, entrou, novos.length];
  }
  // Marca ou desmarca um passo de um plano salvo.
  function marcar(id, plano, chave, feito) {
    const lista = listar();
    const x = lista.find(s => s.id === id);
    if (!x) return false;
    const feitos = plano ? feitosDe(x, chavesDe(plano)) : new Set((x.feitos || []).filter(f => typeof f === 'string'));
    feitos[feito ? 'add' : 'delete'](chave);
    x.feitos = [...feitos];
    return gravar(lista);
  }
  // Um salvo dentro de um link, com nome, anotações e passos feitos, para mandar a outra pessoa.
  function empacotar(x) {
    const json = JSON.stringify({ t: x.tipo, n: x.nome, v: x.valor, o: x.nota || '', f: (x.feitos || []).filter(f => typeof f === 'string') });
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  // Lê o que veio num link. Passa pelo mesmo filtro da cópia de segurança; devolve null se não servir.
  function desempacotar(texto) {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(String(texto).replace(/-/g, '+').replace(/_/g, '/')))));
      const [lista] = juntar([], { salvos: [{ tipo: d.t, nome: d.n, valor: d.v, nota: d.o, feitos: d.f }] });
      return lista[0] || null;
    } catch (erro) { return null; }
  }
  UI.salvos = { listar, salvar, juntar, marcar, chavesDe, feitosDe, empacotar, desempacotar, cheio: () => listar().length >= MAXIMO,
    doEndereco: valor => listar().find(x => x.tipo === 'plano' && x.valor === valor) };

  const data = t => new Date(t).toLocaleDateString(L('pt-BR', 'en-US'), { day: 'numeric', month: 'short', year: 'numeric' });

  // Chave estável de cada passo (etapa, lado e moedas), para a marca de "feito" não mudar de passo
  // se os dados do jogo mudarem e o plano ganhar ou perder um passo. Passos iguais ganham um contador.
  function chavesDe(plano) {
    const vistos = {};
    return plano.passos.map(p => {
      const base = [p.etapa || (p.acabamento ? 'fim' : 'x'), p.lado || '', p.moedas.map(m => m[0]).join('+')].join('|');
      vistos[base] = (vistos[base] || 0) + 1;
      return vistos[base] > 1 ? `${base}#${vistos[base]}` : base;
    });
  }
  // Marcas antigas eram a posição do passo: viram chave na primeira leitura.
  function feitosDe(x, chaves) {
    return new Set((x.feitos || []).map(f => typeof f === 'number' ? chaves[f] : f).filter(f => chaves.includes(f)));
  }

  // Passos de um plano salvo, com caixas para marcar o que já foi feito.
  function passosDe(x) {
    const plano = UI.planoDoEndereco && UI.planoDoEndereco(x.valor);
    if (!plano) return `<p class="pergunta-ajuda">${L('Carregando o plano...', 'Loading the plan...')}</p>`;
    if (plano.problemas.length || !plano.passos.length) return `<p class="pergunta-ajuda">${L('Este plano não tem passos. Abra-o para ver o motivo.', 'This plan has no steps. Open it to see why.')}</p>`;
    const chaves = chavesDe(plano);
    const feitos = feitosDe(x, chaves);
    return `<ol class="salvo-passos">${plano.passos.map((p, i) => `<li><label><input type="checkbox" data-feito="${esc(chaves[i])}" ${feitos.has(chaves[i]) ? 'checked' : ''}>
      <span>${esc(p.titulo)}${p.moedas.length ? ` <small>${p.moedas.map(([n, q]) => `${q} × ${moeda(n)}`).join(' + ')}</small>` : ''}</span></label></li>`).join('')}</ol>
      <p class="pergunta-ajuda">${L('As moedas são as de uma passada de cada passo. Quase todo passo é sorteio e costuma pedir várias.', 'The currencies are for one pass of each step. Almost every step is a roll and usually takes several.')}</p>`;
  }

  function linha(x) {
    const plano = x.tipo === 'plano';
    return `<li data-salvo="${esc(x.id)}">
      <div><input class="salvo-nome" value="${esc(x.nome)}" maxlength="80" aria-label="${L('Nome', 'Name')}">
        <span class="salvo-data">${L('salvo em', 'saved on')} ${data(x.quando)}${plano && (x.feitos || []).length ? ` · ${L(`${x.feitos.length} passo(s) feito(s)`, `${x.feitos.length} step(s) done`)}` : ''}</span></div>
      <div class="salvo-acoes"><button class="botao" data-abrir>${L('Abrir', 'Open')}</button>
        <button class="botao secundario" data-compartilhar>${L('Copiar link', 'Copy link')}</button>
        <button class="botao secundario" data-apagar>${L('Apagar', 'Delete')}</button></div>
      <textarea class="salvo-nota" rows="2" maxlength="600" placeholder="${L('Anotações (opcional)', 'Notes (optional)')}" aria-label="${L('Anotações', 'Notes')}">${esc(x.nota || '')}</textarea>
      ${plano ? `<details class="salvo-detalhe" ${abertos.has(x.id) ? 'open' : ''}><summary>${L('Passos e moedas', 'Steps and currency')}</summary>${passosDe(x)}</details>
        <label class="salvo-compra"><input type="checkbox" data-compra ${x.foraDaLista ? '' : 'checked'}> ${L('Entra na lista de compras', 'Goes into the shopping list')}</label>` : ''}</li>`;
  }

  // Soma das moedas dos passos ainda não feitos, nos planos marcados.
  function listaDeCompras(lista) {
    const planos = lista.filter(x => x.tipo === 'plano' && !x.foraDaLista);
    if (!planos.length) return '';
    if (!UI.planoDoEndereco || typeof DADOS === 'undefined') return `<h2>${L('Lista de compras', 'Shopping list')}</h2><p class="pergunta-ajuda">${L('Carregando...', 'Loading...')}</p>`;
    const soma = new Map();
    let contados = 0;
    planos.forEach(x => {
      const plano = UI.planoDoEndereco(x.valor);
      if (!plano || plano.problemas.length) return;
      contados++;
      const chaves = chavesDe(plano);
      const feitos = feitosDe(x, chaves);
      plano.passos.forEach((p, i) => { if (!feitos.has(chaves[i])) p.moedas.forEach(([n, q]) => soma.set(n, (soma.get(n) || 0) + q)); });
    });
    const itens = [...soma].sort((a, b) => a[0].localeCompare(b[0]));
    if (!itens.length) return `<h2>${L('Lista de compras', 'Shopping list')}</h2><p class="pergunta-ajuda">${L('Nada a comprar: todos os passos dos planos marcados estão feitos.', 'Nothing to buy: every step of the checked plans is done.')}</p>`;
    const total = haPrecos() ? somar(itens) : null;
    return `<h2>${L('Lista de compras', 'Shopping list')}</h2>
      <p class="pergunta-ajuda">${L(`Moedas dos passos ainda não feitos em ${contados} plano(s), para uma passada de cada passo. É o mínimo para começar, não o custo final: quase todo passo é sorteio.`, `Currency for the steps not yet done in ${contados} plan(s), for one pass of each step. It is the minimum to start, not the final cost: almost every step is a roll.`)}</p>
      <ul class="lista-simples compras">${itens.map(([n, q]) => `<li>${q} × ${moeda(n)}${precoDe(n) !== undefined ? ` <small>(${emEx(precoDe(n) * q)})</small>` : ''}</li>`).join('')}</ul>
      ${total !== null ? `<p><b>${L('Total de uma passada', 'Total for one pass')}:</b> ${emEx(total)}${emDivinos(total)}</p>` : ''}`;
  }

  const abertos = new Set(); // planos com os passos abertos, para sobreviver ao redesenho

  // Link compartilhado: mostra o que veio e só guarda se a pessoa pedir.
  function telaReceber(dados) {
    recebido = desempacotar(dados);
    if (!recebido) {
      app.innerHTML = `<h1>${L('Salvos', 'Saved')}</h1><div class="aviso problema"><p>${L('Este link não traz um plano ou item que o site consiga ler. Ele pode ter sido cortado ao copiar.', 'This link does not carry a plan or item the site can read. It may have been cut off when copied.')}</p></div>
        <p><a class="botao" href="#/salvos">${L('Ver os meus salvos', 'See my saved list')}</a></p>`;
      return;
    }
    const plano = recebido.tipo === 'plano';
    const jaTem = listar().some(s => s.tipo === recebido.tipo && s.valor === recebido.valor);
    app.innerHTML = `<h1>${L('Alguém compartilhou com você', 'Someone shared this with you')}</h1>
      <p class="subtitulo">${plano ? L('Um plano do Planejar, com as anotações de quem mandou.', 'A plan from the Plan screen, with the sender\'s notes.') : L('Um item colado do jogo, com as anotações de quem mandou.', 'An item pasted from the game, with the sender\'s notes.')}</p>
      <dl class="ficha">
        <div class="destaque"><dt>${L('Nome', 'Name')}</dt><dd>${esc(recebido.nome)}</dd></div>
        ${recebido.nota ? `<div><dt>${L('Anotações', 'Notes')}</dt><dd class="recebido-nota">${esc(recebido.nota)}</dd></div>` : ''}
        ${plano && recebido.feitos.length ? `<div><dt>${L('Passos marcados como feitos', 'Steps ticked as done')}</dt><dd>${recebido.feitos.length}</dd></div>` : ''}
      </dl>
      ${plano ? '' : `<pre class="recebido-item">${esc(recebido.valor)}</pre>`}
      <p class="pergunta-ajuda">${L('O nome e as anotações foram escritos por quem mandou o link, não pelo site.', 'The name and the notes were written by whoever sent the link, not by the site.')}</p>
      <p class="item-acoes">
        ${jaTem ? `<a class="botao" href="#/salvos">${L('Já está nos seus salvos', 'Already in your saved list')} →</a>` : `<button class="botao" data-receber="guardar">${L('Guardar nos meus salvos', 'Keep in my saved list')}</button>`}
        <button class="botao secundario" data-receber="abrir">${L('Abrir sem guardar', 'Open without keeping')}</button>
      </p>
      <p id="salvos-aviso" class="pergunta-ajuda" aria-live="polite"></p>`;
  }
  let recebido = null;

  function telaSalvos(partes) {
    if (partes && partes[0] === 'trazer') { telaReceber(partes[1] || ''); return; }
    const lista = listar();
    if (lista.some(x => x.tipo === 'plano')) precisa('dados', 'precos');
    const bloco = (tipo, titulo, vazio) => {
      const l = lista.filter(x => x.tipo === tipo);
      return `<h2>${titulo}</h2>${l.length ? `<ul class="salvos">${l.map(linha).join('')}</ul>` : `<p class="pergunta-ajuda">${vazio}</p>`}`;
    };
    app.innerHTML = `
      <h1>${L('Salvos', 'Saved')}</h1>
      <p class="subtitulo">${L('Seus planos e itens guardados neste navegador. Não há conta: nada sai do seu aparelho.', 'Your plans and items kept in this browser. There is no account: nothing leaves your device.')}</p>
      <div class="aviso"><p>${L('O que está aqui existe só neste navegador e neste aparelho. Limpar os dados do navegador apaga tudo. Para guardar uma cópia ou levar para outro aparelho, use "Baixar cópia".', 'What is here exists only in this browser on this device. Clearing the browser data erases it all. To keep a copy or move it to another device, use "Download a copy".')}</p></div>
      ${lista.length >= MAXIMO ? `<div class="aviso"><p>${L(`A lista está cheia (${MAXIMO}). Apague algo para salvar mais.`, `The list is full (${MAXIMO}). Delete something to save more.`)}</p></div>` : ''}
      ${bloco('plano', L('Planos', 'Plans'), L('Nenhum plano salvo. No <a href="#/planejar">Planejar</a>, monte um plano e use "Salvar este plano".', 'No saved plans. In <a href="#/planejar">Plan</a>, build a plan and use "Save this plan".'))}
      <div id="salvos-compras">${listaDeCompras(lista)}</div>
      ${bloco('item', L('Itens', 'Items'), L('Nenhum item salvo. No <a href="#/item">Colar item</a>, cole um item e use "Salvar este item".', 'No saved items. In <a href="#/item">Paste item</a>, paste an item and use "Save this item".'))}
      <h2>${L('Cópia de segurança', 'Backup')}</h2>
      <p class="item-acoes">
        <button class="botao secundario" data-salvos="baixar" ${lista.length ? '' : 'disabled'}>${L('Baixar cópia', 'Download a copy')}</button>
        <button class="botao secundario" data-salvos="trazer">${L('Trazer de uma cópia', 'Restore from a copy')}</button>
        <input type="file" id="salvos-arquivo" accept="application/json,.json" hidden>
      </p>
      <p id="salvos-aviso" class="pergunta-ajuda" aria-live="polite"></p>`;
  }

  function avisar(texto) {
    const a = document.getElementById('salvos-aviso');
    if (a) a.textContent = texto;
  }

  app.addEventListener('click', e => {
    const receber = e.target.closest('[data-receber]');
    if (receber && recebido) {
      if (receber.dataset.receber === 'guardar') {
        const [lista, entrou] = juntar(listar(), { salvos: [recebido] });
        if (lista.length > MAXIMO) { avisar(L(`A lista está cheia (${MAXIMO}). Apague algo para guardar este.`, `The list is full (${MAXIMO}). Delete something to keep this one.`)); return; }
        if (entrou && !gravar(lista)) { avisar(L('O navegador não deixou gravar.', 'The browser did not allow saving.')); return; }
        location.hash = '#/salvos';
      } else if (recebido.tipo === 'plano') location.hash = recebido.valor;
      else { estado.textoItem = recebido.valor; location.hash = '#/item'; }
      return;
    }
    const li = e.target.closest('[data-salvo]');
    const compartilhar = li && e.target.closest('[data-compartilhar]');
    if (compartilhar) {
      const x = listar().find(s => s.id === li.dataset.salvo);
      if (!x) return;
      const link = location.href.split('#')[0] + '#/salvos/trazer/' + empacotar(x);
      const fim = ok => { compartilhar.textContent = ok ? L('Link copiado', 'Link copied') : L('Não deu para copiar', 'Could not copy'); };
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => fim(true), () => fim(false)); else fim(false);
      return;
    }
    if (li && e.target.closest('[data-abrir]')) {
      const x = listar().find(s => s.id === li.dataset.salvo);
      if (!x) return;
      if (x.tipo === 'plano') location.hash = x.valor;
      else { estado.textoItem = x.valor; location.hash = '#/item'; }
      return;
    }
    const apagar = li && e.target.closest('[data-apagar]');
    if (apagar) {
      // Pede um segundo clique antes de apagar: não há como desfazer.
      if (!apagar.dataset.certeza) {
        apagar.dataset.certeza = '1';
        apagar.textContent = L('Apagar mesmo?', 'Really delete?');
        return;
      }
      gravar(listar().filter(s => s.id !== li.dataset.salvo));
      telaSalvos();
      return;
    }
    const acao = e.target.closest('[data-salvos]');
    if (!acao) return;
    if (acao.dataset.salvos === 'baixar') {
      const blob = new Blob([JSON.stringify({ exaltaria: 1, salvos: listar() }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'exaltaria-salvos.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else document.getElementById('salvos-arquivo').click();
  });

  app.addEventListener('toggle', e => {
    const li = e.target.closest && e.target.closest('[data-salvo]');
    if (li && e.target.classList.contains('salvo-detalhe')) abertos[e.target.open ? 'add' : 'delete'](li.dataset.salvo);
  }, true);

  app.addEventListener('change', e => {
    const dono = e.target.closest('[data-salvo]');
    if (dono && (e.target.matches('[data-feito], [data-compra], .salvo-nota'))) {
      const lista = listar();
      const x = lista.find(s => s.id === dono.dataset.salvo);
      if (!x) return;
      if (e.target.matches('.salvo-nota')) x.nota = e.target.value.slice(0, 600);
      else if (e.target.matches('[data-compra]')) x.foraDaLista = !e.target.checked;
      else {
        marcar(x.id, UI.planoDoEndereco && UI.planoDoEndereco(x.valor), e.target.dataset.feito, e.target.checked);
        const compras = document.getElementById('salvos-compras');
        if (compras) compras.innerHTML = listaDeCompras(listar());
        return;
      }
      gravar(lista);
      const compras = document.getElementById('salvos-compras');
      if (compras && !e.target.matches('.salvo-nota')) compras.innerHTML = listaDeCompras(lista);
      return;
    }
    if (e.target.classList.contains('salvo-nome')) {
      const li = e.target.closest('[data-salvo]');
      const lista = listar();
      const x = lista.find(s => s.id === li.dataset.salvo);
      if (x) { x.nome = e.target.value.trim().slice(0, 80) || x.nome; gravar(lista); e.target.value = x.nome; }
      return;
    }
    if (e.target.id !== 'salvos-arquivo' || !e.target.files[0]) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      let copia = null;
      try { copia = JSON.parse(leitor.result); } catch (err) { copia = null; }
      const [lista, entrou, validos] = juntar(listar(), copia);
      const novos = { length: validos };
      if (!validos) { avisar(L('Esse arquivo não é uma cópia do Exaltaria ou está vazio.', 'That file is not an Exaltaria copy, or it is empty.')); return; }
      const ok = gravar(lista);
      telaSalvos();
      avisar(!ok ? L('O navegador não deixou gravar.', 'The browser did not allow saving.') : L(`${entrou} de ${novos.length} entraram; os outros já estavam aqui.`, `${entrou} of ${novos.length} added; the others were already here.`));
    };
    leitor.readAsText(e.target.files[0]);
  });

  UI.telas.salvos = telaSalvos;
})();
