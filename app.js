const btn = document.querySelectorAll(".btn");
const display = document.querySelector(".display input");
const AC = document.querySelector("#AC");
const CE = document.querySelector("#CE");
const Equal = document.querySelector("#equal");
const pluseOrMinus = document.querySelector("#plmi");

/*Find duplicate sign */
function duplicate() {
    let displayValue = display.value;
    let len = displayValue.length;
    console.log(displayValue);
    console.log(displayValue[len - 1]);
    if (displayValue[len - 1] === "/" ||
        displayValue[len - 1] === "*" ||
        displayValue[len - 1] === "-" ||
        displayValue[len - 1] === "+" ||
        displayValue[len - 1] === "."
    ) {
        return true;
    }
    else {
        return false;
    }
}

/*num key press event listerner */
window.addEventListener("keydown", e => {
    // console.dir(e);
    if (e.key === '1' ||
        e.key === '2' ||
        e.key === '3' ||
        e.key === '4' ||
        e.key === '5' ||
        e.key === '6' ||
        e.key === '7' ||
        e.key === '8' ||
        e.key === '9' ||
        e.key === '0'

    ) {
        console.log(e.key);
        appendval(e.key);
    }
    else if (e.key === "/") {
        if (!duplicate()) {
            appendval(e.key);
            console.log(e.key);
        }


    }
    else if (e.key === "*") {
        if (!duplicate()) {
            appendval(e.key);
            console.log(e.key);
        }

    }
    else if (e.key === "-") {
        if (!duplicate()) {
            appendval(e.key);
            console.log(e.key);
        }

    }
    else if (e.key === "+") {
        if (!duplicate()) {
            appendval(e.key);
            console.log(e.key);
        }

    }
    else if (e.key === "Delete") {
        AC.click();
    }
    else if (e.key === ".") {
        if (!duplicate()) {
            appendval(e.key);
            console.log(e.key);
        }

    }
    else if (e.key === "Enter") {
        Equal.click();
    }

});

pluseOrMinus.addEventListener("click", () => {
    let curr = display.value;
    let res = null;
    console.log(display.value[0]);
    if (curr[0] === "+") {
        curr[0] = "-"
        res = curr;
        display.value = res;
    }
    else if (curr[0] === "-") {
        curr[0] = "+";
        res = curr;
        display.value = res;
    }
    else {
        res = "-" + curr;
        display.value = res;
    }

});

AC.addEventListener("click", () => {
    display.value = "";
});

CE.addEventListener("click", () => {
    let curr = display.value;
    let res = curr.slice(0, -1);
    display.value = res;
})

function appendval(val) {
    display.value += val;
}

Equal.addEventListener("click", () => {
    let ans = eval(display.value);
    display.value = ans;
});

btn.forEach(e => {
    e.addEventListener("click", (val) => {
        value = val.target.value;
        appendval(value);

    });
});