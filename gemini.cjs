const {chromium}=require('playwright');
const fs=require('fs');
(async()=>{
 const ctx=await chromium.launchPersistentContext(process.env.LOCALAPPDATA+'/TeamDesk/Gemini',{channel:'chrome',headless:false});
 try{
 const p=await ctx.newPage();
 await p.goto('https://gemini.google.com/app',{waitUntil:'domcontentloaded'});
 const box=p.getByRole('textbox').first();
 await box.waitFor({timeout:90000});
 if(new URL(p.url()).origin!=='https://gemini.google.com') throw Error('Login required');
 const replies=p.locator('model-response');
 const n=await replies.count();
 await box.fill(fs.readFileSync(process.argv[2],'utf8'));
 await box.press('Enter');
 await replies.nth(n).waitFor({timeout:90000});
 let last='',same=0;
 for(let i=0;i<90;i++){
  await p.waitForTimeout(1000);
  const s=(await replies.nth(n).innerText()).trim();
  same=s===last && s.length>60 ? same+1 : 0;
  last=s;
  if(same>=5 && !await p.getByRole('button',{name:/stop response|dừng phản hồi/i}).count()){
   fs.writeFileSync(process.argv[3],s,{flag:'wx'});return;
  }
 }
 throw Error('No stable response');
 }finally{await ctx.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
