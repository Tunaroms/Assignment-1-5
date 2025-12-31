16.
var character='A';

if (character>='A' && character<='Z') {
    console.log('Uppercase')
} 
else if (character>='a' && character<='z') {
    console.log('Lowercase')
}
else {
    console.log('Neither Uppercase or Lowercase')
}


17.
var age=25;
var hasLicense='true'

if (age>=18 && hasLicense) {
    console.log('They can drive')
} else {console.log('They cannot drive');
}


18.
var totalAmount=1000;
var isMember='true';

if (isMember) {
    console.log(totalAmount-(totalAmount*0.20));
} else {
    console.log(totalAmount-(totalAmount*0.05));
}


19.
let number=15;
for (let y=1;y<=number;y++){
if (y%3===0){
    console.log(y);}
}


20.
var hour='14:00';

if (hour>='5:00' && hour<='11:00') {
    console.log('Good Morning')
} 
else if (hour>='12:00' && hour<='17:00') {
    console.log('Good Afternoon')
}
else if (hour>='18:00' && hour<='21:00') {
    console.log('Good Evening')
}
else {
    console.log('Good Night')
}