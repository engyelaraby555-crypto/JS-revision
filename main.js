
//مراجعه
for(let i =1; i= <= 100; i++){
  if (i % 3 === 0 && i % 5 === 0){
    console.log("FizzBuzz");
  }else if (i % 3 === 0){
    console.log("Fizz");
  }else if (i % 5 === 0){
    console.log("Buzz");
  }else {
    console.log(i);
  }
}

//switch
const dayNumber = 3;
switch (dayNumber){
  case 1:
    console.log("saturday");
    break;
  case 2:
    console.log("sunday");
    break;
  case 3:
    console.log("monday");
    break;
  case 4:
    console.log("tuesday");
    break;
  case 5:
    console.log("wednesday");
    break;
  case 6:
    console.log("thursday");
    break;
  case 7:
    console.log("friday");
    break;
  default;
  console.log("pleas enter the valid day number");              
}






    
