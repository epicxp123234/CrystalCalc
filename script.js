function appendToDisplay(val) {
    document.getElementById("display").value += val;
}
function ClearAll() {
    document.getElementById("display").value = "";
}
function Delete( ){
    let display = document.getElementById("display");
        display.value = display.value.slice(0, -1);
    
}
function result() {
    let display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch (error) {   
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;
    let btn = null;
    document.querySelectorAll("button").forEach(button => {
        // Map keyboard keys to button symbols if needed
        let btnText = button.textContent;
        if (btnText === "×") btnText = "*";
        if (btnText === "÷") btnText = "/";
        if (
            btnText === key ||
            (key === "Enter" && button.classList.contains("result-btn")) ||
            (key === "Backspace" && (button.textContent === "D" || button.textContent === "d")) ||
            (key.toLowerCase() === "c" && button.textContent.toLowerCase() === "c")
        ) {
            btn = button;
        }
    });
    if (btn) {
        btn.classList.add("key-active");
        setTimeout(() => btn.classList.remove("key-active"), 180);
    }

    // Calculator logic
    if (!isNaN(key)) {
        appendToDisplay(key);
    } else if (["+", "-", "*", "/", "."].includes(key)) {
        appendToDisplay(key);
    } else if (key === "Enter" || key === "=") {
        result();
    } else if (key === "Backspace") {
        Delete();
    } else if (key.toLowerCase() === "c") {
        ClearAll();
    }
});