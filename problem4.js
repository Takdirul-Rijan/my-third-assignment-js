/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
if (fileName.startsWith("#")) {
  console.log("Store");
} else if (fileName.endsWith(".pdf")) {
  console.log("Store");
} else if (fileName.endsWith(".docx")) {
  console.log("Store");
} else {
  console.log("Delete");
}

//////////////////////////////////////////////////////////////////////
// var fileName = "dfData.docx";
// //write your code here
// if (fileName[0] === "#") {
//   console.log("Store");
// } else if (fileName.slice(-4) === ".pdf") {
//   console.log("Store");
// } else if (fileName.slice(-5) === ".docx") {
//   console.log("Store");
// } else {
//   console.log("Delete");
// }
