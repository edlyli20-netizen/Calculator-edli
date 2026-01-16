const display = document.getElementById('display');
let currentInput = '';
let previousValue = null;
let operator = null;

function updateDisplay() {
    display.value = currentInput;
}

function handleNumber(num) {
    currentInput += num;
    updateDisplay();
}

function handleOperator(op) {
    if (currentInput === '' && previousValue === null) return;
    if (previousValue !== null && currentInput !== '') {
        calculate();
    }
    operator = op;
    previousValue = parseFloat(currentInput) || previousValue;
    currentInput = '';
}

function calculate() {
    if (previousValue === null || currentInput === '' || operator === null) return;
    const current = parseFloat(currentInput);
    let result;
    switch (operator) {
        case '+':
            result = previousValue + current;
            break;
        case '-':
            result = previousValue - current;
            break;
        case '*':
            result = previousValue * current;
            break;
        case '/':
            result = previousValue / current;
            break;
        default:
            return;
    }
    currentInput = result.toString();
    previousValue = null;
    operator = null;
    updateDisplay();
}

function handleClear() {
    currentInput = '';
    previousValue = null;
    operator = null;
    updateDisplay();
}

function handleDecimal() {
    if (!currentInput.includes('.')) {
        currentInput += '.';
        updateDisplay();
    }
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (button.classList.contains('number')) {
            handleNumber(value);
        } else if (button.classList.contains('operator')) {
            handleOperator(value);
        } else if (button.classList.contains('equals')) {
            calculate();
        } else if (button.classList.contains('clear')) {
            handleClear();
        } else if (button.classList.contains('decimal')) {
            handleDecimal();
        }
    });
});
