const obj = { name: "Joshua" };

let proxy = new Proxy(obj, {
    get(target, property) {
        console.log("target === obj?: ", target === obj); //true
        console.log("property being accessed:", property) //name
        return target[property]; // Joshua
    }
})

proxy.name


let obj1 = { name: "Joshua", age: '25'};

let proxy1 = new Proxy(obj1, {
    get(target, property){
        console.log("target === obj?: ", target === obj1); //true
        console.log("property being accessed:", property) // age
        return target[property] //25
    }
})

proxy1.age


// obj → the object you pass to Proxy()

// target → the same object, automatically provided to the trap by JS

// property → the key being accessed