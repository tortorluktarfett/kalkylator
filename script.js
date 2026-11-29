
var display = document.getElementById("display");

var tal1 = 0;
var operator = "";
var tal2 = "";
var nyttTal = false;

function siffra(s) {
    if (operator != "") {
    tal2 = tal2 + s;
    display.value = display.value + s;
    } else if (display.value == "0" || nyttTal == true) {
    display.value = s;
    nyttTal = false;
    } else {
    display.value = display.value + s;
    }
}

function komma() {
    if (operator != "") {
    if (tal2 == "") {
        tal2 = "0.";
        display.value = display.value + "0.";
    } else if (tal2.includes(".") == false) {
        tal2 = tal2 + ".";
        display.value = display.value + ".";
    }
    } else if (nyttTal == true) {
    display.value = "0.";
    nyttTal = false;
    } else if (display.value.includes(".") == false) {
    display.value = display.value + ".";
    }
}

function operatorKnapp(o) {
    if (operator != "" || display.value == "Fel") {
    return;
    }
    tal1 = Number(display.value);
    operator = o;
    tal2 = "";
    display.value = display.value + o;
}


function lika() {
    if (operator == "" || tal2 == "") {
    return;
    }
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
        operator = "";
        tal2 = "";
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
    tal2 = "";
    nyttTal = true;
}

function rot() {
    if (operator != "" || display.value == "Fel") {
    return;
    }
    var tal = Number(display.value);
    if (tal < 0) {
    display.value = "Fel";
    } else {
    display.value = Math.sqrt(tal);
    }
    nyttTal = true;
}

function procent() {
    if (operator != "" || display.value == "Fel") {
    return;
    }
    display.value = Number(display.value) / 100;
    nyttTal = true;
}


function rensa() {
    display.value = "0";
    tal1 = 0;
    operator = "";
    tal2 = "";
    nyttTal = false;
}