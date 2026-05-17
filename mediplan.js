/** Problem -03 ( Medicine Planner ) */

// var lastDay = 30;

/* for(var day = 1; day <= lastDay; day++){
    if(day % 3 === 0){
        console.log(day + ' - medicine')
    }
    else{
        console.log(day + ' - rest')
    }
} */


var lastDay = 3;
var day = 1;
while(day <= lastDay){
    if(day % 3 === 0){
        console.log(day + ' medicine')
        day++;
        }
    else{
        console.log(day + ' rest')
        day++;
    }   
}