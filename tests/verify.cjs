const {JSDOM}=require('jsdom'),fs=require('fs')
let dom=new JSDOM(fs.readFileSync('public/index.html','utf8'),{url:'https://test.example',runScripts:'dangerously',beforeParse(w){w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.setTimeout=(f,d)=>{if(d<1000)f()}}})
let w=dom.window,D=w.document,txt=()=>D.body.firstElementChild.nextElementSibling.innerText
const click=t=>{let el=[...D.querySelectorAll(D.querySelector('dialog[open]')?'dialog button':'#root button')].find(e=>e.textContent.includes(t));if(!el)throw Error(t+' missing '+D.querySelector('#content')?.textContent.slice(0,260));el.click()}
let val=(n,v)=>D.querySelector((D.querySelector('dialog[open]')?'dialog ':'')+'[name="'+n+'"]').value=v
let run=s=>w.eval(s)
const assert=require('assert'),css=e=>w.getComputedStyle(e)
let pages=new Set(),count=0,fields=0
function validate(){
 for(let e of D.querySelectorAll('#root select,dialog[open] select')){
 fields++;assert(e.labels.length||e.getAttribute('aria-label'));assert.equal(css(e).paddingRight,'44px');assert.equal(css(e).appearance,'none')
 }
 for(let e of D.querySelectorAll('button'))assert(e.textContent.trim()||e.getAttribute('aria-label'),e.outerHTML)
 for(let e of D.querySelectorAll('[onclick],[onsubmit],[onchange]'))for(let a of e.attributes)if(a.name.startsWith('on'))new Function('event',a.value)
 if(D.querySelector('dialog[open]')){let x=D.querySelector('dialog>.bar');assert.equal(css(x).display,'grid');assert.equal(css(x).gridTemplateColumns,'minmax(0,1fr) 44px');assert(x.querySelector('[aria-label=Fechar]'));assert(x.querySelector('#dialogTitle'))}
 count++
}
for(let r=0;r<5;r++){
for(let p of ['public','publicBoard','home','find','board','catalog','terms','trl',...(r===1?['stats','queue']:[]),...([0,1,3].includes(r)?['create']:[])]){
run("r="+r+";nav('"+p+"')");validate();pages.add(p)
if(['board','catalog','publicBoard'].includes(p)){click(p==='catalog'?'Análise de materiais':'Reduzir o consumo');validate();D.querySelector('dialog button[aria-label=Fechar]').click()}
}
for(let d of run('items().map(d=>d.id)')){run("nav('detail',"+d+")");validate();pages.add('detail')}
for(let f of ['profiles','alerts','help']){run(f+'()');validate();run('modal.close()')}
}
run("r=0;nav('home')");click('Sua vez');assert.equal(D.querySelectorAll('#tasklist .row').length,2)
run("nav('catalog')");let filter=D.querySelector('.filters select');filter.value='Materiais';filter.dispatchEvent(new w.Event('change'));assert.equal(D.querySelectorAll('#results .row').length,2)
run("nav('trl')");D.querySelector('input[type=checkbox]').click();click('Calcular TRL');assert(D.querySelector('#answer').textContent.includes('TRL 1'))
console.log([...pages],count,fields)
