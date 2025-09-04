class Calculator {
  constructor(displayEl) {
    this.displayEl = displayEl;
    this.currentInput = "0"; // string to build numbers
    this.operator = null; // pending operator as string 
    this.operand = null; // left-hand operand as number
    this.waitingForOperand = false;
    this.justEvaluated = false;
    this.lastOperator = null;
    this.lastOperand = null;

    this.updateDisplay();
  }

  appendDigit(d) {
    // Treat leading zeroes sensibly
    if (this.justEvaluated) {
      this.currentInput = "";
      this.justEvaluated = false;
    }
    if (this.currentInput === "0") {
      // replace initial zero unless user explicitly entered a decimal point
      this.currentInput = d;
    } else {
      this.currentInput += d;
    }
    this.updateDisplay();
  }

  inputDecimal() {
    if (this.justEvaluated) {
      this.currentInput = "0";
      this.justEvaluated = false;
    }
    if (this.currentInput.indexOf(".") === -1) {
      if (this.currentInput.length === 0) {
        this.currentInput = "0.";
      } else {
        this.currentInput += ".";
      }
    }
    this.updateDisplay();
  }

  setOperator(op) {
    // If there is a current input, commit it to the operand
    if (this.currentInput.length > 0) {
      const value = parseFloat(this.currentInput);
      if (this.operand == null) {
        this.operand = value;
      } else if (this.operator != null && this.currentInput !== "") {
        const result = this.compute(this.operand, this.operator, value);
        if (result == null) {
          this.displayError();
          return;
        }
        this.operand = result;
        this.currentInput = String(result);
        this.updateDisplay();
      }
      // reset for next operand
      this.justEvaluated = false;
    }

    // store new operator and prepare for next input
    this.operator = op;
    this.waitingForOperand = true;
    this.currentInput = "";
    this.updateDisplay();
  }

  evaluate() {
    // Repeated equals support
    if (this.justEvaluated && this.lastOperator != null && this.lastOperand != null) {
      const left = parseFloat(this.currentInput !== "" ? this.currentInput : (this.operand ?? 0));
      const result = this.compute(left, this.lastOperator, this.lastOperand);
      if (result == null) {
        this.displayError();
        return;
      }
      this.operand = result;
      this.currentInput = String(result);
      this.updateDisplay();
      this.justEvaluated = true;
      return;
    }

    if (this.operand != null && this.operator != null) {
      const right = parseFloat(this.currentInput !== "" ? this.currentInput : "0");
      const result = this.compute(this.operand, this.operator, right);
      if (result == null) {
        this.displayError();
        return;
      }
      // store last operation for repeated equals
      this.lastOperator = this.operator;
      this.lastOperand = right;
      this.operand = result;
      this.currentInput = String(result);
      this.justEvaluated = true;
      this.operator = null;
      this.waitingForOperand = false;
      this.updateDisplay();
      return;
    }

    // If nothing to evaluate, just refresh display
    this.updateDisplay();
  }

  clearAll() {
    this.currentInput = "0";
    this.operator = null;
    this.operand = null;
    this.waitingForOperand = false;
    this.justEvaluated = false;
    this.lastOperator = null;
    this.lastOperand = null;
    this.updateDisplay();
  }

  backspace() {
    if (this.justEvaluated) {
      // After an evaluation, backspace should restore the current result to editing state
      this.currentInput = this.operand != null ? String(this.operand) : "0";
      this.justEvaluated = false;
    } else {
      if (this.currentInput.length > 0) {
        this.currentInput = this.currentInput.slice(0, -1);
      }
      if (this.currentInput.length === 0) {
        this.currentInput = "0";
      }
    }
    this.updateDisplay();
  }

  updateDisplay() {
    if (this.currentInput === undefined || this.currentInput === null || this.currentInput.length === 0) {
      // Fallback to showing the current numeric state if available
      if (this.operand != null) {
        this.displayEl.textContent = String(this.operand);
      } else {
        this.displayEl.textContent = "0";
      }
    } else {
      this.displayEl.textContent = this.currentInput;
    }
  }

  handleKeyboardInput(event) {
    const key = event.key;
    // Digits
    if (key >= "0" && key <= "9") {
      this.appendDigit(key);
      event.preventDefault();
      return;
    }
    // Decimal
    if (key === '.') {
      this.inputDecimal();
      event.preventDefault();
      return;
    }
    // Operators
    if (key === "+" || key === "-" || key === "*" || key === "/") {
      this.setOperator(key);
      event.preventDefault();
      return;
    }
    // Equals / Enter
    if (key === "Enter" || key === "=") {
      this.evaluate();
      event.preventDefault();
      return;
    }
    // Backspace / Escape
    if (key === "Backspace") {
      this.backspace();
      event.preventDefault();
      return;
    }
    if (key === "Escape") {
      this.clearAll();
      event.preventDefault();
      return;
    }
  }

  compute(a, op, b) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/":
        if (b === 0) return null; // division by zero -> error
        return a / b;
      default: return null;
    }
  }

  displayError() {
    this.displayEl.textContent = "Error";
    // Reset state so user can continue after error
    this.currentInput = "";
    this.operand = null;
    this.operator = null;
    this.justEvaluated = true;
    this.lastOperator = null;
    this.lastOperand = null;
  }
}

function initCalculator() {
  const displayEl = document.getElementById('display');
  if (!displayEl) return;
  window.calc = new Calculator(displayEl);

  const keypad = document.getElementById('keypad');
  if (keypad) {
    keypad.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.getAttribute('data-action');
      const value = target.getAttribute('data-value');
      if (action === 'digit') {
        if (value === '.') {
          window.calc.inputDecimal();
        } else {
          window.calc.appendDigit(value);
        }
      } else if (action === 'operator') {
        window.calc.setOperator(value);
      } else if (action === 'equals') {
        window.calc.evaluate();
      } else if (action === 'clear') {
        window.calc.clearAll();
      } else if (action === 'backspace') {
        window.calc.backspace();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    window.calc.handleKeyboardInput(e);
  });
}

document.addEventListener('DOMContentLoaded', initCalculator);
