/*
function moneyBox(coins){
    let saveCoins = 0;
    saveCoins += coins;
    console.log(`Money Box: ${saveCoins}`);
}

moneyBox(5);
moneyBox(10);
*/

function moneyBox(){
    let saveCoins = 0;
    return function (coins){
        saveCoins += coins;
        console.log(`Money Box: ${saveCoins}`);
    }
}

const myMoneyBox = moneyBox();
myMoneyBox(5);
myMoneyBox(15);
myMoneyBox(10);


const myMoneyAlex = moneyBox();
myMoneyAlex(2);
myMoneyAlex(12);
myMoneyAlex(6);

