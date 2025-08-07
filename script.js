// iterastion for the loop

for (let i = 0; i <= 10; i++) {
  console.log(`do workout until ${i} times `);
}

// loop with objects

const jonas = {
  firstName: 'Jonas',
  lastName: 'Schmedtmann',
  age: 30,
  job: 'teacher',
  friends: ['Michael', 'Peter', 'Steven'],
};

const praveen = [];

for (let i = 0; i < jonas.length; i++) {
  console.log(jonas[i]);

  praveen.push(typeof jonas[i]);
}

console.log(praveen);

// continue and break statements

for (let i = 0; i <= 10; i++) {
  for (let i = 0; i < jonas.length; i++) {
    if (typeof jonas[i] !== 'string') continue; // skip non-string types
    console.log(jonas[i]);
  }
}

// bresk statement
for (let i = 0; i <= 10; i++) {
  for (let i = 0; i < jonas.length; i++) {
    if (typeof jonas[i] === 'number') break; // stop the loop if a number is found
    console.log(jonas[i]);
  }
}

// reverse the loop
for (let i = jonas.length - 1; i >= 0; i--) {
  console.log(i, jonas[i]);
}

// loop inside a loop

for (let excise = 1; excise <= 4; excise++) {
  console.log(`--------- starting excise${excise}`);

  for (let rep = 1; rep <= 5; rep++) {
    console.log(`rep no ${rep}`);
  }
}

// while loop
let rep = 1;
while (rep <= 5) {
  console.log(`WHILE lift  the weights ${rep}`);
  rep++;
}

//bug
console.log(Boolean(null));
console.log(Boolean(NaN));
