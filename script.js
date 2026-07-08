let displayValue = "";
const display = document.querySelector('.js-display');

function appendNumber(number) {
    display
    displayValue += number;

    display.innerHTML = displayValue;
    document.activeElement.blur();
}

function clearNumber(){
  display
  displayValue = '';
  display.innerHTML = '0';
  document.activeElement.blur();
}

let firstNumber = '';
let secondNumber = '';
let operator = '';

function chooseOperator(selectedOperator){
  display
  operator = selectedOperator;
  firstNumber = Number(displayValue);
  display.innerHTML = '0'
  displayValue = '';
  console.log(firstNumber);
  document.activeElement.blur();
}

function result(){
  display
  secondNumber = Number(displayValue);
  if (operator === '+'){
    display.innerHTML = firstNumber + secondNumber;
  } else if(operator === '-'){
    display.innerHTML = firstNumber - secondNumber;
  } else if(operator === 'x'){
    display.innerHTML = firstNumber * secondNumber;
  } else if(operator === '÷')
    display.innerHTML = firstNumber / secondNumber;
    document.activeElement.blur();
}

document.addEventListener("keydown", (event) => {

    // Numbers
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(Number(event.key));
    }

    // Operators
    else if (event.key === "+") {
        chooseOperator("+");
    }

    else if (event.key === "-") {
        chooseOperator("-");
    }

    else if (event.key === "*") {
        chooseOperator("x");   // Your calculator uses "x"
    }

    else if (event.key === "/") {
        chooseOperator("÷");   // Your calculator uses "÷"
    }

    // Decimal
    else if (event.key === ".") {
        appendNumber(".");
    }

    // Equals
    else if (event.key === "Enter") {
        result();
    }

    // Clear
    else if (event.key === "Escape") {
        clearNumber();
    }

    // Delete last digit
    else if (event.key === "Backspace") {
        displayValue = displayValue.slice(0, -1);

        const display = document.querySelector(".js-display");

        display.innerHTML = displayValue || "0";
    }

});