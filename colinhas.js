// primeiro codigo em js

console.log ("ola mundo");

// variaveis e tipos 

let nome ="gu"; //variavel que pode mudar
const nome2 = "gu1"; //variavel que nao pode mudar
var nome3 = "gu3"; //variavel que pode mudar, porem nao é mais usado

// operaçoes e estruturas

let a = 10;
let b = 5;

let soma = a + b;
let subtracao = a - b;
let multiplicacao = a * b;
let divisao = a / b;
let modulo = a % b;
let potenciacao = a ** b;
let incremento = ++a; //aumenta 1
let decremento = --b; //diminui 1

// condicionais (if, else)

let idade = 18;

if (idade >= 18) {
    console.log("maior de idade");
}
else {
    console.log("menor de idade");
}

// laço de repetiçao (for)

for (let i=1; i < 5; i++) {
    console.log("numero:", i);
}

// funçoes 

function saudacao(nome) {
    return " Ola " + nome + "!";
}

console.log(saudacao("Gabriel "));

// array, lista de itens 

let frutas = ["maça", "banana", "laranja"];
console.log(frutas[0]);
comsole.log(frutas.lenght);

// objetos 

let pessoa = {
    nome: "Gabriel",
    idade: 17,
    cidade: "SP"
}

console.log(pessoa.nome);


