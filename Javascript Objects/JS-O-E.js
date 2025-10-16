//E. Use the same array and demonstrate a sample code using the filter() method on the array.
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

// Filter people who are 24 years old
console.log("\nTeam Members aged 24");
let age24 = people.filter(person => person.age === 24);
age24.forEach(person => {
  console.log(`${person.name} (${person.age}) - ${person.occupation}`);
});
