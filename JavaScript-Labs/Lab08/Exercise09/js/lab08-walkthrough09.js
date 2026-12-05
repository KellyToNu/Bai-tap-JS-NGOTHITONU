/* code goes here */
var isCanadian = true;

/* ---- Bước 1: ba hàm độc lập ----
function taxRate() {
  // remember : variables defined outside of a function have global scope
  if (isCanadian) {
      return 0.05;
  } else {
      return 0.0;
  }
}
function calculateTax(amount) {
  return amount * taxRate();
}
*/

/* ---- Bước 3: hàm lồng (nested function) ----
function calculateTax(amount) {
    return amount * taxRate();
    function taxRate() {
        if (isCanadian) { return 0.05; } else { return 0.0; }
    }
}
*/

/* ---- Bước 4–5: hàm như một đối tượng (function expression / anonymous) ----
function calculateTax(amount) {
    // define an anonymous function as an object
    var tax = function () {
        if (isCanadian) { return 0.05; } else { return 0.0; }
    };
    // now invoke the function using the object
    return amount * tax();
}
*/

// ---- Bước 6: truyền hàm như một tham số (callback) ----
function calculateTax(amount, tax) {
    return amount * tax();
}

function calculateTotal(price, quantity) {
    var amount = price * quantity;
    return amount + calculateTax(amount, function () {
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    });
}
