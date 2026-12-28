const hanziEl = document.getElementById("hanzi");
const pinyinEl = document.getElementById("pinyin");
const answerEl = document.getElementById("answer");
const posEl = document.getElementById("pos");
const meaningEl = document.getElementById("meaning");
const flipBtn = document.getElementById("flip");
const nextBtn = document.getElementById("next");
const exHanziEl = document.getElementById("example-hanzi");
const exPinyinEl = document.getElementById("example-pinyin");
const exTransEl = document.getElementById("example-translation");
const progEl = document.getElementById("progress");
const langEnBtn = document.getElementById("lang-en");
const langViBtn = document.getElementById("lang-vi");

let currentIndex = 0;
let language = "en";

function showQuestion(){
    const card = CARDS[currentIndex];
    flipBtn.disabled = false;
    hanziEl.textContent = card.hanzi;
    pinyinEl.textContent = card.pinyin;
    progEl.textContent = `Card ${currentIndex + 1} of ${CARDS.length}`;
    answerEl.hidden = true;
}

function showAnswer(){
    const card = CARDS[currentIndex];
    flipBtn.disabled = true;
    posEl.textContent = card.pos;
    meaningEl.textContent = card.meaning[language];
    exHanziEl.textContent = card.example.hanzi;
    exPinyinEl.textContent = card.example.pinyin;
    exTransEl.textContent = card.example[language];
    answerEl.hidden = false;
}

function showNextCard(){
    currentIndex = (currentIndex + 1) % CARDS.length;
    showQuestion();
}

function updateLanguageButtons(){
    langEnBtn.classList.toggle("active", language === "en");
    langViBtn.classList.toggle("active", language === "vi");
}

function changeLanguage(newLanguage){
    language = newLanguage;
    updateLanguageButtons();
    if(!answerEl.hidden){
        showAnswer();
    }
}

showQuestion();
updateLanguageButtons();
flipBtn.addEventListener("click", showAnswer);

nextBtn.addEventListener("click", showNextCard);

langEnBtn.addEventListener("click", () => changeLanguage("en"));
langViBtn.addEventListener("click", () => changeLanguage("vi"));

