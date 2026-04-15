const terminal = document.getElementById('terminal');
const input = document.getElementById('input');

let state = {
  energia: 100,
  foco: 100,
  dinheiro: 0,
  anonimato: 100,
  sanidade: 100,
  nivel: 0,
  etapa: 'intro'
};

function print(text) {
  const div = document.createElement('div');
  div.className = 'line';
  div.innerText = text;
  terminal.appendChild(div);
  window.scrollTo(0, document.body.scrollHeight);
}

function intro() {
  print('> Sistema iniciado...');
  print('> Você não falhou. Só nunca jogou o jogo certo.');
  print('> Digite: entrar');
}

function startGame() {
  state.etapa = 'menu';
  print('> Bem-vindo ao NULL CLUB');
  print('> Nível 0 — Ghost');
  showMenu();
}

function showMenu() {
  print('');
  print('Escolha uma ação:');
  print('1 - Trabalhar (ganhar dinheiro)');
  print('2 - Hackear alvo');
  print('3 - Descansar');
  print('4 - Status');
}

function trabalhar() {
  state.dinheiro += 20;
  state.energia -= 10;
  print('> Você trabalhou... dinheiro +20');}

function descansar() {
  state.energia += 15;
  state.sanidade += 5;
  print('> Você descansou...');
}

function hackear() {
  print('> Iniciando invasão...');
  const senha = '1234';
  state.etapa = 'hack';
  state.senha = senha;
  print('> Digite a senha (dica: 4 dígitos)');
}

function verificarHack(inputSenha) {
  if (inputSenha === state.senha) {
    print('> Acesso concedido');
    state.dinheiro += 100;
    state.anonimato -= 10;
    state.sanidade -= 5;
  } else {
    print('> Acesso negado');
    state.sanidade -= 10;
  }
  state.etapa = 'menu';
  showMenu();
}

function status() {
  print(`Energia: ${state.energia}`);
  print(`Foco: ${state.foco}`);
  print(`Dinheiro: ${state.dinheiro}`);
  print(`Anonimato: ${state.anonimato}`);
  print(`Sanidade: ${state.sanidade}`);
}

input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const value = input.value;
    print('> ' + value);
    input.value = '';

    if (state.etapa === 'intro') {
      if (value === 'entrar') startGame();
    }
    else if (state.etapa === 'menu') {
      if (value === '1') trabalhar();
      else if (value === '2') hackear();
      else if (value === '3') descansar();
      else if (value === '4') status();
    }
    else if (state.etapa === 'hack') {
      verificarHack(value);
    }
  }
});

intro();