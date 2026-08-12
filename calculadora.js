const prompt = require('prompt-sync')();

function main() {
    const menu = parseInt(prompt("Você deseja realizar qual operação matemática?\nSoma: 1\nSubtração: 2\nMultiplicação: 3\nDivisão: 4\n"));
    
    if(menu === 1) { console.log(soma()); }
    else if(menu === 2) { console.log(subtracao()); }
    else if(menu === 3) { console.log(multiplicacao()); }
    else if(menu === 4) { console.log(divisao()); }
    else { 
        console.log("Resultado inesperado. Tente novamente.\n");
        main();
    }
}

function soma() {
    const parcela1 = parseFloat(prompt("Digite o primeiro número da soma (parcela): "));
    const parcela2 = parseFloat(prompt("Digite o segundo número (parcela): "));
    return parcela1 + parcela2;
}

function subtracao() {
    const minuendo = parseFloat(prompt("Digite o primeiro número da subtração (minuendo): "));
    const subtraendo = parseFloat(prompt("Digite o segundo número (subtraendo): "));
    return minuendo - subtraendo;
}

function multiplicacao() {
    const multiplicando = parseFloat(prompt("Digite o primeiro número da multiplicação (multiplicando): "));
    const multiplicador = parseFloat(prompt("Digite o segundo número (multiplicador): "));
    return multiplicando * multiplicador;
}

function divisao() {
    const dividendo = parseFloat(prompt("Digite o primeiro número da divisão (dividendo): "));
    const divisor = parseFloat(prompt("Digite o segundo número (divisor): "));
    
   
    if (divisor === 0) {
        return "Erro: Não é possível dividir por zero.";
    }
    
    const quociente = dividendo / divisor;
    const resto = dividendo % divisor;
    return `O quociente é ${quociente}, e o resto é ${resto}`;
}

main();
