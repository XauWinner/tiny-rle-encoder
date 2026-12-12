f=require("fs"),i=f.globSync('/input/*')[0]
f.writeFileSync(i.replace(/in/g,'out'),(f.readFileSync(i)+'').replace(/\d+\n|(\w)\1*/g,(s,e)=>e?s.length+e:''))