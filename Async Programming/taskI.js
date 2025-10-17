// I. Create a Promise that rejects if input is not between 1 and 10,
// and resolves by displaying success message. Tracks 3 failed attempts.

let taskIAttempts = 0;
const MAX_ATTEMPTS = 3;

function runTaskI() {
    const input = document.getElementById('inputI');
    const output = document.getElementById('outputI');
    const attemptsDisplay = document.getElementById('attemptsI');
    const value = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Check if max attempts reached
    if (taskIAttempts >= MAX_ATTEMPTS) {
        output.textContent = 'You already failed three times, so no chances anymore';
        output.classList.add('error');
        return;
    }

    // Create Promise
    const validationPromise = new Promise((resolve, reject) => {
        const number = Number(value);
        
        if (value === '' || isNaN(number) || !Number.isInteger(number)) {
            reject('Error: Input must be an integer!');
        } else if (number < 1 || number > 10) {
            reject('Error: Number must be between 1 and 10!');
        } else {
            resolve(number);
        }
    });

    // Handle Promise
    validationPromise
        .then((number) => {
            output.textContent = `Yes ${number} is between 1 and 10`;
            output.classList.add('success');
            // Reset attempts on success
            taskIAttempts = 0;
            attemptsDisplay.textContent = `Attempts: ${taskIAttempts}/3`;
        })
        .catch((error) => {
            taskIAttempts++;
            attemptsDisplay.textContent = `Attempts: ${taskIAttempts}/3`;
            
            if (taskIAttempts >= MAX_ATTEMPTS) {
                output.textContent = 'You already failed three times, so no chances anymore';
            } else {
                output.textContent = error;
            }
            output.classList.add('error');
        });
}
