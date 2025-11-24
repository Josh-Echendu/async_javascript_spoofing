fetch("https://code.jquery.com/jquery-3.6.0.min.js")
    .then((resp) => {// resp = response object
        console.log("response is a Response object: ", resp);
        console.log("response.status:", resp.status); //200
        console.log("response.statusText:", resp.statusText); //OK
        console.log("response.url:", resp.url); //https://code.jquery.com/jquery-3.6.0.min.js
        // console.log("response.blob:", resp.blob()); //Promise { <pending> }
        return response.text(); // returns a promise that resolves with the body as a string
    })

    // original code is the resolved value of the promise returned by response.text()
    .then((originalCode) => { // its not the response object anymore, its the body of the response as a string
        console.log("originalCode is a STRING:", typeof originalCode);
        console.log("First 100 chars of code:: ", originalCode.slice(0, 100));
    })
