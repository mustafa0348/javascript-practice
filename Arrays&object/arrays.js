// ARRAY OF OBJECTS
let students = [
    { name: "Ali", marks: 45 },
    { name: "Sara", marks: 75 },
    { name: "Ahmed", marks: 30 },
    { name: "Ayesha", marks: 90 }
];

let output = document.getElementById("output");

// SHOW ALL STUDENTS
function showAll() {
    output.innerHTML = "";

    students.forEach(function (student) {
        output.innerHTML += `
            <div class="card">
                Name: ${student.name} <br>
                Marks: ${student.marks}
            </div>
        `;
    });
}

// SHOW PASSED STUDENTS (filter method)
function showPassed() {
    output.innerHTML = "";

    let passed = students.filter(function (student) {
        return student.marks >= 50;
    });

    passed.forEach(function (student) {
        output.innerHTML += `
            <div class="card">
                Name: ${student.name} <br>
                Marks: ${student.marks}
            </div>
        `;
    });
}

// SHOW ONLY NAMES (map method)
function showNames() {
    output.innerHTML = "";

    let names = students.map(function (student) {
        return student.name;
    });

    names.forEach(function (name) {
        output.innerHTML += `
            <div class="card">
                ${name}
            </div>
        `;
    });
}

// EXTRA: LOOP THROUGH OBJECT
students.forEach(function (student) {
    for (let key in student) {
        console.log(key + ": " + student[key]);
    }
});
// 🟢 1. Sum of array
{
    let marks = [45, 67, 80, 30, 90, 55]; // numbers ka array
    let sum = 0; // total store karne ke liye

    for (let mark of marks) { // har value uthao
        sum += mark; // sum me add karo
        console.log(mark); // har number print
    }

    console.log("Total:", sum); // final total
}


// 🟡 2. Marks ≥ 50
{
    let marks = [45, 67, 80, 30, 90, 55];

    for (let mark of marks) {
        if (mark >= 50) { // condition check
            console.log(">=50:", mark); // sirf >=50 print
        }
    }
}


// 🔵 3. Students with marks > 50
{
    let students = [
        { name: "Ali", marks: 45 },
        { name: "Sara", marks: 75 },
        { name: "Ahmed", marks: 30 },
        { name: "Ayesha", marks: 90 }
    ];

    for (let student of students) {
        if (student.marks > 50) {
            console.log("Passed:", student.name); // naam print
        }
    }
}


// 🟣 4. Double values
{
    let nums = [2, 4, 6, 8];
    let result = [];

    for (let n of nums) {
        result.push(n * 2); // double
    }

    console.log("Double:", result);
}


// 🟠 5. Apple count
{
    let fruits = ["apple", "banana", "mango", "apple", "banana"];
    let count = 0;

    for (let fruit of fruits) {
        if (fruit === "apple") {
            count++; // count increase
        }
    }

    console.log("Apple count:", count);
}


// 🔴 6. Even numbers ka square
{
    let nums = [1, 2, 3, 4, 5, 6];
    let result = [];

    for (let n of nums) {
        if (n % 2 === 0) { // even check
            result.push(n * n); // square
        }
    }

    console.log("Even squares:", result);
}
{
    {
        // Students ka data (array of objects)
        let students = [
            { name: "Ali", marks: [40, 60, 70] },
            { name: "Sara", marks: [80, 90, 85] },
            { name: "Ahmed", marks: [30, 35, 40] },
            { name: "Ayesha", marks: [90, 95, 92] }
        ];

        // Har student pe loop chalega
        for (let student of students) {

            let sum = 0; // 👉 har student ke liye sum reset

            // Student ke marks array pe loop
            for (let mark of student.marks) {
                sum += mark; // 👉 har mark ko add karte jao
            }

            // Average nikalna (total / number of subjects)
            let average = sum / student.marks.length;

            // Student ka average print
            console.log(student.name, "Average:", average);

            // Condition check: agar average 70 ya zyada hai
            if (average >= 70) {
                console.log("Pass:", student.name); // 👉 sirf pass walay print
            }
        }
    }
}
{
    let text = "javascript is awesome";

    // 🔹 Step 1: string → array
    let words = text.split(" ");
    console.log(words);

    // 🔹 Step 2: last word remove karo
    words.pop();
    console.log(words);

    // 🔹 Step 3: array → string
    let result = words.join(" ");
    console.log(result);

}
{
    let nums = [10, 20, 30, 40, 50];
    nums.splice(2, 1, 35)
    console.log(nums)

    let fruits = ["apple", "banana", "mango", "orange", "grapes"];
    fruits.splice(2, 2)
    console.log(fruits)

    let arr = [1, 2, 5, 6];
    arr.splice(2, 0, 3)
    console.log(arr)

    let colors = ["red", "blue", "green", "yellow"];
    colors.splice(2, 1, "black", "white")
    console.log(colors)

}
{
    let nums = [1, 2, 3, 4, 5, 6, 7, 8];

    for (let i = nums.length - 1; i >= 0; i--) {

        if (nums[i] % 2 === 0) { // even check
            nums.splice(i, 1);   // remove that element
        }
    }
    console.log(nums);
}
// ===============================
// 1️⃣ 1 to 20 numbers print
// ===============================
{
    // loop 1 se 20 tak chalta hai
    for (let num = 1; num <= 20; num++) {
        console.log(num);
    }
}


// ===============================
// 2️⃣ Even numbers (1–50)
// ===============================
{
    for (let num = 0; num <= 50; num++) {
        if (num % 2 === 0) {
            console.log("even =", num);
        }
    }
}


// ===============================
// 3️⃣ Odd numbers (1–50)
// ===============================
{
    for (let num = 0; num <= 50; num++) {
        if (num % 2 !== 0) {
            console.log("odd =", num);
        }
    }
}


// ===============================
// 4️⃣ Sum (1–100)
// ===============================
{
    let sum = 0;

    for (let num = 1; num <= 100; num++) {
        sum += num;
    }

    console.log("sum =", sum);
}


// ===============================
// 5️⃣ Table of any number
// ===============================
{
    let tab = 7;

    for (let num = 1; num <= 10; num++) {
        console.log(`${tab} x ${num} = ${tab * num}`);
    }
}


// ===============================
// 6️⃣ Array: sum + max
// ===============================
{
    let arr = [10, 20, 30, 40, 50];

    let sum = 0;
    let max = arr[0];

    for (let num of arr) {
        sum += num;

        if (num > max) {
            max = num;
        }
    }

    console.log("sum =", sum);
    console.log("max =", max);
}


// ===============================
// 7️⃣ Max + Min + Even filter
// ===============================
{
    let nums = [5, 99, 12, 76, 3];

    let max = nums[0];
    let min = nums[0];

    for (let i = 0; i < nums.length; i++) {

        if (nums[i] > max) {
            max = nums[i];
        }

        if (nums[i] < min) {
            min = nums[i];
        }
    }

    console.log("max =", max);
    console.log("min =", min);

    // even filter
    let even = [];

    for (let num of nums) {
        if (num % 2 === 0) {
            even.push(num);
        }
    }

    console.log("even =", even);
}


// ===============================
// 8️⃣ Numbers > 50
// ===============================
{
    let numbs = [12, 55, 23, 90, 30, 67, 45, 10, 80, 33];

    let bigNums = [];

    for (let num of numbs) {
        if (num > 50) {
            bigNums.push(num);
        }
    }

    console.log(bigNums);
}


// ===============================
// 9️⃣ Pass / Fail + Topper
// ===============================
{
    let marks = [45, 60, 75, 30, 90, 50, 20, 85];

    let topper = marks[0];

    for (let mark of marks) {

        if (mark > topper) {
            topper = mark;
        }

        if (mark >= 50) {
            console.log("Pass =", mark);
        } else {
            console.log("Fail =", mark);
        }
    }

    console.log("Topper =", topper);
}


// ===============================
// 🔟 Average
// ===============================
{
    let marks = [45, 60, 75, 30, 90, 50, 20, 85];

    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    let average = sum / marks.length;

    console.log("sum =", sum);
    console.log("average =", average);
}


// ===============================
// 1️⃣1️⃣ Count > 30
// ===============================
{
    let nums = [12, 55, 23, 90, 30, 67, 45, 10, 80, 33];

    let count = 0;

    for (let num of nums) {
        if (num > 30) {
            count++;
        }
    }

    console.log("count =", count);
}


// ===============================
// 1️⃣2️⃣ Object basics
// ===============================
{
    let student = { name: "Ali", marks: 75, age: 18 };

    // keys
    for (let key in student) {
        console.log(key);
    }

    // key + value
    for (let key in student) {
        console.log(key, ":", student[key]);
    }

    // pass/fail
    if (student.marks >= 50) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }

    // add property
    student.city = "Karachi";

    console.log(student);
}


// ===============================
// 1️⃣3️⃣ String practice
// ===============================
{
    let name = "apna college hai jani";

    // reverse
    let reverse = "";

    for (let i = name.length - 1; i >= 0; i--) {
        reverse += name[i];
    }

    console.log("reverse =", reverse);

    // vowels count
    let count = 0;

    for (let ch of name) {
        if ("aeiou".includes(ch)) {
            count++;
        }
    }

    console.log("vowels =", count);

    // uppercase/lowercase
    console.log(name.toUpperCase());
    console.log(name.toLowerCase());
}


// ===============================
// 1️⃣4️⃣ Duplicate remove
// ===============================
{
    let nums = [12, 45, 12, 67, 45, 90];

    let unique = [];

    for (let item of nums) {
        if (!unique.includes(item)) {
            unique.push(item);
        }
    }

    console.log(unique);
}


// ===============================
// 1️⃣5️⃣ Second largest + even/odd
// ===============================
{
    let array = [12, 45, 67, 90, 23, 88];

    let max = -Infinity;
    let second = -Infinity;

    for (let num of array) {
        if (num > max) {
            second = max;
            max = num;
        } else if (num > second && num !== max) {
            second = num;
        }
    }

    console.log("max =", max);
    console.log("second =", second);

    let even = [];
    let odd = [];

    for (let num of array) {
        if (num % 2 === 0) even.push(num);
        else odd.push(num);
    }

    console.log("even =", even);
    console.log("odd =", odd);
}


// ===============================
// 1️⃣6️⃣ Students grade system
// ===============================
{
    let students = [
        { name: "Ali", marks: 45 },
        { name: "Sara", marks: 75 },
        { name: "Ahmed", marks: 30 }
    ];

    for (let student of students) {

        // grade system
        if (student.marks >= 80) student.grade = "A";
        else if (student.marks >= 60) student.grade = "B";
        else if (student.marks >= 50) student.grade = "C";
        else student.grade = "Fail";

        // status
        student.status = student.marks >= 50 ? "Pass" : "Fail";

        console.log(student);
    }
}