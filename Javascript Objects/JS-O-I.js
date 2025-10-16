//I. Use the same array and demonstrate a sample code using the every() method on the array.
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

// Check if ALL team members are adults (18 or older)
console.log("\n--- Age Validation Checks ---");
let allAdults = people.every(person => person.age >= 18);
console.log(`Are all team members adults (18+)? ${allAdults}`);

// Check if ALL team members are exactly 24 years old
let all24YearsOld = people.every(person => person.age === 24);
console.log(`Are all team members exactly 24 years old? ${all24YearsOld}`);

// Check if ALL team members are under 30
let allUnder30 = people.every(person => person.age < 30);
console.log(`Are all team members under 30? ${allUnder30}`);
