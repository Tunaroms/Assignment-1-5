11.
var mark=85;
if (mark>=90 && mark<=100) {
    console.log('Grade A');
}
else if (mark>=80 && mark<=89) {
    console.log('Grade B');
}
else if (mark>=70 && mark<=79) {
    console.log('Grade C');
}
else if (mark>=60 && mark<=69) {
    console.log('Grade D');
}
else {console.log('Grade F');
    
}


12. 
var length=5
var width=10

let areOfRectangle= length*width
let perimeterOfRectangle= 2*(length+width)

console.log(areOfRectangle);
console.log(perimeterOfRectangle)


13.
var year=2024;

if ((year%4==0 && year%100!==0)||year%400===0) {
    console.log('It is a leap year')
} else {console.log('It is not a leap year')
}



14. 
var number=47;

if (number%3===0 && number%5===0) {
    console.log('The number is divisible by 3 and 5')
}
else if (number%3===0) {
    console.log('The number is divisible by 3 only')
}
else if (number%5===0) {
    console.log('The number is divisible by 5 only')
}
else {console.log('The number is not divisible by 3 or 5')    
}


15.
var subject1=78;
var subject2=85;
var subject3=92;

let average= (subject1+subject2+subject3)/3;

if (average>=90) {
    console.log('Excellent');
}
    else if (average>=75) {
        console.log('Good')
    }
    else if (average>=60) {
        console.log('Average')   
    }
 else {console.log('Needs Improvement')
}
