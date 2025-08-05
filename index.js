// Game variables
let targetNumber;
let attemptsLeft;
let previousGuesses = [];

// DOM elements
const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const newGameButton = document.getElementById('new-game');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const guessesDisplay = document.getElementById('guesses');

// Initialize game
function initGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attemptsLeft = 10;
    previousGuesses = [];
    updateDisplay();
    guessInput.value = '';
    message.textContent = 'Start guessing...';
    message.style.color = 'black';
    guessInput.disabled = false;
    submitButton.disabled = false;
}

// Update display
function updateDisplay() {
    attemptsDisplay.textContent = `Attempts left: ${attemptsLeft}`;
    guessesDisplay.textContent = `Previous guesses: ${previousGuesses.join(', ')}`;
}

// Check guess
function checkGuess() {
    const userGuess = parseInt(guessInput.value);
    
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = 'Please enter a valid number between 1 and 100!';
        message.style.color = 'red';
        return;
    }
    
    previousGuesses.push(userGuess);
    attemptsLeft--;
    
    if (userGuess === targetNumber) {
        endGame(true);
    } else if (attemptsLeft === 0) {
        endGame(false);
    } else {
        giveHint(userGuess);
    }
    
    updateDisplay();
    guessInput.value = '';
}

// Give hint
function giveHint(guess) {
    if (guess < targetNumber) {
        message.textContent = 'Too low! Try a higher number.';
        message.style.color = 'blue';
    } else {
        message.textContent = 'Too high! Try a lower number.';
        message.style.color = 'orange';
    }
}

// End game
function endGame(isWin) {
    if (isWin) {
        message.textContent = `Congratulations! You guessed the number ${targetNumber} correctly!`;
        message.style.color = 'green';
    } else {
        message.textContent = `Game over! The number was ${targetNumber}.`;
        message.style.color = 'red';
    }
    
    guessInput.disabled = true;
    submitButton.disabled = true;
}

// Event listeners
submitButton.addEventListener('click', checkGuess);
newGameButton.addEventListener('click', initGame);
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

// Start the game
initGame();