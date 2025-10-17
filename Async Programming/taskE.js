// E. Create a Promise that rejects if input is empty or less than 5 characters,
// and resolves with the input in uppercase format, greeting the user on the DOM

function runTaskE() {
    const input = document.getElementById('inputE');
    const output = document.getElementById('outputE');
    const name = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Create Promise
    const greetingPromise = new Promise((resolve, reject) => {
        if (name === '') {
            reject('Error: Input field is empty!');
        } else if (name.length < 5) {
            reject('Error: Input must be at least 5 characters long!');
        } else {
            const uppercaseName = name.toUpperCase();
            resolve(uppercaseName);
        }
    });

    // Handle Promise
    greetingPromise
        .then((userName) => {
            output.textContent = `Good day, ${userName}!`;
            output.classList.add('success');
        })
        .catch((error) => {
            output.textContent = error;
            output.classList.add('error');
        });
}
