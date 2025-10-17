// G. Create a Promise that rejects if input is not an integer,
// and resolves with the squared number, displaying the result on the DOM

function runTaskG() {
    const input = document.getElementById('inputG');
    const output = document.getElementById('outputG');
    const value = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Create Promise
    const squarePromise = new Promise((resolve, reject) => {
        const number = Number(value);
        
        if (value === '' || isNaN(number) || !Number.isInteger(number)) {
            reject('Error: Input must be an integer!');
        } else {
            const squared = number * number;
            resolve({ original: number, squared: squared });
        }
    });

    // Handle Promise
    squarePromise
        .then((result) => {
            output.textContent = `${result.original} is ${result.squared} when squared`;
            output.classList.add('success');
        })
        .catch((error) => {
            output.textContent = error;
            output.classList.add('error');
        });
}
