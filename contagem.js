const $=id=>document.getElementById(id);
const TARGET=new Date(2026,11,5,18,30,0).getTime();
function tick(){
  let t=Math.max(0,TARGET-Date.now()),p=n=>String(n).padStart(2,"0");
  $("d").textContent=p(Math.floor(t/864e5));$("h").textContent=p(Math.floor(t/36e5)%24);
  $("m").textContent=p(Math.floor(t/6e4)%60);$("s").textContent=p(Math.floor(t/1e3)%60);
  if(t===0)$("when").textContent="É hoje! A cerimônia começou.";
}
setInterval(tick,1000);tick();
