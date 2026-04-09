alert("MM- Madeira Molhada");
alert("Exemplo IF");
var numero1 = parseInt(prompt("Digite um valor"));
var numero2 = parseInt(prompt("Digite outro valor"));
var resultado = 0;
if (numero1 > numero2) {
  resultado = numero1 - numero2;
  alert("resultado é:" + resultado);
} else {
  resultado = numero2 - numero1;
  alert("O resultado é:" + resultado);
}
