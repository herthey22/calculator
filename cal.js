function updateDisplay() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let operation = document.getElementById("operation").value;



    let expression = "";
    if (num1) expression += num1;
    if (operation) expression += " " + operation + " ";
    if (num2) expression += num2;

    document.getElementById("display").value = expression;
}


function calculate() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    let operation = document.getElementById("operation").value;
    let result = "";

    if (num1 === "" || num2 === "" || operation === "") {
        result = "Error";
    } else {
        num1 = parseFloat(num1);
        num2 = parseFloat(num2);

        if (operation === "+") {
            result = num1 + num2;
        } else if (operation === "-") {
            result = num1 - num2;
        } else if (operation === "*") {
            result = num1 * num2;
        } else if (operation === "/") {
            if (num2 === 0) {
                result = "Infinity 🚫";
            } else {
                result = num1 / num2;
            }
        }
    }

    document.getElementById("display").value = result;
}

function toggleMusic() {
    let music = document.getElementById("music");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}