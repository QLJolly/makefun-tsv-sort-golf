import f from'fs'
let n=f.globSync('/input/*')[0],r=(''+f.readFileSync(n)).slice(0,-1).split(`
`),k=x=>x.split('	')[1].replace(/\d+/g,s=>s.padStart(99,0))
f.writeFileSync('/output/'+n.slice(7,-2)+'out',r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join(`
`)+`
`)