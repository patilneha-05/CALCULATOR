// Get display elements
const previousDisplay = document.querySelector(".previous-operation");
const currentDisplay = document.querySelector(".current-operation");

// Get all buttons
const buttons = document.querySelectorAll("button");

let currentValue = "0";
let previousValue = "";
let operator = "";

// Update display
function updateDisplay() {
  currentDisplay.innerText = currentValue;
  previousDisplay.innerText = previousValue + " " + operator;
}

// Perform calculation
function calculate() {
  let result;
  const prev = parseFloat(previousValue);
  const curr = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(curr)) return;

  switch (operator) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "x":
      result = prev * curr;
      break;
    case "÷":
      result = prev / curr;
      break;
    default:
      return;
  }

  currentValue = result.toString();
  operator = "";
  previousValue = "";
}

// Button click handling
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.innerText;

    // Numbers & dot
    if (button.classList.contains("number")) {
      if (value === "." && currentValue.includes(".")) return;
      currentValue = currentValue === "0" ? value : currentValue + value;
    }

    // Operators
    if (button.classList.contains("operator")) {
      if (value === "X") {
        // Backspace
        currentValue = currentValue.slice(0, -1) || "0";
      } else {
        operator = value;
        previousValue = currentValue;
        currentValue = "0";
      }
    }

    // Equals
    if (button.classList.contains("equals")) {
      calculate();
    }

    // Functions
    if (button.classList.contains("function")) {
      if (value === "AC") {
        currentValue = "0";
        previousValue = "";
        operator = "";
      }

      if (value === "+/-") {
        currentValue = (parseFloat(currentValue) * -1).toString();
      }

      if (value === "%") {
        currentValue = (parseFloat(currentValue) / 100).toString();
      }
    }

    updateDisplay();
  });
});

// Initial display
updateDisplay();