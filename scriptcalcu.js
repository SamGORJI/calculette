const display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function appendNumber(number) {
    if (currentInput === '0' || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    shouldResetDisplay = false;
    updateDisplay();
}

function appendDot() {
    const parts = currentInput.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];
    
    if (!currentNumber.includes('.')) {
        currentInput += '.';
        updateDisplay();
    }
}

function clearDisplay() {
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}


function deleteLast() {
    if (shouldResetDisplay) {
        clearDisplay();
        return;
    }
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculateResult() {
    try {
        if (!/^[0-9+\-*/.\s]*$/.test(currentInput)) {
            throw new Error("Invalid Input");
        }

        const result = eval(currentInput); 
        
        if (!isFinite(result)) {
            currentInput = "خطا";
            shouldResetDisplay = true;
        } else {
            currentInput = String(parseFloat(result.toFixed(8)));
            shouldResetDisplay = true;
        }
    } catch (error) {
        currentInput = "خطا";
        shouldResetDisplay = true;
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentInput;
}

document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (/[0-9]/.test(key)) {
        appendNumber(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendOperator(key);
    } else if (key === '.') {
        appendDot();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        calculateResult();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});