class Game {
    constructor(ui) {
        this.ui = ui;
        this.score = 0;
        this.level = 1;
        this.isRunning = false;
        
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
        this.questionType = null; // 'color' atau 'shape'
    }

    startGame() {
        this.isRunning = true;
        this.score = 0;
        this.level = 1;
        this.ui.showGameArea();
        this.generateQuestion();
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
        const numOptions = Math.min(3 + Math.floor(this.level / 2), 6); // Makin sulit, makin banyak pilihan
        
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
    }
}

export default Game;