// [1, 2, 3, 4].some(n => n > 2) // true
// [1, 2, 3, 4].some(n => n > 5) // fasle

//In JavaScript, .some() checks if at least one element in the array passes the test function.
const a = [1, 2, 3, 4]
console.log(a.some(n => n> 2)) //true

const b = [1, 2, 3, 4]
console.log(a.some(e => e > 5)) // false

const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";

//Anything wrapped in slashes /.../ in JavaScript is a regular expression literal.
const data = { userAgentMatches: [/Windows NT/, /Macintosh/, /Linux/] };
const useragents = data.userAgentMatches

// .test(userAgent) = a RegExp method that checks if the regex matches the given string.
console.log(useragents.some(regex => regex.test(userAgent))) // true

const userAgent1 = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
const user = ["Windows NT", "Macintosh", "Linux"]
console.log(user.find(e => userAgent1.includes(e))) // Windows NT
console.log(user.some(e => userAgent1.includes(e))); // true





