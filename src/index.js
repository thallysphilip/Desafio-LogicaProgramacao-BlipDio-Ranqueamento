let winBalance;
let message;
let Wins;
let defeats;

const { parse } = require('path');
const readline = require('readline');
const { resourceLimits } = require('worker_threads');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o numero de vitorias: ', (answer) => {
    Wins = parseInt(answer);


    rl.question('Digite o numero de derrotas: ', (answer) => {
        defeats = parseInt(answer);

        winsBalanceCounter(Wins, defeats);


        rl.close();
    });
});


function winsBalanceCounter(Wins, defeats) {
    winBalance = Wins - defeats;
    parseInt(winBalance);

    switch (true) {

        case winBalance <= 10:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Ferro`);
            break;

        case winBalance <= 20:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Bronze`);
            break;

        case winBalance <= 50:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Prata`);
            break;

        case winBalance <= 80:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Ouro`);
            break;

        case winBalance <= 90:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Diamante`);
            break;

        case winBalance <= 100:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Lendário`);
            break;

        default:
            result = console.log(`O Herói tem de saldo de ${winBalance} está no nível de Imortal`);
    }
    return result;
}


