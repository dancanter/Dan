const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:600,height:1000}});
await p.goto('file://'+process.cwd()+'/spring.html',{waitUntil:'networkidle'});await p.waitForTimeout(1500);
await p.addStyleTag({content:'header{position:static!important}header nav{display:none!important}#clr,.rowbtn{display:none!important}details{display:none!important}'});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const h=await p.evaluate(()=>document.documentElement.scrollHeight);
await p.pdf({path:'Jan-to-March-plan.pdf',width:'600px',height:(h+40)+'px',printBackground:true,margin:{top:'0',bottom:'0',left:'0',right:'0'}});
console.log('height',h);await b.close();})();
