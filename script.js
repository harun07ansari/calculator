document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    let currentValue = '';
    let previousValue = '';
    let operator = '';
    let waitingForSecondValue = false;

    // This function is the main change. It decides what to show on screen.
    function updateDisplay() {
        // Use user-friendly symbols for multiplication and division
        const displayOperator = operator.replace('*', '×').replace('/', '÷');

        if (waitingForSecondValue) {
            // When waiting for the second number, show "5 +"
            display.textContent = `${previousValue} ${displayOperator}`;
        } else {
            // Otherwise, show the number being typed or the final result.
            // If there's an operation in progress, show the full expression.
            if (previousValue) {
                display.textContent = `${previousValue} ${displayOperator} ${currentValue}`;
            } else {
                display.textContent = currentValue || '0';
            }
        }
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;
            const id = button.id;

            if (id === 'clear') {
                handleClear();
            } else if (id === 'delete') {
                handleDelete();
            } else if (id === 'equals') {
                handleEquals();
            } else if (button.classList.contains('operator')) {
                handleOperator(value);
            } else { // It's a number or decimal
                handleNumber(value);
            }
            // Always update the display after any action
            updateDisplay();
        });
    });

    function handleNumber(value) {
        if (waitingForSecondValue) {
            currentValue = value;
            waitingForSecondValue = false;
        } else {
            if (value === '.' && currentValue.includes('.')) return;
            currentValue = currentValue === '0' ? value : currentValue + value;
        }
    }

    function handleOperator(nextOperator) {
        if (!currentValue && !previousValue) return;

        if (currentValue && !previousValue) {
            previousValue = currentValue;
        } else if (currentValue && previousValue) {
            const result = calculate();
            previousValue = result.toString();
        }

        waitingForSecondValue = true;
        currentValue = '';
        operator = nextOperator;
    }

    function calculate() {
        const prev = parseFloat(previousValue);
        const current = parseFloat(currentValue);

        if (isNaN(prev) || isNaN(current)) return;

        if (operator === '/' && current === 0) {
            alert("Error: Cannot divide by zero.");
            return 0;
        }
        
        const operations = {
            '+': (a, b) => a + b,
            '-': (a, b) => a - b,
            '*': (a, b) => a * b,
            '/': (a, b) => a / b,
            '%': (a, b) => a % b
        };

        return operations[operator](prev, current);
    }

    function handleEquals() {
        if (operator && !waitingForSecondValue) {
            const result = calculate();
            currentValue = result.toString();
            previousValue = '';
            operator = '';
        }
    }
    
    function handleClear() {
        currentValue = '';
        previousValue = '';
        operator = '';
        waitingForSecondValue = false;
    }

    function handleDelete() {
        if (waitingForSecondValue) return;
        currentValue = currentValue.slice(0, -1);
    }
});