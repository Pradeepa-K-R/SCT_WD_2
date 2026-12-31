const display = document.getElementById('display');
const valueButtons = document.querySelectorAll('.btn[data-value]');
const equalBtn = document.getElementById('equal');
const themeBtn = document.querySelector('.theme-icon');
let resultShown = false;

themeBtn.addEventListener('click', () => {
    const light = document.body.classList.toggle('light-theme');
    themeBtn.textContent = light ? '🌙' : '☀️';
});

// Parse basic arithmetic without executing arbitrary JavaScript.
function evaluateExpression(expression) {
    const tokens = expression.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[+*/%-]/gi) || [];
    if (tokens.join('') !== expression || tokens.length === 0) throw new Error('Invalid expression');
    let i = 0;
    function factor() {
        if (tokens[i] === '+' || tokens[i] === '-') {
            return (tokens[i++] === '-' ? -1 : 1) * factor();
        }
        const token = tokens[i++];
        if (!token || !/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(token)) throw new Error('Expected number');
        let value = Number(token);
        while (tokens[i] === '%') { i++; value /= 100; }
        return value;
    }
    function term() {
        let value = factor();
        while (tokens[i] === '*' || tokens[i] === '/') {
            const op = tokens[i++];
            const right = factor();
            value = op === '*' ? value * right : value / right;
        }
        return value;
    }
    let result = term();
    while (tokens[i] === '+' || tokens[i] === '-') {
        const op = tokens[i++];
        const right = term();
        result = op === '+' ? result + right : result - right;
    }
    if (i !== tokens.length || !Number.isFinite(result)) throw new Error('Invalid result');
    return result;
}

function appendValue(val) {
    if (display.value === 'Error' || (resultShown && /[0-9.]/.test(val))) clearDisplay();
    resultShown = false;
    const value = display.value;
    if (val === '.' && (value.split(/[+*/%-]/).pop().includes('.'))) return;
    if (value.length >= 100) return;
    if (value === '0' && /[0-9]/.test(val)) display.value = val;
    else if (val === '.' && /[+*/%-]$/.test(value)) display.value += '0.';
    else display.value += val;
}
function clearDisplay() { display.value = '0'; resultShown = false; }
function deleteLast() {
    if (display.value === 'Error') return clearDisplay();
    display.value = display.value.slice(0, -1) || '0';
    resultShown = false;
}
function calculate() {
    try {
        const result = evaluateExpression(display.value);
        display.value = Number(result.toPrecision(12)).toString();
    } catch {
        display.value = 'Error';
    }
    resultShown = true;
}
valueButtons.forEach(button => button.addEventListener('click', () => appendValue(button.dataset.value)));
equalBtn.addEventListener('click', calculate);
document.addEventListener('keydown', e => {
    if (/^[0-9+*/%.\-]$/.test(e.key)) { e.preventDefault(); appendValue(e.key); }
    else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calculate(); }
    else if (e.key === 'Backspace') { e.preventDefault(); deleteLast(); }
    else if (e.key === 'Escape') clearDisplay();
});
