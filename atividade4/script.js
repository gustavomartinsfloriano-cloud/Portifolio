let numero;
let resultado;

function parOuImpar() {
  numero = Number(prompt("Informe um número:"));
  resultado = numero % 2;

  if (numero === 67) {
    alert("Você digitou o número especial 67!");
  } else if (resultado === 0) {
    alert("O número " + numero + " é PAR.");
  } else {
    alert("O número " + numero + " é ÍMPAR.");
  }
}

parOuImpar();
