// ========================================
// SELECT BUTTONS & RESULT BOXES
// ========================================

let objectBtn = document.querySelector("#objectBtn");

let classBtn = document.querySelector("#classBtn");

let objectResult = document.querySelector("#objectResult");

let classResult = document.querySelector("#classResult");


// ========================================
// OBJECT EXAMPLE
// ========================================

// OBJECT:
// Object ek real thing ka data store karta 😎

let student = {

    // PROPERTIES
    name: "Mustafa",

    age: 20,

    course: "JavaScript",


    // METHOD
    introduce: function () {

        return `Hello 😎 My name is ${this.name}`;

    }

};


// ========================================
// OBJECT BUTTON CLICK
// ========================================

objectBtn.addEventListener("click", () => {

    // OBJECT DATA SHOW
    objectResult.innerHTML = `
    
    Name = ${student.name} <br>
    
    Age = ${student.age} <br>
    
    Course = ${student.course} <br><br>

    Method Output 😎 <br>

    ${student.introduce()}
    
    `;

});


// ========================================
// CLASS EXAMPLE
// ========================================

// CLASS:
// Blueprint / Design 😎

// Is se multiple objects bante 😎

class Mobile {

    // CONSTRUCTOR:
    // Jab new object banta 😎
    // Ye automatically run hota 😎

    constructor(brand, price) {

        // this.brand
        // Current object ki property 😎

        this.brand = brand;

        this.price = price;

    }


    // METHOD
    details() {

        return `
        Brand = ${this.brand} <br>
        Price = ${this.price}
        `;

    }

}


// ========================================
// CLASS BUTTON CLICK
// ========================================

classBtn.addEventListener("click", () => {

    // NEW OBJECT CREATED 😎

    let mobile1 = new Mobile("Samsung", 50000);


    // METHOD CALL 😎

    classResult.innerHTML = mobile1.details();

});


// ======================================================
// OBJECTS + PROTOTYPE
// ======================================================

{

    // OBJECT 😎
    // object ek real world cheez ki information store karta hai

    const student = {

        // PROPERTIES 😎
        name: "mustafaa",
        collage: "jinnah",
        GPA: 3.40,
        pass: true,


        // METHOD 😎
        // object ke andar function ko method bolte hain

        pintmarks: function () {

            // this 😎
            // this current object ko point karta hai

            // yahan:
            // this === student

            console.log(this.GPA)

        }

    }


    // pura object print 😎
    console.log(student)



    // ======================================================
    // PROTOTYPE OBJECT 😎
    // ======================================================

    const schoolemply = {

        // METHOD 1 😎
        calctax() {

            console.log("tax rate is 10%")


            // value return 😎
            return "student fees"

        },


        // METHOD 2 😎
        calctax2: function () {

            console.log("tax rate is 20%")

        }

    }



    // ======================================================
    // NORMAL OBJECTS 😎
    // ======================================================

    const sirmustafa_kamran = {

        salary: 80000,

    }


    const studentbilal = {

        fees: 5000,

    }



    // ======================================================
    // PROTOTYPE LINK 😎
    // ======================================================

    // ab:
    // sirmustafa_kamran 😎

    // schoolemply ke methods use kar sakta 😎

    sirmustafa_kamran.__proto__ = schoolemply



    // method prototype se mil raha 😎
    sirmustafa_kamran.calctax2()




    // prototype set 😎
    studentbilal.__proto__ = schoolemply



    // prototype method call 😎
    console.log(studentbilal.calctax())

}



// ======================================================
// CLASSES 😎
// ======================================================

{

    // CLASS 😎
    // class ek blueprint hoti hai

    class school_timing {


        // METHOD 😎
        mornig() {

            console.log("mornig timing is 8am")

        }


        // METHOD 😎
        evening() {

            console.log("evening timing is 12:05 pm")

        }



        // METHOD 😎
        status(name) {


            // this 😎
            // jis object ne method call kiya 😎

            // us object me property banao 😎

            this.statusName = name



            // new property print 😎
            console.log(this.statusName)

        }

    }



    // OBJECT CREATE 😎
    let mustafa = new school_timing


    // OBJECT CREATE 😎
    let kamran = new school_timing




    // mustafa object 😎
    mustafa.mornig()



    // kamran object 😎
    kamran.evening()



    // property add 😎
    kamran.status("kamran emply")



    // full object 😎
    console.log(kamran)

}



// ======================================================
// INHERITANCE 😎
// ======================================================

{

    // PARENT CLASS 😎
    class school_system {


        // constructor 😎
        // object create hote hi automatically run 😎

        constructor(name, num, status, addrass) {


            // values object me save 😎

            this.name = name

            this.rollnum = num

            this.status = status

            this.addrass = addrass

        }



        // METHOD 😎
        fees() {

            console.log("student fess 50900")

        }



        // METHOD 😎
        salary() {

            console.log("emply salary is starting 10 Dollar")

        }

    }



    // ======================================================
    // CHILD CLASS 😎
    // ======================================================

    // extends 😎
    // parent class ki cheeze inherit 😎

    class school_emply extends school_system {



        constructor(name, num, status, addrass, work) {


            // super 😎
            // parent constructor call 😎

            super(name, num, status, addrass)



            // child property 😎
            this.work = work

        }



        // CHILD METHOD 😎
        closework_timing() {


            // parent method call 😎
            super.salary()



            console.log("working timing is close 2AM")

        }

    }



    // ======================================================
    // CHILD OBJECT 😎
    // ======================================================

    const kamran = new school_emply(

        "KAMRAN",
        45,
        "Emply",
        "F.C Area",
        "H.R officer"

    )



    // full object 😎
    console.log(kamran)



    // child method 😎
    kamran.closework_timing()



    // ======================================================
    // PARENT OBJECT 😎
    // ======================================================

    const mustafa = new school_system(

        "MUSTAFA",
        15,
        "student",
        "F.C Area"

    )



    console.log(mustafa)



    // parent method 😎
    mustafa.fees()




    const bilal = new school_system(

        "Bilal",
        77,
        "Emply",
        "Karimabad"

    )



    console.log(bilal)



    // parent method 😎
    bilal.salary()

}



// ======================================================
// TRY CATCH 😎
// ======================================================

{

    let a = 5

    let b = 2



    console.log("a + b =", a + b)

    console.log("a - b =", a - b)



    // TRY 😎
    // risky code 😎

    try {

        console.log("a * b =", a * b)



        // ERROR 😭
        // c variable exist nahi 😭

        console.log("a + c =", a + c)



    } catch (err) {


        // catch 😎
        // error ko handle karta 😎

        console.log(err)

    }



    // program continue 😎
    console.log("a / b =", a / b)

}