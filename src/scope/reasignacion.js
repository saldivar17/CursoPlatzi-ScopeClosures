
var firstName;  // Undefined
firstName = 'Alexander';
console.log(firstName);

var lastName = 'Marco'; // declarar y asignar
lastName = 'Ana';       // reasignar
console.log(lastName);

var secondName = "Marco";   // declarando y asignando
var secondName = "Ana";     // reasignando
console.log(secondName);

// LET
let fruit = "apple";    // declarando y asignando
fruit = "banana";       // reasignando
console.log(fruit);     // "banana"

let fruit = "orange";   // no se puede volver a declarar una misma variable.
console.log(fruit);     // error

const animal = "cat";   // declarar y asignar
animal = "dog";         // error, no se puede reasignar una CONST
console.log(animal);

const vehicles = [];
vehicles.push('cars');  // push es un metodo
console.log(vehicles);  // "['cars']"

vehicles.pop();         // pop es un metodo
console.log(vehicles);  // "[]"