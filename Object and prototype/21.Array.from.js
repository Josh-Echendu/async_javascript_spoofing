
let fake = {0: "Flash", 1: "PDF", length: 2};

// // Works (array-like)
console.log(fake[0]); //Flash
console.log(Array.from(fake)) //[ 'Flash', 'PDF' ]

console.log(Array.from(fake).map(e => e.toUpperCase()));// [ 'FLASH', 'PDF' ]
console.log(Array.from(fake).findIndex(e => e === 'PDF')) // 1