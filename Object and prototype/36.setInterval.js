let count = 0;

const intervalId = setInterval(() => {
    console.log("Tick", count);
    count++;
    if(count >= 5) {
        clearInterval(intervalId); // stop after 5 ticks
    }
}, 1000);
// -------output------------
// Tick 0
// Tick 1
// Tick 2
// Tick 3
// Tick 4

