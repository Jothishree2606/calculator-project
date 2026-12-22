
let display = document.getElementById("display");

let buttons = document.querySelectorAll(".buttons button");

let resultShown = false;

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.textContent;

        if (value === "AC") {
            display.value = "";
            resultShown = false;

        } else if (value === "DEL") {
            display.value = display.value.slice(0, -1);

        } else if (value === "=") {
                    try {
                        display.value = eval(display.value);
                        resultShown = true;
                    } catch {
                        display.value = "Error";
                    }

                }
                else if (value === "%") {
            display.value = Number(display.value) / 100;
            }
            else if (value === "." && display.value.includes(".")) {
            return;
        }
            else {
                    if (resultShown) {
                        display.value = "";
                        resultShown = false;
                    }

                    display.value += value;
                }

            });

        });