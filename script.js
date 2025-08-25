const loginScreen = document.querySelector('.login-screen');
const gameScreen = document.querySelector('.game-screen');
const loginForm = document.querySelector('.login-form');
const usernameInput = document.getElementById('username');
const playerName = document.querySelector('.player-name');
const memoryGame = document.querySelector('.memory-game');
const cards = document.querySelectorAll('.memory-card');
const timerDisplay = document.querySelector('.time-value');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let timer = 120;
let timerInterval;

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = usernameInput.value;

    if (username.length > 0) {
        playerName.textContent = username;
        loginScreen.style.display = 'none';
        gameScreen.classList.remove('hidden');
        startGame();
    } else{
        alert('Por favor, digite seu nome para jogar!');
    }

})

// Lógica do jogo

function startGame() {
    shuffle();
    startTimer();
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');

    if (!hasFlippedCard){
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch(){
    let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;

    isMatch ? disableCards() : unflipCards();
}

function disableCards(){
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);

    resetBoard();
}

function unflipCards(){
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1500);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function shuffle() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() * cards.length);
        card.style.order = randomPos;
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;

        if (timer <= 0) {
            clearInterval(timerInterval);
            alert('Fim de jogo! Tempo esgotado.');
            resetGame();
        }
    }, 1000);
}

function resetGame() {
    cards.forEach(card => {
        card.classList.remove('flip');
        //novo evento ao clique
        card.addEventListener('click', flipCard);
    });

    // Reseta as variáveis de estado do jogo
    resetBoard();

    timer = 120;
    timerDisplay.textContent = timer;

    shuffle();
    startTimer();

}



cards.forEach(card => card.addEventListener('click', flipCard));