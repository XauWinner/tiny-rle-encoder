f=require("fs")
f.writeFileSync((i=f.globSync('/input/*')[0]).replace(/in/g,'out'),(f.readFileSync(i)+'').replace(/\d+\n|(\w)\1*/g,(s,e)=>e?s.length+e:''))