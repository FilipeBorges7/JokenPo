


const start = document.querySelector('#start');
const option = document.querySelector('#choose');
const result = document.querySelector('#result');
const jogada = document.querySelector('#jogada');
const anima = document.querySelector('#anima');


start.addEventListener('click', function (e) {

    e.preventDefault();

    anima.classList.remove('show');

    let valor = option.value;
    let aleatorio = Math.floor(Math.random()*3)+1;
    let final = "";
    switch (aleatorio){
        case 1: bot="Rock"; break;
        case 2: bot="Paper"; break;
        case 3: bot="Scissors"; break;
    }

    if (valor == bot) {

        final = "It's a Draw!";

    } else if (valor == "Rock" && bot == "Paper") {

        final = "You Lose!";

    } else if (valor == "Rock" && bot == "Scissors") {

        final = "You Win!";

    } else if (valor == "Paper" && bot == "Scissors") {

        final = "You Lose!";

    } else if (valor == "Paper" && bot == "Rock") {

        final = "You Win!";

    } else if (valor == "Scissors" && bot == "Rock") {

        final = "You Lose!";

    } else if (valor == "Scissors" && bot == "Paper") {

        final = "You Win!";                                   
    }

    jogada.innerHTML = `
        <img src="./assets/${valor}.png">
        <img src="./assets/${bot}.png">
    `;

    result.innerHTML = final;                //final é uma variavel

    anima.classList.add('show');

});