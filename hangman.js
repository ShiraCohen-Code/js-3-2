// ג
let wordToGuess = "", hiddenWord = "", wrongGuesses = 0;
let startDate;
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const words = ["watermelon", "melon", "kiwi", "passiflora", "strawberry", "mango", "pineapple", "orange", "mandarin", "apple"];
let guesses = [];

function start() {
    wrongGuesses = 0;
    guesses = [];
    startDate = new Date();
    if (words.length > 0) {
        const index = Math.floor(Math.random() * words.length);
        wordToGuess = words[index];
        words.splice(index, 1);
    }
    hiddenWord = "_".repeat(wordToGuess.length);
    render();
}

function secondsFromDate(date) {
    const endDate = new Date();
    let time = endDate - date;
    return Math.floor(time / MS_PER_SECOND);
}

function formatDuration(time) {
    const minutes = Math.floor(time / SECONDS_PER_MINUTE);
    const seconds = time % SECONDS_PER_MINUTE;
    let minutesText = "";
    if (minutes === 1)
        minutesText = "דקה";
    else if (minutes > 1) {
        minutesText = `${minutes} דקות`;
    }

    let secondsText = "";
    if (seconds === 1)
        secondsText = "שנייה";
    else if (seconds > 1 || time === 0) {
        secondsText = `${seconds} שניות`;
    }

    if (minutesText !== "" && secondsText !== "")
        return `${minutesText} ו-${secondsText}`;
    else if (minutesText !== "" && secondsText === "")
        return `${minutesText}`;
    else
        return `${secondsText}`;
}


function renderWord() {
    let letters = hiddenWord.split("");
    document.body.innerHTML += `<p class="word" ><span dir="ltr">${letters.join(" ")}</span></p>`;
}


function renderImage() {
    document.body.innerHTML += `<img class="gallows" src="images/${wrongGuesses}.svg">`;
}


function renderKeyboard() {
    const first = "a".charCodeAt(0);
    const last = "z".charCodeAt(0);

    for (let i = first; i <= last; i++) {
        let letter = String.fromCharCode(i);
        let disabled = "";
        if (guesses.includes(letter)) {
            disabled = 'disabled="disabled"';
        }
        document.body.innerHTML += `<button class="key" ${disabled} onclick="chooseLetter('${letter}')">${letter}</button>`;
    }

}


function render() {
    document.body.innerHTML = '';
    renderImage();
    if (hiddenWord !== wordToGuess && wrongGuesses < 7) {
        renderWord();
        renderKeyboard();
    }
    else {
        if (hiddenWord === wordToGuess) {
            document.body.innerHTML += `<h2 class="result win" >כל הכבוד!</h2>`;
        }
        else {
            document.body.innerHTML += `<h2 class="result lose" >אופסססס</h2>`;
        }

        document.body.innerHTML += `<p dir="rtl">המילה: ${wordToGuess}</p>`;
        document.body.innerHTML += `<p dir="rtl">משך המשחק: ${formatDuration(secondsFromDate(startDate))}</p>`;
        document.body.innerHTML += `<p><button class="new-game"  onclick="start()">משחק חדש</button></p>`;
    }
}


function chooseLetter(letter) {
    const lowerWord = wordToGuess.toLowerCase();
    const lowerLetter = letter.toLowerCase();
    guesses.push(lowerLetter);
    if (!lowerWord.includes(lowerLetter)) {
        wrongGuesses++;
    }

    else {
        for (let i = 0; i < wordToGuess.length; i++) {
            if (lowerLetter === lowerWord.charAt(i)) {
                let before = hiddenWord.slice(0, i);
                let after = hiddenWord.slice(i + 1);
                hiddenWord = before + wordToGuess.charAt(i) + after;
            }
        }
    }

    render();
}

for (let i = 0; i <= 7; i++) {
    const image = new Image();
    image.src = `images/${i}.svg`;
}

start();

