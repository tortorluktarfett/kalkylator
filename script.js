// Hämtar displayen
var display = document.getElementById("display");

// Variabler
var tal1 = 0;
var operator = "";
var nyttTal = false;

// Siffror
function siffra(s) {
  if (display.value == "0" || nyttTal == true) {
    display.value = s;
    nyttTal = false;
  } else {
    display.value = display.value + s;
  }
}

// Decimalkomma
function komma() {
  if (nyttTal == true) {
    display.value = "0.";
    nyttTal = false;
  } else if (display.value.includes(".") == false) {
    display.value = display.value + ".";
  }
}

//  + - * / ^
function operatorKnapp(o) {
  tal1 = Number(display.value);
  operator = o;
  nyttTal = true;
}

//  =
function lika() {
  var tal2 = Number(display.value);
  var svar = 0;

  if (operator == "+") {
    svar = tal1 + tal2;
  }
  if (operator == "-") {
    svar = tal1 - tal2;
  }
  if (operator == "*") {
    svar = tal1 * tal2;
  }
  if (operator == "/") {
    if (tal2 == 0) {
      display.value = "Fel";
      nyttTal = true;
      return;
    }
    svar = tal1 / tal2;
  }
  if (operator == "^") {
    svar = Math.pow(tal1, tal2);
  }

  display.value = svar;
  operator = "";
  nyttTal = true;
}

// Roten ur
function rot() {
  var tal = Number(display.value);
  if (tal < 0) {
    display.value = "Fel";
  } else {
    display.value = Math.sqrt(tal);
  }
  nyttTal = true;
}

// Procent
function procent() {
  display.value = Number(display.value) / 100;
  nyttTal = true;
}

// Rensa
function rensa() {
  display.value = "0";
  tal1 = 0;
  operator = "";
  nyttTal = false;
}

window.onload = init;