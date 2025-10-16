//G. Use the same array and demonstrate a sample code using the reduce() method on the array.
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

// Group by occupation category
console.log("\n--- Group by Occupation Category ---");
let occupationGroups = people.reduce((groups, person) => {
  let category;
  if (person.occupation.includes("Software") || person.occupation.includes("Developer")) {
    category = "Software Development";
  } else if (person.occupation.includes("Analyst")) {
    category = "Analysis";
  } else {
    category = "Quality Assurance";
  }

  if (!groups[category]) {
    groups[category] = [];
  }
  groups[category].push({
    name: person.name,
    specificRole: person.occupation
  });
  return groups;
}, {});
