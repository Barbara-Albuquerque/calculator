const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;
const power = (a, b) => a ** b;
const percentage = (a, b) => (a / 100) * b;
const root = (a) => Math.sqrt(a);

const operate = (number1, operation, number2) => {
  return operation(number1, number2);
};
