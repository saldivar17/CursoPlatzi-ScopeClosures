/*
const myGlobal = 0;

function myFunction(){
    const myNumber = 1;
    console.log(myGlobal);

    function parent () {
        const inner = 2;
        console.log(myNumber, myGlobal);

        function child(){
            console.log(inner, myNumber, myGlobal);
        }
        
        return child();
    }

    return parent();
}

myFunction();
*/

//============================================

const myGlobal = 0;

function myFunction(){
    const myNumber = 1;
    console.log(myGlobal);
    return function() {
        const inner = 2;
        console.log(myNumber, myGlobal);
        return function (){
            console.log(inner, myNumber, myGlobal);
        }
    }
}

const parent = myFunction();
const child = parent();
child();

// myFunction();
parent();
child()
