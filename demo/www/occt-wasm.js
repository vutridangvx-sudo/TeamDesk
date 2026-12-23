const WASM='';
async function loadOcctWasmBinary(){
 if(WASM){
  const bin=atob(WASM),len=bin.length,out=new Uint8Array(len);
  for(let i=0;i<len;i++)out[i]=bin.charCodeAt(i);
  return out;
 }
 const res=await fetch(new URL('./vendor/occt-import-js.wasm',location.href));
 if(!res.ok)throw Error('Không tải được occt-import-js.wasm');
 return new Uint8Array(await res.arrayBuffer());
}
