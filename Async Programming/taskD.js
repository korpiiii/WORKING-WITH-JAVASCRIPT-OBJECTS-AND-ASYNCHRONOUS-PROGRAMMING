// D. Create a Promise that rejects if input is empty,
// and resolves with the input in uppercase format, greeting the user on the DOM

function runTaskD() {
    const input = document.getElementById('inputD');
    const output = document.getElementById('outputD');
    const name = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Create Promise
    const greetingPromise = new Promise((resolve, reject) => {
        if (name === '') {
            reject('Error: Input field is empty!');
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
