function createWrapper(fn) {
    const value = function(...args){
        console.log("value received: ", args);
        return fn(...args);
    };
    return value;
}

function greet(name) {
    console.log("Hello", name);
}

const wrapped = createWrapper(greet);
wrapped("Jay");