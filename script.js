let currentInput = "0"
let previousInput = ""
let operator = null

function updateDisplay() {
  const display = document.getElementById("display")
  display.textContent = currentInput
}

function appendNumber(number) {
  if (currentInput === "0" && number !== ".") {
    currentInput = number
  } else if (number === "." && currentInput.includes(".")) {
    return
  } else {
    currentInput += number
  }
  updateDisplay()
}

function appendOperator(op) {
  if (operator !== null) {
    calculate()
  }
  previousInput = currentInput
  currentInput = "0"
  operator = op
}

function calculate() {
  if (operator === null || previousInput === "") return

  let result
  const prev = Number.parseFloat(previousInput)
  const current = Number.parseFloat(currentInput)

  switch (operator) {
    case "+":
      result = prev + current
      break
    case "-":
      result = prev - current
      break
    case "*":
      result = prev * current
      break
    case "/":
      if (current === 0) {
        currentInput = "خطأ"
        updateDisplay()
        setTimeout(() => {
          clearDisplay()
        }, 1500)
        return
      }
      result = prev / current
      break
    case "^":
      result = Math.pow(prev, current)
      break
    default:
      return
  }

  currentInput = result.toString()
  operator = null
  previousInput = ""
  updateDisplay()
}

function clearDisplay() {
  currentInput = "0"
  previousInput = ""
  operator = null
  updateDisplay()
}

function deleteLastChar() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1)
  } else {
    currentInput = "0"
  }
  updateDisplay()
}

// Advanced mathematical functions
function calculateSquareRoot() {
  const current = Number.parseFloat(currentInput)
  if (current < 0) {
    currentInput = "خطأ"
    updateDisplay()
    setTimeout(() => {
      clearDisplay()
    }, 1500)
    return
  }
  currentInput = Math.sqrt(current).toString()
  updateDisplay()
}

function calculateSquare() {
  const current = Number.parseFloat(currentInput)
  currentInput = Math.pow(current, 2).toString()
  updateDisplay()
}

function calculatePercent() {
  const current = Number.parseFloat(currentInput)
  currentInput = (current / 100).toString()
  updateDisplay()
}

function calculatePower() {
  if (operator !== null) {
    calculate()
  }
  previousInput = currentInput
  currentInput = "0"
  operator = "^"
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") {
    appendNumber(e.key)
  } else if (e.key === ".") {
    appendNumber(".")
  } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
    appendOperator(e.key)
  } else if (e.key === "Enter" || e.key === "=") {
    calculate()
  } else if (e.key === "Escape") {
    clearDisplay()
  } else if (e.key === "Backspace") {
    deleteLastChar()
  } else if (e.key === "%") {
    calculatePercent()
  } else if (e.key === "^") {
    calculatePower()
  }
})

// Initialize display
updateDisplay()
