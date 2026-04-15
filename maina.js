const lista = [10,20];
for(let i=0; i< lista.length;i++){
    console.log(lista[i]);
}

lista.push(30);
for(let i=0; i<lista.length; i++){
    console.log(lista[i])
}

const fim = lista.pop();
for(let i = 0; i<lista.length; i++){
    console.log(lista[i])
}

console.log('fim: '+ fim );

lista.unshift(5);
for(let i=0; i<lista.length; i++){
    console.log(lista[i])
}

const ini = lista.shift();
for(let i=0; i< lista.length; i++){
     console.log(lista[i])
}

console.log('inicio: '+ ini)

const pos = lista.indexOf(20);
console.log (pos)

const contem = lista.includes(10)
for(let i=0; i< lista.length; i++){
     console.log(lista[i])
}