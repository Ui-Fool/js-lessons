
// =====================================
// 1. LOCAL STORAGE
// =====================================

// Store data
localStorage.setItem("name", "The Fool");

// Fetch data
let username = localStorage.getItem("name");
console.log(username);

// Update data
localStorage.setItem("name", "THE FOOL");

// Remove specific data
localStorage.removeItem("name");

// Remove all data from this website's local storage
// localStorage.clear();


// =====================================
// 2. SESSION STORAGE
// =====================================

// Store data
sessionStorage.setItem("name", "The Fool");

// Fetch data
let sessionName = sessionStorage.getItem("name");
console.log(sessionName);

// Remove specific data
sessionStorage.removeItem("name");

// Remove all session storage data
// sessionStorage.clear();


// =====================================
// 3. JSON.stringify()
// =====================================

// Local storage only stores strings.
// Convert an array into a JSON string before storing.

let friends = ["Fool", "German Sparrow"];

localStorage.setItem("friends", JSON.stringify(friends));


// =====================================
// 4. JSON.parse()
// =====================================

// Retrieve the stored JSON string and convert it
// back into a JavaScript array.

let storedFriends = JSON.parse(localStorage.getItem("friends"));

console.log(storedFriends);
console.log(storedFriends[0]);


// =====================================
// 5. Storing an object
// =====================================

let user = {
    name: "The Fool",
    age: 18,
    city: "Kathmandu"
};

// Convert object into JSON string
localStorage.setItem("user", JSON.stringify(user));

// Convert JSON string back into JavaScript object
let storedUser = JSON.parse(localStorage.getItem("user"));

console.log(storedUser);
console.log(storedUser.name);


// =====================================
// 6. COOKIES
// =====================================

// Create a cookie
document.cookie = "username=TheFool; max-age=3600; path=/";

// Read cookies
console.log(document.cookie);

// Delete a cookie by setting its expiration in the past
document.cookie = "username=; max-age=0; path=/";
