//H. Use the same array and demonstrate a sample code using the some() method on the array.
let people = [
  {
    name: "Austin",
    age: 24,
    city: "Bacoor",
    occupation: "Data Analyst"
  },
  {
    name: "Brylle",
    age: 24,
    city: "Imus",
    occupation: "Software Developer"
  },
  {
    name: "Miguel",
    age: 24,
    city: "Imus",
    occupation: "Software Engineer"
  },
  {
    name: "Julian",
    age: 24,
    city: "Imus",
    occupation: "System Support Analyst"
  },
  {
    name: "Christian",
    age: 23,
    city: "Muntinlupa",
    occupation: "Quality Assurance Officer"
  }
];

// Check if there's anyone over 25 years old
console.log("\n--- Age Checks ---");
let hasOver25 = people.some(person => person.age > 25);
console.log(`Is there anyone over 25 years old? ${hasOver25}`);

// Check if there's anyone under 24
let hasUnder24 = people.some(person => person.age < 24);
console.log(`Is there anyone under 24 years old? ${hasUnder24}`);

// Check if there's anyone exactly 23 years old
let has23YearOld = people.some(person => person.age === 23);
console.log(`Is there anyone exactly 23 years old? ${has23YearOld}`);
