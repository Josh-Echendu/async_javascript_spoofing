let arr = [1, 2, 4];


let proxy = new Proxy(arr, {
    set(target, property, value){
        console.log(`1Pushing ${target} into array`);
        console.log(`2Pushing ${property} into array`);
        console.log(`3Pushing ${value} into array`);
        target[property] = value; //
        return true
    }
})


proxy.push(10)