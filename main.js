// q1
const str = "123";
const num = Number(str) + 7;
console.log(num);


// q2
function checkFalsy(value) {
    if (value == false || value == 0 || value == "") {
        return "Invalid";
    }
}
console.log(checkFalsy(0));


// q3
for (let i = 1; i <= 10; i = i + 1) {
    if (i % 2 == 0) {
        continue;
    }
    console.log(i);
}


// q4
const numbersArray = [1, 2, 3, 4, 5];
const evenNumbers = numbersArray.filter(function(num) {
    return num % 2 == 0;
});
console.log(evenNumbers);


// q5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray);


// q6
function getDayOfWeek(dayNum) {
    switch (dayNum) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid day number";
    }
}
console.log(getDayOfWeek(2));


// q7
const stringsArray = ["a", "ab", "abc"];
const lengthsArray = stringsArray.map(function(str) {
    return str.length;
});
console.log(lengthsArray);


// q8
function checkDivisibility(num) {
    if (num % 3 == 0 && num % 5 == 0) {
        return "Divisible by both";
    } else {
        return "Not divisible by both";
    }
}
console.log(checkDivisibility(15));


// q9
const square = function(num) {
    return num * num;
};
console.log(square(5));


// q10
const person = { name: 'John', age: 25 };
function formatPerson(obj) {
    const name = obj.name;
    const age = obj.age;
    return name + " is " + age + " years old";
}
console.log(formatPerson(person));


// q11
function sumAll(n1, n2, n3, n4, n5) {
    return n1 + n2 + n3 + n4 + n5;
}
console.log(sumAll(1, 2, 3, 4, 5));


// q12
function delaySuccess() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve('Success');
        }, 3000);
    });
}


// q13
function findLargest(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}
console.log(findLargest([1, 3, 7, 2, 4]));


// q14
const sampleObj = { name: "John", age: 30 };
function getObjKeys(obj) {
    return Object.keys(obj);
}
console.log(getObjKeys(sampleObj));


// q15
function splitString(str) {
    return str.split(" ");
}
console.log(splitString("The quick brown fox"));

____________________________________________________________________________


// Part 2 Essay Questions
// // q1
// forEach is used to loop through every item in an array one by one and you cannot stop it early
// for of is a simple loop that can go through arrays or text and you can stop it anytime using break
// You use forEach for quick tasks on an array and for of when you need to stop the loop at a specific condition

// // q2
// Hoisting means JavaScript moves the variable and function declarations to the top before the code runs
// Temporal Dead Zone is the area in the code before the line where you create a let or const variable and if you try to use the variable there the code will crash with an error

// // q3
// Double equals compares only the values and converts the types automatically if they are different
// Triple equals compares both the values and the data types together so a number must equal a number and a string must equal a string

// // q4
// Try catch works by putting code that might fail inside the try block and if an error happens the code goes to the catch block so the program does not crash
// This is important in async operations because getting data from internet can fail if the server is down and try catch keeps the application running safely

// // q5
// Type conversion is when the programmer manually changes the type of a variable from one to another using code
// Type coercion is when JavaScript automatically changes the data type behind the scenes to make the operation work