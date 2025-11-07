// Game "Belajar Warna dan Bentuk" - All-in-One File

// ============= CLASS UI =============
class UI {
    constructor() {
        this.scoreElement = document.getElementById('score');
        this.levelElement = document.getElementById('level');
        this.messageElement = document.getElementById('message');
        this.questionText = document.getElementById('question-text');
        this.targetShape = document.getElementById('target-shape');
        this.shapesContainer = document.getElementById('shapes-container');
        this.startButton = document.getElementById('start-button');
        this.nextButton = document.getElementById('next-button');
        this.instruction = document.getElementById('instruction');
        this.questionArea = document.getElementById('question-area');
        this.highscoreDisplay = document.getElementById('highscore-value');
        this.playerNameInput = document.getElementById('player-name');
        this.nameInputArea = document.getElementById('name-input-area');
    }

    showGameArea() {
        this.startButton.style.display = 'none';
        this.instruction.style.display = 'none';
        this.nameInputArea.style.display = 'none';
        this.questionArea.style.display = 'block';
    }
    
    showStartScreen() {
        this.startButton.style.display = 'inline-block';
        this.instruction.style.display = 'block';
        this.nameInputArea.style.display = 'block';
        this.questionArea.style.display = 'none';
        this.messageElement.textContent = '';
    }
    
    updateHighScore(highscoreData) {
        if (highscoreData) {
            this.highscoreDisplay.textContent = `${highscoreData.name} - ${highscoreData.score} poin`;
        } else {
            this.highscoreDisplay.textContent = 'Belum ada';
        }
    }
    
    getPlayerName() {
        return this.playerNameInput.value.trim() || 'Pemain';
    }

    updateScore(score, level) {
        this.scoreElement.textContent = `⭐ Skor: ${score}`;
        this.levelElement.textContent = `Level: ${level}`;
    }

    showQuestion(question, options) {
        this.nextButton.style.display = 'none';
        this.messageElement.textContent = '';
        
        // Buat teks pertanyaan
        if (question.type === 'color') {
            this.questionText.innerHTML = `Pilih bentuk <strong>${question.shape}</strong> yang berwarna <strong style="color: ${question.color.hex}">${question.color.name}</strong>!`;
        } else {
            this.questionText.innerHTML = `Pilih <strong style="color: ${question.color.hex}">${question.color.name}</strong> yang berbentuk <strong>${question.shape}</strong>!`;
        }
        
        // Tampilkan bentuk target
        this.targetShape.innerHTML = '';
        const targetShapeDiv = this.createShape(question.shape, question.color.hex, 'large');
        this.targetShape.appendChild(targetShapeDiv);
        
        // Tampilkan pilihan jawaban
        this.shapesContainer.innerHTML = '';
        options.forEach((option, index) => {
            const shapeDiv = this.createShape(option.shape, option.color.hex, 'medium');
            shapeDiv.classList.add('selectable-shape');
            shapeDiv.dataset.index = index;
            shapeDiv.dataset.isCorrect = option.isCorrect;
            this.shapesContainer.appendChild(shapeDiv);
        });
    }

    createShape(shapeType, color, size) {
        const shapeDiv = document.createElement('div');
        shapeDiv.classList.add('shape', shapeType, size);
        
        // SVG untuk setiap bentuk
        const svgs = {
            circle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${color}"/></svg>`,
            square: `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" fill="${color}"/></svg>`,
            triangle: `<svg viewBox="0 0 100 100"><polygon points="50,10 90,90 10,90" fill="${color}"/></svg>`,
            star: `<svg viewBox="0 0 100 100"><polygon points="50,5 61,39 96,39 68,60 79,94 50,73 21,94 32,60 4,39 39,39" fill="${color}"/></svg>`,
            heart: `<svg viewBox="0 0 100 100"><path d="M50,90 C50,90 10,65 10,40 C10,25 20,15 30,15 C40,15 45,20 50,30 C55,20 60,15 70,15 C80,15 90,25 90,40 C90,65 50,90 50,90 Z" fill="${color}"/></svg>`
        };
        
        shapeDiv.innerHTML = svgs[shapeType] || svgs.circle;
        return shapeDiv;
    }

    showMessage(message, type) {
        this.messageElement.textContent = message;
        this.messageElement.className = `message ${type}`;
        
        // Animasi
        this.messageElement.style.animation = 'none';
        setTimeout(() => {
            this.messageElement.style.animation = 'bounce 0.5s';
        }, 10);
    }

    showNextButton() {
        setTimeout(() => {
            this.nextButton.style.display = 'inline-block';
            document.getElementById('restart-button').style.display = 'inline-block';
        }, 1500);
    }

    playSound(type) {
        // Implementasi suara menggunakan Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            if (type === 'correct') {
                // Nada ceria untuk jawaban benar (melodi naik)
                const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
                notes.forEach((freq, index) => {
                    setTimeout(() => {
                        const oscillator = audioContext.createOscillator();
                        const gainNode = audioContext.createGain();
                        
                        oscillator.connect(gainNode);
                        gainNode.connect(audioContext.destination);
                        
                        oscillator.frequency.value = freq;
                        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
                        
                        oscillator.start(audioContext.currentTime);
                        oscillator.stop(audioContext.currentTime + 0.15);
                    }, index * 80);
                });
            } else if (type === 'wrong') {
                // Suara untuk jawaban salah (buzzer effect)
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3);
                
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            }
        } catch (e) {
            // Browser tidak support Web Audio API
            console.log('Audio not supported');
        }
    }
}

// ============= CLASS GAME =============
class Game {
    constructor(ui) {
        this.ui = ui;
        this.score = 0;
        this.level = 1;
        this.isRunning = false;
        this.playerName = '';
        
        // Definisi bentuk dan warna
        this.shapes = ['circle', 'square', 'triangle', 'star', 'heart'];
        this.colors = [
            { name: 'merah', hex: '#e74c3c' },
            { name: 'biru', hex: '#3498db' },
            { name: 'hijau', hex: '#2ecc71' },
            { name: 'kuning', hex: '#f1c40f' },
            { name: 'ungu', hex: '#9b59b6' },
            { name: 'orange', hex: '#e67e22' },
            { name: 'pink', hex: '#ff69b4' }
        ];
        
        this.currentQuestion = null;
        this.questionType = null;
        
        // Load high score dari localStorage
        this.loadHighScore();
    }

    startGame() {
        this.playerName = this.ui.getPlayerName();
        this.isRunning = true;
        this.score = 0;
        this.level = 1;
        this.ui.showGameArea();
        this.ui.updateScore(this.score, this.level);
        this.generateQuestion();
    }
    
    loadHighScore() {
        const saved = localStorage.getItem('shapesGameHighScore');
        if (saved) {
            this.highScore = JSON.parse(saved);
        } else {
            this.highScore = null;
        }
        this.ui.updateHighScore(this.highScore);
    }
    
    saveHighScore() {
        const currentScore = {
            name: this.playerName,
            score: this.score,
            level: this.level,
            date: new Date().toLocaleDateString('id-ID')
        };
        
        // Simpan jika ini high score baru
        if (!this.highScore || this.score > this.highScore.score) {
            this.highScore = currentScore;
            localStorage.setItem('shapesGameHighScore', JSON.stringify(currentScore));
            this.ui.updateHighScore(this.highScore);
            
            // Tampilkan pesan high score baru
            setTimeout(() => {
                this.ui.showMessage(`🎊 REKOR BARU! ${this.playerName} mendapat ${this.score} poin!`, 'levelup');
            }, 500);
        }
    }

    generateQuestion() {
        // Pilih tipe pertanyaan random (warna atau bentuk)
        this.questionType = Math.random() > 0.5 ? 'color' : 'shape';
        
        // Pilih jawaban yang benar
        const correctShape = this.shapes[Math.floor(Math.random() * this.shapes.length)];
        const correctColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        
        this.currentQuestion = {
            shape: correctShape,
            color: correctColor,
            type: this.questionType
        };
        
        // Buat pilihan jawaban
        const options = this.generateOptions();
        
        // Tampilkan pertanyaan
        this.ui.showQuestion(this.currentQuestion, options);
    }

    generateOptions() {
        const options = [];
        const numOptions = Math.min(3 + Math.floor(this.level / 2), 6);
        
        // Tambahkan jawaban yang benar
        options.push({
            shape: this.currentQuestion.shape,
            color: this.currentQuestion.color,
            isCorrect: true
        });
        
        // Tambahkan jawaban salah
        for (let i = 1; i < numOptions; i++) {
            let wrongOption;
            
            if (this.questionType === 'color') {
                // Bentuk sama, warna berbeda
                wrongOption = {
                    shape: this.currentQuestion.shape,
                    color: this.getRandomDifferentColor(this.currentQuestion.color),
                    isCorrect: false
                };
            } else {
                // Warna sama, bentuk berbeda
                wrongOption = {
                    shape: this.getRandomDifferentShape(this.currentQuestion.shape),
                    color: this.currentQuestion.color,
                    isCorrect: false
                };
            }
            
            options.push(wrongOption);
        }
        
        // Acak urutan pilihan
        return this.shuffleArray(options);
    }

    getRandomDifferentColor(currentColor) {
        let newColor;
        do {
            newColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        } while (newColor.name === currentColor.name);
        return newColor;
    }

    getRandomDifferentShape(currentShape) {
        let newShape;
        do {
            newShape = this.shapes[Math.floor(Math.random() * this.shapes.length)];
        } while (newShape === currentShape);
        return newShape;
    }

    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    checkAnswer(selectedOption) {
        if (!this.isRunning) return;
        
        if (selectedOption.isCorrect) {
            this.score += 10 * this.level;
            this.ui.showMessage('🎉 Benar! Hebat sekali!', 'success');
            this.ui.playSound('correct');
            
            // Naik level setiap 3 jawaban benar
            if (this.score % 30 === 0) {
                this.level++;
                this.ui.showMessage(`🌟 Level Up! Sekarang Level ${this.level}`, 'levelup');
            }
            
            this.ui.updateScore(this.score, this.level);
            this.ui.showNextButton();
            
            // Cek dan simpan high score
            this.saveHighScore();
        } else {
            this.ui.showMessage('❌ Ups! Coba lagi ya!', 'error');
            this.ui.playSound('wrong');
        }
    }

    nextQuestion() {
        this.generateQuestion();
    }

    stopGame() {
        this.isRunning = false;
    }

    resetGame() {
        this.score = 0;
        this.level = 1;
        this.isRunning = false;
        this.ui.showStartScreen();
        this.ui.updateScore(0, 1);
    }
}

// ============= INISIALISASI GAME =============
const ui = new UI();
const game = new Game(ui);

function startGame() {
    game.startGame();
}

function handleShapeClick(event) {
    const shapeElement = event.currentTarget;
    const isCorrect = shapeElement.dataset.isCorrect === 'true';
    
    const selectedOption = {
        isCorrect: isCorrect
    };
    
    game.checkAnswer(selectedOption);
    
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

function restartGame() {
    game.resetGame();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('start-button');
    const nextButton = document.getElementById('next-button');
    const restartButton = document.getElementById('restart-button');
    const shapesContainer = document.getElementById('shapes-container');
    
    startButton.addEventListener('click', startGame);
    nextButton.addEventListener('click', nextQuestion);
    restartButton.addEventListener('click', restartGame);
    
    shapesContainer.addEventListener('click', (event) => {
        const shapeElement = event.target.closest('.selectable-shape');
        if (shapeElement && game.isRunning) {
            handleShapeClick({ currentTarget: shapeElement });
        }
    });
});
