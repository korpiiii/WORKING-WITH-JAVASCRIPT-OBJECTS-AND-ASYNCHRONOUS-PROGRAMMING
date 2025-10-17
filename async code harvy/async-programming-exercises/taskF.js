// F. Create a Promise that rejects if input is empty or less than 5 characters,
// and resolves with the input in reversed format, greeting the user on the DOM

function runTaskF() {
    const input = document.getElementById('inputF');
    const output = document.getElementById('outputF');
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
            const reversedName = name.split('').reverse().join('');
            resolve(reversedName);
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
