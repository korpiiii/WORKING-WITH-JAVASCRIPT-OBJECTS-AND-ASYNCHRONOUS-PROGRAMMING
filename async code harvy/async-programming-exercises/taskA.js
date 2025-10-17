// A. Create a Promise that rejects if input is empty,
// and resolves with the input, greeting the user on the DOM

function runTaskA() {
    const input = document.getElementById('inputA');
    const output = document.getElementById('outputA');
    const name = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Create Promise
    const greetingPromise = new Promise((resolve, reject) => {
        if (name === '') {
            reject('Error: Input field is empty!');
        } else {
            resolve(name);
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
