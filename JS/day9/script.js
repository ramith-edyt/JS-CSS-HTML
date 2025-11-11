

function isPalindrome(str){

    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g,'');
    const reversedStr = cleanStr.split('').reverse().join('');
    return cleanStr === reversedStr;
}

function palindromChecker(){
    const inputText = document.getElementById("inputText");
    const result = document.getElementById("result");
    
    if(isPalindrome(inputText.value)){
        result.textContent = `${inputText.value} is a palindorme`;
    }else{
                result.textContent = `${inputText.value} is not a palindorme`;

    }

}


document.getElementById("checkButton").addEventListener("click",palindromChecker);