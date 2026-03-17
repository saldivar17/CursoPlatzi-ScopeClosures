function fruits() {
    if(true){
        var fruit1 = 'apple';       // function scope
        let fruit2 = 'kiwi';        // block scope
        const fruit3 = 'banana';    // block scope
    }
    console.log(fruit1);    // imprime : apple
    console.log(fruit2);    // error
    console.log(fruit3);    // error
}

fruits();