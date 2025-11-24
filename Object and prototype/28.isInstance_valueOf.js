let strObj = new String('hello')
typeof strObj // object
strObj.valueOf() // 'hello'
typeof strObj.valueOf() // string


let numObj = new Number(42);
typeof numObj // object
numObj.valueOf() // 42
typeof numObj.valueOf() // number


let boolObj = new Boolean(true)
typeof boolObj // object
boolObj.valueOf() // true
typeof boolObj.valueOf() // boolean



"hello" instanceof String // false cos "hello" is primitive

let hello = new String("hello") 
hello instanceof String // true cos hello object is an Object i.e String Object



123 instanceof Number // false cos 123 is a primitive

let num = new Number(123)
num instanceof Number //true cos num object is an object i.e Number Object


true instanceof Boolean // false cos true is a primitive

let bool = new Boolean(123)
bool instanceof Boolean //true cos bool object is an object i.e Boolean Object

