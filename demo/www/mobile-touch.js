// MechLens Mobile Touchscreen & Android Native Bridge Module
(()=>{
 const el=id=>document.getElementById(id);
 const isNativeAndroid=()=>!!(window.MechLensAndroid||window.Capacitor?.isNativePlatform?.());
 const isMobileUA=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'');
 const shouldUseMobileUI=()=>!!(
  window.__FORCE_MOBILE_UI||
  isNativeAndroid()||
  window.innerWidth<=860||
  (window.matchMedia('(pointer: coarse)').matches&&window.innerWidth<=1040)
 );

 // 1. Toast notification bar for Export / Share / Android actions
 const toast=document.createElement('div');
 toast.id='mlToast';
 toast.setAttribute('role','status');
 document.body.append(toast);
 let toastTimer=0;
 function hideToast(){
  if(toastTimer){clearTimeout(toastTimer);toastTimer=0}
  toast.classList.remove('show');
  toast.replaceChildren();
 }
 function showToast(message,actions=[],autoHideMs=9000){
  hideToast();
  const openDlgs=[...document.querySelectorAll('dialog[open]')];
  const host=openDlgs.at(-1)||document.body;
  if(toast.parentNode!==host)host.append(toast);
  const msg=document.createElement('span');
  msg.className='mlToastMsg';
  msg.textContent=message;
  toast.append(msg);
  for(const act of actions){
   const b=document.createElement('button');
   b.type='button';
   b.className='mlToastBtn'+(act.alt?' alt':'');
   b.textContent=act.label;
   b.onclick=()=>{if(!act.keep)hideToast();act.run?.()};
   toast.append(b);
  }
  const x=document.createElement('button');
  x.type='button';x.className='close';x.textContent='✕';x.setAttribute('aria-label','Đóng thông báo');
  x.onclick=hideToast;
  toast.append(x);
  toast.classList.add('show');
  if(autoHideMs>0)toastTimer=setTimeout(hideToast,autoHideMs);
 }

 // 2. Prefer ZIP / Multi-file picker on Android where webkitdirectory is unsupported
 window.__mechLensPreferZipBatch=()=>isNativeAndroid()||isMobileUA();

 // 3. Floating Stage Zoom + Fit + Quick Undo Pill
 const stage=el('stage');
 const floatZoom=document.createElement('div');
 floatZoom.id='mlFloatZoom';
 floatZoom.innerHTML=`
  <button type="button" id="mlZOut" aria-label="Thu nhỏ">−</button>
  <button type="button" id="mlZFit" class="mlZoomPct" title="Bấm để vừa toàn trang">100%</button>
  <button type="button" id="mlZIn" aria-label="Phóng to">+</button>
  <span class="mlSep"></span>
  <button type="button" id="mlZUndo" aria-label="Hoàn tác nhanh" disabled>↶</button>
 `;
 stage?.append(floatZoom);
 el('mlZOut')?.addEventListener('click',()=>el('minus')?.click());
 el('mlZIn')?.addEventListener('click',()=>el('plus')?.click());
 el('mlZFit')?.addEventListener('click',()=>el('reset')?.click());
 el('mlZUndo')?.addEventListener('click',()=>{
  const is3D=el('three')&&!el('three').hidden;
  const target=is3D?el('undo3'):el('quickUndo');
  if(target&&!target.disabled)target.click();
 });

 function syncFloatControls(){
  const pct=el('percent')?.textContent?.trim()||'⊡';
  const is3D=el('three')&&!el('three').hidden;
  const fitBtn=el('mlZFit');
  if(fitBtn)fitBtn.textContent=is3D?'⊡ 3D':(pct||'100%');
  const uBtn=el('mlZUndo');
  if(uBtn){
   const src=is3D?el('undo3'):el('quickUndo');
   uBtn.disabled=!src||src.disabled;
  }
 }
 if(el('percent'))new MutationObserver(syncFloatControls).observe(el('percent'),{childList:true,characterData:true,subtree:true});
 if(el('quickUndo'))new MutationObserver(syncFloatControls).observe(el('quickUndo'),{attributes:true,attributeFilter:['disabled']});
 if(el('undo3'))new MutationObserver(syncFloatControls).observe(el('undo3'),{attributes:true,attributeFilter:['disabled']});
 if(el('three'))new MutationObserver(syncFloatControls).observe(el('three'),{attributes:true,attributeFilter:['hidden']});

 // 4. Auto-fade #hint on mobile + rewrite mouse/keyboard wording to touch gestures
 const hintEl=el('hint');
 let hintTimer=0,rewritingHint=false;
 function adaptTouchText(s){
  return s
   .replace(/Cuộn để zoom/g,'Chụm 2 ngón để zoom')
   .replace(/Chuột phải:\s*menu tính năng phụ/g,'Nhấn giữ: mở menu')
   .replace(/Chuột phải\s*\/\s*Ctrl\+Z/g,'Nhấn giữ / ↶')
   .replace(/hoặc chuột phải/g,'hoặc nhấn giữ')
   .replace(/Đưa chuột/g,'Chạm & rê')
   .replace(/Ctrl\+Z hoàn tác/g,'Chạm 2 ngón hoàn tác');
 }
 function pulseHint(){
  if(!hintEl||rewritingHint)return;
  if(document.body.classList.contains('ml-mobile')){
   const cur=hintEl.textContent||'';
   const next=adaptTouchText(cur);
   if(next!==cur){rewritingHint=true;hintEl.textContent=next;rewritingHint=false}
  }
  hintEl.classList.remove('ml-fade');
  if(hintTimer)clearTimeout(hintTimer);
  if(document.body.classList.contains('ml-mobile')){
   hintTimer=setTimeout(()=>hintEl.classList.add('ml-fade'),4500);
  }
 }
 if(hintEl)new MutationObserver(pulseHint).observe(hintEl,{childList:true,characterData:true,subtree:true});

 // Add quick access to Hỏi nhanh & Thực hành inside Trợ lý tab on mobile
 const handbook=el('handbook');
 if(handbook){
  const quickRow=document.createElement('div');
  quickRow.className='row';
  quickRow.style.marginBottom='10px';
  const bHelp=document.createElement('button');
  bHelp.type='button';bHelp.textContent='💡 Hỏi nhanh chủ đề';
  bHelp.onclick=()=>{closeSheet();el('quickHelp')?.click()};
  const bPrac=document.createElement('button');
  bPrac.type='button';bPrac.textContent='🎯 Bài thực hành';
  bPrac.onclick=()=>{closeSheet();el('practice')?.click()};
  quickRow.append(bHelp,bPrac);
  handbook.prepend(quickRow);
 }

 // 5. Slide-Up Bottom Sheet (aside) + Fixed Bottom Navigation Bar
 const aside=document.querySelector('aside');
 const backdrop=document.createElement('div');
 backdrop.id='mlSheetBackdrop';
 document.body.append(backdrop);

 const sheetHeader=document.createElement('div');
 sheetHeader.id='mlSheetHeader';
 sheetHeader.innerHTML='<div class="mlGrab"></div><button type="button" id="mlSheetClose">Thu gọn ✕</button>';
 aside?.prepend(sheetHeader);

 const bottomNav=document.createElement('nav');
 bottomNav.id='mlBottomNav';
 bottomNav.setAttribute('aria-label','Điều hướng nhanh trên điện thoại');
 bottomNav.innerHTML=`
  <button type="button" data-ml-nav="canvas" class="active"><span class="mlNavIcon">📐</span><span>Bàn vẽ</span></button>
  <button type="button" data-ml-nav="hub"><span class="mlNavIcon">📋</span><span>Bảng kê</span><span class="mlBadge" id="mlBomBadge" hidden>0</span></button>
  <button type="button" data-ml-nav="obj"><span class="mlNavIcon">🔍</span><span>Chi tiết</span></button>
  <button type="button" data-ml-nav="doc"><span class="mlNavIcon">❓</span><span>Trợ lý</span></button>
 `;
 document.body.append(bottomNav);

 let activeNav='canvas';
 function setBottomNavActive(id){
  activeNav=id;
  for(const b of bottomNav.querySelectorAll('button[data-ml-nav]')){
   b.classList.toggle('active',b.dataset.mlNav===id);
  }
 }
 function closeSheet(){
  if(!aside)return false;
  const wasOpen=aside.classList.contains('ml-sheet-open');
  aside.classList.remove('ml-sheet-open','ml-expanded');
  backdrop.classList.remove('open');
  setBottomNavActive('canvas');
  return wasOpen;
 }
 function openSheet(which){
  if(!aside)return;
  if(aside.hidden)aside.hidden=false;
  if(which==='hub')el('hubTab')?.click();
  else if(which==='obj')el('objTab')?.click();
  else if(which==='doc')el('docTab')?.click();
  aside.classList.add('ml-sheet-open');
  backdrop.classList.add('open');
  setBottomNavActive(which);
 }
 bottomNav.addEventListener('click',e=>{
  const b=e.target.closest('button[data-ml-nav]');
  if(!b)return;
  const target=b.dataset.mlNav;
  if(target==='canvas'){closeSheet();return}
  if(aside?.classList.contains('ml-sheet-open')&&activeNav===target){closeSheet();return}
  openSheet(target);
 });
 backdrop.addEventListener('click',closeSheet);
 el('mlSheetClose')?.addEventListener('click',closeSheet);

 // Drag gesture on Bottom Sheet grab handle
 let dragY0=null;
 sheetHeader.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  dragY0=e.clientY;
  sheetHeader.setPointerCapture?.(e.pointerId);
 });
 sheetHeader.addEventListener('pointerup',e=>{
  if(dragY0===null)return;
  const dy=e.clientY-dragY0;
  dragY0=null;
  if(dy<-36)aside?.classList.add('ml-expanded');
  else if(dy>95)closeSheet();
  else if(dy>38){
   if(aside?.classList.contains('ml-expanded'))aside.classList.remove('ml-expanded');
   else closeSheet();
  }
 });
 sheetHeader.addEventListener('pointercancel',()=>{dragY0=null});

 // Auto-collapse Bottom Sheet when user locates/zooms to an item on the drawing
 aside?.addEventListener('click',e=>{
  if(!document.body.classList.contains('ml-mobile'))return;
  const btn=e.target.closest('button');
  if(!btn)return;
  const txt=(btn.textContent||'').trim();
  if(
   btn.id==='focus2'||
   txt==='Phóng tới vị trí'||
   txt==='Định vị'||
   txt==='Xem riêng'||
   btn.closest('#list')||
   (btn.dataset.idx!=null&&btn.closest('#hubRows'))
  ){
   setTimeout(closeSheet,60);
  }
 });

 // Sync BOM count badge on Bottom Nav
 const summaryHub=el('summaryHub');
 function syncBomBadge(){
  const badge=el('mlBomBadge');
  if(!badge||!summaryHub)return;
  const m=(summaryHub.textContent||'').match(/^(\d+)\s+dòng bảng kê/);
  if(m&&+m[1]>0){badge.textContent=m[1];badge.hidden=false}
  else badge.hidden=true;
 }
 if(summaryHub)new MutationObserver(syncBomBadge).observe(summaryHub,{childList:true,characterData:true,subtree:true});

 // When searchDrawing ("Tìm trong bản vẽ") is tapped on mobile, open the Bottom Sheet!
 el('searchDrawing')?.addEventListener('click',()=>{
  if(document.body.classList.contains('ml-mobile')){
   openSheet('hub');
   setTimeout(()=>el('lookup')?.focus(),80);
  }
 });
 el('legend')?.addEventListener('click',e=>{
  if(document.body.classList.contains('ml-mobile')&&e.target.closest('#openLayers')){
   openSheet('hub');
  }
 });

 // 6. Mobile Tabs & Filter Drawer inside #kit (Soạn bộ · PDF)
 const kit=el('kit');
 if(kit){
  kit.dataset.mlTab='side';
  const kitTabs=document.createElement('div');
  kitTabs.id='mlKitTabs';
  kitTabs.innerHTML=`
   <button type="button" data-ktab="side" class="active">1. Nguồn & Module</button>
   <button type="button" data-ktab="work" id="mlKitWorkBtn">2. Phiếu cây & PDF</button>
  `;
  kit.querySelector('.bar')?.after(kitTabs);
  const setKitTab=t=>{
   kit.dataset.mlTab=t;
   for(const b of kitTabs.querySelectorAll('button'))b.classList.toggle('active',b.dataset.ktab===t);
  };
  kitTabs.addEventListener('click',e=>{
   const b=e.target.closest('button[data-ktab]');
   if(b)setKitTab(b.dataset.ktab);
  });

  // Collapsible filter row on mobile
  const queryInput=el('kQuery');
  const filterRow=queryInput?.closest('.tools');
  const actionRow=el('kPdf')?.closest('.tools');
  if(filterRow&&actionRow){
   filterRow.classList.add('ml-filter-row','ml-collapsed');
   const ftBtn=document.createElement('button');
   ftBtn.type='button';ftBtn.id='mlFilterToggle';ftBtn.textContent='🔎 Bộ lọc ▾';
   ftBtn.onclick=()=>{
    const collapsed=filterRow.classList.toggle('ml-collapsed');
    ftBtn.textContent=collapsed?'🔎 Bộ lọc ▾':'🔎 Ẩn lọc ▴';
   };
   actionRow.append(ftBtn);
  }

  // Update card count on Tab 2 and auto-switch to Tab 2 when cards appear after scan
  const kList=el('kList');
  let lastCardCount=0;
  if(kList){
   new MutationObserver(()=>{
    const cnt=kList.querySelectorAll('.card').length;
    const wb=el('mlKitWorkBtn');
    if(wb)wb.textContent=cnt>0?`2. Phiếu cây (${cnt})`:'2. Phiếu cây & PDF';
    if(cnt>0&&lastCardCount===0&&document.body.classList.contains('ml-mobile')){
     setKitTab('work');
    }
    lastCardCount=cnt;
   }).observe(kList,{childList:true});
  }
 }

 // 7. Mobile 3-Tab Switcher inside #linkBoard (Bản lắp ↔ Cây)
 const linkBoard=el('linkBoard');
 if(linkBoard){
  linkBoard.dataset.mlLtab='focus';
  const linkTabs=document.createElement('div');
  linkTabs.id='mlLinkTabs';
  linkTabs.innerHTML=`
   <button type="button" data-ltab="focus" class="active">Chi tiết & Lỗ</button>
   <button type="button" data-ltab="map">Sơ đồ lắp</button>
   <button type="button" data-ltab="codes" id="mlCodesTabBtn">Mã cây</button>
  `;
  linkBoard.querySelector('.bar')?.after(linkTabs);
  const setLinkTab=t=>{
   linkBoard.dataset.mlLtab=t;
   for(const b of linkTabs.querySelectorAll('button'))b.classList.toggle('active',b.dataset.ltab===t);
  };
  linkTabs.addEventListener('click',e=>{
   const b=e.target.closest('button[data-ltab]');
   if(b)setLinkTab(b.dataset.ltab);
  });
  el('kCodes')?.addEventListener('click',e=>{
   if(document.body.classList.contains('ml-mobile')&&e.target.closest('.codesRow')){
    setLinkTab('focus');
   }
  });
  el('kMaps')?.addEventListener('click',e=>{
   // If user taps a bar slot on the assembly map (not an edit button), allow quick jump to detail
   if(document.body.classList.contains('ml-mobile')&&e.target.closest('svg')&&!linkBoard.querySelector('.editOn')){
    // Keep on map so they see selection, badge updates cleanly
   }
  });
 }

 // 8. Sync Mobile App-Shell State on Resize / Orientation Change
 function syncMobileMode(){
  const mobile=shouldUseMobileUI();
  const noDir=window.__mechLensPreferZipBatch();
  const changed=document.body.classList.contains('ml-mobile')!==mobile;
  document.body.classList.toggle('ml-mobile',mobile);
  document.body.classList.toggle('ml-no-dir',noDir);
  const kAuto=el('kAuto');
  if(kAuto)kAuto.textContent=noDir?'ZIP / Tệp → PDF':'Thư mục → PDF';
  if(!mobile&&aside){
   aside.classList.remove('ml-sheet-open','ml-expanded');
   backdrop.classList.remove('open');
  }
  syncFloatControls();
  syncBomBadge();
  if(changed){
   pulseHint();
   requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
  }
 }
 window.addEventListener('resize',syncMobileMode);
 window.addEventListener('orientationchange',()=>setTimeout(syncMobileMode,120));
 syncMobileMode();

 // 9. Android Native Export / Share Bridge & Mobile Web Share
 function uint8ToBase64(u8){
  let bin='';
  const step=0x8000;
  for(let i=0;i<u8.length;i+=step){
   bin+=String.fromCharCode.apply(null,u8.subarray(i,i+step));
  }
  return btoa(bin);
 }

 async function exportViaAndroidBridge(name,blob,mime){
  const bridge=window.MechLensAndroid;
  const exportId='exp_'+Date.now()+'_'+Math.random().toString(36).slice(2,7);
  const type=mime||blob.type||'application/octet-stream';
  showToast('Đang lưu '+name+'…',[],0);
  try{
   const buf=new Uint8Array(await blob.arrayBuffer());
   bridge.beginExport(exportId,name,type);
   const CHUNK=196608; // 192 KB (divisible by 3 for clean base64)
   for(let offset=0;offset<buf.length;offset+=CHUNK){
    bridge.appendExportChunk(exportId,uint8ToBase64(buf.subarray(offset,offset+CHUNK)));
   }
   const savedLabel=bridge.finishExportSave(exportId)||('Downloads/MechLens/'+name);
   showToast('✓ Đã lưu '+savedLabel,[
    {label:'📤 Chia sẻ',keep:true,run:()=>bridge.shareExport?.(exportId)},
    {label:'📄 Mở tệp',alt:true,keep:true,run:()=>bridge.openExport?.(exportId)}
   ],14000);
  }catch(err){
   showToast('Lỗi lưu tệp: '+(err?.message||err),[],7000);
  }
 }

 window.__mechLensExport=function(name,blob,mime){
  const type=mime||blob?.type||'application/octet-stream';
  if(window.MechLensAndroid?.beginExport){
   exportViaAndroidBridge(name,blob,type);
   return true;
  }
  // On mobile touch browsers (Chrome Android), trigger standard download AND offer native Web Share
  if(document.body.classList.contains('ml-mobile')&&typeof File==='function'&&navigator.canShare){
   try{
    const file=new File([blob],name,{type});
    if(navigator.canShare({files:[file]})){
     const a=document.createElement('a');
     a.href=URL.createObjectURL(blob);
     a.download=name;
     a.click();
     setTimeout(()=>URL.revokeObjectURL(a.href),5000);
     showToast('✓ Đã xuất '+name,[
      {label:'📤 Chia sẻ / Zalo',run:()=>navigator.share({files:[file],title:name}).catch(()=>{})}
     ],11000);
     return true;
    }
   }catch{}
  }
  return false;
 };

 // 10. Incoming File Bridge from Android Intent (ACTION_VIEW / ACTION_SEND)
 const incomingFiles=new Map();
 window.__mlIncomingBegin=(id,name,mime)=>{
  incomingFiles.set(id,{name:name||'ban-ve.dwg',mime:mime||'application/octet-stream',chunks:[]});
 };
 window.__mlIncomingChunk=(id,b64)=>{
  const entry=incomingFiles.get(id);
  if(!entry||!b64)return;
  const bin=atob(b64),u8=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  entry.chunks.push(u8);
 };
 window.__mlIncomingEnd=async(id)=>{
  const entry=incomingFiles.get(id);
  incomingFiles.delete(id);
  if(!entry)return;
  const file=new File(entry.chunks,entry.name,{type:entry.mime});
  const kb=window.__mechLensKitBridge;
  if(/\.zip$/i.test(file.name)&&kb){
   await kb.openSingleFile(file,file.name);
   showToast('Đã nạp gói '+file.name,[
    {label:'⚡ Tự soạn Phiếu cây PDF',run:()=>kb.runBatchFiles([[file,file.name]])}
   ],12000);
  }else if(kb){
   await kb.openSingleFile(file,file.name);
  }
 };

 // 11. Android Hardware / Gesture Back Button Handler
 window.__mechLensBack=function(){
  const ctx=el('ctxMenu');
  if(ctx&&!ctx.hidden){
   try{ctx.hidePopover?.()}catch{}
   ctx.hidden=true;ctx.replaceChildren();
   return true;
  }
  const lb=el('linkBoard');
  if(lb?.open){lb.close();return true}
  for(const dlgId of ['kit','projectFiles','helpDialog','training','learn']){
   const d=el(dlgId);
   if(d?.open){d.close();return true}
  }
  if(aside?.classList.contains('ml-sheet-open')){
   closeSheet();
   return true;
  }
  if(window.__mechLensKitBridge?.cancelTool?.()){
   return true;
  }
  return false;
 };

 // Browser history guard on mobile PWA/Chrome so swipe-back closes dialogs instead of losing session
 if(isMobileUA()&&!isNativeAndroid()){
  let guardArmed=false;
  const armBackGuard=()=>{
   if(guardArmed)return;
   try{history.pushState({mlGuard:1},'');guardArmed=true}catch{}
  };
  document.addEventListener('click',e=>{
   if(e.target.closest('#kitStart,#manage,#jumpLinks,#explore,[data-ml-nav]'))armBackGuard();
  },{passive:true});
  window.addEventListener('popstate',()=>{
   guardArmed=false;
   if(window.__mechLensBack())armBackGuard();
  });
 }
})();
