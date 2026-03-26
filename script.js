
const  getCodeButton = document.getElementById('getCodeButton');
const codeInner = document.querySelector(".code-inner");

const copyIcon = document.getElementById("clipboard");
const doneIcon = document.getElementById("done");

const codeElement = document.querySelector(".code-inner .code")
const closeIcon = document.querySelector(".code-inner .close svg");

const timerElement = document.querySelector(".code-inner .timer .timer_number");

const CODE_LENGTH = 20;
const COPY_TIMEOUT = 2000;

let timerStates = {
    toClose: 10,
    default: 10,
};


function generateRandomCode(length) {
    let code = [];

    const lowerLetters = Array.from({length: 26}, (_, i) => String.fromCharCode(97 + i));    
    const numbers = Array.from({length: 10}, (_, i) => String.fromCharCode(48 + i));
    const symbols = Array.from({length: 15}, (_, i) => String.fromCharCode(33 + i));
    
    let allChar = [...lowerLetters, ...numbers, ...symbols];

    for(let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * allChar.length);

        if(lowerLetters.includes(allChar[randomIndex])) {
            let upper = Math.random() > 0.5 ? true : false;
            if(upper) code.push(allChar[randomIndex].toUpperCase());
            else code.push(allChar[randomIndex]);

        } else {
            code.push(allChar[randomIndex]);
        };
    };

    return code.join("");
}; const code = generateRandomCode(CODE_LENGTH);



function openCode() {
    codeInner.classList.add("show");
    startIntervalCode();
}

function closeCode() {
    codeInner.classList.remove("show");
}


let closeInterval;
function startIntervalCode() {
    clearInterval(closeInterval);

    timerStates.toClose = timerStates.default;

    closeInterval = setInterval(() => {
        if(timerStates.toClose === 0) {
            resetIntervalCode();
            closeCode();
        }
        timerElement.textContent = timerStates.toClose;
        timerStates.toClose--;
    }, 1000);
}

function resetIntervalCode() {
    timerStates.toClose = timerStates.default;
    clearInterval(closeInterval);
    timerElement.textContent = timerStates.toClose;
};



document.addEventListener("DOMContentLoaded", (e) => {
    codeElement.textContent = code;
});

// ========== CLICK EVENTS ========== //
getCodeButton.addEventListener("click", (e) => {
    resetIntervalCode();
    openCode();
});

copyIcon.addEventListener("click", (e) => {

    if (navigator.clipboard) {
        navigator.clipboard.writeText(code);
    }

    copyIcon.style.display = "none";
    doneIcon.style.display = "";  
    setTimeout(() => {
        doneIcon.style.display = "none";        
        copyIcon.style.display = "";
    }, COPY_TIMEOUT);

});

closeIcon.addEventListener("click", (e) => {
    resetIntervalCode();
    closeCode();

});

// ========== END CLICK EVENTS ========== //



