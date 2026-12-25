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
function showSettings(){$('settings').hidden=false;$('cust').hidden=true}
function showCustom(){$('settings').hidden=true;$('cust').hidden=false}
function closeMenus(){$('settings').hidden=true;$('cust').hidden=true}
$('tune').onclick=()=>{$('settings').hidden=!$('settings').hidden;$('cust').hidden=true};
$('custom-btn').onclick=()=>{$('cust').hidden=!$('cust').hidden;$('settings').hidden=true};
$('back-settings').onclick=closeMenus;
$('back').onclick=closeMenus;
$('skin').onclick=()=>{const n=Object.keys(THEMES);theme=n[(n.indexOf(theme)+1)%n.length];labels();try{localStorage.setItem('skin',theme)}catch(e){}};
$('ctl').onclick=()=>{joyMode=!joyMode;joy=null;touch.clear();labels();try{localStorage.setItem('joy',joyMode?'1':'0')}catch(e){}};
$('reset').onclick=()=>{reset();fastT=sonic=0;wake=[];view.z=1;view.x=view.y=0;overview=false;anim=null;ret=0;closeMenus()};
$('skip').onclick=()=>$('rot').hidden=true;
$('full').onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}};
// Start directly in game
home=false;
clean();
$('bar').hidden=false;
$('settings').hidden=true;
$('cust').hidden=true;
$('load').hidden=true;
