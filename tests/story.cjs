const {JSDOM}=require('jsdom'),fs=require('fs')
let dom=new JSDOM(fs.readFileSync('public/index.html','utf8'),{url:'https://test.example',runScripts:'dangerously',beforeParse(w){w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLDialogElement.prototype.close=function(){this.open=false};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.setTimeout=(f,d)=>{if(d<1000)f()}}})
let w=dom.window,D=w.document,txt=()=>D.body.firstElementChild.nextElementSibling.innerText
const click=t=>{let el=[...D.querySelectorAll(D.querySelector('dialog[open]')?'dialog button':'#root button')].find(e=>e.textContent.includes(t));if(!el)throw Error(t+' missing '+D.querySelector('#content')?.textContent.slice(0,260));el.click()}
let val=(n,v)=>D.querySelector((D.querySelector('dialog[open]')?'dialog ':'')+'[name="'+n+'"]').value=v
let run=s=>w.eval(s)
const check=require('assert')
check(D.querySelector('#campus'))
let pos=0
w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}})
w.Image=class {complete=true;naturalWidth=640}
w.requestAnimationFrame=f=>{f();return 0};w.cancelAnimationFrame=()=>{}
Object.defineProperty(D.querySelector('#flight'),'offsetHeight',{value:2600})
Object.defineProperty(D.querySelector('#campus'),'offsetHeight',{value:1000})
D.querySelector('#flight').getBoundingClientRect=()=>({top:-pos})
run('flight()')
for(let n of [0,24,40,96,150,191,125,60,12,0]){
pos=n*1600/191;w.dispatchEvent(new w.Event('scroll'))
check.equal(D.querySelector('progress').value,n)
check.deepEqual([...D.querySelectorAll('#story>div')].map((x,i)=>x.hidden?-1:i).filter(i=>i>=0),[n<35?0:n<88?1:n<142?2:3])
check.equal(D.querySelector("#movie").src.split(",")[1],run("frames["+n+"]"))
}
console.log('scroll passed')
click('Cadastrar desafio');check(D.querySelector('[name=title]'))
run("nav('home')")
click('Registrar desafio');val('title','Protótipo');val('desc','Amostras');click('Enviar demanda');click('Continuar como');val('reason','Teste');click('Enviar para aprovação');click('Continuar como');click('Aprovar e enviar');click('Continuar como');click('Posso atender');click('Continuar como');D.querySelectorAll('input[type=checkbox]').forEach(e=>e.click());click('Registrar aceite');click('Continuar como');D.querySelectorAll('input[type=checkbox]').forEach(e=>e.click());click('Registrar aceite');click('Continuar como');click('Registrar conversa');val('action','Teste');click('Salvar conversa');click('Responder check-in');click('Contrato assinado');click('Confirmar contrato');val('proof','arquivo.pdf');click('Registrar evidência');click('Continuar como');val('verification','OK');click('Confirmar resultado');click('Continuar como');click('Enviar avaliação');click('Continuar como');click('Enviar avaliação');console.log(run('JSON.stringify(current().reviews)'))
for(let i=0;i<5;i++){run('r='+i);for(let p of ['home','catalog','public','publicBoard','board','terms','trl','find','queue','stats'])run("nav('"+p+"')")}
console.log('ok')
const assert=require('node:assert')
run("r=0;nav('home')");click('Registrar desafio');val('title','Açaí');val('desc','X');click('Salvar rascunho');assert.equal(run('current().s'),0);click('Continuar edição');val('title','Açaí alterado');click('Enviar demanda');click('Editar desafio');val('desc','Sigilo');click('Salvar alterações');assert.equal(run('current().desc'),'Sigilo')
run("findAll('acai')");assert(D.querySelector('#results').textContent.includes('Açaí alterado'));run("findAll('zzz')");assert(D.querySelector('#results').textContent.includes('Nenhum resultado'));run("fault=true;nav('home')");click('Tentar novamente');click('Catálogo da rede');click('Análise de materiais');click('Registrar desafio');assert(!run('current()'))
run("r=1;nav('catalog')");click('Cadastrar oferta');val('title','Novo');val('desc','Pesquisa');val('org','Teste');val('source','Parceiro');click('Publicar');click('Novo');click('Editar');val('title','Atualizado');click('Salvar alterações');click('Atualizado');click('Desativar')
run("r=3;nav('board')");click('Publicar desafio');val('title','Projeto público');val('desc','teste');D.querySelector('dialog input[type=checkbox]').click();click('Publicar');run("r=4;nav('board')");click('Projeto público');click('Manifestar interesse');assert(run('db.calls[0].interest.includes(4)'))
run("r=0;nav('detail',127)");click('Pedir ajuste');val('adjust','revisar');click('Enviar à curadoria');click('Continuar como');val('reason','Ajustado');click('Salvar curadoria');assert.equal(run('current().s'),1);click('Enviar para aprovação');click('Continuar como');click('Aprovar e enviar');click('Continuar como');click('Não consigo atender');val('why','sem tempo');click('Encaminhar à curadoria');assert(run('db.items.find(x=>x.id===127).partner===4'));console.log('extra passed')