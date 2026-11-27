// ============================================================
// JAVASCRIPT DOM MANIPULATION
// ============================================================

// DOM stands for Document Object Model.
// It allows JavaScript to access and manipulate HTML elements.


// ============================================================
// 1. SELECTING HTML ELEMENTS
// ============================================================

// getElementById() selects an element using its ID.
// Returns the element or null if it doesn't exist.

const heading = document.getElementById("heading");


// querySelector() selects the FIRST element matching a CSS selector.

const headingBySelector = document.querySelector("h1");

const description = document.querySelector(".description");

const link = document.querySelector("#link");


// querySelectorAll() selects ALL elements matching a CSS selector.
// Returns a static NodeList.

const allDescriptions = document.querySelectorAll(".description");

// Access individual elements using their index.
console.log(allDescriptions[0]);
console.log(allDescriptions[1]);

// Iterate through all selected elements.
allDescriptions.forEach((paragraph) => {
    console.log(paragraph.textContent);
});


// Other selection methods:

// getElementsByClassName() returns a live HTMLCollection.
const descriptions = document.getElementsByClassName("description");

// getElementsByTagName() returns a live HTMLCollection.
const paragraphs = document.getElementsByTagName("p");


// ============================================================
// 2. CHANGING HTML CONTENT
// ============================================================

// textContent gets or changes the text content of an element.
// HTML tags are treated as plain text.

heading.textContent = "Praise the Fool";


// innerText gets or changes the rendered text.
// It considers CSS visibility and rendered appearance.

heading.innerText = "Learning JavaScript";


// innerHTML gets or changes HTML markup inside an element.
// HTML tags are interpreted by the browser.

heading.innerHTML = "<i>Learning DOM Manipulation</i>";


// IMPORTANT:
// Prefer textContent for plain text.
// Avoid inserting untrusted user input using innerHTML
// because it can cause Cross-Site Scripting (XSS).


// ============================================================
// 3. GETTING, SETTING AND REMOVING ATTRIBUTES
// ============================================================

const image = document.querySelector("#image");

// getAttribute() retrieves an attribute's value.
console.log(link.getAttribute("href"));


// setAttribute() adds or updates an attribute.
link.setAttribute("href", "https://www.google.com");

image.setAttribute("src", "new-image.jpg");

image.setAttribute("alt", "A new example image");


// removeAttribute() removes an attribute.
image.removeAttribute("alt");


// hasAttribute() checks whether an attribute exists.
console.log(image.hasAttribute("src"));


// toggleAttribute() adds an attribute if absent,
// or removes it if it already exists.
image.toggleAttribute("hidden");


// Direct property access is also possible.
link.href = "https://www.google.com";


// ============================================================
// 4. CREATING AND INSERTING ELEMENTS
// ============================================================

// createElement() creates a new HTML element.
// It does not automatically insert it into the document.

const newHeading = document.createElement("h2");

newHeading.textContent = "Hey Fool";


// append() inserts content at the END of an element.
document.body.append(newHeading);


// prepend() inserts content at the BEGINNING of an element.
// Uncomment to try:
// document.body.prepend(newHeading);


// appendChild() also inserts an element at the end.
// It accepts a single Node and returns that Node.
// Uncomment to try:
// document.body.appendChild(newHeading);


// insertBefore() inserts an element before another child.
const newParagraph = document.createElement("p");

newParagraph.textContent = "New paragraph";

const container = document.querySelector("#container");

const existingParagraph = container.querySelector("p");

container.insertBefore(newParagraph, existingParagraph);


// insertAdjacentHTML() inserts HTML at a specified position.

container.insertAdjacentHTML(
    "beforeend",
    "<p>Another paragraph added using JavaScript.</p>"
);


// ============================================================
// 5. REMOVING HTML ELEMENTS
// ============================================================

// remove() removes an element from the DOM.

// newHeading.remove();


// removeChild() removes a child through its parent.

// container.removeChild(newParagraph);


// ============================================================
// 6. CHANGING CSS USING JAVASCRIPT
// ============================================================

// A. Using the style property

// Modifies inline CSS directly.

heading.style.color = "red";

heading.style.backgroundColor = "black";

heading.style.fontSize = "30px";


// B. Using classList

// add() adds a CSS class.
heading.classList.add("highlight");


// remove() removes a CSS class.
// heading.classList.remove("highlight");


// toggle() adds a class if absent,
// or removes it if already present.
// heading.classList.toggle("highlight");


// contains() checks whether a class exists.
console.log(heading.classList.contains("highlight"));


// replace() replaces one class with another.
// heading.classList.replace("highlight", "active");


// ============================================================
// 7. DOM TRAVERSAL
// ============================================================

// DOM traversal means navigating between related elements.

// parentElement: gets the parent element.
console.log(heading.parentElement);


// children: gets all child ELEMENTS.
console.log(container.children);


// firstElementChild: gets the first child element.
console.log(container.firstElementChild);


// lastElementChild: gets the last child element.
console.log(container.lastElementChild);


// nextElementSibling: gets the next sibling element.
console.log(heading.nextElementSibling);


// previousElementSibling: gets the previous sibling element.
console.log(description.previousElementSibling);


// childNodes: gets all child nodes,
// including text nodes and comment nodes.
console.log(container.childNodes);


// ============================================================
// 8. OTHER USEFUL DOM METHODS
// ============================================================

// matches() checks whether an element matches a CSS selector.

console.log(heading.matches(".highlight"));


// closest() finds the nearest ancestor (or the element itself)
// matching a specified CSS selector.

console.log(heading.closest("body"));


// contains() checks whether an element contains another node.
console.log(container.contains(existingParagraph));


// ============================================================
// 9. PRACTICAL EXAMPLE: TOGGLING A CSS CLASS
// ============================================================

// Select the button.
const toggleButton = document.querySelector("#toggleButton");

// addEventListener() responds to a user action.
// Here, clicking the button toggles the highlight class.

toggleButton.addEventListener("click", () => {
    heading.classList.toggle("highlight");
});


// ============================================================
// QUICK REFERENCE
// ============================================================

// SELECT:
// document.getElementById("id")
// document.querySelector("selector")
// document.querySelectorAll("selector")

// CONTENT:
// element.textContent
// element.innerText
// element.innerHTML

// ATTRIBUTES:
// element.getAttribute("attribute")
// element.setAttribute("attribute", "value")
// element.removeAttribute("attribute")
// element.hasAttribute("attribute")

// CREATE / INSERT / REMOVE:
// document.createElement("tag")
// parent.append(element)
// parent.prepend(element)
// parent.insertBefore(newElement, referenceElement)
// element.remove()

// CSS:
// element.style.color = "red"
// element.classList.add("class")
// element.classList.remove("class")
// element.classList.toggle("class")
// element.classList.contains("class")

// TRAVERSAL:
// element.parentElement
// element.children
// element.childNodes
// element.firstElementChild
// element.lastElementChild
// element.nextElementSibling
// element.previousElementSibling
// element.closest("selector")