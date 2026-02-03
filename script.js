let display = document.getElementById("display");

function clearDisplay() {
  display.innerText = "0";
}

function append(value) {
  if (display.innerText === "0") {
    display.innerText = "";
  }
  display.innerText += value;
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch (e) {
    display.innerText = "Error";
  }
}

function deleteLast() {
  if (display.innerText.length === 1) {
    display.innerText = "0";
  } else {
    display.innerText = display.innerText.slice(0, -1);
  }
}

/* funciones cientificas */
function func(type) {
  let value = parseFloat(display.innerText);

  if (isNaN(value)) {
    return;
  }

  if (type === "sin") {
    display.innerText = Math.sin(value);
  }

  if (type === "cos") {
    display.innerText = Math.cos(value);
  }

  if (type === "tan") {
    display.innerText = Math.tan(value);
  }

  if (type === "log") {
    display.innerText = Math.log10(value);
  }

  if (type === "sqrt") {
    display.innerText = Math.sqrt(value);
  }

  if (type === "pow") {
    display.innerText = Math.pow(value, 2);
  }
}
