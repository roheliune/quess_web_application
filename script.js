const questionBanks = {
    meyveler: [
        {
            question: "İngilizce de ' Elma ' Ne Demek?",
            answers: [
                { text: "Apple", correct: true },
                { text: "Banana", correct: false },
                { text: "Orange", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Armut ' Ne Demek?",
            answers: [
                { text: "Grape", correct: false },
                { text: "Pear", correct: true },
                { text: "Strawberry", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Ananas ' Ne Demek?",
            answers: [
                { text: "Mango", correct: false },
                { text: "Pineapple", correct: true },
                { text: "Kiwi", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Şeftali ' Ne Demek?",
            answers: [
                { text: "Plum", correct: false },
                { text: "Cherry", correct: false },
                { text: "Peach", correct: true },
            ]
        },
        {
            question: "İngilizce de ' Çilek ' Ne Demek?",
            answers: [
                { text: "Strawberry", correct: true },
                { text: "Apple", correct: false },
                { text: "Tomato", correct: false }                
            ]
        },
    ],
    esyalar: [
        {
            question: "İngilizce de ' Masa ' Ne Demek?",
            answers: [
                { text: "Table", correct: true },
                { text: "Razor", correct: false },
                { text: "Door", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Sandalye ' Ne Demek?",
            answers: [
                { text: "Window", correct: false },
                { text: "Chair", correct: true },
                { text: "Lamp", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Anahtar ' Ne Demek?",
            answers: [
                { text: "Key", correct: true },
                { text: "Knife", correct: false },
                { text: "Plate", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Yatak ' Ne Demek?",
            answers: [
                { text: "Window", correct: false },
                { text: "Bed", correct: true },
                { text: "Ring", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Kitaplık ' Ne Demek?",
            answers: [
                { text: "Bedside Table", correct: false },
                { text: "Toilet", correct: false },
                { text: "Bookshelf", correct: true }
            ]
        },
    ],
    hayvanlar: [
        {
            question: "İngilizce de ' Kedi ' Ne Demek?",
            answers: [
                { text: "Dog", correct: false },
                { text: "Cat", correct: true },
                { text: "Bird", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Köpek ' Ne Demek?",
            answers: [
                { text: "Dog", correct: true },
                { text: "Horse", correct: false },
                { text: "Cow", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Kuş ' Ne Demek?",
            answers: [
                { text: "Fish", correct: false },
                { text: "Bird", correct: true },
                { text: "Lion", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Yılan ' Ne Demek?",
            answers: [
                { text: "Giraffe", correct: false },
                { text: "Snake", correct: true },
                { text: "Cat", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Zürafa ' Ne Demek?",
            answers: [
                { text: "Dog", correct: false },
                { text: "Bird", correct: false },
                { text: "Giraffe", correct: true }
            ]
        },
    ],
    havadurumlari: [
        {
            question: "İngilizce de ' Güneşli ' Ne Demek?",
            answers: [
                { text: "Sunny", correct: true },
                { text: "Snowy", correct: false },
                { text: "Windy", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Yağmurlu ' Ne Demek?",
            answers: [
                { text: "Cloudy", correct: false },
                { text: "Rainy", correct: true },
                { text: "Foggy", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Karlı ' Ne Demek?",
            answers: [
                { text: "Stormy", correct: false },
                { text: "Snowy", correct: true },
                { text: "Hot", correct: false }
            ]
        },
    ],
    kiyafetler: [
        {
            question: "İngilizce de ' Gömlek ' Ne Demek?",
            answers: [
                { text: "Shirt", correct: true },
                { text: "Skirt", correct: false },
                { text: "Shoes", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Pantolon ' Ne Demek?",
            answers: [
                { text: "Hat", correct: false },
                { text: "Pants", correct: true },
                { text: "Jacket", correct: false }
            ]
        },
        {
            question: "İngilizce de ' Ayakkabı ' Ne Demek?",
            answers: [  
                { text: "Socks", correct: false },
                { text: "Dress", correct: false },
                { text: "Shoes", correct: true }
            ]
        },
        {
            question: "İngilizce de ' Elbise ' Ne Demek?",
            answers: [
                { text: "Dress", correct: true },
                { text: "Skirt", correct: false },
                { text: "Shoes", correct: false }
            ]
        },
    ],
};

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")
const categoriesEl = document.getElementById("quiz-categories");
const quizAreaEl = document.getElementById("quiz-area");
const backToCategoriesBtn = document.getElementById("back-to-categories-btn");
const appTitleEl = document.getElementById("app-title");
const appTitleTextEl = document.getElementById("app-title-text");
const appSubtitleEl = document.getElementById("app-subtitle");
const nicknameScreenEl = document.getElementById("nickname-screen");
const nicknameInputEl = document.getElementById("nickname-input");
const nicknameContinueBtn = document.getElementById("nickname-continue-btn");

let currentQuestionIndex = 0;
let score = 0;
let activeQuestions = [];
let nickname = "";

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    backToCategoriesBtn.style.display = "none";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = activeQuestions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
});

}


function resetState() {
    nextButton.style.display = "none";
    backToCategoriesBtn.style.display = "none";
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}   


function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}


function showScore() {
    resetState();
    const namePart = nickname ? `${nickname}, ` : "";
    questionElement.innerHTML = `${activeQuestions.length} Soru da ${score} Doğru Cevap Verdiniz!`;
    nextButton.innerHTML = "Tekrar Çöz";
    nextButton.style.display = "block";
    backToCategoriesBtn.style.display = "block";
}




function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < activeQuestions.length) {
        showQuestion();
    }else {
        showScore();
    }
};




nextButton.addEventListener("click", () =>{
    if(currentQuestionIndex < activeQuestions.length) {
        handleNextButton();
    } else{
        startQuiz();
    }
});

backToCategoriesBtn.addEventListener("click", () => {
    activeQuestions = [];
    currentQuestionIndex = 0;
    score = 0;
    resetState();
    quizAreaEl.style.display = "none";
    categoriesEl.style.display = "block";
    appSubtitleEl.style.display = "none";
    questionElement.innerHTML = "Soruları yanıtlayarak kendinizi test edin!";
});




function setCategory(categoryKey) {
    activeQuestions = questionBanks[categoryKey] ?? [];
    if (activeQuestions.length === 0) return;
    categoriesEl.style.display = "none";
    quizAreaEl.style.display = "block";
    appSubtitleEl.style.display = "none";
    startQuiz();
}

document.querySelectorAll(".category-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const key = e.currentTarget.dataset.category;
        setCategory(key);
    });
});

function enterAppWithNickname() {
    const raw = nicknameInputEl.value ?? "";
    const cleaned = raw.trim().slice(0, 20);
    if (!cleaned) return;
    nickname = cleaned;
    appTitleTextEl.textContent = `Merhaba, ${nickname}!`;
    nicknameScreenEl.style.display = "none";
    categoriesEl.style.display = "block";
    appSubtitleEl.style.display = "none";
}

nicknameContinueBtn.addEventListener("click", enterAppWithNickname);
nicknameInputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") enterAppWithNickname();
});


nicknameScreenEl.style.display = "block";
categoriesEl.style.display = "none";
quizAreaEl.style.display = "none";
appSubtitleEl.style.display = "block";
resetState();