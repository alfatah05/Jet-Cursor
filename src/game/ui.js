const labels=()=>{
  $('shape').textContent=ship==='panah'?'Arrow':'Diamond';
  $('mute').textContent=muted?'Off':'On';
  $('skin').textContent=theme;
  $('ctl').textContent=joyMode?'Joystick':'Buttons';
};
labels();
$('mute').onclick=()=>{muted=!muted;audio();if(master)master.gain.value=muted?0:.6;labels()};
$('shape').onclick=()=>{ship=ship==='panah'?'diamond':'panah';labels();try{localStorage.setItem('ship',ship)}catch(e){}};
const clean=()=>{reset();fastT=sonic=0;wake=[];flame=[];sparks=[];smoke=[];rings=[];view.z=1;view.x=view.y=0;overview=false;anim=null;ret=0;touch.clear();gest.clear();joy=null;wp=1;stuck=0};
function showHome(){home=true;clean();$('menu').hidden=false;$('settings').hidden=true;$('cust').hidden=true;$('bar').hidden=true;$('load').hidden=true}
function showSettings(){$('menu').hidden=true;$('settings').hidden=false;$('cust').hidden=true;$('bar').hidden=true}
function showCustom(){$('menu').hidden=true;$('settings').hidden=true;$('cust').hidden=false;$('bar').hidden=true}
$('home').onclick=showHome;
$('sett').onclick=showSettings;
$('custom').onclick=showCustom;
$('back-settings').onclick=showHome;
$('back').onclick=showHome;
$('play').onclick=()=>{audio();$('menu').hidden=true;$('settings').hidden=true;$('cust').hidden=true;$('load').hidden=false;let n=0;const id=setInterval(()=>{n+=5;$('fill').style.width=n+'%';if(n>=100){clearInterval(id);$('load').hidden=true;$('fill').style.width='0';home=false;clean();$('bar').hidden=false}},50)};
$('bar').hidden=true;$('settings').hidden=true;$('cust').hidden=true;$('load').hidden=true;
$('skin').onclick=()=>{const n=Object.keys(THEMES);theme=n[(n.indexOf(theme)+1)%n.length];labels();try{localStorage.setItem('skin',theme)}catch(e){}};
$('ctl').onclick=()=>{joyMode=!joyMode;joy=null;touch.clear();labels();try{localStorage.setItem('joy',joyMode?'1':'0')}catch(e){}};
$('reset').onclick=()=>{reset();fastT=sonic=0;wake=[];view.z=1;view.x=view.y=0;overview=false;anim=null;ret=0};
$('skip').onclick=()=>$('rot').hidden=true;
$('tune').onclick=showSettings;
$('full').onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}};
