function sayName() {
    console.log(this.name);
}

const obj = {
    name: 'ChatGPT',
    sayName // reference to the sayName
}

Object.defineProperty(obj.sayName, 'name', {
    value: 'ikechukwu'
});

Object.defineProperty(obj.sayName, 'value', {
    get: function() {
        console.log(this); // [Function: ikechukwu]
        if(this !== obj.sayName){ 
            throw new TypeError('illegal invocation');
        }
        return 4;
    }
});

obj.sayName(); // logs "ChatGPT"
console.log(obj.sayName.name); // logs "ikechukwu"
console.log(obj.sayName.value) //4

desc = Object.getOwnPropertyDescriptor(obj.sayName, 'value');
console.log(desc.get.call(obj.sayName))

