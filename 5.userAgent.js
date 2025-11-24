

// const OriginalWorker = window.Worker;

// window.Worker = function(scriptURL, options){
//     const code = `
//         self.navigator.__originalDeviceMemory__ = self.navigator.deviceMemory;
        
//         // Re-define spoofed memory inside the worker
//         const SPOOFED_MEMORY = ${SPOOFED_MEMORY}; 
//         (${patchGetterNative.toString()})
//         (${spoofedDeviceMemoryProperty.toString()})(self.navigator) // <-- Inject the function definition
//         (${advanceEvasion.toString()})(); //  <-- Inject the function definition + execute it
//     `;

//     // Blob: It’s a JavaScript object that stores raw data (like text, binary, or anything). syntax: new Blob(arrayOfParts, options)
//     // arrayOfParts → an array of strings, ArrayBuffers, or other blobs. Each part is concatenated in order.
//     // options → typically { type: 'application/javascript' } to tell the browser what kind of data it is. It tells the browser: “This blob contains JavaScript code.”
    
//     //So the blob now contains a single script: your patch + the original worker script.
//     const blob = new Blob([code + `\nimportScripts('${scriptURL}');`], { type: 'application/javascript' }); // importScripts is a worker-only function that loads external JS inside the worker.
    
//     //Converts your in-memory Blob into a temporary URL the browser can load.
//     return new OriginalWorker(URL.createObjectURL(blob), options);


//     //     Putting it all together

//     // blob now behaves like a mini JavaScript file in memory:

//     // // blob content looks like:
//     // self.navigator.__originalUserAgent__ = self.navigator.userAgent;
//     // Object.defineProperty(self.navigator, 'userAgent', { get: () => 'spoofedUA', configurable: false });
//     // importScripts('worker.js');  // original worker script


//     // Then you can pass it to a worker:

//     // return new OriginalWorker(URL.createObjectURL(blob), options);


//     // URL.createObjectURL(blob) → gives a temporary URL pointing to your in-memory script. The worker can run it as if it were a normal .js file.
//     // 
// };



const OriginalWorker = window.Worker;

window.Worker = function(scriptURL, options){
    const code = `
        self.navigator.__originalDeviceMemory__ = self.navigator.deviceMemory;
        ${patchGetterNative.toString()}
        const SPOOFED_MEMORY = ${SPOOFED_MEMORY}; 
        (${spoofedDeviceMemoryProperty.toString()})(self.navigator)
        (${advanceEvasion.toString()})();
    `;

    const blob = new Blob([code + `\nimportScripts('${scriptURL}');`], { 
        type: 'application/javascript' 
    });

    return new OriginalWorker(URL.createObjectURL(blob), options);
};



