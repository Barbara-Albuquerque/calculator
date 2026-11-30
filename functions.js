export const add = (a, b) => (a + b) ;
export const subtract = (a, b) => (a - b) ;
export const multiply = (a, b) => (a * b) ;
export const power = (a, b) => (a ** b).toExponential(4);

export const divide = (a, b) => (b === 0 ? "undefined" : a / b);
export const percentage = (a, b) => (a / 100) * b;
export const square_root = (a, b) => Math.sqrt(a) ;

export const operate = (number1, operation, number2) => {
  return operation(number1, number2);
};
export const operation_functions = {
  add,
  subtract,
  multiply,
  divide,
  power,
  percentage,
  square_root,
};
