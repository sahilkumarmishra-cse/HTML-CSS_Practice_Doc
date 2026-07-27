console.log(object);//Shortcut to print the object in the console is clg
debugger;
x = 30;
console.log(`Value of x is ${x}`); // Output: 30
var x = 10; // Declaration of variable x using var
console.log(`Value of x is ${x}`); // Output: 10

//Default output of a function is undefined if it does not return any value

//Note that the funnction can be passd in three ways
1. Function Declaration
2. Function Expression
3. Arrow Function

/*

Funtion can be passed or execute in three ways
1. Function Can be assigned to a variable
2. Function Can be passed as an argument to another function
3. Function Can be returned from another function

Now Give Illustration of the above three ways of passing function
Let's illustrate the three ways of passing functions in JavaScript:

1. Function Can be assigned to a variable:

Let name = function() {
    console.log("Hello, I am a function assigned to a variable!");
}
    Given above, we have assigned an anonymous function to the variable 'name'. We can call this function using the variable name:
name(); // Output: Hello, I am a function assigned to a variable!

2. Function Can be passed as an argument to another function:

function greet(callback) {
    console.log("Greetings!");
    callback(); // Call the passed function
}
const callback = function() {
    console.log("Hello, I am a function assigned to a variable!");
};
greet(callback); // Output: Greetings! followed by Hello, I am a function assigned to a variable!

3. Function Can be returned from another function:

function createGreeting() {
    return function() {
        console.log("Hello, I am a function returned from another function!");
    };
}
const greeting = createGreeting();
greeting(); // Output: Hello, I am a function returned from another function!

*/

//Function is called a first-class citizen in JavaScript because it can be treated like any other variable. It can be assigned to variables, passed as arguments to other functions, and returned from functions. This allows for powerful programming patterns and techniques, such as callbacks, higher-order functions, and functional programming paradigms.

/*
Function can be passed in three ways 
1.Function Declaration
2.Function Expression
3.Arrow Function

example of Function Declaration:

function add(a, b) {
    return a + b;
}

add(2, 3); // Output: 5

example of Function Expression:

const multiply = function(a, b) {
    return a * b;
};

multiply(2, 3); // Output: 6

example of Arrow Function:

const divide = (a, b) => {
    return a / b;
};

divide(6, 2); // Output: 3

*/

/*

FUnction can be passed or execute in three ways
1. Function Can be assigned to a variable
2. Function Can be passed as an argument to another function
3. Function Can be returned from another function

Next Function is having Spread,rest and default parameters which are very useful in JavaScript. Let's illustrate these concepts with examples:

1. Spread Operator:
The spread operator allows an iterable (like an array) to be expanded in places where zero or more arguments or elements are expected.

example of Spread Operator:
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5];

console.log(moreNumbers); // Output: [1, 2, 3, 4, 5]

2. Rest Parameters:
Rest parameters allow us to represent an indefinite number of arguments as an array.

example of Rest Parameters:
function sum(...args) {
    return args.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4, 5)); // Output: 15

Another example of Rest Parameters:
function multiply(multiplier, ...numbers) {
    return numbers.map(num => num * multiplier);
}
console.log(multiply(2, 1, 2, 3, 4, 5)); // Output: [2, 4, 6, 8, 10]

Another example of Rest Parameters:
function greet(greeting, ...names) {
    return `${greeting} ${names.join(', ')}`;
}
console.log(greet("Hello", "Alice", "Bob", "Charlie")); // Output: Hello Alice, Bob, Charlie

More examples of Rest Parameters:
function concatenate(separator, ...strings) {
    return strings.join(separator);
}
console.log(concatenate(" ", "Hello", "world!")); // Output: Hello world!

another example of Rest Parameters:
function findMax(...numbers) {
    return Math.max(...numbers);
}
console.log(findMax(1, 2, 3, 4, 5)); // Output: 5

similarly, we can use Rest Parameters in various scenarios where we need to handle an unknown number of arguments.

3. Default Parameters:
Default parameters allow us to initialize function parameters with default values if no value or undefined is passed.

example of Default Parameters:
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!
console.log(greet("Alice")); // Output: Hello, Alice!

another example of Default Parameters:
function multiply(a, b = 1) {
    return a * b;
}
console.log(multiply(5)); // Output: 5
console.log(multiply(5, 2)); // Output: 10

*/

/*
Return value and the Early return in the js functions

Higher Order Functions

A function that takes another function as an argument or returns a function as a result is called a higher-order function. Higher-order functions allow for more abstract and flexible programming patterns, enabling the creation of reusable and composable code.

Simply I can say that a higher-order function is a function that can takes two or more arguments or results in a function. In JavaScript, functions are first-class citizens, which means they can be treated like any other value. This allows us to pass functions as arguments to other functions or return them from functions.

Here are some examples of higher-order functions in JavaScript:

a) Function that takes another function as an argument:

example:
function greet(callback) {
    console.log("Greetings!");
    callback(); // Call the passed function
}

another example:
function processArray(arr, callback) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}

Immediate Invoked Function Expression (IIFE) is a JavaScript function that runs as soon as it is defined. It is a design pattern that is also known as a Self-Executing Anonymous Function and contains two major parts:

1. The first is the anonymous function with lexical scope enclosed within the Grouping Operator (). This prevents accessing variables within the IIFE idiom as well as polluting the global scope.
2. The second part creates the immediately invoked function expression () through which the JavaScript engine will directly interpret the function.

example of IIFE:
(function() {
    console.log("This is an IIFE!");
})(); // Output: This is an IIFE!

Another example of IIFE:
const result = (function(a, b) {
    return a + b;
})(5, 10);
console.log(result); // Output: 15



*/ 



//1.Write a function named (BasicStudentDetails) that create a new arrays of objects {Name, Email, Phone} and return the new array of objects. The function should take an array of student objects as input, where each student object contains properties like name, email, and phone. The function should extract these properties and create a new array of objects with only the specified properties.


function BasicStudentDetails(students) {
    if (!Array.isArray(students)) return [];
    return students.map(s => ({
        Name: s.name ?? s.Name ?? '',
        Email: s.email ?? s.Email ?? '',
        Phone: s.phone ?? s.Phone ?? ''
    }));
}

// Example usage for BasicStudentDetails:
const basicDetails = BasicStudentDetails(students);
console.log('Basic student details:', basicDetails);




//2.Write a program to get the Total Marks using reduce() method and get the percentage.

// Implementation: compute total marks and percentage for each student.
// Each student object should have a `name` and a `marks` array.
function Percentage(students, maxPerSubject = 100) 
{
    if (!Array.isArray(students)) return [];

    return students.map(student => {
        const total = (student.marks || []).reduce((acc, m) => acc + (Number(m) || 0), 0);
        const maxTotal = (student.marks || []).length * maxPerSubject || 1;
        const percentage = (total / maxTotal) * 100;
        return Object.assign({}, student, { total, percentage });
    });
}

// Example usage:
const students = [
    { name: 'Aman', marks: [80, 90, 75] },
    { name: 'Aranav', marks: [60, 70, 65] },
    { name: 'Aaradhaya', marks: [95, 85, 100] }
];

const results = Percentage(students, 100);

results.forEach(r => {

    console.log(`${r.name} — Total: ${r.total}, Percentage: ${r.percentage.toFixed(2)}%`);

});


//3.Create a program to add 2 number

//create a function createArray by using the factory function that push() element onto array and return array

// Method 1
// Factory Function
function createArray() {
    const arr = [];

    return {
        push: function(element) {
            arr.push(element);
        },

        getArray: function() {
            return arr;
        }
    };
}

const myArray = createArray();

myArray.push(10);
myArray.push(20);
myArray.push(30);
myArray.push(40);
myArray.push(50);

console.log(myArray.getArray());

//Method 2
function createArray() {
    return {
        array: [],

        push: function(element) {
            this.array.push(element);
        }
    };
}

const myArray = createArray();

myArray.push(10);
myArray.push(20);
myArray.push(30);
myArray.push(40);
myArray.push(50);

console.log(myArray.array);


//New Practice problem on the Factory Function

function createBankAccount(accountHolder, mobile, email, initialBalance) {
  // 'balance' is a private variable thanks to Closure. 
  // It cannot be accessed directly from outside the function.
  let balance = initialBalance;

  return {
    // Public Properties
    accountHolder: accountHolder,
    mobile: mobile,
    email: email,

    // Methods
    deposit: function (amount) {
      if (amount > 0) {
        balance += amount;
        console.log(`Successfully deposited $${amount}.`);
      } else {
        console.log("Deposit amount must be positive.");
      }
    },

    withdraw: function (amount) {
      if (amount > balance) {
        console.log("Insufficient funds!");
      } else if (amount <= 0) {
        console.log("Withdrawal amount must be positive.");
      } else {
        balance -= amount;
        console.log(`Successfully withdrew $${amount}.`);
      }
    },

    checkBalance: function () {
      console.log(`Current Balance: $${balance}`);
      return balance;
    },

    checkBankProfile: function () {
      // Using 'this' to access the object's public properties
      console.log("--- Bank Profile ---");
      console.log(`Holder: ${this.accountHolder}`);
      console.log(`Mobile: ${this.mobile}`);
      console.log(`Email: ${this.email}`);
      console.log(`Balance: $${balance}`); // Accessing closure variable
      console.log("--------------------");
    }
  };
}

// --- Testing the Factory Function ---

const myAccount = createBankAccount("John Doe", "123-456-7890", "john@example.com", 1000);

myAccount.checkBankProfile();
myAccount.deposit(500);
myAccount.withdraw(200);
myAccount.checkBalance();

// Demonstrating Independent Methods (call/apply)
const externalProfileViewer = myAccount.checkBankProfile;

console.log("\nUsing .call() to execute method independently:");
// We 'call' the method and pass 'myAccount' as the 'this' context
externalProfileViewer.call(myAccount); 





let str='laksh';
console.log(Object()._proto_);
//I want to call and bind all properties by using the this for every object that we calling and binding.



let str = "laksh";

console.log("String Prototype:", str.__proto__);
console.log("Object Prototype:", str.__proto__.__proto__);
console.log("End of Prototype:", str.__proto__.__proto__.__proto__);


// Create Objects
const person1 = {
    name: "Sahil",
    age: 20
};

const person2 = {
    name: "Laksh",
    age: 22
};

// Add a custom method to Object.prototype
Object.prototype.showDetails = function () {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
};

person1.showDetails();
person2.showDetails();

// Function using 'this'
function greet(city, country) {
    console.log(
        `Hello, My name is ${this.name}. I am ${this.age} years old. I live in ${city}, ${country}.`
    );
}

greet.call(person1, "Vadodara", "India");

greet.apply(person2, ["Delhi", "India"]);

const boundFunction = greet.bind(person1, "Mumbai", "India");
boundFunction();


// Function Prototype
console.log(greet.__proto__ === Function.prototype); // true
console.log(Function.prototype);


// Object Prototype
console.log(person1.__proto__ === Object.prototype); // true
console.log(Object.prototype);

// Using 'this' inside an object
const student = {
    name: "Rahul",
    course: "JavaScript",

    display() {
        console.log(`Student: ${this.name}`);
        console.log(`Course : ${this.course}`);
    }
};

student.display();


// Prototype Chain of Object
console.log(person1.__proto__);
console.log(person1.__proto__.__proto__);


// Checking ownership
console.log(person1.hasOwnProperty("name"));        // true
console.log(person1.hasOwnProperty("showDetails")); // false


// Listing own properties
console.log(Object.keys(person1));



//Return by using the reverse and the bind function
const obj = {
    str: "laksh",

    reverse: function () {
        return this.str.split("").reverse().join("");
    }
};

/*
Make an object()._proto_ in which reverse =function() and call this by this

*/

// Using bind()
const reverseFn = obj.reverse.bind(obj);

console.log(reverseFn()); // hskal



Object.prototype.reverse = function () {
    return this.str.split("").reverse().join("");
};

const obj = {
    str: "laksh"
};

console.log(obj.__proto__.reverse.call(obj)); // hskal

//Simiarly i want to make String Prototype transform(*) i needed 
String.prototype.transform = function (symbol) {
    return this.split("").join(symbol);
};

let str = "laksh";

console.log(str.transform("*")); // l*a*k*s*h
console.log(str.transform("-")); // l-a-k-s-h



//Now some qs given for the practice 

Object().__proto__.sendDepositEmail = function (amount) {
  console.log(`To ${this.__accountHolderName} Laxman,
    This is to inform you that amount of Rs.${amount} is deposited`);
};
Object().__proto__.sendWithdrawEmail = function (amount) {
    console.log(`To ${this.__accountHolderName} Laxman,
    This is to inform you that amount of Rs.${amount} is withdraw`)
};
class Bank {
  // Private Properties and Methods
  #percentageInProfit = 1.5;
  #calculatePercentage() {
    console.log(
      `Your income will be calculated by ${this.#percentageInProfit} * ${this.balance}`
    );
  }
  // Private Properties and Methods

  static bankCode = 'CBIN0078';
  static getBankCode() {
    return `Bank Code: ${this.bankCode}`;
  }

  constructor(name, mobile, email, amount = 0) {
    this.__accountHolderName = name;
    this.mobile = mobile;
    this._email = email;
    this.balance = amount;
  }

  set email(emailvalue) {
    this._email = emailvalue;
  }

  get email() {
    return this._email;
  }

  deposit(amount) {
    this.balance += Number(amount);

    console.log(
      `Amount of Rs. ${amount} is Deposited by ${this.__accountHolderName}`
    );
  }
  checkBalance() {
    console.log(`Your balance is ${this.balance}`);
  }
  withdraw(amount) {
    if (amount !== undefined && amount !== 0) {
      if (this.balance <= 0 || this.balance < amount) {
        console.log('Insufficient Balance');
        // console.log(InsufficientFundEmail.call(this, amount));
      } else {
        this.balance -= amount;
        console.log(`Amount Withdrawn : Rs ${amount}`);
        console.log(this);

        let sendEmail = sendWithdrawEmail.bind(
          this,
          amount,
          this.__accountHolderName
        );
        console.log(sendEmail());
      }
    } else {
      console.log(`Please Enter amount to Withdraw(----AMOUNT-----)`);
    }
  }
  getPercentage() {
    console.log(`The Percetage is ${this.#percentageInProfit}`);
    this.#calculatePercentage();
  }
  checkBankProfile() {
    const { _accountHolderName, mobile, email, balance } = this;
    console.log(`Account Holder = ${_accountHolderName} `);
    console.log(`Mobile no. = ${mobile}`);
    console.log(`Email = ${email}`);
    console.log(`Account Balance = ${Number(balance)}`);
  }
}

function sendWithdrawEmail(amount, name) {
  return `To ${name},
    This is to inform you that amount of Rs.${amount} is withdrawn | Available Balance is ${this.balance}`;
}

function InsufficientFundEmail(amount) {
  return `To ${this.accountHolderName},
    You're trying to withdraw Balance then available Rs .${amount}`;
}

let obj1 = new Bank('Raj', '5959561000', 'raj45@gmail.com', 522000);

obj1.deposit(9000);
// Object().__proto__.sendDepositEmail.call(obj1, 9000);
obj1.withdraw(9000);

Object().__proto__.sendWithdrawEmail = function (amount) {
    console.log(`To ${this.__accountHolderName} Laxman,
    This is to inform you that amount of Rs.${amount-deposit} is withdraw`)
};

console.log(obj1);

//DOM
<html>
    <head>
        <style>
            <li></li>
        </style>
    </head>
</html>
