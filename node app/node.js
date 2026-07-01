// ============================================
// SELECT HTML ELEMENTS
// ============================================

// Main container
let container = document.querySelector(".container");

// Input box div
let box = document.querySelector(".inputBox");

// Input field
let input = document.querySelector("#noteInput");

// Add note button
let addBtn = document.querySelector("#addBtn");

// Notes list (UL)
let notesList = document.querySelector("#notesList");


// ============================================
// ADD BUTTON EVENT
// Jab user Add Note button pe click kare
// ============================================

addBtn.addEventListener("click", () => {

    // Add note function call
    addNote();

});


// ============================================
// ENTER KEY SUPPORT
// Agar user keyboard se Enter press kare
// to note add ho jaye
// ============================================

input.addEventListener("keydown", (event) => {

    // Check karo Enter key press hui?
    if (event.key === "Enter") {

        // Note add karo
        addNote();

    }

});


// ============================================
// ADD NOTE FUNCTION
// Ye function:
// 1. Input value leta hai
// 2. Note create karta hai
// 3. Delete button banata hai
// 4. Screen pe show karta hai
// 5. localStorage me save karta hai
// ============================================

function addNote() {

    // Input ki value lo
    let inputText = input.value;


    // ============================================
    // EMPTY INPUT VALIDATION
    // Agar user kuch na likhe
    // ============================================

    if (inputText.trim() === "") {

        alert("Please write something 😎");

        return;

    }


    // ============================================
    // CREATE LI ELEMENT
    // Har note ek li hoga
    // ============================================

    let li = document.createElement("li");

    // CSS class add
    li.classList.add("note");


    // ============================================
    // CREATE SPAN
    // Span note ka text show karega
    // ============================================

    let span = document.createElement("span");

    // Input ka text span me add
    span.innerText = inputText;


    // ============================================
    // CREATE DELETE BUTTON
    // ============================================

    let deleteBtn = document.createElement("button");

    // Button text
    deleteBtn.innerText = "❌";

    // CSS class add
    deleteBtn.classList.add("deleteBtn");


    // ============================================
    // APPEND ELEMENTS
    // li ke andar:
    // span + delete button add karo
    // ============================================

    li.append(span);

    li.append(deleteBtn);


    // ============================================
    // SHOW NOTE ON SCREEN
    // li ko ul ke andar show karo
    // ============================================

    notesList.append(li);


    // ============================================
    // SAVE NOTES
    // Notes browser localStorage me save karo
    // ============================================

    saveNotes();


    // ============================================
    // INPUT CLEAR
    // Note add hone ke baad input empty
    // ============================================

    input.value = "";


    // ============================================
    // DELETE BUTTON EVENT
    // Jab user ❌ pe click kare
    // ============================================

    deleteBtn.addEventListener("click", () => {

        // Note remove karo
        li.remove();


        // Updated notes save karo
        saveNotes();

    });

}


// ============================================
// SAVE NOTES FUNCTION
// Sare notes browser localStorage me save
// ============================================

function saveNotes() {

    // NOTES naam se data save
    localStorage.setItem("NOTES", notesList.innerHTML);

}


// ============================================
// SHOW NOTES FUNCTION
// Page refresh hone ke baad:
// localStorage se notes load karo
// ============================================

function showNotes() {

    // Check karo notes saved hain?
    if (localStorage.getItem("NOTES")) {

        // Saved notes screen pe show karo
        notesList.innerHTML = localStorage.getItem("NOTES");

    }


    // ============================================
    // IMPORTANT 😎
    // Refresh ke baad:
    // delete buttons dobara active karne padte
    // ============================================

    let deleteButtons = document.querySelectorAll(".deleteBtn");


    // Sare delete buttons pe loop
    deleteButtons.forEach((button) => {

        // Har button pe click event
        button.addEventListener("click", () => {

            // Parent li remove karo
            button.parentElement.remove();


            // Updated notes save karo
            saveNotes();

        });

    });

}


// ============================================
// PAGE LOAD
// Page refresh hote hi:
// localStorage se notes load karo
// ============================================

showNotes();







