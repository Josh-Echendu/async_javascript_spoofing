// REGULAR expressions
//Anything wrapped in slashes /.../ in JavaScript is a regular expression literal.



const userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";

const regexList = [/Windows NT/, /Macintosh/, /Linux/];

let re_value = regexList.some(r => r.test(userAgent))
console.log(re_value) // true


const user = ["Windows NT", "Macintosh", "Linux"];
const match = user.find(e => userAgent.includes(e))
console.log(match) // Windows NT

const matches = regexList.find(r => r.test(userAgent))
console.log(matches) // /Windows NT/