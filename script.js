const board = document.getElementById('game-board');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restart-btn');
const soundMatch = document.getElementById('sound-match');
const soundMiss = document.getElementById('sound-miss');

let cardsArray = ['🍎','🍌','🍒','🍇','🍉','🥝','🍍','🍑'];
let cards = [...cardsArray, ...cardsArray];
let flippedCards = [];
let score = 0;
let time = 0;
let timerInterval;

// Embaralhar
function shuffle(array) {
    for (let i = array.length -1; i > 0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Criar tabuleiro
function createBoard() {
    shuffle(cards);
    board.innerHTML = '';
    cards.forEach(symbol => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
    score = 0;
    scoreDisplay.textContent = score;
    flippedCards = [];
    clearInterval(timerInterval);
    time = 0;
    timerDisplay.textContent = time;
    timerInterval = setInterval(() => {
        time++;
        timerDisplay.textContent = time;
    }, 1000);
}

// Virar carta
function flipCard() {
    if (this.classList.contains('flipped') || flippedCards.length === 2) return;

    this.textContent = this.dataset.symbol;
    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

// Verificar par
function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.symbol === card2.dataset.symbol) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        score++;
        scoreDisplay.textContent = score;
        soundMatch.play();
        flippedCards = [];
        if (score === cardsArray.length) {
            setTimeout(() => alert(`🎉 Parabéns! Você venceu em ${time} segundos!`), 500);
            clearInterval(timerInterval);
        }
    } else {
        soundMiss.play();
        setTimeout(() => {
            card1.textContent = '';
            card2.textContent = '';
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 800);
    }
}

// Reiniciar
restartBtn.addEventListener('click', createBoard);

createBoard();
