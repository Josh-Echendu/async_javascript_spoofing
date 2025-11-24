
// “When someone calls this function, they must pass an object with these keys: a, b, c
function FakeMimeType({a, b, c}, name){
    this.a = a,
    this.b = b,
    this.c = c
    this.name = name

    // console.log(a, b, c, name) // [ 1, 2, 3 ] [ 7, 8, 9 ] [ 4, 5, 6 ] joshua
}


const obj = {a: [1, 2, 3], b: [7, 8, 9], c: [4, 5, 6]}
person = 'joshua'

const alpha = new FakeMimeType(obj, person)
console.log(alpha.a) //[ 1, 2, 3 ]
console.log(alpha.b) // [ 7, 8, 9 ]
console.log(alpha.c) // [ 4, 5, 6 ]
console.log(alpha.name) // joshua


//What it does : navigator is an object with lots of properties: platform, userAgent, userAgentData, webdriver, etc.
//The destructuring pulls specific properties out of that object(navigator) and assigns them to variables with the same names.

const { platform, userAgent, userAgentData, webdriver } = navigator;

console.log(platform);       // same as navigator.platform
console.log(userAgent);      // same as navigator.userAgent
console.log(userAgentData);  // same as navigator.userAgentData
console.log(webdriver);      // same as navigator.webdriver

// 2️⃣ Equivalent without destructuring

// Without destructuring, you’d write:
// const platform = navigator.platform;
// const userAgent = navigator.userAgent;
// const userAgentData = navigator.userAgentData;
// const webdriver = navigator.webdriver;
