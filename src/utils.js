function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function checkAnswer(userAnswer, correctAnswer) {
    return userAnswer === correctAnswer;
}

export { generateRandomNumber, checkAnswer };