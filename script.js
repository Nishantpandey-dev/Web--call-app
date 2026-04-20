// Call App (save text to localStorage)



const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".dialpad button");
const callBtn = document.querySelector(".call");
const deleteBtn = document.querySelector(".delete");

let number = "";

/* Add number when clicked */
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (number === "Enter Number") number = "";

        number += btn.textContent;
        screen.textContent = number;
    });
});

/* Delete last digit */
deleteBtn.addEventListener("click", () => {
    number = number.slice(0, -1);
    screen.textContent = number || "Enter Number";
});

/* Call action */
callBtn.addEventListener("click", () => {
    if (!number || number === "Enter Number") {
        screen.textContent = "Enter Number";
        return;
    }

    screen.textContent = `Calling ${number}...`;

    /* Fake call delay */
    setTimeout(() => {
        screen.textContent = "Call Ended";
        number = "";
    }, 3000);
});









