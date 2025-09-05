function appendToDisplay(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = '';
}

function calculateResult() {
    const display = document.getElementById("display");
    try {
        display.value = eval(display.value);  // Evaluate and display the result
    } catch (error) {
        display.value = 'Error';  // Handle any errors
    }
}

function calculateSquareRoot() {
    const display = document.getElementById("display");
    try {
        const currentValue = parseFloat(display.value);
        if (currentValue < 0) {
            display.value = 'Error';  // Handle negative numbers
        } else {
            display.value = Math.sqrt(currentValue); // Use Math.sqrt to calculate square root
        }
    } catch (error) {
        display.value = 'Error';  // Handle any errors
    }
}
