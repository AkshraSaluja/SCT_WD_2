const output = document.getElementById('output');
let currentInput = '0';


function updateDisplay() {
  output.textContent = currentInput;
}


document.querySelectorAll('[data-number]').forEach(button => {
  button.addEventListener('click', () => {
    const number = button.getAttribute('data-number');
    if (currentInput === '0' && number !== '.') {
      currentInput = number;
    } else {
      currentInput += number;
    }
    updateDisplay();
  });
});

document.querySelectorAll('[data-operator]').forEach(button => {
  button.addEventListener('click', () => {
    const operator = button.getAttribute('data-operator');
    if (!/[+\-×÷]$/.test(currentInput)) {
      currentInput += operator;
    }
    updateDisplay();
  });
});


document.getElementById('equal').addEventListener('click', () => {
  try {
    const expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
    let result = eval(expression);

  
    if (!isFinite(result)) {
      currentInput = 'Error';
    } else {
      currentInput = result.toString();
    }
  } catch {
    currentInput = 'Error';
  }
  updateDisplay();
});

document.getElementById('all-clear').addEventListener('click', () => {
  currentInput = '0';
  updateDisplay();
});


document.getElementById('clear').addEventListener('click', () => {
  currentInput = currentInput.slice(0, -1) || '0';
  updateDisplay();
});


document.getElementById('backspace').addEventListener('click', () => {
  currentInput = currentInput.slice(0, -1) || '0';
  updateDisplay();
});


document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key) || key === '.') {

    if (currentInput === '0' && key !== '.') {
      currentInput = key;
    } else {
      currentInput += key;
    }
  } else if (['+', '-', '*', '/'].includes(key)) {

    if (!/[+\-×÷]$/.test(currentInput)) {
      currentInput += key;
    }
  } else if (key === 'Enter') {

    document.getElementById('equal').click();
  } else if (key === 'Backspace') {
   
    currentInput = currentInput.slice(0, -1) || '0';
  } else if (key === 'Escape') {
  
    currentInput = '0';
  }

  updateDisplay();
});


updateDisplay();
