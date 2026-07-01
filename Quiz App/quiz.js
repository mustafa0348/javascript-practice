// ====================================
// QUIZ QUESTIONS DATA
// Har question ek object hai
// ====================================

let quiz = [

    {
        question: "What is HTML?",

        options: ["Language", "Database", "Game", "Browser"],

        answer: "Language"
    },

    {
        question: "What is CSS?",

        options: ["Styling", "API", "Database", "Server"],

        answer: "Styling"
    },

    {
        question: "What is JavaScript?",

        options: ["Browser", "Programming Language", "Game", "Photo"],

        answer: "Programming Language"
    }

];


// ====================================
// SELECT HTML ELEMENTS
// ====================================

// Main container
let container = document.querySelector(".container");

// Question text
let questionText = document.querySelector("#question");

// Options container
let optionsContainer = document.querySelector("#options");

// Next button
let nextBtn = document.getElementById("nextBtn");

// Score text
let scoreText = document.querySelector("#score");


// ====================================
// GAME VARIABLES
// ====================================

// Current question index
let currentQuestion = 0;

// Player score
let score = 0;


// ====================================
// SHOW QUESTION FUNCTION
// Ye function:
// 1. Question show karta hai
// 2. Options create karta hai
// ====================================

function showQuestion() {

    // Purane buttons remove karo
    optionsContainer.innerHTML = "";

    // Current question object lo
    let currentQuiz = quiz[currentQuestion];
    console.log(currentQuiz)

    // Question text screen pe show karo
    questionText.innerText = currentQuiz.question;


    // ====================================
    // LOOP THROUGH ALL OPTIONS
    // ====================================

    currentQuiz.options.forEach((value) => {

        // Naya button banao
        let btn = document.createElement("button");

        // Button text set karo
        btn.innerText = value;

        // CSS class add karo
        btn.classList.add("optionBtn");

        // Button screen pe show karo
        optionsContainer.append(btn);


        // ====================================
        // BUTTON CLICK EVENT
        // ====================================

        btn.addEventListener("click", () => {

            // Agar clicked answer correct hai
            if (value === currentQuiz.answer) {

                // Score increase karo
                score++;

                // Screen pe score update karo
                scoreText.innerText = `Score = ${score}`;
            }


            // ====================================
            // SAB BUTTONS DISABLE KARO
            // User ek hi answer select kare
            // ====================================

            let allButtons = document.querySelectorAll(".optionBtn");

            allButtons.forEach((button) => {

                button.style.pointerEvents = "none";

            });

        });

    });

}


// ====================================
// NEXT BUTTON LOGIC
// ====================================

nextBtn.addEventListener("click", () => {

    // Next question pe jao
    currentQuestion++;

    
    // ====================================
    // AGAR QUESTIONS BAAKI HAIN
    // ====================================

    if (currentQuestion < quiz.length) {

        showQuestion();

    }

    
    // ====================================
    // AGAR QUIZ FINISH HO GAYA
    // ====================================

    else {

        // Finish message
        questionText.innerText = "Quiz Finished 😎";

        // Options remove karo
        optionsContainer.innerHTML = "";

        // Final score show karo
        scoreText.innerText = `Final Score = ${score}/${quiz.length}`;

        // Next button hide karo
        nextBtn.style.display = "none";


        // ====================================
        // RESET BUTTON CREATE KARO
        // ====================================

        let resetBtn = document.createElement("button");

        resetBtn.innerText = "Reset Quiz";

        resetBtn.classList.add("resetBtn");

        container.append(resetBtn);


        // ====================================
        // RESET BUTTON CLICK EVENT
        // ====================================

        resetBtn.addEventListener("click", () => {

            // Sab values reset karo
            currentQuestion = 0;

            score = 0;

            // Score reset
            scoreText.innerText = "Score = 0";

            // Next button wapas show karo
            nextBtn.style.display = "block";

            // First question show karo
            showQuestion();

            // Reset button remove karo
            resetBtn.remove();

        });

    }

});


// ====================================
// START QUIZ
// Page load hote hi first question show hoga
// ====================================

showQuestion();