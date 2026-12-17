let name="Md Golam Kibria"
console.log(name)

let age = 20;

if (age >= 18) {
    console.log("You are selected. You can give vote.");
} else {
    console.log("You cannot give vote.");
}


let x = 10;
let y = 15;
let z = 20;

if (x > y && x > z) {

    console.log("X is big:", x);
} else if (y > x && y > z) {

    console.log("Y is big:", y);
} else {
    console.log("Z is big:", z);
}



let a = 50;
let b = 40;
let c = 70;
let d = 60;
let e = 45;

if (a > b && a > c && a > d && a > e) {
    console.log("A is big:", a);
} else if (b > a && b > c && b > d && b > e) {
    console.log("B is big:", b);
} else if (c > a && c > b && c > d && c > e) {
    console.log("C is big:", c);
} else if (d > a && d > b && d > c && d > e) {
    console.log("D is big:", d);
} else {
    console.log("E is big:", e);
}


let number =10
if(number % 2 ===0)
{
    console.log('Even Number')
}else{
    console.log("Odd Number")
}



let marks=105

if(marks>=  80){
    console.log("Grade A+")
}else if(marks>=  70){
    console.log("Grade A-")
}else if(marks>=  60){
    console.log("Grade B")
}else if(marks>=  50){
    console.log("Grade C")
}else if(marks>=  33){
    console.log("Grade B")
}
else {
    console.log("Fail")
}

let letter = "d";

if (
    letter === "a" ||
    letter === "e" ||
    letter === "i" ||
    letter === "o" ||
    letter === "u"
) {
    console.log("Vowel");
} else {
    console.log("Consonant");
}

let value = true;

if (typeof value === "string") {
    console.log("This is a String");
} else if (typeof value === "number") {
    console.log("This is a Number");
} else if (typeof value === "boolean") {
    console.log("This is a Boolean");
} else {
    console.log("Unknown Data Type");
}