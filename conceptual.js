// Problem 01:
// =============
// একটি নতুন সিনেমা হলের জন্য একটি সিট প্ল্যানার তৈরি করতে হবে এই সিনেমা হলে সিটগুলো এমনভাবে ডিজাইন করা হয়েছে যে, যদি সিট নাম্বার ৩ বা ৫ ধারা বিভাজ্য হয় এবং কোন ভাগশেষ না হয় তাহলে সেটা  'প্রিমিয়াম' সিট হিসেবে গন্য হবে। অর্থাৎ, সিট নং যদি ১ হয় তাহলে সেটা হবে নরমাল সিট, যদি সিট নাম্বার হয় ৩/৫ তাহলে সেটা হবে প্রিমিয়াম সিট

// Problem: আপনার কাজ হলো একটি প্রোগ্রাম তৈরি করা, যা মোট সিট সংখ্যা (totalRows) নেবে এবং প্রতিটি সিট জন্য এটি 'নরমাল সিট' (Normal Row) নাকি 'প্রিমিয়াম সিট' (Premium Row) তা প্রিন্ট করবে। Row 1 - Normal Row, Row 5 - Premium Row

// ADVANCED: যদি সিট নরমাল হয় তাহলে প্রাইজ হবে ৫০০ টাকা আর যদি প্রিমিয়াম সিট হয় তাহলে প্রাইজ হবে ৮০০ টাকা। আপনাকে ক্যালকুলেট করে বের করতে হবে এক শোতে মোট কত টাকা আয় হবে উদাঃ Total Income: 5000 Taka

// var totalRows = 50;
// var totalIncome = 0;
// var premiumIncome = 0;
// var normalIncome = 0;
// var totalPremiumSeats = 0;
// var totalNormalSeats = 0;

// for (let i = 1; i <= totalRows; i++) {
//   if (i % 3 === 0 || i % 5 === 0) {
//     let price = 800;
//     totalIncome += price;
//     premiumIncome += price;
//     totalPremiumSeats++;

//     console.log(
//       "Row " + i + " - Premimum Row " + "| Price: " + price + " Taka"
//     );
//   } else {
//     let price = 500;
//     totalIncome += price;
//     normalIncome += price;
//     totalNormalSeats++;
//     console.log("Row " + i + " - Normal Row " + " | Price: " + price + " Taka");
//   }
// }
// console.log("Total Premium Income is: " + premiumIncome + " Taka");
// console.log("Total Normal Income is: " + normalIncome + " Taka");
// console.log("Total Income " + totalIncome + " Taka");
// console.log("Total Premium Seats: " + totalPremiumSeats);
// console.log("Total Normal Seats: " + totalNormalSeats);

// Problem 02 : প্রোডাক্ট ট্যাগিং
// একটি অনলাইন স্টোরের জন্য আপনাকে একটি প্রোগ্রাম লিখতে হবে (productDescription) যেটা (স্ট্রিং) ইনপুট নেবে যা প্রোডাক্ট details দেখে স্বয়ংক্রিয়ভাবে কিছু ট্যাগ (Tag) অ্যাড করবে। যেমনঃ

// details

// যদি details এ "cotton" শব্দটি থাকে , তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Material: Cotton".

// যদি details এ "sale" শব্দটি থাকে , তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Category: Sale Item".

// যদি details এ "new arrival"  শব্দ থাকে, তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Status: New Arrival".

// যদি details এ "limited edition"  শব্দগুচ্ছ থাকে, তাহলে প্রোগ্রাম আউটপুটে দেখাবে "Availability: Limited".

// যদি কোনো শর্তই পূরণ না হয়, তাহলে একটি ডিফল্ট ট্যাগ "Tag: General"

// ADVANCED: কেস ইনসেনসিটিভ Handle করো।

const details = "This is a cotton shirt on sale and is a limited edition";

let foundTag = false;

if (details.toLowerCase().includes("cotton")) {
  console.log("Material: Cotton");
  foundTag = true;
}

if (details.toLowerCase().includes("sale")) {
  console.log("Category: Sale Item");
  foundTag = true;
}

if (details.toLowerCase().includes("new arrival")) {
  console.log("Status: New Arrival");
  foundTag = true;
}

if (details.toLowerCase().includes("limited edition")) {
  console.log("Availability: Limited");
  foundTag = true;
}

if (foundTag === false) {
  console.log("Tag: General");
}
