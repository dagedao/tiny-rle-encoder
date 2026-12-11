a='/input/',x=require('fs'),i=x.readdirSync(a)[0]
x.writeFileSync('/output/'+i.slice(0,-2)+'out',(x.readFileSync(a+i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
