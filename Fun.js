const prompt = require('prompt-sync')();

userInput = Number(prompt("Enter a number: "));


if (userInput < 0){
    userInput = userInput*-1

}

let sum = 0;

while(userInput > 0){

    let digits = userInput % 10 ;
    
    sum = sum + digits ;
    
    userInput = Math.floor(userInput / 10);
 
}
let total = 0
while(sum > 0){

    let value = sum % 10 ;
    
    total = total + value;
    
    sum = Math.floor( sum / 10);
 
}

console.log(total);










	
	
	

