/** Problem 05 - ( PH Email Generator ) */


var student= {
    name: "jhankar",
    roll: 10232345,
    department: "cse"
};

//write your code here


//  By Using Template literal Interpolation

var email = (`${student.name}${student.roll}.${student.department}@ph.ac.bd`)

 console.log(email)