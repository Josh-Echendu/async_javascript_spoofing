const person = {
  name: "Alice",
  hobbies: ["coding", "reading"]
};

// Make a deep copy
const clonedPerson = structuredClone(person);

// Change the clone
clonedPerson.name = "Bob";
clonedPerson.hobbies.push("gaming");

console.log(person.name); // "Alice" (original is safe)
console.log(person.hobbies); // ["coding", "reading"] (original is safe)
console.log(clonedPerson.name); // "Bob" (clone is changed)
console.log(clonedPerson.hobbies); // ["coding", "reading", "gaming"] (clone is changed)
