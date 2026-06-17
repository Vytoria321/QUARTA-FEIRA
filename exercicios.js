
//ATIVIDADE.01
console.log('Bom dia, seja bem vindo');

//ATIVIDADE.02
const nome = "Nome: Vytoria";
const cargo = "Cargo: Programador";
const tempoDeExperiencia= "Tempo de experiencia: 6 meses"

console.log(nome);
console.log(cargo);
console.log(tempoDeExperiencia);


//ATIVIDADE.03
let valorVendido = 5000;
let bonificacao = valorVendido * 0.10;
let valorTotal = valorVendido + bonificacao;

console.log("Vendas:" + valorVendido)
console.log("Bonificação:" + bonificacao)
console.log("Total" + valorTotal)

//ATIVIDADE.04
let idade = "23";

if(idade >= 18){
    console.log("Acesso autorizado");
}else if(idade < 18){
    console.log("Acesso negado");
}

//ATIVIDADE.05
let propriedade = 1

if(propriedade == 1){
    console.log("Propriedade: Baixa");
}else if(propriedade == 3){
    console.log("Propriedade: Alta");
}else if(propriedade == 5){
    console.log("Código de propriedade inválido!")
}


//ATIVIDADE.06

let opcao = 4


switch (opcao){
    case 1: console.log('Setor: Financeiro'); break;
    case 2: console.log('Setor: Suporte Técnico'); break;
    case 3: console.log('Setor: Multimídia'); break;
    case 4: console.log('Setor: Recursos humanos'); break;
    default: console.log('Opção Inválida');
}

//ATIVIDADE.07

let contador = 1


for (let i = 1; i <= 10; i++){
    console.log(contador);
    contador++;
}


//ATIVIDADE.08

const nomes = ['Nicolly', 'Ana Nubia','Laura', 'Kalebe', 'Kaio'];

for (let i = 0; i < nomes.length; i++){
    console.log('Integrante: ' + nomes[i]);

}


//ATIVIDADE.09
let menor = 0,media = 0
const numeros = [100,200,90,300,50,40,190];
let maior = numeros[0]
let valorAtual = 0

for (let i = 0; i < numeros.length; i++){
    valorAtual = numeros[i]
    if(valorAtual > maior){
        maior = valorAtual             
    }
    
    if( menor > numeros[i]){
    menor = numeros[i]

    }
    media += numeros[i]

}

media = media / numeros.length

console.log(maior);
console.log(media);































