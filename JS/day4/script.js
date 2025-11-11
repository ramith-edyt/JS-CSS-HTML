const passwordBox = document.getElementById("Password");
const button = document.getElementById("btn");
const copyButton = document.getElementById("copy");

const generatePassword =()=>{
    const char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()_+}{|\/><=-`~[]";

    let password = "";
    const lenofpassword = 8;

    for(let i = 0;i < lenofpassword;i++){
        password += char.charAt(Math.floor(Math.random() * char.length))


    }
    passwordBox.value = password;

}

button.addEventListener("click",generatePassword);

copyButton.addEventListener("click",()=>{
    const passwordCopy = passwordBox.value.trim();
    if(!passwordCopy){
        alert("No password generated yet.Generate one dipshit");
    return;
    }
    navigator.clipboard.writeText(passwordCopy)
    .then(()=>{
        alert("Password copied succesfully!")
    });
});