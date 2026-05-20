// program 1

function reverseString(str){
   return str.split("").reverse().join("");
}
console.log(reverseString("Hello"));


// program 3
let score = 75;

if (score >= 70 && score <= 100) {
    console.log("Excellent");
} else if (score >= 60 && score <= 69) {
    console.log("Very good");
} else if (score >= 50 && score <= 59) {
    console.log("Good");
} else if (score >= 40 && score <= 49) {
    console.log("Poor");
} else if (score >= 0 && score <= 39) {
    console.log("Very poor");
} else {
    console.log("Invalid score");
}