function createPetList() {
  let petList = []
  return function (pets) { 
    pets ? petList.push(pets) : console.log(petList);
  }
}

const myPet = createPetList();

myPet("Apple");
myPet("orange");
myPet();
