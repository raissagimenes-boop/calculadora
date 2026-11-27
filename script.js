const viantigo = document.getElementById('viantigo');
const viatual = document.getElementById('viatual');

const b7 = document.getElementById('b7');
const b8 = document.getElementById('b8');
const b9 = document.getElementById('b9');
const bdiv = document.getElementById('bdiv');

const b4 = document.getElementById('b4');
const b5 = document.getElementById('b5');
const b6 = document.getElementById('b6');
const bmult = document.getElementById('bmult');

const b1 = document.getElementById('b1');
const b2 = document.getElementById('b2');
const b3 = document.getElementById('b3');
const bsub = document.getElementById('bsub');

const bzera = document.getElementById('bzera');
const b0 = document.getElementById('b0');
const bigual = document.getElementById('bigual');
const bsoma = document.getElementById('bsoma');

b1.addEventListener('click', acionamento1);
b2.addEventListener('click', acionamento2);
b3.addEventListener('click', acionamento3);
b4.addEventListener('click', acionamento4);
b5.addEventListener('click', acionamento5);
b6.addEventListener('click', acionamento6);
b7.addEventListener('click', acionamento7);
b8.addEventListener('click', acionamento8);
b9.addEventListener('click', acionamento9);
b0.addEventListener('click', acionamento0);

bdiv.addEventListener('click', divisao);
bmult.addEventListener('click', multiplicacao);
bsub.addEventListener('click', subtracao);
bsoma.addEventListener('click', soma);

bzera.addEventListener('click', zerar);
bigual.addEventListener('click', calcular);

var calc1 = '';
var antes = '';
var operacao = '';
var resultado;

function acionamento1() { calc1 += '1'; viatual.innerText = calc1; }
function acionamento2() { calc1 += '2'; viatual.innerText = calc1; }
function acionamento3() { calc1 += '3'; viatual.innerText = calc1; }
function acionamento4() { calc1 += '4'; viatual.innerText = calc1; }
function acionamento5() { calc1 += '5'; viatual.innerText = calc1; }
function acionamento6() { calc1 += '6'; viatual.innerText = calc1; }
function acionamento7() { calc1 += '7'; viatual.innerText = calc1; }
function acionamento8() { calc1 += '8'; viatual.innerText = calc1; }
function acionamento9() { calc1 += '9'; viatual.innerText = calc1; }
function acionamento0() { calc1 += '0'; viatual.innerText = calc1; }

function divisao() {
  viantigo.innerText = calc1;
  antes = calc1;
  operacao = 'div';
  calc1 = '';
  viatual.innerText = '';
}

function multiplicacao() {
  viantigo.innerText = calc1;
  antes = calc1;
  operacao = 'mult';
  calc1 = '';
  viatual.innerText = '';
}

function subtracao() {
  viantigo.innerText = calc1;
  antes = calc1;
  operacao = 'sub';
  calc1 = '';
  viatual.innerText = '';
}

function soma() {
  viantigo.innerText = calc1;
  antes = calc1;
  operacao = 'soma';
  calc1 = '';
  viatual.innerText = '';
}

function zerar() {
  viantigo.innerText = '';
  viatual.innerText = '';
  calc1 = '';
  antes = '';
  resultado = '';
  operacao = '';
}

function calcular() {
  if (operacao === 'div') {
    resultado = antes / calc1;
  }

  if (operacao === 'mult') {
    resultado = antes * calc1;
  }

  if (operacao === 'soma') {
    resultado = (antes * 1) + (calc1 * 1);
  }

  if (operacao === 'sub') {
    resultado = antes - calc1;
  }

  viatual.innerText = resultado;
  viantigo.innerText = '';
  calc1 = String(resultado);
  antes = '';
  operacao = '';
}
