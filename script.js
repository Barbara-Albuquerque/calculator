import {
  add,
  subtract,
  multiply,
  divide,
  power,
  percentage,
  square_root,
  operate,
  operation_functions,
} from "./functions.js";

function clear_display() {
  display.replaceChildren();
  ((number1 = ""), (number2 = ""), (operation = undefined));
  const clean_display = document.createElement("p");
  clean_display.textContent = "0";
  display.appendChild(clean_display);
}
function show_on_display(number) {
  const new_number = document.createElement("p");
  new_number.classList = event.target.classList;
  display.appendChild(new_number);
  if (event.target.value == "=" || event.target.value == ".")
    new_number.textContent = number;
  else if (
    event.target.value != "C" &&
    !event.target.classList.contains("operator")
  )
    new_number.textContent = `${event.target.value}`;
}
const clear_button = document.querySelector("#clear");
const display = document.querySelector(".display");

let number1 = "",
  number2 = "",
  operation;

const compute_result = (number1, operation, number2) => {
  let result;
  if (operation == square_root) {
    result = Number(operate(Number(number1), operation));
  } else {
    result = Number(operate(Number(number1), operation, Number(number2)));
  }
  return result;
};

const handle_operators = (button, number1, number2) => {};
const all_buttons = document.querySelectorAll(".btn");
const handle_numbers = (button) => {};
all_buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.id === "clear") {
      clear_display();
      return;
    } else if (button.classList.contains("number")) {
      if (number1.length >= 10) {
          clear_display();
          return;
        }
        else if (number2 == "" ) display.replaceChildren()
      if (operation == undefined) {
        number1 += button.value;
        console.log("numero 1:", number1);
        show_on_display(number1);
      } else {
        if (number2.length >= 10) {
          clear_display();
          return;
        }
        else if (number2 == "" ) display.replaceChildren()
        number2 += button.value;
        show_on_display(number2);
        console.log("numero 2:", number2);
      }
    } else if (button.classList.contains("operator") && button.id != "clear") {
      if (number1 == "" && number2 == "") {
        // retorna se as variaveis estao vazias e um operador foi pressionado
        console.log("nao");
        return;
      } else if (operation != undefined && number1 != "" && number2 != "") {
        // caso em q variavesi e operador existem
        let result = document.createElement("p");
        result.textContent = compute_result(
          number1,
          operation_functions[operation],
          number2,
        );
        display.replaceChildren();
        display.appendChild(result);
        number1 = String(result.textContent);
        number2 = "";
        operation = button.id;
        console.log("resultado:", result.textContent);
        console.log("n1:", number1);
        console.log("n2:", number2);
        console.log("operation:", operation);
      } else {
        operation = button.id;
        if (
          operation == "square_root" &&
          number1 != undefined
        ) // caso em q num1 e squareroot
        {
          console.log("teste");
          console.log("n1 antes:", number1);
          console.log("n2 antes:", number2);
          let result = document.createElement("p");
          result.textContent = compute_result(
            number1,
            operation_functions[operation],
            number2,
          );
          display.replaceChildren();
          display.appendChild(result);
          number1 = String(result.textContent);
          number2 = "";
          operation = button.id;
          console.log("resultado:", result.textContent);
          console.log("n1:", number1);
          console.log("n2:", number2);
          console.log("operation:", operation);
        }
      }
    } else if (button.classList.contains("result")) {
      if (operation == undefined) return;
      let result = compute_result(
        number1,
        operation_functions[operation],
        number2,
      );
      display.replaceChildren();
      show_on_display(result);
      number1 = String(result);
      number2 = "";
      console.log("resultado:", result);
      console.log("n1:", number1);
      console.log("n2:", number2);
    }
  });
});
