{
    //  increment operator
    let a = 5;
    let b = 7;
    console.log(a++)
    console.log("a =", a)
    console.log("a =", ++a)

    // decrement operator

    console.log(b--)
    console.log("b =", b)
    console.log("b =", --b)
}

{
    // assignment operators
    let a = 5;
    let b = 7;

    a += 3;
    console.log("a += 3", a)
    b -= 4;
    console.log("b -= 4", b)
    a *= 5;
    console.log("a *= 5", a)
    b %= 8;
    console.log("b %= 8", b)
    a **= 2;
    console.log("a **= 2", a)
}
{
    //comparison operators
    let a = "5";
    let b = 7;
    console.log("a==b", a == b)
    console.log("a!=b", a != b)
    console.log("a===b", a === b)
    console.log("a!==b", a !== b)

}

{
    let a = "5";
    let b = 7;

    let cond1 = a < b;
    let cond2 = a === b;
    console.log(" a $$ b =", cond1 && cond2)
}
{
    let a = "5";
    let b = 7;

    let cond1 = a < b;
    let cond2 = a !== b;
    console.log(" a $$ b =", cond1 && cond2)
}
{
    let a = "5";
    let b = 7;

    let cond1 = a < b;
    let cond2 = a === b;
    console.log(" a || b =", cond1 || cond2)
}
{
    let a = "5";
    let b = 7;

    let cond1 = a < b;
    let cond2 = a !== b;
    console.log(" a || b =", cond1 || cond2)
}
{
    // logical operators

    let a = "mustafa";
    let age = 45;

    let cond1 = a !== age;
    let cond2 = a === age;
    console.log("cond1 ! cond2 =", !(cond1 === cond2))

}
{
   // if condirion
   let age = 45;
   if(age > 18 ){
    console.log(age , "your age is adult")
   }
}
{
   // if else condition
    let age  = 17;
    if (age > 18){
        console.log(age,"yor are eligible" )
    }else{
        console.log(age,"you are enot eligible")
    } 


    let mode = "dark";
    let color;

    if (mode=== "dark"){
        color = "white"
    }else{
        color =  "orangi"
    }
    console.log(color)
}
{
    let result = 60;   // student ka marks
let great;         // grade store karne ke liye variable

// agar marks 80 se 100 ke beech hain
if (result >= 80 && result <= 100) {
    great = "A";   // grade A
}

// agar marks 70 se 79 ke beech hain
else if (result >= 70 && result < 80) {
    great = "B+";  // grade B+
}

// agar marks 60 se 69 ke beech hain
else if (result >= 60 && result < 70) {
    great = "B";   // grade B
}

// agar marks 50 se 59 ke beech hain
else if (result >= 50 && result < 60) {
    great = "C";   // grade C
}

// agar marks 40 se 49 ke beech hain
else if (result >= 40 && result < 50) {
    great = "E";   // grade E
}

// agar marks 40 se kam hain
else {
    great = "Fail"; // student fail
}

// final grade console par print hoga
console.log(great);
}
{
    let marks = 90;

    // pass/fail check using ternary
    let result = (marks >= 80 && marks <= 100) ? "pass" : "fail";
    console.log(result);

    let num = 50;

    // even/odd check using ternary
    let result2 = (num % 2 === 0) ? "even" : "odd";
    console.log(result2);
}
{
    let age = 10
    let option;
    if (age >= 18){
    option = "Eligible to vote"
    }else{
        option = "Not eligible"
    }
    console.log(age + "you are " + option)

}
{
    let age = 18;
    let  hasCNIC = "yes";
   
    if(
        age >= 18
    )if (

        hasCNIC === "yes"
    ){
        console.log("Allowed to vote")
    }else{
        console.log("CNIC required")
    }else{
        console.log("Too young")
    }
}
{
    // number define kiya
    let num = 15;

    // sab se pehle check: kya number 3 aur 5 dono se divisible hai?
    if (num % 3 === 0 && num % 5 === 0) {
        console.log(num + " = FizzBuzz"); // dono condition true
    } 
    
    // agar sirf 3 se divisible ho
    else if (num % 3 === 0) {
        console.log(num + " = Fizz"); // sirf 3 wali condition true
    } 
    
    // agar sirf 5 se divisible ho
    else if (num % 5 === 0) {
        console.log(num + " = Buzz"); // sirf 5 wali condition true
    } 
    
    // agar koi bhi condition match na kare
    else {
        console.log(num + " = None"); // na 3 se na 5 se divisible
    }
}
{
    // user se marks input lena
    //let num = Number(prompt("Enter marks (0-100):"));
    let num = 76;
    // grade store karne ke liye variable
    let grade;

    // pass/fail status store karne ke liye variable
    let status;

    // ===== Invalid marks check =====
    if (num < 0 || num > 100) {
        grade = "Invalid Marks";   // agar marks 0-100 ke bahar ho
        status = "Invalid";        // status bhi invalid hoga
    }

    else {

        // ===== Grade System =====

        if (num >= 80 && num <= 100) {
            grade = "A";   // excellent marks
        }
        else if (num >= 70) {
            grade = "B+";
        }
        else if (num >= 60) {
            grade = "B";
        }
        else if (num >= 50) {
            grade = "C";
        }
        else if (num >= 40) {
            grade = "E";
        }
        else {
            grade = "Fail"; // below 40
        }

        // ===== Status System =====
        if (num >= 40) {
            status = "Pass";  // 40 ya above = pass
        } else {
            status = "Fail";   // below 40 = fail
        }
    }

    // ===== Final Output =====
    console.log("Marks:", num);
    console.log("Grade:", grade);
    console.log("Status:", status);
}
{
    // shop ka total bill
    let bill = 2000;

    // discount store karne ke liye variable
    let discountAmount;

    // final bill store karne ke liye variable
    let finalBill;

    // ===== Discount Rules Start =====

    // agar bill 2000 ya us se zyada hai
    if (bill >= 2000) {
        discountAmount = (bill * 20) / 100; // 20% discount
    } 
    
    // agar bill 1000 se 1999 ke beech hai
    else if (bill >= 1000 && bill < 2000) {
        discountAmount = (bill * 10) / 100; // 10% discount
    } 
    
    // agar bill 1000 se kam hai
    else {
        discountAmount = 0; // koi discount nahi
    }

    // ===== Final bill calculate =====
    finalBill = bill - discountAmount;

    // ===== Output =====
    console.log("Original Bill:", bill);
    console.log("Discount:", discountAmount);
    console.log("Final Bill:", finalBill);
}