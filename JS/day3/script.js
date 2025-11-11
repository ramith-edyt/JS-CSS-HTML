const generateBtn = document.getElementById("number-generator");
const numberElement = document.getElementById("numberr");

generateBtn.addEventListener("click",()=>{
    const randomNumber = Math.floor(Math.random() * 100)+1;
    numberElement.textContent = randomNumber;
});