// B. Create a Promise that rejects if input is empty,
// and resolves after 5 seconds with the input, greeting the user on the DOM

function runTaskB() {
    const input = document.getElementById('inputB');
    const output = document.getElementById('outputB');
    const button = document.querySelector('[onclick="runTaskB()"]');
    const name = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Disable button during processing
    button.disabled = true;
    button.textContent = 'Processing...';

    // Create Promise with 5 second delay
    const greetingPromise = new Promise((resolve, reject) => {
        if (name === '') {
            reject('Error: Input field is empty!');
        } else {
            setTimeout(() => {
                resolve(name);
            }, 5000);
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
        })
        .finally(() => {
            button.disabled = false;
            button.textContent = 'Run Task B';
        });
}
