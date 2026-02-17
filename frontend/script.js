const display = document.getElementById('calc-display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
const operators = ['+', '-', '*', '/', '^'];

function calculate(expression) {
  const tokens = expression.match(/(\d+\.?\d*|\+|\-|\*|\/|\^)/g);
  if (!tokens) return NaN;

  const precedence = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
  const output = [];
  const ops = [];

  tokens.forEach(token => {
    if (!isNaN(token)) {
      output.push(parseFloat(token));
    } else {
      while (ops.length && precedence[ops.at(-1)] >= precedence[token]) {
        output.push(ops.pop());
      }
      ops.push(token);
    }
  });

  while (ops.length) output.push(ops.pop());

  const stack = [];
  output.forEach(token => {
    if (typeof token === 'number') {
      stack.push(token);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      switch (token) {
        case '+': stack.push(a + b); break;
        case '-': stack.push(a - b); break;
        case '*': stack.push(a * b); break;
        case '/': stack.push(b === 0 ? Infinity : a / b); break;
        case '^': stack.push(Math.pow(a, b)); break;
      }
    }
  });

  return stack[0];
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const num = btn.dataset.number;
    const act = btn.dataset.action;

    if (num) currentInput += num;
    else if (act === 'clear') currentInput = '';
    else if (act === 'delete') currentInput = currentInput.slice(0, -1);
    else if (act === '=') currentInput = calculate(currentInput).toString();
    else {
      const last = currentInput.slice(-1);
      if (!operators.includes(last) && currentInput) {
        currentInput += act;
      }
    }

    display.value = currentInput;
    display.scrollLeft = display.scrollWidth;
  });
});

const darkModeBtn = document.getElementById('dark-mode');

darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    darkModeBtn.textContent = 'Light Pink Mode';
  } else {
    darkModeBtn.textContent = 'Dark Pink Mode';
  }
});



