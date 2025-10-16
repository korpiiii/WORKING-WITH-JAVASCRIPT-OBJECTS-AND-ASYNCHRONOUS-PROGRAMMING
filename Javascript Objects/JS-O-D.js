//D. Use the same array and demonstrate a sample code using the unshift() method on the array.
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

// push method (to add a new object)
console.log();
people.push({
  name: "Andrei",
  age: 25,
  city: "Dasmarinas",
  occupation: "System Engineer",
});

// unshift method (to add a new object in the beginning)
console.log();
people.unshift({
  name: "Harvy",
  age: 24,
  city: "Las Piñas",
  occupation: "Web Developer",
});

// prints output
console.log("Team");
people.forEach(function(person) {
  console.log(`Name: ${person.name}, Age: ${person.age}, City: ${person.city}, Job: ${person.occupation}`);
});
