// Inisialisasi game "Belajar Warna dan Bentuk"

import Game from './game.js';
import UI from './ui.js';

const ui = new UI();
const game = new Game(ui);

function startGame() {
    game.startGame();
}

function handleShapeClick(event) {
    const shapeElement = event.currentTarget;
    const isCorrect = shapeElement.dataset.isCorrect === 'true';
    
    // Ambil data option dari element
    const selectedOption = {
        isCorrect: isCorrect
    };
    
    // Cek jawaban
    game.checkAnswer(selectedOption);
    
    // Tambahkan efek visual
    if (isCorrect) {
        shapeElement.classList.add('correct-answer');
    } else {
        shapeElement.classList.add('wrong-answer');
        setTimeout(() => {
            shapeElement.classList.remove('wrong-answer');
        }, 500);
    }
}

function nextQuestion() {
    game.nextQuestion();
}

document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    const nextButton = document.getElementById('next-button');
    const shapesContainer = document.getElementById('shapes-container');
    
    // Event listener untuk tombol start
    startButton.addEventListener('click', startGame);
    
    // Event listener untuk tombol next
    nextButton.addEventListener('click', nextQuestion);
    
    // Event delegation untuk shape clicks
    shapesContainer.addEventListener('click', (event) => {
        const shapeElement = event.target.closest('.selectable-shape');
        if (shapeElement && game.isRunning) {
            handleShapeClick({ currentTarget: shapeElement });
        }
    });
});