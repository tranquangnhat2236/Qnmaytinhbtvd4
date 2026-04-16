function input(value) {
  const display = document.getElementById("display");
  
  if (display.innerText === "0" && value !== ".") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  document.getElementById("display").innerText = "0";
}

function deleteDigit() {
  const display = document.getElementById("display");
  if (display.innerText.length > 1) {
    display.innerText = display.innerText.slice(0, -1);
  } else {
    display.innerText = "0";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".calculator");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const display = document.getElementById("display");
    let expression = display.innerText;

    try {
      let checkExpression = expression
        .replace(/÷/g, "/")
        .replace(/×/g, "*")
        .replace(/−/g, "-");

      let result = eval(checkExpression);

      display.innerText = result;
    } catch (error) {
      display.innerText = "Lỗi";
      setTimeout(clearDisplay, 1000); 
    }
  });
});