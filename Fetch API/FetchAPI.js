// =====================================
// AJAX OLD METHOD (XMLHttpRequest)
// =====================================

function ajaxExample() {

    let xhr = new XMLHttpRequest();

    xhr.open(
        "GET",
        "https://jsonplaceholder.typicode.com/users"
    );

    xhr.onload = function () {

        console.log(
            "AJAX Response",
            JSON.parse(xhr.responseText)
        );

    };

    xhr.send();
}

// =====================================
// FETCH + PROMISE
// =====================================

const promiseBtn =
    document.getElementById("promiseBtn");

const promiseData =
    document.getElementById("promiseData");

promiseBtn.addEventListener("click", () => {

    promiseData.innerHTML =
        "<h3>Loading...</h3>";

    fetch(
        "https://jsonplaceholder.typicode.com/users"
    )

        .then((response) => {

            console.log(
                "Step 1 Response Object",
                response
            );

            return response.json();

        })

        .then((data) => {

            console.log(
                "Step 2 JSON Data",
                data
            );

            promiseData.innerHTML = "";

            data.forEach((user) => {

                promiseData.innerHTML += `
                
                <div class="user">
                    <h3>${user.name}</h3>
                    <p>${user.email}</p>
                </div>
                
                `;
            });

        })

        .catch((error) => {

            console.log(error);

        });

});

// =====================================
// FETCH + ASYNC AWAIT
// =====================================

const asyncBtn =
    document.getElementById("asyncBtn");

const asyncData =
    document.getElementById("asyncData");

asyncBtn.addEventListener("click", getUsers);

async function getUsers() {

    try {

        asyncData.innerHTML =
            "<h3>Loading...</h3>";

        const response =
            await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

        console.log(
            "Response",
            response
        );

        const data =
            await response.json();

        console.log(
            "JSON Data",
            data
        );

        asyncData.innerHTML = "";

        data.forEach((user) => {

            asyncData.innerHTML += `
            
            <div class="user">
                <h3>${user.name}</h3>
                <p>${user.email}</p>
            </div>
            
            `;

        });

    }

    catch (error) {

        console.log(error);

    }
}

// =====================================
// PROMISE DEMO
// =====================================

function task(message) {

    return new Promise((resolve) => {

        setTimeout(() => {

            console.log(message);

            resolve();

        }, 1000);

    });

}

document
    .getElementById("demoBtn")
    .addEventListener("click", async () => {

        console.clear();

        console.log("Program Start");

        await task("Fetch Request");

        await task("Server Processing");

        await task("JSON Received");

        await task("UI Updated");

        console.log("Program End");

    });

// AJAX EXAMPLE RUN

ajaxExample();


{const clock = document.getElementById("clock");

async function getTime() {

    const response = await fetch(
        "https://timeapi.io/api/Time/current/zone?timeZone=Asia/Karachi"
    );

    const data = await response.json();

    let date = new Date(
        2026,
        data.month - 1,
        data.day,
        data.hour,
        data.minute,
        data.seconds
    );

    setInterval(() => {

        date.setSeconds(date.getSeconds() + 1);

        clock.innerText =
            date.toLocaleTimeString();

    }, 1000);
}

getTime();}