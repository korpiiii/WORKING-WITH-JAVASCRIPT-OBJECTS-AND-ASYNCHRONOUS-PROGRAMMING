//F. Use the same array and demonstrate a sample code using the map() method on the array.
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

// Map to get only names
console.log("\n--- Extract Names Only ---");
let names = people.map(person => person.name);
console.log("Names:", names);
