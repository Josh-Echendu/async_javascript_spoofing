const obj = {}

const getter = function() { return "hello" }

Object.defineProperty(obj, 'greet', {
    get: getter
})

console.log(obj.greet); // "hello"
console.log(getter.toString()); // function() { return "hello"; }

const getters = function() { return 5}
getter.toString = 'josh'

Object.defineProperty(navigator, 'deviceMemory', {
    get: getter
})