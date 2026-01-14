console.log( "question no 1 method1")
let age = prompt("enter your age");
if (age >= 18) {
  alert("you can drive ");
} else {
  alert("you cant drive");
} 
// console.log( "question no 1 method2")
// let age = prompt("enter your age");
// let output = age >= 18 ? "can drive" : "cant drive";
// console.log(output);
// alert(output);
console.log("question no 2")
// let repert = confirm("wanna enter your age age ? ")
//  if (repert) {
//     age= prompt("Enter your age")
//     age = Number(age)
//     if (age >= 18) {
//   alert("you can drive ");
// } else {
//   alert("you cant drive");
//  }
// }
console.log("for repeting it in loop use this")
let repert= (true)
while(repert){
    let age = prompt("enter you age ")
    age = Number(age)
     if (age >= 18) {
  alert("you can drive ");
} else {
  alert("you cant drive");
 }
  repert= confirm("wanna enter again ")

}
console.log("question no 3")
let negtive_age= age<=-1 ? "error":"no error"
console.log(negtive_age)