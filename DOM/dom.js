// // id se select
// let title = document.getElementById("title");

// // class se select
// let text = document.querySelector(".text");

// // button select
// let btn = document.querySelector("#btn");

// // dark mode button
// let darkBtn = document.getElementById("darkBtn");

// // input select
// let inputBox = document.getElementById("inputBox");

// // output div
// let output = document.getElementById("output");

// // ul list
// let list = document.getElementById("list");


// // =========================================
// // TEXT CHANGE
// // =========================================

// console.log(title);

// // text change
// text.innerText = "JavaScript DOM bohat important hai 😎";


// // =========================================
// // STYLE CHANGE
// // =========================================

// title.style.color = "red";


// // =========================================
// // BUTTON CLICK EVENT
// // =========================================

// btn.addEventListener("click", function(){

//     // input ki value lena
//     let userName = inputBox.value;

//     // output show
//     output.innerText = "Hello " + userName;

// });


// // =========================================
// // DARK MODE
// // =========================================

// darkBtn.addEventListener("click", function(){

//     // class add/remove
//     document.body.classList.toggle("dark");

// });


// // =========================================
// // CREATE ELEMENT
// // =========================================

// // new li banana
// let newItem = document.createElement("li");

// // text dena
// newItem.innerText = "DOM";

// // list me add karna
// list.appendChild(newItem);


// // =========================================
// // querySelectorAll()
// // =========================================

// let allLi = document.querySelectorAll("li");

// allLi.forEach((value) => {

//     console.log(value.innerText);

// });

// ==========================================
// getElementById()
// id="title" wala element select kar raha hai
// ==========================================

let h1 = document.getElementById("title");


// innerText
// heading ka text change kar raha hai

h1.innerText = "mustafa";



// ==========================================
// querySelector()
// .text class wala FIRST element select
// ==========================================

let p = document.querySelector(".text");


// style.color
// paragraph ka color red

p.style.color = "red";




// ==========================================
// querySelectorAll()
// saare ul select kar raha hai
// ==========================================

let ul = document.querySelectorAll("ul");


// forEach()
// har ul pe loop chalega

ul.forEach((value) => {

    // background black
    value.style.backgroundColor = "black";

    // text yellow
    value.style.color = "yellow";

    // ul ka text console me
    console.log(value.innerText.toLocaleUpperCase());

});




// ==========================================
// FUNCTION
// function tab chalega jab call hoga
// ==========================================

function changeTitle() {

    // getElementsByTagName()
    // saare h2 select

    let h2 = document.getElementsByTagName("h2");

    // FIRST h2 ka text change
    h2[0].innerText = "HELLO JANI MUSTAFA";

    // value return
    return h2[0].innerText;

}




// ==========================================
// INPUT + BUTTON
// ==========================================

// second input select

let box2 = document.querySelector("#bx2");

// first input select

let box = document.querySelector("#box");

// button select

let btn = document.querySelector("#btn");


// button ka text change

btn.innerText = "sum";




// ==========================================
// addEventListener()
// button click ko listen karta hai
// ==========================================

btn.addEventListener("click", function () {

    // input values lena
    // Number() string ko number banata hai

    let sum = Number(box.value) + Number(box2.value);

    // console me answer
    console.log(sum);

});





// ==========================================
// CALCULATOR
// ==========================================

{

    // first number input

    let box1 = document.querySelector("#box1");


    // second number input

    let box2 = document.querySelector("#box2");


    // buttons select

    let addBtn = document.querySelector("#addBtn");

    let subBtn = document.querySelector("#subBtn");

    let mulBtn = document.querySelector("#mulBtn");

    let divBtn = document.querySelector("#divBtn");


    // result heading select

    let result = document.querySelector("#result");




    // ==========================================
    // ADDITION
    // ==========================================

    addBtn.addEventListener("click", (evt) => {

        // evt = event object
        // button click ki details deta hai


        // kis element pe click hua
        console.log(evt.target);

        // event type
        console.log(evt.type);

        // mouse X position
        console.log(evt.clientX);

        // mouse Y position
        console.log(evt.clientY);

        // pura event object
        console.log(evt);



        // addition

        let ADDITION =
            Number(box1.value) + Number(box2.value);


        // result show

        result.innerText = "result = " + ADDITION;

    });





    // ==========================================
    // SUBTRACTION
    // ==========================================

    subBtn.addEventListener("click", () => {

        let SUBTRACTION =
            Number(box1.value) - Number(box2.value);

        result.innerText =
            "result = " + SUBTRACTION;

    });





    // ==========================================
    // MULTIPLICATION
    // ==========================================

    mulBtn.addEventListener("click", () => {

        let MULTIPLICATION =
            Number(box1.value) * Number(box2.value);

        result.innerText =
            "result = " + MULTIPLICATION;

    });





    // ==========================================
    // DIVISION
    // ==========================================

    divBtn.addEventListener("click", (evt) => {


        // event details

        console.log(evt.target);

        console.log(evt.type);

        console.log(evt.clientX);

        console.log(evt.clientY);

        console.log(evt);



        // division

        let DIVISION =
            Number(box1.value) / Number(box2.value);


        // result show

        result.innerText =
            "result = " + DIVISION;

    });

}
// ==========================================
// DARK MODE
// ==========================================


// dark mode button select

let modeBtn = document.querySelector("#modeBtn");


// click event

modeBtn.addEventListener("click", () => {

    // body me dark class add/remove

    document.body.classList.toggle("dark");



    // button text change

    if(document.body.classList.contains("dark")){

        modeBtn.innerText = "Light Mode";

    }else{

        modeBtn.innerText = "Dark Mode";

    }

});