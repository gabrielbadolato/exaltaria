/*
 * Idioma da interface: português ('pt') ou inglês ('en').
 * A escolha fica no navegador; sem escolha, vale o idioma do navegador (pt* = português).
 * Todo texto de interface no código passa por L(pt, en). O conteúdo escrito à mão
 * (receitas, glossário) fica em js/data.js (pt) e js/data.en.js (en), com a mesma estrutura.
 * Nomes de moedas, mods e bases ficam em inglês nos dois idiomas, como no jogo.
 */
const LINGUA = (function () {
  'use strict';
  if (typeof LINGUA_FORCADA !== 'undefined') return LINGUA_FORCADA; // usado pelos testes
  try {
    const pedido = (typeof location !== 'undefined' && /[?&]lang=(pt|en)\b/.exec(location.search) || [])[1];
    if (pedido) {
      localStorage.setItem('exaltaria-lingua', pedido);
      // Escolha guardada: tira o ?lang= do endereço, para um link copiado não impor o idioma a quem o recebe.
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url.toString());
    }
    const salvo = localStorage.getItem('exaltaria-lingua');
    if (salvo === 'pt' || salvo === 'en') return salvo;
    return /^pt\b/i.test(navigator.language || 'pt') ? 'pt' : 'en';
  } catch (e) {
    return 'pt';
  }
})();

// L('texto em português', 'English text'): devolve o texto do idioma atual.
const L = (pt, en) => (LINGUA === 'en' && en !== undefined ? en : pt);

function trocarLingua(nova) {
  try { localStorage.setItem('exaltaria-lingua', nova); } catch (e) { /* sem armazenamento: vale só o endereço */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', nova);
  location.href = url.toString();
}
