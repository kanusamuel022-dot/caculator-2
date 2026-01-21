let displayValue = '';

function appendNumber(number) {
    // Prevent multiple decimal points
    if (number === '.' && displayValue.includes('.')) {
        return;
    }
    displayValue += number;
    updateDisplay();
}

function appendOperator(operator) {
    // Prevent operator at the start or consecutive operators
    if (displayValue === '' || /[+\-*/]$/.test(displayValue)) {
        return;
    }
    displayValue += operator;
    updateDisplay();
}

function clearDisplay() {
    displayValue = '';
    updateDisplay();
}

function handleBackspace() {
    displayValue = displayValue.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Use Function constructor instead of eval for slightly better security
        // Remove spaces and validate the expression
        let expression = displayValue.replace(/\s/g, '');

        // Check if expression ends with an operator
        if (/[+\-*/]$/.test(expression)) {
            return;
        }

        // Evaluate the expression
        let result = Function('"use strict"; return (' + expression + ')')();

        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;

        displayValue = result.toString();
        updateDisplay();
    } catch (error) {
        displayValue = 'Error';
        updateDisplay();
        displayValue = '';
    }
}

function updateDisplay() {
    const display = document.getElementById('display');
    display.value = displayValue || '0';
}

// Initialize display
updateDisplay();

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
    }
});