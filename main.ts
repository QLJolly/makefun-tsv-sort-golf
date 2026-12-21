import f from'fs'
let[n]=f.globSync`/input/*`,r=`${f.readFileSync(n)}`.split`
`,k=x=>x.split`	`[1].replace(/\d+/g,s=>s.padStart(99,0))
r.pop()
f.writeFileSync(`/output/${n.slice(7,-2)}out`,r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join`
`+`
`)