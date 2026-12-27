/*
Calculadora de troco e resto:
Receba valorCompra e valorPago. Calcule o troco e use operadores aritméticos/de atribuição para informar se o pagamento foi exato, insuficiente (quanto falta) ou se houve troco.
*/ 

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({input, output});

const valorCompra = Number (await rl.question('Qual é o valor da compra?'));
const valorPago = Number (await rl.question('Insira o valor pago:'));

rl.close();

if (Number.isNaN(valorCompra) || Number.isNaN(valorPago )){
    console.log('Digite apenas números!');
} else if (valorCompra<=0 || valorPago <= 0){
    console.log('Digite um valor válido!');
} else {
    calcularVAlor(valorCompra,valorPago);
}

function calcularVAlor(){

    let valorTroco = valorCompra - valorPago;

    if (valorTroco === 0){
        console.log('Pagamento feito com sucesso! não há troco para receber')
    } else if (valorTroco < 0){
        valorTroco *= -1;
        console.log(`Pagamento feito com sucesso! seu troco é de ${valorTroco} reais`)
    } else {
        console.log(`Pagamento insuficiente! Faltam ${valorTroco} reais`)
    }
}
