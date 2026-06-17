// // ==========================================
// // ETAPA 1: BANCO DE PALAVRAS INICIAL
// // ==========================================

// function criarPalavras() {
//     return ["python","javascript","html","pgadimim","css", "foguete", "planeta","estrela","buraco negro","alienigena","saturno", "teclado", "navio","bicicleta","avião","carroagem","motocicleta", "esmeralda","ametista","diamante","rubi","topazio","banana","abacaxi","pitaia","mixerica","morango"];
// }

// function criarDicas() {
//     return ["linguagem de programação", "espaço", "fruta", "informática", "transporte", "pedra preciosa"];
// }

// let palavras = criarPalavras();
// let dicas = criarDicas();
// let palavraDaVez = "";
// let letrasTentadas = [];
// let quantidadeErros = 0;
// const LIMITE_ERROS = 6; // O limite máximo de erros permitidos

// // Estados visuais da forca que mudam a cada erro cometido
// const DESENHOS_FORCA = [
//     `   +---+
//    |   |
//        |
//        |
//        |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//        |
//        |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//    |   |
//        |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//   /|   |
//        |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//   /|\\  |
//        |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//   /|\\  |
//   /    |
//        |
// =========`,
//     `   +---+
//    |   |
//    O   |
//   /|\\  |
//   / \\  |
//        |
// =========`
// ];

// // ==========================================
// // FUNÇÕES AUXILIARES DE ATUALIZAÇÃO DE TELA
// // ==========================================
// function atualizarInterfaceDoJogo() {
//     // Altera os tracinhos na tela
//     document.getElementById("campo-progresso").innerText = mostrarProgresso();

//     // Atualiza o contador visual de erros
//     document.getElementById("contador-tentativas").innerText = `ERROS: ${quantidadeErros} / ${LIMITE_ERROS}`;

//     // Desenha o boneco correspondente
//     document.getElementById("grafico-forca").innerText = DESENHOS_FORCA[quantidadeErros];

//     // Filtra e exibe no campo vermelho apenas as letras erradas
//     let erradas = [];
//     for (const letra of letrasTentadas) {
//         if (buscarIndice(palavraDaVez.split(""), letra) === -1) {
//             erradas.push(letra);
//         }
//     }
//     document.getElementById("letras-erradas").innerText = erradas.join("");
// }

// function jogarSorteio() {
//     let dicaSorteada = sortearPalavra();
//     document.getElementById("campo-dica").innerText = dicaSorteada.replace("Dica: ", "");
//     quantidadeErros = 0; // Reseta os erros para zero em uma nova partida
//     atualizarInterfaceDoJogo();
// }

// function jogarPalpite() {
//     if (!palavraDaVez) {
//         alert("Sorteie uma palavra primeiro!");
//         return;
//     }

//     // Bloqueia jogadas se o limite já tiver sido atingido
//     if (quantidadeErros >= LIMITE_ERROS) {
//         alert("O jogo já acabou! Sorteie outra palavra.");
//         return;
//     }

//     let letra = prompt("Digite uma letra:");

//     // Evita contar erros se o usuário fechar o prompt ou digitar vazio
//     if (!letra || letra.trim() === "") return;

//     let resultado = tentarLetra(letra);

//     // Se a função do motor retornar "Errou!", sobe o contador
//     if (resultado === "Errou!") {
//         if (quantidadeErros < LIMITE_ERROS) {
//             quantidadeErros++;
//         }
//     }

//     atualizarInterfaceDoJogo();

//     // Checagem de Fim de Jogo atrasada em milissegundos para a tela atualizar primeiro
//     setTimeout(() => {
//         // Vitória: Se não existirem mais tracinhos vazios
//         if (mostrarProgresso().replace(/\s/g, "") === palavraDaVez.toUpperCase()) {
//             alert("🎉 PARABÉNS! Você salvou o boneco e venceu!");
//         }
//         // Derrota: Se atingiu o limite máximo de erros (6)
//         else if (quantidadeErros === LIMITE_ERROS) {
//             alert(`💥 GAME OVER! Limite de erros atingido (${LIMITE_ERROS}/6).\nA palavra correta era: ${palavraDaVez.toUpperCase()}`);
//         }
//     }, 200);
// }

// // ==========================================
// // ETAPA 2 ATÉ 6: AS 18 FUNÇÕES OBRIGATÓRIAS
// // ==========================================

// function adicionarPalavras(...novasPalavras) {
//     for (let pal of novasPalavras) {
//         if (pal) {
//             palavras.push(pal.toLowerCase());
//             dicas.push("?");
//         }
//     }
//     return palavras;
// }

// function removerUltima() {
//     dicas.pop();
//     return palavras.pop();
// }

// function inserirNaFrente(palavra, dica) {
//     if (palavra && dica) {
//         palavras.unshift(palavra.toLowerCase());
//         dicas.unshift(dica);
//     }
//     return palavras;
// }

// function usarPrimeira() {
//     dicas.shift();
//     return palavras.shift();
// }

// function listarPalavras() {
//     console.log("--- Lista de Palavras (for..of) ---");
//     for (const pal of palavras) {
//         console.log(pal);
//     }
// }

// function listarPosicoes() {
//     console.log("--- Posições do Banco (for..in) ---");
//     for (const indice in palavras) {
//         console.log(`Posição ${indice}: ${palavras[indice]}`);
//     }
// }

// function exibirBanco() {
//     console.log("=== Banco de Palavras (modo administrador) ===");
//     palavras.forEach(function (palavra, i) {
//         console.log(`${i + 1}. ${palavra} — ${dicas[i]}`);
//     });
//     console.log(`Total de palavras: ${palavras.length}`);
// }

// function buscarIndice(lista, valor) {
//     for (let i = 0; i < lista.length; i++) {
//         if (lista[i] === valor) {
//             return i;
//         }
//     }
//     return -1;
// }

// function unirBancos(listaOriginal, novaLista) {
//     return [...listaOriginal, ...novaLista];
// }

// function sortearPalavra() {
//     let indiceSorteado = Math.floor(Math.random() * palavras.length);
//     palavraDaVez = palavras[indiceSorteado];
//     letrasTentadas = [];
//     return `Dica: ${dicas[indiceSorteado]}`;
// }

// function tentarLetra(letra) {
//     if (!letra || letra.length !== 1) return "Digite apenas uma letra!";
//     let letraMin = letra.toLowerCase();

//     if (buscarIndice(letrasTentadas, letraMin) === -1) {
//         letrasTentadas.push(letraMin);
//     }

//     for (const l of palavraDaVez) {
//         if (l === letraMin) {
//             return "Acertou!";
//         }
//     }
//     return "Errou!";
// }

// function mostrarProgresso() {
//     let respostaVisual = "";
//     for (const letra of palavraDaVez) {
//         if (buscarIndice(letrasTentadas, letra) !== -1) {
//             respostaVisual += letra.toUpperCase() + " ";
//         } else {
//             respostaVisual += "_ ";
//         }
//     }
//     return respostaVisual.trim();
// }

// const etiquetarDicas = () => {
//     return dicas.map((dica, i) => `${dica} — ${palavras[i].length} letras`);
// };

// const filtrarFaceis = (maxLetras) => {
//     return palavras.filter(palavra => palavra.length <= maxLetras);
// };

// function totalLetras() {
//     return palavras.reduce((acumulador, palavra) => acumulador + palavra.length, 0);
// }

// function mediaLetras() {
//     if (palavras.length === 0) return 0;
//     return totalLetras() / palavras.length;
// }