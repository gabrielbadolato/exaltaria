// Tela Feedback. O site não tem servidor: as respostas vão para um Google Forms do dono do
// projeto ("Exaltaria - Feedback"), sem conta e sem identificar quem enviou. As respostas ficam
// na aba Respostas do formulário (dá para ligar a uma planilha). Quem preferir pode abrir uma
// issue pública no GitHub ou copiar o texto.
(function () {
  const { app, esc } = UI;
  const REPO = 'https://github.com/gabrielbadolato/exaltaria/issues';
  const FORMS = 'https://docs.google.com/forms/d/e/1FAIpQLSe8TUoH7lTIxADYmofhVMeVhPRJ_w870LZtRta1YrGjVdaF1A/formResponse';
  // Campo do formulário -> id da pergunta no Google Forms.
  const CAMPOS = { mensagem: 879115205, tipo: 67994174, tela: 452203923, experiencia: 1558491052, contexto: 1237088806 };
  const MAXIMO = 3000;

  const TIPOS = [
    ['erro', L('Algo está errado', 'Something is wrong')],
    ['confuso', L('Não entendi alguma coisa', 'Something was unclear')],
    ['sugestao', L('Sugestão', 'Suggestion')],
    ['outro', L('Outro', 'Other')]
  ];
  const NIVEIS = [
    ['', L('Prefiro não dizer', 'Rather not say')],
    ['nunca', L('Nunca craftei', 'Never crafted')],
    ['basico', L('Sei o básico', 'I know the basics')],
    ['experiente', L('Crafto com frequência', 'I craft often')]
  ];
  const TELAS = [
    ['geral', L('O site em geral', 'The site in general')],
    ['inicio', L('Início e assistente', 'Home and wizard')],
    ['item', L('Colar item', 'Paste item')],
    ['planejar', L('Planejar', 'Plan')],
    ['bases', 'Bases'],
    ['fundamentos', L('Comece aqui', 'Start here')],
    ['glossario', L('Glossário', 'Glossary')]
  ];

  function opcoes(lista) {
    return lista.map(([v, n]) => `<option value="${esc(v)}">${esc(n)}</option>`).join('');
  }

  function telaFeedback() {
    const receitas = RECEITAS.map(r => ['receita:' + r.id, r.titulo]);
    app.innerHTML = `<h1>Feedback</h1>
      <p class="subtitulo">${L('Achou um erro, ficou perdido em algum passo ou tem uma ideia? Conte aqui. Cada resposta ajuda a decidir o que melhorar.', 'Found a mistake, got lost on a step or have an idea? Tell us here. Every answer helps decide what to improve.')}</p>
      <form id="feedback" class="formulario">
        <label>${L('Sobre o que é', 'What it is about')}
          <select id="fb-tipo">${opcoes(TIPOS)}</select></label>
        <label>${L('Em que parte do site', 'Which part of the site')}
          <select id="fb-tela">${opcoes(TELAS)}<optgroup label="${L('Receitas', 'Recipes')}">${opcoes(receitas)}</optgroup></select></label>
        <label>${L('Sua experiência com craft', 'Your crafting experience')}
          <select id="fb-nivel">${opcoes(NIVEIS)}</select></label>
        <label>${L('Sua mensagem', 'Your message')}
          <textarea id="fb-texto" rows="7" maxlength="${MAXIMO}" required placeholder="${L('O que aconteceu, o que você esperava, o que faltou…', 'What happened, what you expected, what was missing…')}"></textarea></label>
        <div class="acoes">
          <button class="botao" type="submit">${L('Enviar', 'Send')} →</button>
          <button class="botao secundario" type="button" id="fb-copiar">${L('Copiar o texto', 'Copy the text')}</button>
          <button class="botao secundario" type="button" id="fb-github">${L('Abrir no GitHub', 'Open on GitHub')}</button>
        </div>
        <p class="pergunta-ajuda" id="fb-aviso" role="status"></p>
      </form>
      <div class="aviso"><p>${L('<b>Como funciona:</b> "Enviar" manda a mensagem para um formulário do Google Forms do autor do site. Não precisa de conta e não pede nome nem e-mail: vão só o que você escolheu e escreveu acima, o idioma e a versão do site. Não escreva dados pessoais. "Abrir no GitHub" é para quem prefere registrar em público e acompanhar a resposta.', '<b>How it works:</b> "Send" posts the message to a Google Forms form owned by the site\'s author. No account is needed and it does not ask for a name or e-mail: only what you chose and wrote above, the language and the site version are sent. Do not include personal data. "Open on GitHub" is for those who prefer to file it in public and follow the reply.')}</p>`;
  }

  function valor(id) { return document.getElementById(id); }
  function rotulo(id) { const s = valor(id); return s.options[s.selectedIndex].text; }

  function montar() {
    const texto = valor('fb-texto').value.trim();
    if (!texto) return null;
    const versao = (document.querySelector('script[src*="app.js"]') || { src: '' }).src.split('v=')[1] || '?';
    return {
      titulo: `[Feedback] ${rotulo('fb-tipo')}: ${rotulo('fb-tela')}`.slice(0, 120),
      corpo: [
        texto, '', '---',
        `tipo: ${valor('fb-tipo').value}`,
        `tela: ${valor('fb-tela').value}`,
        `experiencia: ${valor('fb-nivel').value || '-'}`,
        `idioma: ${LINGUA}`,
        `versao: ${versao}`
      ].join('\n')
    };
  }

  function avisar(msg) { valor('fb-aviso').textContent = msg; }
  const FALTA = () => avisar(L('Escreva a mensagem primeiro.', 'Write the message first.'));

  document.addEventListener('submit', e => {
    if (e.target.id !== 'feedback') return;
    e.preventDefault();
    const f = montar();
    if (!f) return FALTA();
    const botao = e.target.querySelector('button[type=submit]');
    const dados = new URLSearchParams();
    dados.set('entry.' + CAMPOS.mensagem, valor('fb-texto').value.trim());
    dados.set('entry.' + CAMPOS.tipo, valor('fb-tipo').value);
    dados.set('entry.' + CAMPOS.tela, valor('fb-tela').value);
    dados.set('entry.' + CAMPOS.experiencia, valor('fb-nivel').value || '-');
    dados.set('entry.' + CAMPOS.contexto, f.corpo.split('\n').slice(-2).join(' | '));
    botao.disabled = true;
    avisar(L('Enviando…', 'Sending…'));
    // A resposta do Google não pode ser lida daqui (no-cors): só dá para saber se a rede falhou.
    fetch(FORMS, { method: 'POST', mode: 'no-cors', body: dados }).then(() => {
      valor('fb-texto').value = '';
      avisar(L('Enviado. Obrigado!', 'Sent. Thank you!'));
    }, () => {
      avisar(L('Não consegui enviar. Confira a conexão, ou use "Copiar o texto".', 'Could not send. Check your connection, or use "Copy the text".'));
    }).then(() => { botao.disabled = false; });
  });

  document.addEventListener('click', e => {
    if (e.target.id !== 'fb-github') return;
    const f = montar();
    if (!f) return FALTA();
    window.open(`${REPO}/new?title=${encodeURIComponent(f.titulo)}&body=${encodeURIComponent(f.corpo)}`, '_blank', 'noopener');
    avisar(L('Abri o GitHub em outra aba. Lá a mensagem fica pública e só é enviada quando você confirmar.', 'GitHub opened in another tab. There the message is public and is only sent when you confirm.'));
  });

  document.addEventListener('click', e => {
    if (e.target.id !== 'fb-copiar') return;
    const f = montar();
    if (!f) return FALTA();
    const tudo = f.titulo + '\n\n' + f.corpo;
    const ok = () => avisar(L('Texto copiado. Cole onde quiser enviar.', 'Text copied. Paste it wherever you want to send it.'));
    const falhou = () => avisar(L('Não consegui copiar. Selecione o texto e copie à mão.', 'Could not copy. Select the text and copy it by hand.'));
    if (navigator.clipboard) navigator.clipboard.writeText(tudo).then(ok, falhou); else falhou();
  });

  UI.telas.feedback = telaFeedback;
})();
