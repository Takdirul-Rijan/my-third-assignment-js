/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
var currentSalary = startingSalary;
for (var year = 1; year <= experience; year++) {
  currentSalary = currentSalary * 1.05;
}
console.log(currentSalary.toFixed(2));
