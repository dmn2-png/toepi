const prompt = require('prompt-sync') ();

function main() {
    const menu = parseInt(prompt("Você deseja realizar qual operação matemática?\nSoma: 1\nSubtração: 2\nMultiplicação: 3\nDivisão: 4"));
    if(menu === 1) { console.log(soma());}
    if(menu === 2) { console.log(subtracao());}
    if(menu === 3) { console.log(multiplicacao());}
    if(menu === 4) { console.log(divisao());}
    if(menu !== 1 && menu !== 2 && menu !== 3 && menu !== 4) { 
        console.log("Resultado inesperado. Tente novamente.");
        main();
    }

}

function soma() {
    const parcela1 = parseFloat(prompt("Digite o primeiro número da soma (parcela)"));
    const parcela2 = parseFloat(prompt("Digite o segundo número (parcela)"));
    const soma = parcela1 + parcela2;
    return soma;
}


function subtracao() {
    const minuendo = parseFloat(prompt("Digite o primeiro número da subtração (minuendo)"));
    const subtraendo = parseFloat(prompt("Digite o segundo número (subtraendo)"));
    const resto = minuendo - subtraendo;
    return resto;
}

function multiplicacao() {
    const multiplicando = parseFloat(prompt("Digite o primeiro número da multiplicação (multiplicando)"));
    const multiplicador = parseFloat(prompt("Digite o segundo número (multiplicador)"));
    const produto = multiplicando * multiplicador;
    return produto;
}

function divisao() {
    const dividendo = parseFloat(prompt("Digite o primeiro número da divisão (dividendo)"));
    const divisor = parseFloat(prompt("Digite o segundo número (divisor)"));
    const quociente = dividendo / divisor;
    const resto = dividendo % divisor;
    return (`O quociente é ${quociente}, e o resto é ${resto}`);
}

main();