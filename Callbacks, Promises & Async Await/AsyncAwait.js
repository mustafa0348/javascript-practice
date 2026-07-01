// ======================================
// SELECT ELEMENTS
// ======================================

let syncBtn = document.querySelector("#syncBtn");
let callbackBtn = document.querySelector("#callbackBtn");
let hellBtn = document.querySelector("#hellBtn");
let promiseBtn = document.querySelector("#promiseBtn");

let syncOutput = document.querySelector("#syncOutput");
let callbackOutput = document.querySelector("#callbackOutput");
let hellOutput = document.querySelector("#hellOutput");
let promiseOutput = document.querySelector("#promiseOutput");


// ======================================
// 1. SYNCHRONOUS
// ======================================

syncBtn.addEventListener("click", () => {

    syncOutput.innerHTML = "";

    // Line by line execute hoga

    syncOutput.innerHTML += "Step 1 <br>";
    syncOutput.innerHTML += "Step 2 <br>";
    syncOutput.innerHTML += "Step 3 <br>";

});


// ======================================
// 2. CALLBACK
// ======================================

// Data load karne wala function
function loadData(callback) {

    setTimeout(() => {

        callback();

    }, 1000);

}


// Data show karne wala function
function showData() {

    callbackOutput.innerText = "Data Loaded Successfully";

}


callbackBtn.addEventListener("click", () => {

    callbackOutput.innerText = "Loading...";

    // Function ko argument me pass kiya
    loadData(showData);

});


// ======================================
// 3. CALLBACK HELL
// ======================================

hellBtn.addEventListener("click", () => {

    hellOutput.innerHTML = "";

    setTimeout(() => {

        hellOutput.innerHTML += "Step 1 <br>";

        setTimeout(() => {

            hellOutput.innerHTML += "Step 2 <br>";

            setTimeout(() => {

                hellOutput.innerHTML += "Step 3 <br>";

            }, 1000);

        }, 1000);

    }, 1000);

});


// ======================================
// 4. PROMISE
// ======================================

// Promise banaya
function fetchData() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            resolve("Data Received");

        }, 2000);

    });

}


// ======================================
// ASYNC AWAIT
// ======================================

async function getData() {

    promiseOutput.innerText = "Loading...";

    // Promise complete hone ka wait
    let result = await fetchData();

    promiseOutput.innerText = result;

}


promiseBtn.addEventListener("click", () => {

    getData();

});


// {
//     // CALLBACK FUNCTION\
//     // Normal function
//     function sum(a, b) {
//         console.log(a + b)
//     }


//     // callbacksum ke andar ek function receive hoga
//     function calculate(a, b, callbacksum) {

//         // callback function ko execute karna
//         callbacksum(a, b)

//     }
//     // sum function callback ki tarah pass ho raha hai
//     calculate(1, 3, sum)


//     // calculate(1, 3, sum)
//     //         │
//     //         ▼
//     // callbacksum = sum
//     //         │
//     //         ▼
//     // callbacksum(1, 3)
//     //         │
//     //         ▼
//     // sum(1, 3)
//     //         │
//     //         ▼
//     // console.log(4)


//     function print() {
//         console.log("hello")
//     }
//     setTimeout(print, 5000)
//     // ARROW FUNCTION
//     let summ = (a, b) => {

//         let s = a + b
//         return s;

//     }
//     console.log(summ(1, 4))

// }


// {
//     /*
// Callback Hell

// Step 2 tab chalega jab Step 1 complete hoga
// Step 3 tab chalega jab Step 2 complete hoga

// Code nesting ki wajah se right side ko badhta jata hai

// Isko Callback Hell ya Pyramid of Doom kehte hain
// */

//     function tasks(message, callback) {
//         setTimeout(() => {
//             console.log(message)
//             if(callback){
//                callback()    
//             }


//         }, 2000)

//     }
//     tasks("Step 1 Complete", () => {
//         console.log("load next step.....")
//         tasks("Step 2 Complete", () => {
//             console.log("load next step.....")
//             tasks("Step 3 Complete", () => {
//                 console.log("load next step.....")
//                 tasks("Step 4 Complete", () => {
//                     console.log("load next step.....")
//                     tasks("Step 5 Complete", () => {
//                         console.log("load complete.....")
//                     })
//                 })
//             })
//         })
//     })

// }



{

/*
Promise Chain

Jab pehla Promise resolve hoga
tab next .then() chalega

Callback Hell ka modern solution
*/
    function tasks(message) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log("step", message)
                resolve("success")
            }, 3000)
        })
    }

    console.log("loading.....")
    let p1 = tasks("1 complete")
    p1.then((res) => {
        console.log("load next step.....")
        return tasks("2 complete")
    }).then((res) => {
        console.log("load next step.....")
        return tasks("3 complete")
    }).then((res) => {
        console.log("load next step.....")
        return tasks("4 complete")
    }).then((res) => {
        console.log("load next step.....")
        return tasks("5 complete")
    }).then((res) => {
        console.log(res)
    })


}


/*
Async Function

async function hamesha Promise return karti hai

await:
Promise complete hone tak wait karta hai
*/
    // function tasks (message){
    //     return new Promise ((resolve,reject)=>{
    //         setTimeout(() => {
    //             console.log("step",message)
    //             resolve("success")
    //         },3000);
    //     })
    // }
    // async function tasksall() {
    //      console.log("load next step.....")
    //     await tasks("1 complete");
    //      console.log("load next step.....")
    //     await tasks("2 complete")
    //      console.log("load next step.....")
    //     await tasks("3 complete")
    //      console.log("load next step.....")
    //     await tasks("4 complete")
    //      console.log("load next step.....")
    //     await tasks("5 complete")
    //      console.log("load next step.....")
    //    let result =  await tasks("6 complete")
    //    console.log(result)
    // }

    // tasksall()





// Scenario:

// 1. User Login
// 2. Profile Load
// 3. Posts Load
// 4. Comments Load

// Har step previous step ke complete hone ke baad chalega
// */
// {
//     function loginUser(callback) { setTimeout(() => { console.log("user logged in...."); callback() }, 3000) }
//     function getProfile(callback) { setTimeout(() => { console.log("Profile Loaded"); callback() }, 3000) }
//     function getPosts(callback) { setTimeout(() => { console.log("Posts Loaded"); callback() }, 3000) }
//     function getComments(callback) { setTimeout(() => { console.log("Comments Loaded"); if (callback) { callback() } }, 3000) }

//     loginUser(() => {
//         getProfile(() => {
//             getPosts(() => {
//                 getComments(() => {
//                     console.log("success")
//                 })
//             })
//         })
//     })
// }




// Har .then() previous Promise ke resolve hone ka wait karta hai
// {
//     function loginUser() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("user logged in ....."); resolve() }, 3000) }) }
//     function getProfile() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("profile loaded"); resolve() }, 3000); }) }
//     function getPosts() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("posts loaded"); resolve() }, 3000); }) }
//     function getComments() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("comments loaded"); resolve("success") }, 3000); }) }

//     let p1 = loginUser()
//     .then(() => { return getProfile() })
//     .then(() => { return getPosts() })
//     .then(() => { return getComments() })
//     .then((res) => { console.log(res) })

// }





// ==========================================
// REAL LIFE EXAMPLE
// ASYNC / AWAIT VERSION
// ==========================================

/*
Sab se readable syntax

Code synchronous lagta hai
magar andar Promise hi use ho rahe hote hain
*/
// {

//     function loginUser() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("user logged in ....."); resolve() }, 3000) }) }
//     function getProfile() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("profile loaded"); resolve() }, 3000); }) }
//     function getPosts() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("posts loaded"); resolve() }, 3000); }) }
//     function getComments() { return new Promise((resolve, reject) => { setTimeout(() => { console.log("comments loaded"); resolve("success") }, 3000); }) }
   
//    async function instagram (){
//     await loginUser()
//     await getProfile()
//     await getPosts()

//     // important success Value Receive Karny k liya 
//    let result = await getComments()
//    console.log(result)
//    }
//    instagram()
  
// }




/*
==================================================

SHORT NOTES

Callback:
Function ko argument ke taur par pass karna

Callback Hell:
Bohat zyada nested callbacks

Promise States:
1. Pending
2. Fulfilled (resolve)
3. Rejected (reject)

.then():
Resolve hone par chalta hai

.catch():
Reject hone par chalta hai

async:
Function ko Promise bana deta hai

await:
Promise complete hone tak wait karta hai

Modern Flow:

Callback
    ↓
Promise
    ↓
Async / Await

==================================================
*/