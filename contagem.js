const SHEET_API="https://script.google.com/macros/s/AKfycbwhANPpcOTH8vIHduflJkgb_u52FbimhsN-sfYqI8SkM7u3Tm_E2wTsEhgIL8DVb8bo/exec";
const $=id=>document.getElementById(id);
const TARGET=new Date(2026,11,5,18,30,0).getTime();

function tick(){
  let t=Math.max(0,TARGET-Date.now()),p=n=>String(n).padStart(2,"0");
  $("d").textContent=p(Math.floor(t/864e5));$("h").textContent=p(Math.floor(t/36e5)%24);
  $("m").textContent=p(Math.floor(t/6e4)%60);$("s").textContent=p(Math.floor(t/1e3)%60);
  if(t===0)$("when").textContent="É hoje! A cerimônia começou.";
}
setInterval(tick,1000);tick();

function applyStatus(st){
  if(!st||typeof st.aberta!=="boolean")return;
  const fechada=!st.aberta;
  $("vhead").hidden=fechada;
  $("votes").hidden=fechada;
  $("secret").hidden=fechada;
  $("vclosed").hidden=!fechada;
  (st.etapas||[]).forEach(e=>{
    const el=$("v"+e.etapa);
    if(!el)return;
    el.classList.toggle("off",!e.aberta);
    el.querySelector(".vgo").textContent=e.aberta?"Votar →":"Encerrada";
  });
}

try{applyStatus(JSON.parse(localStorage.getItem("oscar-status")||"null"))}catch(e){}

async function checkVoting(){
  try{
    const r=await(await fetch(SHEET_API+"?status=1")).json();
    applyStatus(r);
    try{localStorage.setItem("oscar-status",JSON.stringify(r))}catch(e){}
  }catch(e){}
}
checkVoting();
setInterval(checkVoting,30000);