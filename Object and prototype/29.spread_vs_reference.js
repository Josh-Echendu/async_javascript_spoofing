
// reference
let f = { num: "12345" } // f is created → { num: "12345" } and stored in memory (let’s say address 0x1).
let d = f //d = f doesn’t make a new object — it just points d to the same memory (0x1).
console.log(d) // 12345
console.log(f) // 12345
f.num = '9876'

console.log(d) // d changes to 9876
console.log(f) // f changes to 9876 becos the variable d and f reference the same address in memmory 

//copy 
let a = { num: "12345" } // a is created → { num: "12345" } stored at memory 0x2.
let b = { ...a} //{ ...a } spreads all properties from a into a brand new object at memory 0x3. b points to 0x3.
console.log(a) // 12345
console.log(b) // 12345

// update variable 'a'
a.num = '9876'
console.log(a) // a changes to 9876
console.log(b) // b remains the same as 12345 bcos variable a and b are not referencing the same address in memory i.e they are referencing differnt memory