const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const [,, out, list, shard='0', n='1']=process.argv;fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage();p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});p.on('console',m=>console.log(m.text()));
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(async()=>{await document.fonts.load('80px Anton');setup()});
fs.writeFileSync(__dirname+'/ev.json',JSON.stringify(await p.evaluate(()=>({DUR,EV,L}))));let fr=list=='all'?[...Array(await p.evaluate(()=>Math.round(DUR*30))).keys()]:list.split(',').map(Number);const t0=Date.now();
for(const f of fr){if(f%+n!=+shard||fs.existsSync(out+'/f'+String(f).padStart(5,'0')+'.jpg'))continue;const d=await p.evaluate(t=>{render_at(t);return document.getElementById('c').toDataURL('image/jpeg',.93)},f/30);fs.writeFileSync(`${out}/f${String(f).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
console.log('selesai',(Date.now()-t0)/1000);await b.close()})();
