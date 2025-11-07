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
    }

    showGameArea() {
        this.startButton.style.display = 'none';
        this.instruction.style.display = 'none';
        this.questionArea.style.display = 'block';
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
        }, 1500);
    }

    playSound(type) {
        // Implementasi suara sederhana menggunakan Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            if (type === 'correct') {
                // Nada ceria untuk jawaban benar
                oscillator.frequency.value = 523.25; // C5
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                
                // Tambah nada kedua
                setTimeout(() => {
                    const osc2 = audioContext.createOscillator();
                    const gain2 = audioContext.createGain();
                    osc2.connect(gain2);
                    gain2.connect(audioContext.destination);
                    osc2.frequency.value = 659.25; // E5
                    gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
                    osc2.start(audioContext.currentTime);
                    osc2.stop(audioContext.currentTime + 0.2);
                }, 100);
            } else {
                // Nada rendah untuk jawaban salah
                oscillator.frequency.value = 200;
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            }
        } catch (e) {
            // Browser tidak support Web Audio API
            console.log('Audio not supported');
        }
    }
}

export default UI;