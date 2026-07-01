// alert("hy" )
console.log("hello")
console.log("mustafa")
let age = ("MUSTAFA")
console.log(age)
Name = "kamaran"
console.log(typeof (Name))
age = 23
console.log(typeof (age))

follow = true
console.log(typeof (follow))

let a = 32;
let b = 45;
console.log(a + b)

Fullname = "mustafa"
console.log(Fullname)
age = 34;
console.log(age);
price = 99;
console.log(price);
x = null;
console.log(x);
y = undefined;
console.log(y);
radius = 14;
console.log(radius);
isfollow = (true);
unfollow = (false);
console.log(isfollow, unfollow)

let user = {
    fullname: "mustafa",
    age: 45,
    isfollow: true,
    unfollow: false,
    radius: 14,
    x: null,
    y: undefined,
    fatherna: "ahmed",
    grandfather: "arif",
}
console.log(user)
console.log(typeof user)
console.log(typeof user['fullname'])
console.log(user['age'])

user.age = 14,
    console.log(user['age'])
user.fullname = "ali bashaa",
    console.log(user['fullname'])
console.log(user)

let num = 10;
num += 5;
num *= 2;

console.log(num);

for (let key in user) {
    console.log(key + "=" + typeof user[key]);
}

let school = "madarsa waqaria qadria"
console.log(school)

for (i of school) {
    console.log(i)
};

for (let y = 0; y < school.length; y++) {
    console.log(y + "=" + school[y])
}
let divs = document.querySelectorAll(".op div")
let num1 = Number(divs[0].innerText)
let num2 = Number(divs[1].innerText)

let sum = num1 + num2
let result = document.createElement("h3")
result.innerText = "result of sum " + sum
document.body.appendChild(result)

let minus = num1 - num2
let result2 = document.createElement("h3")
result2.innerText = "result of minus " + minus
document.body.appendChild(result2)

let multiplication = num1 * num2
let result3 = document.createElement("h3")
result3.innerText = "result of multiplication " + multiplication
document.body.appendChild(result3)

let divid = num1 / num2
let result4 = document.createElement("h3")
result4.innerText = "result ok divid " + divid
document.body.appendChild(result4)

// unary operators

let div = document.querySelector(".unary div")
let unum = Number(div.innerText)

let increment = ++unum
let ureslt = document.createElement("h3")
ureslt.innerText = "result of increment" + increment
document.body.append(ureslt)
