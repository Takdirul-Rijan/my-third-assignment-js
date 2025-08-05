/** Problem 05 - ( PH Email Generator )  */
// var student = { name: "jhankar", roll: 1014, department: "cse" };
// var email =
//   student.name + student.roll + "." + student.department + "@ph.ac.bd";
// console.log(email);

var employee = {
  firstName: "John",
  lastName: "Donahue",
  employeeId: 101,
  departmentCode: "HR",
};
var username =
  employee.lastName.slice(0, 3).toLowerCase() +
  employee.employeeId +
  "@" +
  "AlphaCorp".toLowerCase() +
  ".com";

if (employee.lastName.length < 3) {
  var lastThreeCh = employee.lastName;
} else {
  lastThreeCh = employee.lastName.slice(-3);
}
var tempPassword = lastThreeCh + "1#" + employee.departmentCode;
console.log("username:", username);
console.log("Temp Pass:", tempPassword);
