{
    // 0 se 10 tak numbers print karne ka loop
    for (let i = 0; i <= 10; i++) {
        console.log(i); // har value print hogi
    }
}
{
    // 1 se 20 tak loop
    for (let i = 1; i <= 20; i++) {

        // agar number 2 se divide ho jaye (even)
        if (i % 2 === 0) {
            console.log(i); // even number print
        }
    }
}
{
    let sum = 0; // starting me sum 0

    // 1 se 100 tak loop
    for (let i = 1; i <= 100; i++) {
        sum += i; // har number ko add karte jao
    }

    console.log(sum); // final sum print
}
{
    let num = 5; // jis number ka table chahiye

    // 1 se 10 tak loop
    for (let i = 1; i <= 10; i++) {
        // multiply karke output print
        console.log(num + " x " + i + " = " + (num * i));
    }
}
{
    // 10 se 1 tak reverse loop
    for (let i = 10; i >= 1; i--) {
        console.log(i); // reverse print
    }
}
{
    let even = 0; // even numbers ka sum
    let odd = 0;  // odd numbers ka sum

    // 0 se 50 tak loop
    for (let i = 0; i <= 50; i++) {

        // agar even hai
        if (i % 2 === 0) {
            even += i; // even sum me add
        }

        // agar odd hai
        else {
            odd += i; // odd sum me add
        }
    }

    console.log("Even Sum:", even); // even total
    console.log("Odd Sum:", odd);   // odd total
}
{
    // 1 to 10 print using while loop
    let num = 1;
    while (num <= 10) {
        console.log(num);
        num++;
    }
}

{
    // 10 to 1 reverse counting using while loop
    let num = 10;
    while (num >= 1) {
        console.log(num);
        num--;
    }
}

{
    // even numbers from 1 to 20 using while loop
    let num = 1;
    while (num <= 20) {
        if (num % 2 === 0) {
            console.log(num);
        }
        num++;
    }
}

{
    // print numbers 1 to 5 using do...while loop
    let num = 1;
    do {
        console.log(num);
        num++;
    } while (num <= 5);
}

// {
//     // keep asking user until they enter 0 (stop condition)
//     let num;

//     do {
//         num = Number(prompt("enter number"));
//     } while (num !== 0);
// }

// {
//     // sum of numbers until user enters 0
//     let sum = 0;
//     let num;

//     do {
//         num = Number(prompt("enter a number"));

//         if (num !== 0) {
//             sum += num;
//         }

//     } while (num !== 0);

//     console.log("total =", sum);
// }

{
    // numbers from 1 to 100 that are divisible by 3
    let num = 1;
    while (num <= 100) {
        if (num % 3 == 0) {
            console.log(num);
        }
        num++;
    }
}

{
    // object key-value print using for...in loop
    let student = {
        name: "Ali",
        age: 20,
        city: "Karachi"
    };

    for (key in student) {
        console.log(key + ':' + student[key]);
    }
}

{
    // array values print using for...of loop
    let numbers = [10, 20, 30, 40, 50];

    for (num of numbers) {
        console.log(num);
    }
}

{
    // print only even numbers from array using for...of loop
    let numbers = [1, 2, 3, 4, 5, 6];

    for (num of numbers) {
        if (num % 2 === 0) {
            console.log(num);
        }
    }
}
{
    let students = [
        { name: "Ali", marks: 45 },
        { name: "Sara", marks: 75 },
        { name: "Ahmed", marks: 30 },
        { name: "Ayesha", marks: 90 }
    ];
    let total = 0;
    for (student of students) {
        for (key in student) {
            console.log(key + ':' + student[key])
        }
        if (
            student.marks >= 50
        ) {
            console.log("result : pass")
        } else {
            console.log("result : fail");
        }

        total += student.marks;
        console.log("............")

    }
    console.log("total marks =" + total)
    let done = false;
    do {
        console.log("Processing Complete");
        done = true
    } while (!done)

}

{
    let even = 0;
    let odd = 0;

    for (let num = 0; num <= 100; num++) {
        if (num % 2 === 0) {
            console.log("num even =", num);
            even += num;   // ✅ sirf even ka sum
        } else {
            console.log("num odd =", num);
            odd += num;    // ✅ sirf odd ka sum
        }
    }

    console.log("Even Sum =", even);
    console.log("Odd Sum =", odd);
}
{
    let even = [];
    let sumeven = 0;
    let odd = [];
    let sumodd = 0;
    for (let num = 1; num <= 100; num++) {
        if (num % 2 === 0) {
            even.push(num)
        }
    }
    console.log(even)

    for (let num = 1; num <= 100; num++) {
        if (num % 2 !== 0) {
            odd.push(num)
        }
    }
    console.log(odd)
    for (
        key in even
    ) {
        sumeven += even[key]
    }
    console.log(sumeven)
    for (
        key in odd
    ) {
        sumodd += odd[key]
    }
    console.log(sumodd)
}
{
    let evenarray = [];
    let oddarray = [];
    let evensum = 0;
    let oddsum = 0;
    for (let num = 0; num <= 100; num++) {
        if (num % 2 === 0) {
            evenarray.push(num)
            evensum += num
        }
        if (num % 2 !== 0) {
            oddarray.push(num)
            oddsum += num
        }

    }
    console.log(evenarray)
    console.log("even sum",evensum)
    console.log(oddarray)
    console.log("odd sum" ,oddsum)
}
{
    let student = { name: "Ali", marks: 75, age: 18 };

    //Object ke sare keys print karo
    // Values print karo
    // Check karo marks > 50 hai ya nahi
    // Student pass hai ya fail
    // New property add karo (city)
    for (key in student) {
        console.log(key);
}

    console.log("-------")

    for (key in student) {
        console.log(key + ":" + student[key]);
    }

    console.log("-------")
    
    if (student.marks > 50) {
        console.log("yes marks is bigger then 50")
        console.log("you are pass baby")
    } else {
        console.log(" marks is not  bigger then 50")
          console.log("you are fail baby")
    }
    
   // important object m add key and value
   student["city"] = "karachi"
   student.city = "islamabad"
   console.log(student)



}









// =============================
//       STRINGS IN JS
// =============================

{
    // string variable
    let name = "mustafa  ahmed ali ";

    // length of string (total characters count)
    console.log(name.length);

    // indexing (string characters access)
    console.log(name[4], name[10], name[15]);

    // string interpolation (template literals)
    console.log(`your full name in ${name}`);

    // interpolation with extra data
    let comment = `your last name is ${name}${name.length}`;
    console.log(comment);

    // escape characters (\n = new line)
    let fathername = "AHMED\nALI";
    console.log(fathername);

    // \t = tab space
    let brothername = "ARIF\tAHMED\tALI";
    console.log(brothername);

    // =============================
    // STRING METHODS
    // =============================

    // convert to UPPERCASE
    let str = name.toUpperCase();
    console.log(str);

    // convert to lowercase
    console.log(fathername.toLowerCase());

    // remove extra spaces from start and end
    let formula = "   a+b    ";
    console.log(formula.trim());

    // slice (start index to end index -1)
    console.log(name.slice(2, 10));

    // slice from index to end
    console.log(name.slice(9));

    // merge strings
    let output = name.concat(brothername);
    console.log(output);

    // replace text (first match only)
    console.log(brothername.replace("ARIF", "BILAL"));

    // get character at index
    let i = comment.charAt(2);
    console.log(i);
}
{
    //     Extra spaces remove karo (start + end)
    // String ko UPPERCASE me convert karo
    // "awesome" ko replace karke "powerful" karo
    // Final string ko print karo
    // Us string ka length bhi print karo
    let text = "  javascript is awesome  ";
    let output = `${text.trim()},t/,${text.toUpperCase()},t/,${text.replace("awesome", "powerful")},t/,${text.length},t/`
    console.log(output)
}