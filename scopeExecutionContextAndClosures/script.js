
// ==========================================
// 1. SCOPE
// ==========================================

// Global scope
let a = 1;

function abcd() {
    // Function scope
    let a = 10;

    console.log(a); // 10
}

abcd();
console.log(a); // 1


// Block scope
if (true) {
    let b = 20;
    const c = 30;

    console.log(b, c); // 20 30
}

// console.log(b); // ReferenceError


// var is function-scoped, not block-scoped
if (true) {
    var d = 40;
}

console.log(d); // 40


// ==========================================
// 2. LEXICAL SCOPING
// ==========================================

function efg() {
    let a = 12;

    function hij() {
        console.log(a); // 12
    }

    hij();
}

efg();


// ==========================================
// 3. CLOSURES
// ==========================================

function countForMe() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = countForMe();

counter(); // 1
counter(); // 2
counter(); // 3


// ==========================================
// 4. CLOSURE WITH MULTIPLE INSTANCES
// ==========================================

function createCounter(initialValue) {
    let count = initialValue;

    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter(0);
const counter2 = createCounter(10);

counter1(); // 1
counter1(); // 2

counter2(); // 11
counter2(); // 12


// ==========================================
// 5. ENCAPSULATION USING CLOSURES
// ==========================================

function bankAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
        },

        withdraw(amount) {
            if (amount > balance) {
                console.log("Insufficient balance");
                return;
            }

            balance -= amount;
        },

        getBalance() {
            return balance;
        }
    };
}

const account = bankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance()); // 1300

// balance is private
// console.log(account.balance); // undefined