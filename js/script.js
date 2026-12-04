// pega todos os elementos que vão ser manipulados
const secoes = document.querySelectorAll('.pagina');
const linksMenu = document.querySelectorAll('.link-menu');
const btnTema = document.getElementById('btn-tema');
const btnMenu = document.getElementById('btn-menu');
const menuLinks = document.getElementById('menu-links');
const formulario = document.getElementById('formulario-contato');
const modalFundo = document.getElementById('modal-fundo');
const btnFecharModal = document.getElementById('btn-fechar-modal');


// troca de seção - esconde todas e mostra só a clicada
function mostrarSecao(idSecao) {
  secoes.forEach(s => s.classList.remove('ativa'));
  linksMenu.forEach(l => l.classList.remove('ativo'));

  const secaoAlvo = document.getElementById(idSecao);
  if (secaoAlvo) secaoAlvo.classList.add('ativa');

  const linkAtivo = document.querySelector(`.link-menu[data-secao="${idSecao}"]`);
  if (linkAtivo) linkAtivo.classList.add('ativo');
}

// adiciona o evento de clique em cada link do menu
linksMenu.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault(); // evita o comportamento padrão do href
    const secao = link.getAttribute('data-secao');
    mostrarSecao(secao);

    // fecha o menu mobile se estiver aberto
    menuLinks.classList.remove('aberto');
    btnMenu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', false);
  });
});

// logo também navega para a seção "sobre"
document.querySelector('.menu-logo').addEventListener('click', (e) => {
  e.preventDefault();
  mostrarSecao('sobre');
});


// tema claro/escuro - salva a preferência no localStorage
function aplicarTema(tema) {
  if (tema === 'escuro') {
    document.body.classList.add('tema-escuro');
    btnTema.textContent = 'Tema Claro';
  } else {
    document.body.classList.remove('tema-escuro');
    btnTema.textContent = 'Tema Escuro';
  }
  localStorage.setItem('tema', tema);
}

// carrega o tema salvo ou usa a preferência do sistema
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
  aplicarTema(temaSalvo);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  aplicarTema('escuro');
} else {
  aplicarTema('claro');
}

btnTema.addEventListener('click', () => {
  const temaAtual = document.body.classList.contains('tema-escuro') ? 'escuro' : 'claro';
  aplicarTema(temaAtual === 'escuro' ? 'claro' : 'escuro');
});


// menu hamburguer para mobile
btnMenu.addEventListener('click', () => {
  const estaAberto = menuLinks.classList.toggle('aberto');
  btnMenu.classList.toggle('aberto', estaAberto);
  btnMenu.setAttribute('aria-expanded', estaAberto);
});


// ===== efeitos futuristas =====

// texto digitado no hero - alterna entre frases de cargo
const frasesCargo = [
  'Desenvolvedor Fullstack · Sistemas com IA Generativa · São Paulo, SP',
  'Spring Boot · React · Node.js · IA Generativa',
  'Agentes de IA · RAG · Tool Calling · Voz',
  'APIs Inteligentes · Arquitetura Limpa · Cloud'
];
const elDigitado = document.getElementById('texto-digitado');
let indiceFrase = 0, posLetra = 0, apagando = false;

function digitar() {
  const frase = frasesCargo[indiceFrase];
  if (!apagando) {
    elDigitado.textContent = frase.slice(0, ++posLetra);
    if (posLetra === frase.length) { apagando = true; return setTimeout(digitar, 2200); }
    return setTimeout(digitar, 45 + Math.random() * 40);
  }
  elDigitado.textContent = frase.slice(0, --posLetra);
  if (posLetra === 0) { apagando = false; indiceFrase = (indiceFrase + 1) % frasesCargo.length; }
  setTimeout(digitar, 22);
}
digitar();

// tilt 3D nos cards de projeto - seguem o mouse
const cardsProjeto = document.querySelectorAll('.card-projeto');
cardsProjeto.forEach(card => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.setProperty('--rx', `${-py * 8}deg`);
    card.style.setProperty('--ry', `${px * 10}deg`);
    card.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    card.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
});

// validação do formulário de contato
function mostrarErro(input, mensagem) {
  input.classList.add('erro');
  const spanErro = input.parentElement.querySelector('.erro-campo');
  if (spanErro) {
    spanErro.textContent = mensagem;
    spanErro.classList.add('visivel');
  }
}

function limparErro(input) {
  input.classList.remove('erro');
  const spanErro = input.parentElement.querySelector('.erro-campo');
  if (spanErro) spanErro.classList.remove('visivel');
}

// valida formato de e-mail com regex
function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// remove erro conforme o usuário digita
formulario.querySelectorAll('input, textarea').forEach(campo => {
  campo.addEventListener('input', () => limparErro(campo));
});

formulario.addEventListener('submit', (e) => {
  e.preventDefault(); // evita recarregar a página

  const nome = document.getElementById('campo-nome');
  const email = document.getElementById('campo-email');
  const mensagem = document.getElementById('campo-mensagem');

  let valido = true;

  if (!nome.value.trim()) {
    mostrarErro(nome, 'Por favor, informe seu nome.');
    valido = false;
  } else if (nome.value.trim().length < 2) {
    mostrarErro(nome, 'O nome deve ter pelo menos 2 caracteres.');
    valido = false;
  }

  if (!email.value.trim()) {
    mostrarErro(email, 'Por favor, informe seu e-mail.');
    valido = false;
  } else if (!emailValido(email.value.trim())) {
    mostrarErro(email, 'Informe um e-mail válido. Ex: usuario@dominio.com');
    valido = false;
  }

  if (!mensagem.value.trim()) {
    mostrarErro(mensagem, 'Por favor, escreva sua mensagem.');
    valido = false;
  } else if (mensagem.value.trim().length < 10) {
    mostrarErro(mensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    valido = false;
  }

  if (valido) {
    formulario.reset();
    modalFundo.classList.add('visivel'); // exibe modal de confirmação
  }
});

// fecha o modal
btnFecharModal.addEventListener('click', () => {
  modalFundo.classList.remove('visivel');
});

// fecha clicando fora da caixa do modal
modalFundo.addEventListener('click', (e) => {
  if (e.target === modalFundo) modalFundo.classList.remove('visivel');
});

// fecha com Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modalFundo.classList.remove('visivel');
});
