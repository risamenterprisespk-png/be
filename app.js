const WA_NUMBER="923448502322"; // WhatsApp number (country code, no +)
const ORDER=["index", "q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9", "q10", "q11", "q12", "q13", "q14", "q15", "q16", "q17", "q18", "q19", "q20", "listen", "talk1", "talk2", "talk3", "decide"], cur=document.body.dataset.p;
function S(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}}
const isDone=n=>(S("done")||"").split(",").includes(String(n));
const markDone=n=>S("done",(S("done")||"")+","+n);
function go(p){location.href=p+".html"}
function reset(){try{sessionStorage.clear()}catch(e){}location.href="index.html"}
function nextQ(){for(let n=1;n<=20;n++)if(!isDone(n))return "q"+n;return "listen"}
function back(){const b=document.body.dataset.back;if(b)return go(b);let k=ORDER.indexOf(cur)-1;while(k>0&&/^q\d+$/.test(ORDER[k])&&isDone(ORDER[k].slice(1)))k--;go(ORDER[Math.max(k,0)])}
if(cur==="index")document.getElementById("back").style.visibility="hidden";
function ansQ(y){if(window.lk)return;window.lk=1;const d=QD,a=y?d.y:d.no;markDone(d.n);
 document.getElementById("ab").style.display="none";document.getElementById("st").textContent=a[0];document.getElementById("msg").textContent=a[1];
 const nx=document.getElementById("nx");
 if(a[2]){nx.innerHTML='<button onclick="go(nextQ())">Continue ❤️</button>'+(a[2]==2?'<button class="g" onclick="go(\'close\')">Close</button>':'')}
 else setTimeout(()=>go(nextQ()),2400)}
function sendWA(){const c=new URLSearchParams(location.search).get("c")||"a",o=AN[c];
 window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("My answer: "+o[0]+" — "+o[1]),"_blank")}
if(cur==="final"){const c=new URLSearchParams(location.search).get("c")||"a";document.getElementById("al").textContent=AN[c][0]}
const fx=document.getElementById("fx"),E=["❤️","💗","💖","🌸","🦋","💜"];
for(let k=0;k<16;k++){const s=document.createElement("span");s.className="fl";s.textContent=E[k%6];s.style.cssText="left:"+Math.random()*100+"%;font-size:"+(14+Math.random()*22)+"px;animation-duration:"+(12+Math.random()*14)+"s;animation-delay:-"+Math.random()*20+"s";fx.appendChild(s)}
// soft generated music — restarts on each page; browsers may need one tap to allow sound
let ac,on=S("mus")!=="off";const CH=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];let ci=+(S("ci")||0);
function pad(){if(!on)return;const t=ac.currentTime;S("ci",ci+1);CH[ci++%4].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+2);g.gain.linearRampToValueAtTime(0,t+6);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+6.2)})}
function startM(){if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();pad();setInterval(pad,5000)}catch(e){}}
function lbl(){document.getElementById("mute").textContent=on?"🎵 Music on":"🔇 Music off"}
function toggleM(){on=!on;S("mus",on?"on":"off");if(!ac)startM();else on?ac.resume():ac.suspend();lbl()}
if(on){startM();["pointerdown","keydown"].forEach(e=>addEventListener(e,()=>{if(on&&ac)ac.resume()},{once:true}))}
lbl();
