const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const numberOfCharacters = 15;

const generatePasswordButton = document.querySelector("#generate-button")
const containerOne = document.querySelector("#container-one");
const containerTwo = document.querySelector("#container-two");


generatePasswordButton.addEventListener('click', function() {
    let firstPassword = generateRandomPassword();
    containerOne.textContent = firstPassword;

    let secondPassword = generateRandomPassword();
    containerTwo.textContent = secondPassword;
    
});


function selectRandomCharacter() {
    return characters[
        Math.floor(Math.random() * characters.length)
    ];
}


function generateRandomPassword() {
    let characterString = "";
    for (let i = 0; i < numberOfCharacters; i++){
        characterString += selectRandomCharacter();
    }
    return characterString;
}

