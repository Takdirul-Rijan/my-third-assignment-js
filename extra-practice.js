// var months = 10;
// var startingSavings = 1000;
// var currentSavings = startingSavings;
// for (var month = 1; month <= months; month++) {
//   currentSavings = currentSavings * 1.02;
// }
// console.log(currentSavings.toFixed(2));

///////////////////////
// var years = 10;
// var startingPopulation = 1000000;
// var currentPopulation = startingPopulation;
// for (var year = 1; year <= years; year++) {
//   currentPopulation = currentPopulation * 1.03;
// }
// console.log(currentPopulation.toFixed(2));

// Problem 01:
=============
// একটি নতুন সিনেমা হলের জন্য একটি সিট প্ল্যানার তৈরি করতে হবে এই সিনেমা হলে সিটগুলো এমনভাবে ডিজাইন করা হয়েছে যে, যদি সিট নাম্বার ৩ বা ৫ ধারা বিভাজ্য হয় এবং কোন ভাগশেষ না হয় তাহলে সেটা  'প্রিমিয়াম' সিট হিসেবে গন্য হবে। অর্থাৎ, সিট নং যদি ১ হয় তাহলে সেটা হবে নরমাল সিট, যদি সিট নাম্বার হয় ৩/৫ তাহলে সেটা হবে প্রিমিয়াম সিট

// Problem: আপনার কাজ হলো একটি প্রোগ্রাম তৈরি করা, যা মোট সিট সংখ্যা (totalRows) নেবে এবং প্রতিটি সিট জন্য এটি 'নরমাল সিট' (Normal Row) নাকি 'প্রিমিয়াম সিট' (Premium Row) তা প্রিন্ট করবে। Row 1 - Normal Row, Row 4 - Premium Row

// ADVANCED: যদি সিট নরমাল হয় তাহলে প্রাইজ হবে ৫০০ টাকা আর যদি প্রিমিয়াম সিট হয় তাহলে প্রাইজ হবে ৮০০ টাকা। আপনাকে ক্যালকুলেট করে বের করতে হবে এক শোতে মোট কত টাকা আয় হবে উদাঃ Total Income: 5000 Taka

var totalRows = 30;
for(let i=1, i<=50; i++){
 console.log(i)
}