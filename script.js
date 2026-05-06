const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");
document.addEventListener("keydown", (e) => {
  const key = e.key;


  if (!isNaN(key)) {
    addValue(key);
  }


  else if (["+", "-", "*", "/", "%", "."].includes(key)) {
    addValue(key);
  }

 
  else if (key === "Enter") {
    e.preventDefault(); 
    calculate();
  }


  else if (key === "Backspace") {
    deleteLast();
  }


  else if (key === "Escape") {
    clearAll();
  }
});
let input = "";


function updateDisplay() {
  display.value = input || "0";
}


function addValue(value) {
  input += value;
  updateDisplay();
}


function calculate() {
  try {
    let expression = input.replace(/%/g, "/100"); 
    input = eval(expression).toString();
  } catch {
    input = "Error";
  }
  updateDisplay();
}

function clearAll() {
  input = "";
  updateDisplay();
}


function deleteLast() {
  input = input.slice(0, -1);
  updateDisplay();
}
 

buttons.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;

  const value = e.target.dataset.value;
  const action = e.target.dataset.action;

  if (value) addValue(value);
  if (action === "calculate") calculate();
  if (action === "clear") clearAll();
  if (action === "delete") deleteLast();
});
