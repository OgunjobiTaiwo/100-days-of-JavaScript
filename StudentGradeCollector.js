const prompt = require('prompt-sync')();

let studentNumber = Number(prompt("Enter number of students: "));
let quizNumber = Number(prompt("Enter number of quizzes: "));

let sum = 0; 
let second =[];

for(let position = 0 ; position < studentNumber ; position++){
    second[position] = [] ;
}


for(let count = 0 ; count < second.length ; count++){
    
    
console.log("-----------------" +"Student" + (count+ 1) + "--------------------")
    
    
    
    
        for(let counter = 0 ; counter < second[count].length ; counter++){
    
        let quizScore = Number(prompt("Score for Quiz : "));
        second[count][counter] = quizScore;
         }
     
     
        
        
        
       
} 


  for(let value = 0; value < second.length ; value++){
        let sum = 0; 
        let average = 0;
        for(let index = 0 ; index <second[value].length ; index++){
        
        sum = sum + second[value][index];
        average = sum / second[value].length;
        
        
        }
     console.log(average);   
   } 


