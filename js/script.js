// Creating an array of five hobbies
const hobbies = [
    "Reading",
    "Football",
    "Coding",
    "Traveling",
    "Swimming"
];

console.log(hobbies); //display the complete hobbies

console.log(hobbies[0]); // hobbies index 0

console.log(hobbies.length); // hobbies length

// Add a new hobby
hobbies.push("Photography");
console.log(hobbies);

//Remove the last hobby
hobbies.pop();
console.log(hobbies);

// printing numbers from 1 to 10
for(let i = 0; i <= 10; i++){
    console.log(i);
}

// Creating a multiplication table of 5
let num = 5;
for(let i=1; i <= 12; i++){
    let result = num * i;
    console.log(`${num} * ${i} = ${result}`);
}

//Print every hobby

for(const hobby of hobbies){
    console.log(hobby);
}

// Start counting from 5
let count = 5;

// Continue while is greater than or equal to 1
while (count >= 1) {
    console.log(count);
    count--; // Decease count by 1
}

console.log("Go!"); // Pring Go after the loop finishes

// Creating an array of numbers
const numbers = [10,20,30,40,50];

let total = 0; // Create a variable to store the total

// Loop through every number
for(const number of numbers){

    total += number; // Add the current number to total
}

console.log("Total:", total); // Display the final result