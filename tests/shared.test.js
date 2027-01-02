// Run: node tests/shared.test.js
const assert=require("node:assert/strict"), fs=require("node:fs"), vm=require("node:vm"), path=require("node:path");
const ctx=vm.createContext({btoa,atob});
vm.runInContext(fs.readFileSync(path.join(__dirname,"../handwriting.js"),"utf8"),ctx);
for(const prefix of ["K5-","Y4-"]){
  const value={text:"漢字・四字熟語",ink:[[[1,2]]]};
  const code=ctx.encodeSaveCode(prefix,value);
  assert.deepEqual(JSON.parse(JSON.stringify(ctx.decodeSaveCode(prefix,code))),value);
  assert.throws(()=>ctx.decodeSaveCode("wrong-",code));
  assert.throws(()=>ctx.decodeSaveCode(prefix,prefix+"invalid!"));
}
const strokes=[], events=[];
const canvas={getBoundingClientRect:()=>({left:0,top:0,width:300,height:300}),setPointerCapture(){},getContext:()=>null};
ctx.bindInkPad(canvas,()=>strokes,()=>events.push("start"),()=>events.push("finish"));
const event=(x,y,id=1)=>({clientX:x,clientY:y,pointerId:id,pointerType:"touch",preventDefault(){}});
canvas.onpointerdown(event(10,20));
canvas.onpointermove(event(20,30,2));
canvas.onpointermove(event(20,30));
canvas.onpointerup(event(30,40));
canvas.onlostpointercapture(event(30,40));
assert.equal(strokes.length,1);
assert.equal(strokes[0].length,3);
assert.deepEqual(events,["start","finish"]);
console.log("shared tests passed");
