let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");
let clearBtn = document.getElementById("clear");
let equalsBtn = document.getElementById("equals");

let currentInput = "";

// Add event listeners for all buttons
buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.getAttribute("data-value");

    // If button has no data-value, skip it (like C or =)
    if (!value) return;

    currentInput += value;
    display.value = currentInput;
  });
});

// Clear button functionality
clearBtn.addEventListener("click", () => {
  currentInput = "";
  display.value = "";
});

// Equals button functionality
equalsBtn.addEventListener("click", () => {
  try {
    if (currentInput === "") return;
    let result = eval(currentInput);
    display.value = result;
    currentInput = result.toString();
  } catch {
    display.value = "Error";
    currentInput = "";
  }
});
