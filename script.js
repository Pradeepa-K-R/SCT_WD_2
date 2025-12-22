const display = document.getElementById('display');
const valueButtons = document.querySelectorAll('.btn[data-value]');
const equalBtn = document.getElementById('equal');
const themeBtn = document.querySelector('.theme-icon');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    if (document.body.classList.contains('light-theme')) {
        themeBtn.textContent = '🌙';
    } else {
        themeBtn.textContent = '☀️';
    }
});
valueButtons.forEach(button => {
    button.addEventListener('click', () => {
        const val = button.getAttribute('data-value');
        if (val === '%') {
            if (display.value !== "0" && display.value !== "") {
                let currentValue = parseFloat(display.value);
                display.value = (currentValue / 100).toString();
            }
        } else {
            if (display.value === "0" && val !== ".") {
                display.value = val;
            } else {
                display.value += val;
            }
        }
    });
});

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }
}

function calculate() {
    try {
       
        let result = eval(display.value.replace(/÷/g, '/').replace(/×/g, '*'));
        
        
        display.value = parseFloat(result.toFixed(8));
    } catch (e) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}

equalBtn.addEventListener('click', calculate);

document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
        if (display.value === "0" && e.key !== ".") display.value = "";
        display.value += e.key;
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 'Escape') {
        clearDisplay();
    }
});