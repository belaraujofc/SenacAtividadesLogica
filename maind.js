let nome = ['Adrina', 'Luana', 'Rita', 'Vitória','Helena'];
let idade =[ 15, 23, 10, 16, 38]
const maiores = idade.filter (n=> n >18);

console.log (maiores)

let posicao = idade.indexOf(38)
console.log (posicao);

let posicao1 = idade.indexOf(23)
console.log (posicao1);


console.log (nome[posicao1]+' tem ' + idade [posicao1] + ' anos.');
console.log (nome[posicao]+' tem ' + idade [posicao] + ' anos.');


//////////

const nomes = ['Adrina', 'Luana', 'Rita', 'Vitória','Helena'];
const idade =[ 15, 23, 10, 16, 38];
let qMaiores= 0;
const maior = [];

for (let i= 0; i < nomes.length; i++){
    if(idade[i]> 18){
        qMaiores++;
        maior.push(i);
    }
}
