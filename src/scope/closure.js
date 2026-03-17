function greeting(){
    let userName = "Alexander";

    function displayUserName(){
        return `Hello ${userName}`;
    }
    return displayUserName();
}

const g = greeting()
console.log(g);

