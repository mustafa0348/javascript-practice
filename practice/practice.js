let changebtn = document.querySelector("#btn")
let colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange"
];

changebtn.addEventListener("click", () => {
    let randomindex = Math.floor(
        Math.random() * colors.length
    )
    let randomcolors = colors[randomindex]
    document.body.style.backgroundColor = randomcolors;
})

let count = document.getElementById("count");

let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");
let reset = document.getElementById("reset");

let num = 0;
increase.addEventListener("click", () => {
    num++;
    count.innerText = num;
})

decrease.addEventListener("click", () => {
    num--;
    count.innerHTML = num;
})

reset.addEventListener("click", () => {
    num = 0;
    count.innerText = num
})



let greeting = document.getElementById("greeting");
let clock = document.getElementById("clock");

function uploadtime() {
    let now = new Date();

    let hour = now.getHours()
    let minutes = now.getMinutes()
    let second = now.getSeconds()
    clock.innerText = `${hour}:${minutes}:${second}`
    // Greeting logic
    if (hour < 12) {
        greeting.innerText = "Good Morning 🌅";
    }
    else if (hour < 18) {
        greeting.innerText = "Good Afternoon ☀️";
    }
    else {
        greeting.innerText = "Good Evening 🌙";
    }


}
setInterval(uploadtime, 1000)
uploadtime()

{
    let weight = document.getElementById("weight");
    let height = document.getElementById("height");

    let btnbmi = document.getElementById("btnbmi");

    let result = document.getElementById("result");
    let status = document.getElementById("status");
    console.log(weight)

    btnbmi.addEventListener("click", () => {

        let w = Number(weight.value) / 100;
        let h = Number(height.value);

        if (!w || !h) {
            result.innerText = "Please enter weight and height";
            return;
        }

        let bmi = w / (h * h)

        result.innerText = "your bmi is " + bmi.toFixed(2)
        if (bmi < 18.5) {
            status.innerText = "Underweight";
        }
        else if (bmi < 25) {
            status.innerText = "Normal Weight";
        }
        else if (bmi < 30) {
            status.innerText = "Overweight";
        }
        else {
            status.innerText = "Obese";
        }

    })
}