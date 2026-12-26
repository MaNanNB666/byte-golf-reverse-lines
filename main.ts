import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let f=R('/input')[0],s=F('/input/'+f,'utf8')
W('/output/'+f.replace(/\.[^.]*$/,'')+'.out',s?s.replace(/\r?\n$/,'').split(/\r?\n/).map(l=>[...l].reverse().join``).join`\n`+'\n':'')
