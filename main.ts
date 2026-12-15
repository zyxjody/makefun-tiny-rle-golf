F=require('fs');f=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+f.slice(0,-2)+'out',(F.readFileSync('/input/'+f)+'').replace(/^.*\r?\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))