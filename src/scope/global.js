//variables
var a;          // Declarando
var b = 'b';    // Declaramos y  asignamos
b = 'bb';       // Reasignación
var a = "aa";   // Redeclaración
c = 'cc';       // Asignación - Por defecto este donde este pasara a ser una variable global

// Global Scope
var fruit = 'apple';
console.log(fruit)
 function bestFruit() {
    console.log(fruit);
 }

 bestFruit();
 
function countries () {
    country = 'Perú'  ;
    console.log(country);
 }

 countries();           // imprime : Perú
 console.log(country);  // imprime : Perú

