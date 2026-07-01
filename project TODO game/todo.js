// ====================================
// SELECT ALL BOXES
// ====================================

let boxes = document.querySelectorAll(".box");


// ====================================
// RESULT TEXT
// ====================================

let result = document.querySelector("#result");


// ====================================
// RESET BUTTON
// ====================================

let resetBtn = document.querySelector("#resetBtn");


// ====================================
// PLAYER TURN
// true  = X
// false = O
// ====================================

let turnX = true;


// ====================================
// WIN PATTERNS
// ====================================

let winPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

boxes.forEach(box => {
    box.addEventListener("click", () => {
      
        if (turnX === true) {
            box.innerText = "x"
            turnX = false
            result.innerText = "Player o Turn"
        } else {

            box.innerText = "o"
            turnX = true

            result.innerText = "Player X Turn"
        }
      
        box.style.pointerEvents = "none";

        checkWinner()
    });

});

function checkWinner() {

    for (pattern of winPatterns) {
        console.log(pattern)

        let post1 = boxes[pattern[0]].innerText
        let post2 = boxes[pattern[1]].innerText
        let post3 = boxes[pattern[2]].innerText

        if (post1 !== "" && post2 !== "" && post3 !== "") {
    
            if (post1 === post2 && post2 === post3) {
                result.innerText = `winner is ${post1}`;
                boxes.forEach((box) => {
    
                    box.style.pointerEvents = "none"
                })
            }
        }

    }
}

resetBtn.addEventListener("click", () => {
    
    boxes.forEach((box) => { box.innerText = "", box.style.pointerEvents = "auto" })
    
    turnX = true
    result.innerText = "Player x Turn"
})
// mustafa chuhan 
// cheak comt git 