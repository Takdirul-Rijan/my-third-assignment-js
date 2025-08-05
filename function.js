function hello() {
  console.log("I am a function");
}
// hello();

function moneybag() {
  var money = 4500;
  console.log("I have " + money + " taka");
}
// moneybag();

function additionMachine(input1, input2) {
  let sum = input1 + input2;
  console.log("The sum is: " + sum);
  return sum;
}
const result = additionMachine(10, 40);
console.log("The result is ", result);
