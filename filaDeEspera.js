/*Fila de espera com limite (while)
Dado um array fila de nomes e uma capacidadeMaxima, simule o atendimento removendo pessoas da frente até esvaziar a fila ou atingir o limite de atendimentos do turno. Retorne quantos foram atendidos e quem sobrou.*/

import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({ input: stdin, output: stdout });

const fila = [];
const capacidadeMaxima = 5;   // limite de atendimentos do turno
let totalAtendidos = 0;       // acumula entre turnos, se quiser

const menu = `
===== MENU =====
1 - Inserir nome
2 - Ver quem está na fila
3 - Sair da fila
4 - Iniciar atendimento
5 - Relatório de atendimentos
6 - Fechar programa
================
`;

let opcao;

do {
  console.log(menu);
  opcao = Number(await rl.question('Escolha uma opção: '));

  switch (opcao) {
    case 1: {
      const nome = (await rl.question('Insira seu nome: ')).trim();
      if (!nome) { console.log('Nome inválido.'); break; }
      fila.push(nome);
      console.log(`Olá, ${nome}! Você é o ${fila.length}º da fila, aguarde a sua vez!`);
      break;
    }

    case 2: {
      if (fila.length === 0) console.log('A fila está vazia.');
      else {
        console.log('\n--- Fila atual ---');
        fila.forEach((n, i) => console.log(`${i + 1}º - ${n}`));
      }
      break;
    }

    case 3: {
      if (fila.length === 0) { console.log('Fila já está vazia.'); break; }
      const nome = (await rl.question('Quem vai sair da fila? ')).trim();
      const idx = fila.indexOf(nome);
      if (idx === -1) console.log(`"${nome}" não está na fila.`);
      else { fila.splice(idx, 1); console.log(`${nome} saiu da fila.`); }
      break;
    }

    case 4: {
      if (fila.length === 0) { console.log('Nada a atender.'); break; }
      let atendidosNoTurno = 0;
      while (fila.length > 0 && atendidosNoTurno < capacidadeMaxima) {
        const pessoa = fila.shift();        // remove da frente
        atendidosNoTurno++;
        totalAtendidos++;
        console.log(`Atendendo (${atendidosNoTurno}/${capacidadeMaxima}): ${pessoa}`);
      }
      if (fila.length > 0) console.log(`Turno encerrado. Ainda restam ${fila.length} na fila.`);
      else console.log('Fila totalmente atendida!');
      break;
    }

    case 5: {
      console.log('\n--- Relatório ---');
      console.log(`Total atendidos: ${totalAtendidos}`);
      console.log(`Ainda na fila: ${fila.length}`);
      if (fila.length > 0) console.log('Sobraram: ' + fila.join(', '));
      break;
    }

    case 6:
      console.log('Fechando programa...');
      break;

    default:
      console.log('❌ Opção inválida!');
  }
} while (opcao !== 6);

rl.close();