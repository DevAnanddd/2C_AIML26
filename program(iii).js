console.log("start")
setTimeout(()=>{
    console.log("Inside setTimeout")
}, 2000);

setImmediate(()=>{
    console.log(" Immediate")
})

process.nextTick(()=>{
    console.log(" Next Tick")
})

console.log("EXIT")