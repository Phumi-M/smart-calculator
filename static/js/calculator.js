
// ==========================================
// Smart Calculator Application
// ==========================================

// Calculator state
let currentInput = "0";
let firstOperand = null;
let selectedOperator = null;
let waitingForSecondOperand = false;
let calculationFinished = false;

// Display elements
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const messageDisplay = document.getElementById("message");

// API configuration
const API_URL = "/api";


// ==========================================
// 1. UPDATE CALCULATOR DISPLAY
// ==========================================

function formatOperatorSymbol(operator) {
    const symbols = {
        "+": "+",
        "-": "-",
        "*": "x",
        "/": "/"
    };
    return symbols[operator] || operator;
}

function updateExpressionLine() {
    if (calculationFinished) {
        return;
    }

    if (firstOperand === null || selectedOperator === null) {
        expressionDisplay.textContent = "";
        expressionDisplay.classList.add("is-empty");
        return;
    }

    const operatorSymbol = formatOperatorSymbol(selectedOperator);

    if (waitingForSecondOperand) {
        expressionDisplay.textContent = `${firstOperand} ${operatorSymbol}`;
    } else {
        expressionDisplay.textContent =
            `${firstOperand} ${operatorSymbol} ${currentInput}`;
    }

    expressionDisplay.classList.remove("is-empty");
}

function updateDisplay() {
    updateExpressionLine();
    resultDisplay.textContent = currentInput;
}


// ==========================================
// 2. HANDLE NUMBER INPUT
// ==========================================

function inputNumber(number) {
    messageDisplay.textContent = "";

    if (waitingForSecondOperand || calculationFinished) {
        currentInput = number;
        waitingForSecondOperand = false;
        calculationFinished = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        if (currentInput.replace("-", "").replace(".", "").length >= 15) {
            return;
        }

        currentInput += number;
    }

    updateDisplay();
}


// ==========================================
// 3. HANDLE DECIMAL INPUT
// ==========================================

function inputDecimal() {
    if (waitingForSecondOperand || calculationFinished) {
        currentInput = "0.";
        waitingForSecondOperand = false;
        calculationFinished = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}


// ==========================================
// 4. SELECT MATHEMATICAL OPERATOR
// ==========================================

async function chooseOperator(operator) {
    messageDisplay.textContent = "";

    if (selectedOperator && !waitingForSecondOperand) {
        const success = await performCalculation();
        if (!success) {
            return;
        }
    }

    firstOperand = currentInput;
    selectedOperator = operator;
    waitingForSecondOperand = true;
    calculationFinished = false;

    updateDisplay();
}


// ==========================================
// 5. PERFORM CALCULATION THROUGH FLASK
// ==========================================

async function performCalculation() {
    if (firstOperand === null || selectedOperator === null) {
        messageDisplay.textContent = "Select an operator first.";
        return false;
    }

    if (waitingForSecondOperand) {
        messageDisplay.textContent = "Enter the second number.";
        return false;
    }

    const secondOperand = currentInput;

    try {
        const response = await fetch(`${API_URL}/calculate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                first_number: firstOperand,
                second_number: secondOperand,
                operator: selectedOperator
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Calculation failed.");
        }

        const operatorSymbol = formatOperatorSymbol(selectedOperator);
        expressionDisplay.textContent =
            `${firstOperand} ${operatorSymbol} ${secondOperand} =`;
        expressionDisplay.classList.remove("is-empty");

        currentInput = data.result;
        resultDisplay.textContent = currentInput;

        firstOperand = null;
        selectedOperator = null;
        waitingForSecondOperand = false;
        calculationFinished = true;

        messageDisplay.textContent = "";

        await loadHistory();
        return true;

    } catch (error) {
        messageDisplay.textContent = error.message;
        return false;
    }
}


// ==========================================
// 6. CLEAR CALCULATOR
// ==========================================

function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    selectedOperator = null;
    waitingForSecondOperand = false;
    calculationFinished = false;

    messageDisplay.textContent = "";

    updateDisplay();
}


// ==========================================
// 7. DELETE LAST DIGIT
// ==========================================

function backspace() {
    if (waitingForSecondOperand) {
        return;
    }

    if (calculationFinished) {
        calculationFinished = false;
        firstOperand = null;
        selectedOperator = null;
    }

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    if (currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}


// ==========================================
// 8. CHANGE NUMBER SIGN
// ==========================================

function toggleSign() {
    if (calculationFinished) {
        calculationFinished = false;
        firstOperand = null;
        selectedOperator = null;
    }

    if (currentInput === "0") {
        return;
    }

    currentInput = currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput;

    updateDisplay();
}


// ==========================================
// 9. PERCENTAGE
// ==========================================

function calculatePercentage() {
    if (calculationFinished) {
        calculationFinished = false;
        firstOperand = null;
        selectedOperator = null;
    }

    const value = Number(currentInput);

    if (!Number.isFinite(value)) {
        messageDisplay.textContent = "Invalid number.";
        return;
    }

    currentInput = String(value / 100);

    updateDisplay();
}


// ==========================================
// 10. LOAD CALCULATION HISTORY
// ==========================================

async function loadHistory() {
    const historyList = document.getElementById("history-list");
    const historyCount = document.getElementById("history-count");

    try {
        const response = await fetch(`${API_URL}/history`);

        if (!response.ok) {
            throw new Error("Could not retrieve history.");
        }

        const data = await response.json();

        historyList.replaceChildren();

        historyCount.textContent =
            `${data.history.length} RECORDS`;

        if (data.history.length === 0) {
            const emptyMessage = document.createElement("div");
            emptyMessage.className = "empty-history";

            const icon = document.createElement("span");
            icon.textContent = "◷";

            const title = document.createElement("p");
            title.textContent = "No calculations yet";

            const description = document.createElement("small");
            description.textContent =
                "Your calculations will appear here.";

            emptyMessage.append(icon, title, description);
            historyList.appendChild(emptyMessage);

            return;
        }

        data.history.forEach(item => {
            const historyItem = document.createElement("div");
            historyItem.className = "history-item";

            const top = document.createElement("div");
            top.className = "history-item-top";

            const expression = document.createElement("span");
            expression.className = "history-expression";
            expression.textContent =
                `${item.first_number} ${item.operator} ${item.second_number}`;

            const result = document.createElement("span");
            result.className = "history-result";
            result.textContent = item.result;

            top.append(expression, result);

            const bottom = document.createElement("div");
            bottom.className = "history-item-bottom";

            const date = document.createElement("span");
            date.className = "history-date";

            const parsedDate = new Date(item.created_at);

            date.textContent = Number.isNaN(parsedDate.getTime())
                ? "Date unavailable"
                : parsedDate.toLocaleString();

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-entry";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteHistoryItem(item.id);
            });

            bottom.append(date, deleteButton);

            historyItem.append(top, bottom);
            historyList.appendChild(historyItem);
        });

    } catch (error) {
        historyList.textContent = error.message;
        historyCount.textContent = "UNAVAILABLE";
    }
}


// ==========================================
// 11. DELETE INDIVIDUAL HISTORY ENTRY
// ==========================================

async function deleteHistoryItem(id) {
    try {
        const response = await fetch(`${API_URL}/history/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not delete calculation.");
        }

        await loadHistory();

    } catch (error) {
        messageDisplay.textContent = error.message;
    }
}


// ==========================================
// 12. CLEAR ALL HISTORY
// ==========================================

async function clearHistory() {
    if (!confirm("Are you sure you want to clear all calculation history?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/history`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not clear history.");
        }

        await loadHistory();

    } catch (error) {
        messageDisplay.textContent = error.message;
    }
}


// ==========================================
// 13. CONNECT CALCULATOR BUTTONS
// ==========================================

const keypad = document.querySelector(".keypad");

function getKeyButton(target) {
    const button = target.closest("button.key");
    if (!button || !keypad.contains(button)) {
        return null;
    }
    return button;
}

function popKey(button) {
    button.classList.add("is-popped");
}

function unpopKey(button) {
    button.classList.remove("is-popped");
}

keypad.addEventListener("pointerdown", (event) => {
    const button = getKeyButton(event.target);
    if (button) {
        popKey(button);
    }
});

keypad.addEventListener("pointerup", (event) => {
    unpopKey(getKeyButton(event.target));
});

keypad.addEventListener("pointercancel", (event) => {
    unpopKey(getKeyButton(event.target));
});

keypad.addEventListener("pointerleave", (event) => {
    if (event.buttons === 0) {
        keypad.querySelectorAll(".is-popped").forEach(unpopKey);
    }
});

keypad.addEventListener("click", (event) => {
    const button = getKeyButton(event.target);
    if (!button) {
        return;
    }

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
        return;
    }

    if (button.dataset.operator !== undefined) {
        chooseOperator(button.dataset.operator);
        return;
    }

    const action = button.dataset.action;
    switch (action) {
        case "clear":
            clearCalculator();
            break;
        case "backspace":
            backspace();
            break;
        case "decimal":
            inputDecimal();
            break;
        case "sign":
            toggleSign();
            break;
        case "percent":
            calculatePercentage();
            break;
        case "calculate":
            performCalculation();
            break;
        default:
            break;
    }
});


// ==========================================
// 14. KEYBOARD SUPPORT
// ==========================================

document.addEventListener("keydown", event => {

    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    }

    else if (event.key === ".") {
        inputDecimal();
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        performCalculation();
    }

    else if (event.key === "Backspace") {
        backspace();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }

    else if (event.key === "%") {
        calculatePercentage();
    }
});


// ==========================================
// 15. INITIALIZE APPLICATION
// ==========================================

document.getElementById("clear-history")
    .addEventListener("click", clearHistory);

updateDisplay();
loadHistory();
