const person = {
  name: "Sakshamm",
  age: 20,
  occupation: "CSE Student"
};

function greet(p) {
  console.log(`Hello, my name is ${p.name}. I am ${p.age} years old and I work as a ${p.occupation}.`);
}

greet(person);
