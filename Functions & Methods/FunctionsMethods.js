// ===============================
// findMax Function
// ===============================

{
    // Function array me se sabse bari value find karega
    function findMax(arr) {

        // Pehli value ko max maan liya
        let max = arr[0];

        // for...of loop array ki har value ko ek ek karke uthata hai
        for (let num of arr) {

            // Check karo agar current value max se bari hai
            if (num > max) {

                // Agar bari hai to max update kar do
                max = num;
            }
        }

        // Loop khatam hone ke baad final max return hoga
        return max;
    }

    // Function call
    console.log("max num =", findMax([10, 50, 30]));
}



// ===============================
// sum Function
// ===============================

function sum(a, b) {

    // a + b ka result return karo
    return a + b;
}

// Function call
console.log("sum =", sum(3, 5));



// ===============================
// check even or odd
// ===============================

function cheaknum(num) {

    // num ko 2 se divide karo
    // agar remainder 0 aya to even number hai

    if (num % 2 === 0) {

        // return function ko yahin stop kar deta hai
        return "even = " + num;

    } else {

        return "odd = " + num;
    }
}

console.log(cheaknum(4));
console.log(cheaknum(3));



// ===============================
// Uppercase Function
// ===============================

function upper(str) {

    // Pure string ko uppercase me convert karo
    return str.toUpperCase();
}

console.log(upper("mustafa"));
console.log(upper("kamran"));



// ===============================
// Lowercase Function
// ===============================

function lower(str) {

    // String ko lowercase me convert karo
    let Name = str.toLowerCase();

    // Converted value return karo
    return Name;
}

let finalname = lower("AHMED ALI");

console.log(finalname);



// ===============================
// First letter uppercase
// ===============================

function first(str) {

    // str[0]
    // first letter deta hai

    // toUpperCase()
    // first letter ko capital karega

    // slice(1)
    // first letter ke baad wala text uthayega

    // toLowerCase()
    // baki text ko lowercase karega

    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

console.log(first("musTAFA"));



// ===============================
// First array value
// ===============================

function firstletter(arr) {

    // Array ki first value return karo
    return arr[0];
}

console.log("firstletter of arr", firstletter([10, 30, 40]));



// ===============================
// Double array using while loop
// ===============================

function doubleArray(arr) {

    // New empty array
    let newarr = [];

    // Counter variable
    let i = 0;

    // Jab tak i array ki length se chota hai
    while (i < arr.length) {

        // Current value * 2
        // push se new array me add karo

        newarr.push(arr[i] * 2);

        // i ko 1 increase karo
        i++;
    }

    // Final array return karo
    return newarr;
}

console.log(doubleArray([1, 2, 3]));



// ===============================
// Double array using for loop
// ===============================

function doublefor(arr) {

    let newarr = [];

    // i = 0
    // loop start

    // i < arr.length
    // jab tak condition true hai loop chalega

    // i++
    // har round ke baad 1 add hoga

    for (i = 0; i < arr.length; i++) {

        // Current value * 2
        // new array me store karo

        newarr.push(arr[i] * 2);
    }

    // Final new array return
    return newarr;
}

console.log(doublefor([1, 2, 3, 4, 5, 6, 7, 8]));



// ===============================
// Count vowels Function
// ===============================

function countvowel(str) {

    // Vowels ko store karne ke liye
    let word = "";

    // Total vowels count
    let count = 0;

    // for...of string ki har letter pe chalega
    for (letter of str) {

        // Check karo current letter vowel hai ya nahi
        if (
            letter === "a" ||
            letter === "e" ||
            letter === "i" ||
            letter === "o" ||
            letter === "u"
        ) {

            // vowel ko word me add karo
            word += letter;

            // count increase karo
            count++;
        }
    }

    // Object return ho raha hai
    // word => vowels
    // count => total vowels

    return {
        word,
        count
    };
}

console.log(countvowel("mustafa ahmed ali"));



// ===============================
// Object ko variable me store karna
// ===============================

let result = countvowel("mustafa kamran ali");

// Object ki word property access
console.log("result.word =", result.word);

// Object ki count property access
console.log("result.count =", result.count);

{
    // =========================================
    // forEach()
    // Har value pe loop chalata hai
    // =========================================

    let nums = [1, 2, 3, 4];

    nums.forEach((value) => {

        console.log(value * 2);

    });



    // =========================================
    // map()
    // NEW array return karta hai
    // =========================================

    let arr = [1, 2, 3];

    let doubled = arr.map((value) => {

        return value * 2;

    });

    console.log(doubled);



    // =========================================
    // map() add 10
    // =========================================

    let add = arr.map((value) => {

        return value + 10;

    });

    console.log(add);



    // =========================================
    // map() uppercase
    // =========================================

    let names = ["ali", "ahmed"];

    let upper = names.map((item) => {

        return item.toUpperCase();

    });

    console.log(upper);



    // =========================================
    // filter()
    // Condition true wali values return
    // =========================================

    let numbers = [1, 2, 3, 4, 5, 6];

    let even = numbers.filter((value) => {

        return value % 2 === 0;

    });

    console.log(even);



    // =========================================
    // filter() objects
    // =========================================

    let students = [
        { name: "Ali", marks: 40 },
        { name: "Ahmed", marks: 70 },
        { name: "Sara", marks: 90 }
    ];

    let pass = students.filter((student) => {

        return student.marks > 50;

    });

    console.log(pass);



    // =========================================
    // reduce()
    // Total sum
    // =========================================

    let total = numbers.reduce((result, current) => {

        return result + current;

    }, 0);

    console.log(total);



    // =========================================
    // reduce() max number
    // =========================================

    let max = [5, 2, 9, 1].reduce((result, current) => {

        return result > current ? result : current;

    });

    console.log(max);



    // =========================================
    // reduce() strings join
    // =========================================

    let words = ["hello", "world"];

    let sentence = words.reduce((result, current) => {

        return result + " " + current;

    });

    console.log(sentence);



    // =========================================
    // join()
    // Array → String
    // =========================================

    let fruits = ["apple", "banana", "mango"];

    console.log(fruits.join(", "));



    // =========================================
    // forEach() even odd separate
    // =========================================

    let nums2 = [1, 2, 3, 4, 5, 6];

    let evenNums = [];
    let oddNums = [];

    nums2.forEach((value) => {

        if (value % 2 === 0) {

            evenNums.push(value);

        } else {

            oddNums.push(value);

        }

    });

    console.log(evenNums);
    console.log(oddNums);



    // =========================================
    // vowels count
    // =========================================

    let userNames = ["ali", "ahmed", "mustafa"];

    userNames.forEach((value) => {

        let count = 0;

        for (letter of value) {

            if (
                letter === "a" ||
                letter === "e" ||
                letter === "i" ||
                letter === "o" ||
                letter === "u"
            ) {

                count++;

            }

        }

        console.log(value, "vowels =", count);

    });



    // =========================================
    // Full Interview Style Question
    // filter + map + reduce
    // =========================================

    function processStudents(students) {

        // passing students
        let pass = students.filter((student) => {

            return student.marks > 50;

        });

        // uppercase names
        let names = pass.map((student) => {

            return student.name.toUpperCase();

        }).join(", ");

        // total marks
        let total = pass.reduce((result, current) => {

            return result + current.marks;

        }, 0);

        // final object
        return {

            names,
            total

        };

    }

    console.log(processStudents([
        { name: "Ali", marks: 40 },
        { name: "Ahmed", marks: 70 },
        { name: "Sara", marks: 90 },
        { name: "John", marks: 30 }
    ]));
}

let n = [1, 2, 3, 4, 5, 6, 7, 8]
let num = [];
n.forEach(function sum(value, i) {

    num.push(value * value)


})
console.log(num)

{
    let arr = [10, 20, 30, 40, 60, 70, 90, 50, 80];

    let sum = [];
    let square = [];
    let total = 0;

    arr.forEach((value, i, arr) => {


        //    console.log("value,i,arr =" ,value,i,arr)

        sum.push(value * 2)
        square.push(value * value)
        total += value




    });
    console.log("square =", square)
    console.log("sum =", sum)
    console.log("total =", total)
}
{
    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let even = [];
    let odd = [];
    arr.forEach((value) => {
        if (value % 2 === 0) {
            even.push(value)
        } else {
            odd.push(value)
        }
    });
    console.log(even)
    console.log(odd)
}
{

    let names = ["ali", "ahmed", "mustafa"];
    let up = [];
    let count = 0;


    names.forEach(function upper(value, i, names) {

        let count = 0;

        up.push(value.toUpperCase());

        for (letter of value) {
            if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
                count++
            }
        }

        console.log(value, "volwells=", count)

    })
    console.log(up)

}
{
    let marks = [10, 92, 91, 40, 99, 70, 90, 98, 80];
    let mark = marks.filter((num) => {

        return num > 90;
    })

    console.log("filter num =", mark)
    let sum = marks.reduce((result, cru) => {
        return result + cru
    })

    console.log(sum)


}
// {    
//     let  n = prompt("enter a num  ");
//     let arr = []
//     for( i = 1 ; i <= n ; i++){
//      arr[i-1]=i
//     }
//     console.log(arr)

// }
{
    let arr = [1, 2, 3]

    let arr2 = arr.map((value) => { return value * 2 })
    console.log(arr2)

    let arradd = arr.map(value => value + 10)
    console.log(arradd)

    let name = ["ali", "ahmed"]
    let newname = name.map((item) => { return item.toUpperCase() })
    console.log(newname)

    let firstword = name.map((item) => {
        if (item === "ali") {
            return item.toUpperCase()
        } else {
            return item.toLowerCase()
        }

    })
    console.log(firstword)

}
{
    let num = [1, 2, 3, 4, 5, 6]
    let num2 = num.filter(value => value % 2 === 0)
    console.log(num2)
}

{
    students = [
        { name: "Ali", marks: 40 },
        { name: "Ahmed", marks: 70 }
    ]

    let pass = students.filter((student) => {
        if (student.marks > 50) {
            return student;
        }


    })

    //  Thing...Type
    // pass............array
    // pass[0]............object
    // pass[0].name............value


    console.log(pass[0])


}
{
    let Fruits = ["apple", "banana", "cat", "elephant"]

    let newFruits = Fruits.filter((Fruit) => {
        {
            return Fruit.length > 5
        }
    })
    console.log(newFruits)
}
{
    let num = [1, 2, 3, 4]
    let num2 = num.reduce((reslt, current) => {
        return reslt + current

    })
    console.log(num2)
}
{
    let arr = [5, 2, 9, 1]
    let max = arr.reduce((result, current) => { return result > current ? result : current; })
    console.log(max)
}
{
    let str = ["hello", "world"]
    let newstr = str.reduce((result, current) => {
        return result.concat(current)
    })
    console.log(newstr)
}
{
    let students = [
        { name: "Ali", marks: 40 },
        { name: "Ahmed", marks: 70 }
    ];
    let total = students.reduce((result, current) => {
        return result + current.marks

    }, 0)
    console.log(total)
}
{

    function processStudents(students) {
        let pass = students.filter(value => value.marks > 50)
        let names = pass.map(value => value.name.toUpperCase()).join(", ")
        let total = pass.reduce((result, current) => { return result + current.marks }, 0)
        return {
            names,
            total
        }


    }



    console.log(processStudents([
        { name: "Ali", marks: 40 },
        { name: "Ahmed", marks: 70 },
        { name: "Sara", marks: 90 },
        { name: "John", marks: 30 }
    ]))
}
{
    function processProducts(products) {
     
        let inStock = products.filter((value)=>{return value.inStock===true})

        let UppEr =  inStock.map((value)=>{return value.name.toUpperCase()}).join(", ")
        let total = inStock.reduce((result,current)=>{return result + current.price},0)

        return {
            UppEr ,
            total
        }
    }
    console.log(processProducts([
        { name: "laptop", price: 80000, inStock: true },
        { name: "mouse", price: 2000, inStock: false },
        { name: "keyboard", price: 5000, inStock: true },
        { name: "monitor", price: 30000, inStock: true }
    ]))
}




function pipe(value, ...funcs) {

	let result = value;

	for (let fn of funcs) {
		result = fn(result);
	}

	return result;
}

console.log(
	pipe(
		5,
		x => x + 1,
		x => x * 2
	)
);