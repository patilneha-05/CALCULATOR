// Simple calculator functionality
document.addEventListener("DOMContentLoaded", () => {
  const display = document.querySelector(".current-operation");
  const previousDisplay = document.querySelector(".previous-operation");
  let currentInput = "0";
  let previousInput = "";
  let operation = null;
  let resetScreen = false;

  // Update display
  function updateDisplay() {
    display.textContent = currentInput;
    previousDisplay.textContent = previousInput;
  }

  // Reset calculator
  function reset() {
    currentInput = "0";
    previousInput = "";
    operation = null;
    resetScreen = false;
  }

  //erase input
  function erase() {
    currentInput = "0"
  }
  // Append number
  function appendNumber(number) {
    if (currentInput === "0" || resetScreen) {
      currentInput = number;
      resetScreen = false;
    } else {
      currentInput += number;
    }
  }

  // Choose operation
  function chooseOperation(op) {
    if (operation !== null) calculate();
    previousInput = `${currentInput} ${op}`;
    operation = op;
    resetScreen = true;
  }

  // Calculate
  function calculate() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
      case "+":
        computation = prev + current;
        break;
      case "-":
        computation = prev - current;
        break;
      case "×":
        computation = prev * current;
        break;
      case "÷":
        computation = prev / current;
        break;
      case "%":
        computation = prev % current;
        break;
      default:
        return;
    }

    currentInput = computation.toString();
    operation = null;
    previousInput = "";
  }

  // Add event listeners to buttons
  document.querySelectorAll(".key").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("number")) {
        appendNumber(button.textContent);
      } else if (button.classList.contains("operator")) {
        chooseOperation(button.textContent);
      } else if (button.classList.contains("equals")) {
        calculate();
      } else if (button.textContent === "AC") {
        reset();
      } else if (button.textContent === "+/-") {
        currentInput = (parseFloat(currentInput) * -1).toString();
      } else if (button.textContent === ".") {
        if (resetScreen) {
          currentInput = "0.";
          resetScreen = false;
          return;
        }
        if (currentInput.includes(".")) return;
        currentInput += ".";
      } else if (button.textContent === "%") {
        currentInput = (parseFloat(currentInput) / 100).toString();
      }

      updateDisplay();
    });
  });
});
