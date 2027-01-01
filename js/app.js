const hanziEl = document.getElementById("hanzi");
const pinyinEl = document.getElementById("pinyin");
const answerContainer = document.getElementById("answer");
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
const controlsContainer = document.getElementById("controls");
const ratingContainer = document.getElementById("rating");
const cardContainer = document.getElementById("card");
const rememberedBtn = document.getElementById("remembered");
const forgotBtn = document.getElementById("forgot");
const doneEl = document.getElementById("done-message");


const INTERVALS = [0, 1, 3, 7, 14, 30];
//Starts from the index -1
let currentIndex = -1;
let language = "en";

//Basic operations (Card flipping):
function showQuestion(){
    const card = CARDS[currentIndex];
    flipBtn.disabled = false;
    hanziEl.textContent = card.hanzi;
    pinyinEl.textContent = card.pinyin;
    progEl.textContent = `Card ${currentIndex + 1} of ${CARDS.length}`;
    answerContainer.hidden = true;
    ratingContainer.hidden = true;
}

function showAnswer(){
    const card = CARDS[currentIndex];
    flipBtn.disabled = true;
    posEl.textContent = card.pos;
    meaningEl.textContent = card.meaning[language];
    exHanziEl.textContent = card.example.hanzi;
    exPinyinEl.textContent = card.example.pinyin;
    exTransEl.textContent = card.example[language];
    answerContainer.hidden = false;
    ratingContainer.hidden = false;
}

function showNextCard(){
    if(!CARDS.some(isDue)){
        showDailyBadge();
        return;
    }
    do{
        currentIndex = (currentIndex + 1) % CARDS.length;
    }
    while(!isDue(CARDS[currentIndex]));
    showQuestion();
}

//Banners/Badges:
function showDailyBadge(){
    doneEl.hidden = false;
    answerContainer.hidden = true;
    ratingContainer.hidden = true;
    cardContainer.hidden = true;
    controlsContainer.hidden = true;
    progEl.hidden = true;
    console.log("All finished!");
}

//Language customisation:
function updateLanguageButtons(){
    langEnBtn.classList.toggle("active", language === "en");
    langViBtn.classList.toggle("active", language === "vi");
}

function changeLanguage(newLanguage){
    language = newLanguage;
    updateLanguageButtons();
    if(!answerContainer.hidden){
        showAnswer();
    }
}

//Daily reminder:
function todayString(){
    return new Date().toLocaleDateString("en-CA");
}

function dayAfter(days){
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString("en-CA");
}

function isDue(card){
    return !progress[card.id] || progress[card.id].nextReview <= todayString();
}

//Local storage operations:
function recordResult(remembered){
    const card = CARDS[currentIndex];

    let box = 0;
    if(progress[card.id]){
        box = progress[card.id].box;
    }

    box = remembered ? box + 1 : 0;
    box = Math.min(box, INTERVALS.length - 1);

    progress[card.id] = {box: box, nextReview: dayAfter(INTERVALS[box])};
    saveProgress();
    // console.log(progress);
    showNextCard();
}

const STORAGE_KEY = "hskProgress";
function loadProgress(){
    const tempItem = localStorage.getItem(STORAGE_KEY);
    if(tempItem === null)
        return {};
    return JSON.parse(tempItem);
}

function saveProgress(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

const progress = loadProgress();

//Daily methods:
doneEl.hidden = true;
cardContainer.hidden = false;
controlsContainer.hidden = false;
progEl.hidden = false;
showNextCard();
updateLanguageButtons();
flipBtn.addEventListener("click", showAnswer);

nextBtn.addEventListener("click", showNextCard);

langEnBtn.addEventListener("click", () => changeLanguage("en"));
langViBtn.addEventListener("click", () => changeLanguage("vi"));

rememberedBtn.addEventListener("click", () => recordResult(true));
forgotBtn.addEventListener("click", () => recordResult(false));

