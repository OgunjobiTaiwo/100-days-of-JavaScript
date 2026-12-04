const userInput = [1,2,3,4,5,6];
for(let  index = 0 ; index < userInput.length ; index++){
    userInput[index] = userInput[index] * 2
    }
    
console.log(userInput[index]);




const prompt = require('prompt-sync')();
let number = [];
let count = 0;
let userInput = ""

while (userInput != "done"){
 
    
        userInput = prompt("Enter a number(done to stop): ")
        if (userInput == "done"){
            break
         } 
        number[count ] = Number(userInput);
   
        count++
}

 
for (let count = 0 ; count < number.length ; count++){
    number[count] = number[count] * 2
}
console.log(number);
         
  for(let index = 0 ; index < number.length - 1 ; index++){
                            
    for (let swap = 0 ; swap < number.length - 1 - index ; swap ++){
                                  
        if (number[swap] > number [swap + 1]){
            let temp = number[swap];
            number[swap] = number[swap+1]
            number[swap + 1] = temp ;
        }
    }

      
} 
 console.log("Ascending:" ,number) 
let sum = 0;

    if (number.length % 2 == 1) {
        let index = Math.floor(number.length  / 2);
        console.log("Median" , number[index]);
        }
    else{
        let index = Math.floor(number.length / 2);
        let total =  (number[index ] + number[index - 1]) / 2;
        console.log("Median " , total);
    
 }

 for (let count =  0 ; count < number.length; count++){
    sum = sum + number[count];
}


let mean = sum / number.length 
console.log("Mean" , mean);

let checker = 1;
let highest = 1;
let mode = [];

for(let index = 0 ; index < number.length -1 ; index++){
    if(number[index] == number[index + 1]){
        checker++;
    }
    else{
        checker = 1;
    }
    if(checker > highest){
        highest = checker;
        mode = [number[index]];
    }
    else if(checker == highest && checker > 1){
        mode[mode.length] = number[index];
    }
}
if(highest == 1){
    console.log("No mode");
}
else{
    console.log("Mode" , mode);
}
    








  

