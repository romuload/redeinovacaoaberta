const fs=require('node:fs'),read=p=>fs.readFileSync('public/'+p,'utf8')
const frames=[]
for(let i=0;i<4;i++)frames.push(...JSON.parse(read('assets/frames-'+i+'.js').slice(15,-2)))
if(frames.length!==192)throw Error('Sequência incompleta')
const s=read('index.html'),a=s.indexOf('const cover='),b=s.indexOf(';\nrender()',a)
fs.writeFileSync('Rede-MG.html',s.slice(0,a)+'const cover="data:image/jpeg;base64,'+fs.readFileSync('public/assets/campus.jpg').toString('base64')+'",frames=['+frames.map(x=>JSON.stringify(x)).join(', ')+']'+s.slice(b))
