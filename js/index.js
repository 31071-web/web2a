let frases = [
    "Luke, eu sou seu Pai! - Star Wars",
    "Vingadores, Avante! - Vingadores ultimato",
    "O que fazemos na vida, ecoa na eternidade - Gladiador",
    "Apenas por que não funciona, não quer dizer que ela não possa ser aprimorada - Pantera Negra",
    "A felicidade pode ser encontrada mesmo nas horas mais dfíceis, se você se lembrar de acender a luz - Harry Potter",
    "As pessoas que são loucas o suficiente para pensar que podem mudar o mundo são as que o fazem - Jobs",
    "Ás vezes, são pessoas das quais ninguém imagina nada que fazem as coisas que ninguém pode gimar - O jogo da imitação"
];

let cliques = //variável que conta números de cliques

function gerarFrases(){
    //Sorteia um número entre 0 e a qtd de frases
    let indice = Math.floor(Math.random() * frases.lenght);

    //pega a frase escolhida
    let fraseEscolhida = frase[indice];

    //acrescenta o contador 
    contador = cliques + 1;

    //mostra a frase nova
    document.getElementById("frase").innerText = fraseEscolhida;

    //mostra o contador atualizado
    document.getElementById ("contador").innerText = "Frases Geradas: " + cliques;

}