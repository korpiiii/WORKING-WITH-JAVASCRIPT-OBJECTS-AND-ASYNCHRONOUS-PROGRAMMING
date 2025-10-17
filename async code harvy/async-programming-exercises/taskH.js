// H. Create a Promise that rejects if input is not an integer,
// and resolves after 5 seconds with the cubed number, displaying the result on the DOM

function runTaskH() {
    const input = document.getElementById('inputH');
    const output = document.getElementById('outputH');
    const button = document.querySelector('[onclick="runTaskH()"]');
    const value = input.value.trim();

    // Clear previous output
    output.textContent = '';
    output.className = 'output';

    // Disable button during processing
    button.disabled = true;
    button.textContent = 'Processing...';

    // Create Promise with 5 second delay
    const cubePromise = new Promise((resolve, reject) => {
        const number = Number(value);
        
        if (value === '' || isNaN(number) || !Number.isInteger(number)) {
            reject('Error: Input must be an integer!');
        } else {
            setTimeout(() => {
                const cubed = number * number * number;
                resolve({ original: number, cubed: cubed });
            }, 5000);
        }
    });

    // Handle Promise
    cubePromise
        .then((result) => {
            output.textContent = `${result.original} is ${result.cubed} when cubed`;
            output.classList.add('success');
        })
        .catch((error) => {
            output.textContent = error;
            output.classList.add('error');
        })
        .finally(() => {
            button.disabled = false;
            button.textContent = 'Run Task H';
        });
}
