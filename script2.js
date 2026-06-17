




















































// const titulo = document.getElementById("titulo")
// const texto = document.getElementById("texto")

// titulo.textContent = "aula de hoje"
// texto.textContent = "A aula de hoje é sobre javascript"


//Declaração
//const nome = "Vytoria"
//let utensilio = "Cardoso"

//Atribuição de valores
//utensilio = "Cardoso"


//Mostrar console
//alert( typeof nome)
//alert(typeof utensilio)


// let texto = "Choveu, mas não choveu mais"
// let numero = 123.28
// let logica = true


// texto = "test"
// numero = 20
// logica = false

// alert(typeof texto)
// alert(typeof numero)
// alert(typeof logica)

//Peça para o usuario digitar o seu 
//nome e idade e mostre no console em uma frase

// let nome, idade
// nome =prompt("Informe o seu nome senhor(a):")
// idade = prompt("Agora informe a sua idade:")

// if(idade<18){
//     alert(" Olá " + nome + " .Voce é menor de idade, tem apenas " + idade +" anos!")
// }else{
//    alert(" Olá " + nome + " .Voce é maior de idade, tem " + idade +" anos!")
// }

// let velocidade
// velocidade =prompt("Informe a sua velocidade:")


// if(velocidade>80){
//      alert(" Olá sua velocidade é de" + velocidade + "h.Voce foi multado!")
// }else{
//      alert(" Olá sua velocidade é de " + velocidade + "h.Voce não foi multado!")


// }
// let numero = prompt("Digite um número:");

// if (numero % 2 == 0) {
//     console.log("O número é PAR");
// } else {
//     console.log("O número é ÍMPAR");
// }


// let idade =25;
// let texto= String(idade);

// console.log(typeof texto);

// let preco ="10.50";
// let vaor = Number(preco);

// console.log(typeof valor);


// let nome, sobrenome
// nome = prompt("Informe o seu nome")
// sobrenome = prompt("Informe o seu sobrenome")

// if (nome != "" && sobrenome != "") {
//   alert("Olá, " + nome + "" + sobrenome);
// } else {
//   alert("O nome não foi informado.");
// }

// let numero = prompt("Digite um número:");

// if (numero % 2 == 0) {
//     console.log("O número é PAR");
// } else {
//     console.log("O número é ÍMPAR");
// }


// if(operador == "+"){
//     resultado = n1 + n2
// } else if(operador == "-"){
//     resultado = n1 - n2
// } else if(operador == "*"){
//     resultado = n1 * n2
// } else if(operador == "/"){
//     if(n2 == 0 ){
//         resultado = " Operação inválida, não é possível dividir por zero";
//     } else {
//         resultado = n1 / n2;
//     }
// } else if(operador == "%"){
//     resultado = n1 % n2
// } else if(operador == "**"){
//     resultado = n1 ** n2
// } else{
//     alert("Operação inválida");
// }
//     alert("resultado: " + resultado);

// let operador, n1, n2, resultado

// operador = prompt("Informe o operador")
// n1 = Number(prompt("Informe o primeiro número"))
// n2 = Number(prompt("Informe o segundo número"))

// switch (operador) {
//     case "+":
//         resultado = n1 + n2;
//         break;
//     case "-":
//         resultado = n1 - n2;
//         break;
//     case "*":
//         resultado = n1 * n2;
//         break;
//     case "/":
//         if (n2 == 0) {
//             resultado = " Operação inválida, não pode dividir por zero "
//         } else {
//             resultado =  n1 / n2;
//         }
//         break;
//     case "%":
//         resultado = n1 % n2;
//         break;
//     case "**":
//         resultado = n1 ** n2;
//         break;

//         default:
//            break;
// }




// ATIVIDADE .01

// let  media, nome, n1, n2

// nome = prompt("Informe o seu nome:")
// n1 = Number (prompt("Informe a sua primeira nota:"))
// n2 = Number (prompt ("Informe a sua segunda nota"))

// media = (n1 + n2)/2

// if(media >= 7){
//     alert("Aprovado");
// } else if(media >=4 && media < 7){
//     alert("Em recuperação");
// } else{
//     alert("Reprovado");
// }


// ATIVIDADE .02

// let peso, altura, nome


// nome = prompt("Informe o seu nome:")
// peso = Number(prompt("Informe seu peso:"))
// altura = Number(prompt ("Informe sua altura"))

// let media = peso/(altura ** 2)

// if(media <= 18.5 ){
//     alert("Abaixo do peso");

// } else if(media >=18.5 && media <= 24.9){
//     alert("Peso normal");

// } else if(media >=25 && media <= 29.9){
//     alert("Acima do peso(Sobrepeso)");

// } else if(media >=30 && media <= 34.9){
//     alert("Obesidade 1");

// } else if(media >=35 && media <= 39.9){
//     alert("Obesidade 2");

// }else {
//     alert("Obesidade 3");
// }


// ATIVIDADE .03

// let n1

// n1 = Number(prompt("informe o primeiro numero: "))

// if (n1 % 2 == 0) {
//     alert("O número é PAR");
// } else {
//     alert("O número é ÍMPAR");
// } 

// if (n1 > 0) {
//     alert("O número é POSITIVO");
// } else if (n < 0) {
//     alert("O número é NEGATIVO");
// } else {
//     alert("O número é NEUTRO (zero)");
// }



// EXERCÍCIO .01

// let n = parseInt(prompt("Informe um número"));
// if(n %2 ==0){
//     alert("PAR");
// }else{
//     alert("IMPAR");
// }

// if(n>0) {
//     alert("POSITIVO")
// }else if ( n<0){
//     alert("NEGATIVO")
// }else{
//     alert("ZERO")
// }

//ERCÍCIO . 02

// let diaSemana = "terça - feira";
// let aulaHoje;



// /* 1 forma if/else  */
// if(diaSemana == "terça - feira"){
//     aulaHoje = true;
// } else {
//     aulaHoje = false;
// }

// /* 2 forma : operador ternário*/
// aula = diaSemana == "terça - feira" ? true : false;


// ATIVIDADE 05 - Sistema de pontuação de jogo

// let  pontuacao = parseInt ( prompt("Informe uma pontuação"));

// if(pontuacao < 500){
//     alert("Iniciante");
// } else if(pontuacao >= 500 && pontuacao <= 1000){
//     alert ("Intermediario");
// } else{
//     alert("Profissional");
// } 
// alert("A pontuação final ficou de: " + pontuacao);

// ATIVIDADE 06 -Cálculo de lucro e classificação de resultado

// let custo, venda,lucro;
// custo = parseFloat(prompt("Informe o custo:"));
// venda = parseFloat(prompt("Informe por quanto vendeu:"));

// lucro =  ((venda - custo ) / custo)* 100;
// alert (`Oresultado fi de ${lucro}%`);

// if(lucro >= 20){
//     alert("Lucro alto");
// } else if(lucro >= 5 && lucro < 20){
//     alert("Lucro moderado");
// } else if( lucro >=0 && lucro < 5){
//     alert("Sem lucro ");
// } else{
//     alert("Prejuízo");
// }








// ATIVIDADE 01 - O Guerreiro do RPG

// let classe, forca, dano
// classe = prompt("Informe uma classe: Guerreiro ,Mago ou Arqueiro");
// forca = parseInt(prompt("Informe sua força:"));

// if (classe.toLowerCase() == "guerreiro") {
//     if (forca >= 80) {
//         dano = 1000;
//     } else {
//         dano = 500;
//     }
// } else if (classe.toLowerCase()== "mago") {
//     if (forca >= 90) {
//         dano = 1200;
//     } else {
//         dano = 400;
//     }
// } else if (classe.toLowerCase() == "arqueiro") {
//     if (forca >= 70) {
//         dano = 800;
//     } else {
//         dano = 450;
//     }
// } else {
//     alert("Classe desconhecida");
// }
// alert(`A classe: ${classe}, com força de: ${forca}, tem o dano de: ${dano}`);


//ATIVIDADE 02 -Frete do E-commerce

// let regiao  = prompt("digite a regiao (sul, sudeste ou nordeste)").toLowerCase();
// let valorcompra = Number(prompt("digite o valor da compra:"));

// let frete = 0;

// if (regiao == "sudeste"){
//     if(valorcompra > 100){
//         frete = 0;
//     } else {
//         frete = 15
//     }
// }
// else if (regiao == "sul"){
//     if (valorcompra > 200){
//         frete = 0;
//     } else {
//         frete = 25;
//     }
// }
// else if (regiao == "nordeste"){
//     if(valorcompra > 250){
//         frete = 0; 
//     } else {
//         frete = 35;
//     }
// }
// else{
//     console.log("regiao invalida")
// }
// let total = valorcompra + frete;

// console.log("valor de compra:  " + valorcompra);
// console.log("frete: " + frete);
// console.log("total: " + total);

//ATIVIDADE 03 - Doação de Sangue

// let idade = Number(prompt("digite sua idade: "));
// let peso = Number(prompt("digite seu peso: "));
// let alcool = prompt("ingeriu alcool nas ultimas 24h? (sim ou nao)").toLowerCase();

// if (idade >= 18 && idade <= 69 && peso >= 50 && alcool == "nao") {
//     alert("pode doar sangue");
// } else  {
//     alert("nao pode doar sangue");
// }


// //ATIVIDADE 04 - Radar de Velocidade
// let limite = Number(prompt("velocidade maxima da via:"));
// let velocidade = Number(prompt("velocidade do carro: "));

// let excesso = (velocidade - limite);
// let porcentagem = (excesso  / limite) * 100;

// if (velocidade <= limite){
//     alert("sem multa");
// }
// else if (porcentagem <= 10){
//     alert("multa de R$ 130");
// }
// else if (porcentagem <= 30){
//     alert("multa de R$ 195");
// }
// else{
//     alert("multa de R$ 880 e suspensao da carteira");
// }
// // Atividade 5º
// let tempo = Number(prompt("tempo de empresa (anos): "));
// let avaliacao = Number(prompt("avaliacao (1 a 5): "));

// if(tempo > 5 && avaliacao == 5){
//     alert("bonus de R$ 3000");
// }
// else if(tempo > 5 && avaliacao == 4){
//     alert("bonus de R$ 2000");
// }
// else if (tempo <= 5 && avaliacao == 5){
//     alert("bonus de R$ 1000");
// }
// else{
//     alert("sem multa");
// }
// //Atividade 6º
// let a = Number(prompt("lado A: "));
// let b = Number(prompt("lado B: "));
// let c = Number(prompt("lado C: "));

// if(a + b > c && a + c > b && b + c > a){
//     if(a == b && b == c){
//         alert("triangulo equilatero");
//     }
//     else if (a == b || a == c || b == c){
//         alert("triangulo isosceles");
//     }
//     else  {
//         alert("triangulo escaleno");
//     }
// } else{
//     alert("nao forma triangulo");
// }
// //Atividade 7º


//  let numero = parseInt(prompt("Informe um número:"));

//  while(numeo != 40){
//     numero= parseInt(prompt("Informe o número secreto:"));
//     if(numero > 20 && numero < 60)
//         alert("Está quente");
//     else{
//         alert("Está frio");
//     }
// }
// alert ("Voce acertou o número secreto!Era 40!");



//CADASTRO
// let usuario = prompt("Informe o seu nome de usuário: ");
// let senha = prompt("Informe a sua senha: ");
// let usuarioCadastrado = 'qualquerjeito';
// let senhaCadastrada = '1234';

// while(usuario != usuarioCadastrado || senha != senhaCadastrada){
//     alert ("Usuário ou senha incorretos");
//     usuario + prompt ("Por favor informe novamente o seu nome de usuário: ");
//     senha = prompt ("Por favor informe novamente a sua senha: ");
// }
// alert ("Usuário e senha corretos. Cadastro realizado.");

//1.1. Peça números ao usuário até que ele digite 0 e mostre a soma
//deles

// let numero = parseInt(prompt("Informe um número:"));
// let somatorio = 0

//  while(numero != 0){
//     numero = parseInt(prompt("Número incorreto,informe o número correto"));
//     somatorio = somatorio + numero
// }
// alert ("Acertou o número, o somatório final é de: " + somatorio);

//1.2. Peça números até que o usuário digite um negativo e conte quantos
//positivos foram digitados.

// let n1 = parseInt(prompt("Informe um número:"));
// let contagem = 0

// while(n1 > 0 ){
//     contagem ++
//     n1 = parseInt(prompt("Informe um número")); 
// }
// alert("loop interrompido undefinedm número negativo foi informado.\nForam digitados" + contagem + "números positivos", );


// 1.3. Peça uma senha ao usuário até ele digitar a senha correta.


// let senha = prompt("Informe a sua senha: ");
// let senha = '1234';

// while( senha != senhaCadastrada){
//     alert ("Senha incorretos");
//     senha = prompt ("Por favor informe novamente a sua senha: ");
// }
// alert ("Senha correto. Acesso liberado.");


// 1.4. Peça um número até o usuário digitar um valor entre 1 e 10.

// let numero = parseInt(prompt("Informe um número:"));

//  while(numero <= 1 || numero >= 10){
//     numero = parseInt(prompt("Número correto"));
// }


//1.5. Peça números até a soma ultrapassar 100.

// if (numero) {
//     alert("digite um numero valido!");

//     soma += numero;

//     alert("a soma ultrapassou 100! total:" + soma);

//1.6. Peça números até o usuário digitar dois valores iguais seguidos.


// let nAnterior = prompt("Informe o primeiro número: ");
// let nAtual = prompt("Informe o segundo número: ");

// while(nAtual != nAnterior){
//     nAnterior = nAtual
//     nAtual = prompt ("Digite mais um número");
//     if( nAtual == nAnterior){
//         break;

//     }
// }
// alert("Fim.Foram informados dois valores iguais seguidos.");


//1.7. Peça números até que o usuário digite um múltiplo de 7

// let numero = parseInt(prompt("Informe um número:"));

// while(numero %7 != 0){

//     numero = parseInt(prompt("Digite novamente: "));
// }

// alert("Voce informou um número multiplo de sete.");
// alert("O número é: " + numero);


//EXEMPLOS 

// for(let i = 0; i <= 10; i ++);
//   let multiplicacao = 5 * i 
//    console.log ("5 X " + i +" = " + multiplicacao)
// for(let i=10; i>=0; i--){
//     console.log ("Contagem:" + i)
// }













//24/04/2026

// let descontoINSS, qtdDependentes, salarioLiquido, baseCalculo, valorIRRF
// let salarioBruto = parseFloat(prompt("Informe o seu salario bruto: "));

// qtdDependentes = parseInt(prompt("Informe a quantidade de dependentes: "))

// if(salarioBruto <= 5000){
//    bonificacao= ;
// } else if(salarioBruto > 1400 && salarioBruto <= 2600){
//     bonificacao = 0.09;
// } else if(salarioBruto > 2600 && salarioBruto <= 4000){
//     bonificacao = 0.12;
// } else {
//     descontoINSS = 0.14;
// }

// descontoINSS = descontoINSS  * salarioBruto

// baseCalculo = salarioBruto - descontoINSS - qtdDependentes * 189.59
// if(baseCalculo <= 2100){
//     valorIRRF = 0;
// } else if( baseCalculo > 2100 && baseCalculo <= 2800){
//     valorIRRF = 0.075;
// } else if( baseCalculo > 2800 && baseCalculo <=3750){
//     valorIRRF = 0.15;
// }else {
//     valorIRRF = 0.225;
// }

// valorIRRF = valorIRRF * salarioBruto;
// salarioLiquido = salarioBruto - descontoINSS - valorIRRF

// const resultado = `
//     Salário Bruto: R$ ${salarioBruto.toFixed(2)}
//     Desconto INSS: R$ ${descontoINSS.toFixed(2)}
//     Desconto IRRF: R$ ${valorIRRF.toFixed(2)}
// ________________________________________________________

//     Salário Líquido: R$ ${salarioLiquido.toFixed(2)}
// `

// alert(resultado)




//ATIVIDADE.01

//PARTE A 

// const numeroSecreto = 42;
// let acertou, tentativas = 0, chute = null;

// alert("Tente advinhar um número(entre 1 e 100)!");


// while(chute != numeroSecreto){
//     chute = parseInt(prompt("Informe um número: "));
//     tentativas++;
//      if(chute == numeroSecreto){
//         alert(`Voce acertou em ${tentativas} tentativas!`);
//         break

//     }

//      if(chute > numeroSecreto)alert("Muito alto! Tente de novo: " + chute);
//      else alert("Muito baixo! Tente de novo: " + chute);
//     }

//PARTE B

// let soma = 0, inicio = 0, fim = 0, quantidade = 0, media = 0;
// inicio = parseInt(prompt("Informe o número inicial: "));
// fim = parseInt(prompt("Informe o número final: "));

// for (let i = inicio; i <= fim; i++) {
//     soma = soma + i;
//     quantidade++;
// }
// media = soma / quantidade;

// alert(
//     `
//     Início do intervalo: ${inicio}
//     Fim do intervalo: ${fim}
//     Soma: ${soma}
//     Quantidade: ${quantidade}
//     Média: ${media.toFixed(2)}
//     `
//     ,
// );





//ATIVIDADE.02




//27/04/2026 


//exemplo 1
//(criando)
// let lista = ["Dado 1","Dado 2","Dado 3"];

// //(Acessando(a contagem começa em 0!))
// let primeiro = lista[3];
// console.log(primeiro)


//exemplo 2

// const herois = ["Batman", "Flash"];
// console.log(herois[0]);

// herois[1] = "Superman";
// console.log(herois);



//MÃO NA MASSA:

//NÍVEL 1 ✅
// (criando) ESCOLHE O DO MEIO 
// let compras = ["Perfume 1","Base da Virginia 2","Glos 3"];
// console.log(compras[1]);


//NÍVEL 2 ✅
// const herois = ['Batman  ', 'Flash', 'Superman', 'mulher maravilha', 'Coringa'];
// herois[0] = "Era Venenosa";
// herois[5] = "Mulher Gato";

// console.log(herois);

// let fila = ['João', 'José', ' Jonatan', 'Joana', 'Juliana'];
// console.log( " Antes da alteração - ", fila);

// fila.push("Juliano");
// console.log( "Depois da alterção - ", fila);

// fila.pop();
//     console.log("Depois de tirar o último da fila - ", fila);

// fila.pop();
// console.log("Depois de tirar o último da fila novamente - ", fila);

// fila.unshift("Jubileu");
// console.log("Depois de o Jubileu furar a fila", fila);

// console.log(fila[fila.lengh - 1]);


//MÃO NA MASSA 2

//NÍVEL 1 ✅
// let chamada = []

// chamada.push('Juliano', 'Carla', 'Carolina');
// console.log( "Pessoas que responderão:", chamada);

// chamada.pop();
// console.log("Nível 1: chamada", chamada);


//NÍVEL 2

// let itens = []

// for(let i = 0; i <= 10; i++){
//     itens.push(i);
// }
// console.log("Nível 2: números", itens);




//—— Listas de Exercícios ——


//1. Crie um array vazio chamado frutas. 
// Use push() para adicionar 5 frutas digitadas
//pelo usuário (uma a uma com prompt()). 
// Ao final, exiba o array completo no console.

// let frutas = []

// for(let i = 0; i < 5; i++){
//     const resposta = prompt("Informe uma fruta:")
//     frutas.push(resposta);
// }

// alert(frutas);
// console.log(frutas);

//2. Crie um array com os números [10, 20, 30, 40, 50].
//  Use pop() para remover o
//último elemento e exiba no console qual elemento foi removido e como ficou o array
//após a remoção.


// let numeros = ['10', '20', '30', '40', '50']

// console.log("Remoção:",numeros.pop());
// numeros.pop();
// console.log("Array final:",numeros);

//3. Crie um array com os nomes ["Carlos", "Ana", "Pedro", "Julia"].
//  Use shift() para remover o primeiro nome e exiba no console o nome removido e o
//array atualizado.

// let nomes =  ["Carlos", "Ana", "Pedro", "Julia"]

// console.log("Remoção:",nomes.shift());
// console.log("Array final:",nomes);


//4. Crie um array com os valores [3, 6, 9, 12]. 
// Use unshift() para adicionar o número 0 no início do array e depois exiba o array completo e o seu tamanho usando
//length.


// let multiplos = [3,6, 9, 12]

// multiplos.unshift(0);
// console.log("Array completo:", multiplos);

//5. Peça ao usuário 5 números usando prompt() dentro de um laço for. 
// Armazenecada número no array com push()
// . Ao final, exiba todos os números e a quantidadede elementos usando length.


// let numeros = []
// for(let i = 0; i < 5; i++){
//     const resposta = prompt("Informe cinco números:");
//     numeros.push(resposta);
// }
//     alert(numeros);
//     console.log("Números:", numeros);


//6. Crie um array com 8 números inteiros de sua escolha. 
// Usando um laço for,percorra o array e exiba apenas os números pares no console.


// let numeros = [1,2,3,4,5,6,7,8]


// for(let i = 0; i < numeros.length; i++){
//     if(numeros[i] % 2 == 0){
//         console.log("Númros pares:", numeros[i]);

//     }
// }

//7. Crie um array com os preços [15.90, 8.50, 32.00, 5.75, 22.30]. 
//Use um laço for para somar todos os valores e exiba o total da compra no console.

// let precos =  [15.90, 8.50, 32.00, 5.75, 22.30]
// let somatorio = 0
// for( let preco of precos){
//     somatorio += preco;
// }
// console.log(`Somatório de todos os preços: ${somatorio}`);


//8. Crie um array com 6 nomes. 
// Usando um laço while, remova um nome por vez do início do array com shift() e 
// exiba no console o nome removido a cada iteração, até que o array esteja vazio.

// let nomes = ["Yasmim", "Vytoria", "Fraciele", "Shakira", "Anitta", "Jubileu"];

// while(nomes.length > 0){
//     console.log(nomes.shift(), "_ removido.");
// }
// console.log("Array nomes vazio");


//9. Crie um array vazio chamado pares. 
// Usando um laço while, peça números ao usuário até que ele tenha digitado 5 números pares. 
// Use push() para guardar apenas os pares no array. 
// Ao final, exiba o array e confirme que ele tem exatamente 5 elementos com length.

// let pares =[];
// while(pares.length < 5){
//     const valorUsuario = parseInt(prompt("Informe um valor par:"));
//     if( valorUsuario % 2 != 0)continue;
     
//     pares.push(valorUsuario);
// }
// console.log(pares, " - O array tem tamanho", pares.length);

//10. Crie um array com as notas [7, 4, 9, 6, 3, 8, 5, 10]. 
// Usando um laço for,ercorra o array e:
//● Exiba cada nota
//● Calcule a média das notas ao final
//● Mostre se o aluno foi aprovado (média ≥ 6) ou reprovado

// let notas = [7,4,9,63,8,5,10]
// let media = 0 
// for(let nota of notas){
//     console.log(nota)
//     media += nota
// }
// media = media/notas.length
// let resultado = media >= 6 ? "Aprovado" : "Reprovado"
//    if(media >= 6){
//     resultado = "Aprovado";
//    } else{
//     resultado = "Reprovado";
//    }












//AULA 30/04/2026

//1. a, para cada posição, se a pessoa é criança (0–12), adolescente (13–17), adulto (18–59) ou
// Classificador de Faixa Etária Dado um array com as idades de 8 pessoas definido no código,
//  percorra-o com um laço for e exibidosa (60+). 
// Se alguma idade for negativa, exiba uma mensagem de erro para aquela posição e pule para a próxima com continue.


// let idades = [18, 20, 22, -60, 70, 13, 9, 5];

// for (let idade of idades) {
//     if (idade < 0) {
//         console.error("Número negativo, idade inválida.");
//         continue;
//     }

//     if (idade >= 0 && idade <= 12) {
//         console.log("Criança (0-12)");
//     } else if (idade >= 13 && idade <= 17) {
//         console.log("Adolescente (13-17)");
//     } else if (idade >= 18 && idade <= 59) {
//         console.log("Adulto (18-59)");
//     } else {
//         console.log("Idoso (60+)");
//     }
// }


// 2.Tabuada Filtrada Dado um número inteiro informado pelo usuário,
// use um laço for para gerar sua tabuada do 1 ao 10 e armazene cada resultado em um array com push. 
// Depois, percorra o array e exiba apenas os valores que não são múltiplos de 3, pulando-os com continue.
// Ao final, exiba também a soma dos valores exibidos.


// let numero = Number(prompt("Digite um número inteiro:"));
// let tabuada = [];


// for (let i = 1; i <= 10; i++) {
//     tabuada.push(numero * i);
// }

// let soma = 0;

// for (let i = 0; i < tabuada.length; i++) {
//     if (tabuada[i] % 3 === 0) {
//         continue; // pula os múltiplos de 3
//     }

//     console.log(tabuada[i]);
//     soma += tabuada[i];
// }

// console.log("Soma dos valores exibidos:", soma);


// 3.Contador de Aprovados Dado um array com as notas de 10 alunos, 
// percorra-o com um laço for e conte quantos foram aprovados (nota >= 7), 
// quantos ficaram em recuperação (5 <= nota < 7) e quantos reprovaram (nota < 5).
// Exiba os três totais ao final.

// let notas = [8, 6, 4, 7, 9, 5, 3, 10, 6, 2];

// let aprovados = 0;
// let recuperacao = 0;
// let reprovados = 0;

// for (let i = 0; i < notas.length; i++) {
//     if (notas[i] >= 7) {
//         aprovados++;
//     } else if (notas[i] >= 5 && notas[i] < 7) {
//         recuperacao++;
//     } else {
//         reprovados++;
//     }
// }

// console.log("Aprovados:", aprovados);
// console.log("Recuperação:", recuperacao);
// console.log("Reprovados:", reprovados);



//4.Sequência até o Limite Crie um array vazio. 
// Usando um laço while, adicione com push os números inteiros a partir de 1 de forma acumulativa até que a soma ultrapasse 100, 
// interrompendo com break quando ultrapassar.  
// Exiba o array com todos os números que foram somados, o último número adicionado e o valor final acumulado.

// let numeros = [];
// let soma = 0, contagem = 1;

// while (soma <= 100) {

//     soma += contagem;

//     if (soma > 100) {
//         break;
//     }

//     numeros.push(contagem);

//     contagem++;
// }

// console.log("Array:", numeros);
// console.log("Último número:", numeros[numeros.length - 1]);
// console.log("Soma final:", soma);


//5.Gerenciador de Lista de Tarefas Crie um sistema que mantém um array de tarefas.
//  Em loop, o usuário digita um comando: "add NomeTarefa" adiciona a tarefa ao final com push;
//  "done" remove a primeira da fila com shift; "undo" desfaz o último push removendo o item mais recente com pop; "exit" encerra o programa.
//  Após cada operação, exiba o estado atual da lista e seu tamanho. Se o usuário tentar "done" ou "undo" com a lista vazia, exiba um aviso.



//AULA 04/05/2026



//VAI RODAR DO 1 ATÉ O 10  ☑️  
// let numeros = []

// for(let i = 1; i <= 10; i++){
//     numeros.push(i);
// }
//     console.log("Números:", numeros);
                        
   
// let precos = [15.90, 8.50, 32.00, 5.75, 22.30]
// let soma = 0

// for (let preco of precos ){
//     soma += preco;
// }

// console.log(`total: ${soma}`);



//QUESTÃO 1

// let numeros = [10, 20, 30, 40, 50];

// let removido = numeros.pop();

// console.log("Elemento removido:", removido);
// console.log("Array após remoção:", numeros);

//questão 2

// let valores = [3, 6, 9, 12];

// valores.unshift(0);


// for (let i = 0; i < valores.length; i++) {
//     console.log("Índice:", i, "Valor:", valores[i]);
// }


// console.log("Quantidade de itens:", valores.length);


//QUESTÃO 3

// let notas = [7, 4, 9, 6, 3, 8, 5, 10];
// let soma = 0;


// for (let i = 0; i < notas.length; i++) {
//     console.log("Nota:", notas[i]);
//     soma += notas[i];
// }

// let media = soma / notas.length;
// console.log("Média:", media);


// if (media >= 6) {
//     console.log("Aprovado");
// } else {
//     console.log("Reprovado");
// }






//AULA 12,      data:08/05/2026




//samar
// function somar (a, b){
//     return a + b;
// }

// //usando a função:

// let res1 = somar(10, 5)
// console.log(res1);

// // RESULTADO: 15( ele somou 10 + 5 = 15 )



// //subtração
// function subtracao (a, b){
//     return a - b;
// }

// //usando a função:

// let res2 = subtracao(10, 5)
// console.log(res2);
// //RESULTADO: 5 (ele subtraiu 10 - 5 = 5)




// //multiplicação
// function multiplicacao (a, b){
//     return a * b;
// }

// //usando a função:

// let res3 = multiplicacao(10, 5)
// console.log(res3);
// //RESULTADO: 50 (ele multiplicou 10 * 5 = 50)



// //divisão

// function divisao (a, b){
//     if(b==0) return "Operação inválida. O divisor não pode ser zero"
   
//     return a / b;  //Executa somente quando b!= 0 
//     console.log("ABC 123 456 789")// não será executado
// }
// //usando a função:

// let res4 = divisao(50, 10)
// console.log(res4);

// //RESULTADO: 5( ele dividiu 50/10= 5 )


//Nível 1

// const respostaUsuario = prompt("Informe o seu nome fulano: ")

// function saudacao(nome){
//     return`Olá, ${nome}`
// }

// alert(saudacao(respostaUsuario))

//Nível 2

// const calcularArea = prompt("Informe a area: ")

// function calcularArea(L,A){
//     return L*A;
// }
// const area = parseFloat(prompt("Informe a área: "));
// const largura = parseFloat(prompt("Informe a largura"));

// const resultado = calcularArea(area, largura);

// console.log(resultado);



//COMPARATIVO

//1.Normal:

// function somar1 (a,b){return a + b; }

// //2.Anonima:

// const somar2 = function(a,b) { return a + b;};


// //3.Arrow Fuction

// const somar3 = (a,b) => a +b;

// const somar = (a,b) => a+b;
// const subtrair = (a,b) => a-b;
// const multiplicar =(a,b) => a*b;
// const divisao = (a,b) => {
//     if(b!= 0) return;
//     return a/b;
// };

// function calcular (){
//     const operador = prompt("Informe o operador(+, -, * ou /)")
// const n1 = prompt("Informe um número");
// const n2 = prompt("Informe outro número");
// let resultado = 0;

// if(operador =="+") resultado = somar(n1,n2);
// if(operador =="-") resultado = subtrair(n1,n2);
// if(operador =="*") resultado = multiplicar(n1,n2);
// if(operador =="/") resultado = divisao(n1,n2);
//  return [n1,n2,operador,resultado];
// }
// const resultado = calcular ()
// alert(`${resultado [1]} ${resultado [2]} ${resultado[1]} = ${resultado[3]}`);

//Nível 1

// function calcularArea(base, altura){
//     return base * altura;
// }





// Projeto 1 — Cadastro Simples de Usuário

// // 1️⃣ Função pedir nome e idade
// function nomeIdade() {
//     let nome = prompt("Digite seu nome:");
//     let idade = prompt("Digite sua idade:");

//     console.log("Olá " + nome + ", você tem " + idade + " anos.");

//     return { nome, idade };
// }

// // 2️⃣ Função pedir sobrenome e cidade
// function dadosCompletos() {
//     let sobrenome = prompt("Digite seu sobrenome:");
//     let cidade = prompt("Digite sua cidade:");

//     console.log("Usuário residente em " + cidade + ".");

//     return { sobrenome, cidade };
// }

// // 3️⃣ Função exibir dados
// function exibirResumo(nome, sobrenome, idade, cidade) {
//     let profissao = prompt("Digite sua profissão:");

// function pedirDados(dado1, dado2) {
//     const info1 = prompt(`Informe ${dado1}:`);
//     const info2 = prompt(`Informe ${dado2}:`);

//     return [info1, info2];
// }
// function exibirDados(dados) {
//     return `
// Olá ${dados[0]}, você tem ${dados[1]} anos.

// Usuário: ${dados[0]} ${dados[2]}, residente em ${dados[3]}.

// ${dados[0]} ${dados[2]}, ${dados[1]} anos, trabalha como ${dados[4]} em ${dados[3]}.`;
// }


// let dados = [];

// dados.push(...pedirDados("nome", "idade"));
// dados.push(...pedirDados("sobrenome", "cidade"));
// const profissao = prompt("Informe sua profissão:");
// dados.push(profissao);


// alert(exibirDados(dados));













//AULA 13  DATA: 11/05/2026

// let eu = ["Vytoria", "Cardoso", "05/05/2009", "Estudante"]
// let familia = ["Fernanda", "Sarah"]
// let parentes = ["Patrícia" , "Rita", "Ester"]
// let pets = ["Belinha"]

//-----FUNÇÃO NORMAL------
// function exibirDados(dadosRecebidos){
//     for (let item of dadosRecebidos){
//        alert(item)
//     }
//     return dadosRecebidos
// }


// let filaDoBanheiro = []
// const exibirFilaDoBanheiro = () => {

//     for (let item of filaDoBanheiro){
//        alert(item)
//     }
//     return 
// }
// const  adicionarNaFila = () => {
//     const nome = prompt("Informe o nome da pessoa: ")
//      filaDoBanheiro.push(nome)
// }
// const retirarDaFila = () => {
//     filaDoBanheiro.pop()
// }


// // exibirDados(familia)
// // exibirDados(eu)
// // exibirDados(parentes)


// const valorAleatorio = 20
// let palpite = 0 

// const advinharValor = () => {
//     const palpite = prompt("De o seu palpite: ")
// }

// const validarPalpite = (palpiteRecebido) => {
//     if(palpite == valorAleatorio){
//          alert("Acertou o palpite, o valor era: " + palpite)
//         return 
//     }
//     if (palpiteRecebido > valorAleatorio){
//         alert("Errou, o valor correto é menor")
//         return
//     }
//     if (palpiteRecebido < valorAleatorio){
//          alert("Errou, o valor correto é maior")
//         return
//     }
// }



// let lista = [ 'arroz', 'feijão', 'batata', 'macarrão', 'maionese', ' molho de tomate']

// const listaCapsLock = lista.map((x) => {
//     return x.toUpperCase()
// })
// console.log(listaCapsLock)



//QUESTÃO 1 : DUPLICAR OS NÚMEROS DE UM ARRAY 

// let numeros = [1,2,3,4,5,6,7,8,9,10]

// const numerosDuplicados = numeros.map((......) => {
// })
// console.log(numeros)


// QUESTÃO 2: FAZER O QUADRO DE NUMEROS DE UM ARRAY

// const numerosAoQuadrado = numeros.map(......)
// console.log(numerosAoQuadrado)























//AULA 15/05/2026



// let arr = [20, 30, 50, 1]
// let arrDobrado = arr.map((a) =>{
//     return a * 2
// })
// alert(arrDobrado)

// let arrX70Menos2 = arr.map ((n) => {
//     const valorNovo = n* 70 - 2
//     return valorNovo;
// })
// alert(arrX70Menos2)





// let arr = [ 20, 30, 50, 1]
// let arrMaioresDe25 = arr.filter((n) => {
    
//     const novoN = n* 3
//     return novoN % 2 == 0


// })


// alert(arrMaioresDe25)
// console.log(arrMaioresDe25) 





//NÍVEL 1 : MAIUSCULO

// let arr = [ "ana", "bia"]
// let arrMaiusculo = arr.map((a) => {
//     return a.toUpperCase()
// })

// alert(arrMaiusculo)
// console.log(arrMaiusculo) 


//NÍVEL 2:  MAIORES DE 18



// let arr = [ 14, 15, 20, 30, 50, 67, 84,  1]
// let arrMaioresDe18 = arr.filter((n) => {
    
//     return n>= 18


// })


// alert(arrMaioresDe18)
// console.log(arrMaioresDe18) 





//   const episodios = [

//     ["Cidades Invisíveis",  "Cultura",     42, 18500, 4.7, true ],
//     ["Algoritmos do Dia",   "Tecnologia",  28, 31200, 4.9, true ],
//     ["Cozinha Suburbana",   "Gastronomia", 55,  9800, 4.3, true ],
//     ["Linha do Tempo",      "História",    67, 24100, 4.8, false],
//     ["Frequência Aberta",   "Tecnologia",  35, 12700, 4.1, true ],
//     ["Boca Livre",          "Gastronomia", 48,  5400, 3.9, true ],
//     ["Memórias de Bairro",  "Cultura",     51, 16800, 4.6, true ],
//     ["Bits & Bytes",        "Tecnologia",  22, 42300, 4.9, true ],
//     ["Receitas de Família", "Gastronomia", 38,  7200, 4.2, false]
//   ];

// console.log( episodios [0][1])//cultura


//QUESTÃO 1:
 

// Resumo para o Site (map)
//A equipe vai publicar a lista de episódios no site institucional. 
//Use .map() para transformar o array episodios em um novo array de strings no formato "<titulo> (<categoria>) — <duracaoMin> min".
//Inclua todos os episódios, mesmo os inativos. 
//Imprima o array resultante.
//Não modifique o array original em nenhum momento — confirme isso imprimindo episodios.length antes e depois e mostrando que continua com 9 elementos.



// console.log("ANTES: " + episodios.length)
// let episodiosFormatados = episodios.map((item) => {

//     return`${item[0]} (${item[1]}) - ${item[2]} mim `

// })
// console.log(episodiosFormatados)

// console.log("DEPOIS: " + episodios.length)

//QUESTÃO 2: 

//  2. Conversão de Duração (map)
// A versão mobile do site precisa das durações no formato "h min" em vez de minutos crus.
//  Use .map() para gerar um novo array onde cada elemento é uma string no formato "<titulo>: <h>h <min>min".
//  Por exemplo, 42 minutos viram "Cidades Invisíveis: 0h 42min", e 67 minutos viram "Linha do Tempo: 1h 7min". 
// Calcule horas (divisão inteira por 60 usando Math.floor) e minutos (resto da divisão usando %).
// Imprima as 9 strings.


// let episodiosConvercaoDuracao = episodios.map((item) => {
//      const tempo = item [2]
//      const horas = Math.floor(tempo/60)
//      const minutos = tempo % 60 
//      console.log(horas + "h" + minutos + "min.")
     
//      return `<titulo>: <h>h <min>min`
// })
// console.log(episodiosFormatados)



//QUESTÃO 3:  
// 3. Apenas Episódios Ativos (filter)A grade de programação atual da plataforma só exibe episódios cujo último campo (posição [5]) seja true.
//  Use .filter() para gerar um novo array gradeAtual contendo só esses episódios. Em seguida, imprima quantos são (use .length) e use outro .map() em gradeAtual para extrair apenas os títulos e imprimi-los um por linha (use .join("\n")). Confirme manualmente que Linha do Tempo e Receitas de Famíliaficaram de fora.



//exemplo
// let arr = ["S","E", "J", "A","F", "E","L","I","Z"]
// console.log(arr.join(""))



// let jubileu = [1,5,9,,6, 20,40,39]
// let somatorio = jubileu.reduce((acc,valor)=> acc=valor+acc,0) 
// console.log("Somatório: " + somatorio)



//QUESTÃO 3

// let gradeAtual = gradeAtual.filter((item) => {
//     return item[5] == true
// })

// console.log("Quantidade: " + gradeAtual.length)

// let titulos = gradeAtual.map((item) => {
//     return item[0]
// })

// console.log(titulos.join("\n"))




//Média: soma as notas e divide por 2 ✅

// let  media, nome, n1, n2, resultado;

// nome = prompt("Informe o seu nome:")
// n1 = Number (prompt("Informe a sua primeira nota:"))
// n2 = Number (prompt ("Informe a sua segunda nota"))

// resultado = (n1 + n2)/2;

// alert("resultado" + resultado)









// //AULA 25/05/2026
// function saudacao(nome){
//     return 'Olá,' +  [nome] + '!'
// }


// function calcularArea(L,A){
// }
// console.log(saudacao("Juninho"))
// console.log(caucularArea(2,5)) 



//AULA 25/05/2026 parte 2
// const saudacao =(nome, sobrenome) => 'Olá, ' +  nome + '!'


// function calcularArea(L,A){
//     return L* A
// }
// console.log(saudacao("Juninho"))
// console.log(calcularArea(2,5)) 



//NÍVEL 1
// function media2 (...notas){
//     let acc= 0
//     for(let nota of notas) {
//         acc += nota
//     }
//     return (acc) / notas.length
// }
// console.log("Média de Josiane: " + media2(9,6,7).toFixed(2))

// // NÍVEL 2
// function pontuar (nota, peso = 1){
//     return nota * peso
// }
// console.log("Trabalho(peso 1): "+ pontuar(8))
// console.log("Prova(peso 2): "+ pontuar(8, 2))

