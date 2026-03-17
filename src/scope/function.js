function greeting() {
    let userName = 'Alexander';
    console.log(userName);

    if(userName === 'Alexander'){
        console.log(`Hello ${userName} !!`);
    }
}

greeting();             // Imprime : Alexander
                        // Imprime : Hello Alexander !!
console.log(userName);  // Error