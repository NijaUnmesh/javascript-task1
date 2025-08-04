//Determine if a given temperature is hot (above 30C) or not.
let t=32;
(t>30) ? console.log("Its hot"):console.log("Its cold");

//Compare two strings and print if they arer equal or not.
let str1="nija";
let str2="niya";
(str1===str2) ? console.log("equal"):console.log("Not equal"); 

//Check if the given number is both even and greater than 10.
let n=12;
(n%2==0 && n>10) ? console.log(n+" is both even and greater than 10"):console.log(n+" is not even and greater than 10");

//Check if a number is divisible by both 3 and 5
let m=15;
(m%3==0 && m%5==0) ? console.log(m+" is divisible by both 3 and 5"):console.log(m+" is not divisible by 3 and 5");

//print "Discount available" if you are a member or have a coupon
let isMember=false;
let hasCoupon=true;
(isMember || hasCoupon) ? console.log("Discount Available"):console.log("Discount not available");

//print "Free entry" if age<12 or age>60
let age=45;
(age<12 || age>60) ? console.log("Free entry"):console.log("no free entry")

