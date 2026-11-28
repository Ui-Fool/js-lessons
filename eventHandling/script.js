
// =====================================
// 1. Adding an event listener
// =====================================

let heading = document.querySelector("#heading");

heading.addEventListener("click", function () {
    heading.style.color = "red";
});

// General syntax:

// element.addEventListener("eventName", function () {
//     // Code to execute when event occurs
// });


// =====================================
// 2. Removing an event listener
// =====================================

// Store the function in a variable so we can reuse its reference.

function changeColor() {
    heading.style.color = "blue";
}

heading.addEventListener("click", changeColor);

// Remove the event listener:
heading.removeEventListener("click", changeColor);

// Important: This would NOT work:
// heading.removeEventListener("click", function () {});
// Because this is a different function reference.


// =====================================
// 3. Input event
// =====================================

let input = document.querySelector("#username");

input.addEventListener("input", function (event) {

    // Current value inside the input
    console.log(event.target.value);

    // The latest inserted or deleted character/data
    console.log(event.data);
});


// =====================================
// 4. Change event
// =====================================

let select = document.querySelector("#deviceSelect");
let device = document.querySelector("#device");

select.addEventListener("change", function (event) {

    device.textContent = `${event.target.value} is Selected`;

});


// =====================================
// 5. Event object
// =====================================

heading.addEventListener("click", function (event) {

    console.log(event);        // Complete event object
    console.log(event.target); // Element that triggered the event
    console.log(event.type);   // Event name: "click"

});


// =====================================
// 6. Event bubbling
// =====================================

let parent = document.querySelector("#parent");

parent.addEventListener("click", function () {
    console.log("Parent clicked");
});


// =====================================
// 7. Event delegation
// =====================================

parent.addEventListener("click", function (event) {

    if (event.target.tagName === "BUTTON") {
        console.log(`${event.target.textContent} clicked`);
    }

});
