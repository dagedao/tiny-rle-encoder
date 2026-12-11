const f=require('fs'),n=f.readdirSync('/input')[0],t=f.readFileSync('/input/'+n,'utf8'),b=t.slice(t.indexOf('\n')+1);
f.writeFileSync('/output/'+n.slice(0,-2)+'out',b.replace(/(.)\1*/g,(m,c)=>m.length+c))
