const SHIPS=['panah','diamond'];
const THEME_KEYS=Object.keys(THEMES);
function updateIcons(){
  const shipBtn=$('shape');
  const themeBtn=$('skin');
  shipBtn.style.borderColor=ship==='diamond'?'#fff':'#666';
  const c=THEMES[theme];
  themeBtn.style.color=c[1];
  themeBtn.style.borderColor=c[1];
}
updateIcons();
$('mute').onclick=()=>{muted=!muted;audio();if(master)master.gain.value=muted?0:.6};
$('shape').onclick=()=>{
  ship=SHIPS[(SHIPS.indexOf(ship)+1)%SHIPS.length];
  try{localStorage.setItem('ship',ship)}catch(e){}
  updateIcons();
};
const clean=()=>{reset();fastT=sonic=0;wake=[];flame=[];sparks=[];smoke=[];rings=[];view.z=1;view.x=view.y=0;overview=false;anim=null;ret=0;touch.clear();gest.clear();joy=null;wp=1;stuck=0};
function closeMenus(){$('settings').hidden=true}
$('tune').onclick=()=>{$('settings').hidden=!$('settings').hidden};
$('back-settings').onclick=closeMenus;
$('skin').onclick=()=>{
  theme=THEME_KEYS[(THEME_KEYS.indexOf(theme)+1)%THEME_KEYS.length];
  try{localStorage.setItem('skin',theme)}catch(e){}
  updateIcons();
};
$('ctl').onclick=()=>{joyMode=!joyMode;joy=null;touch.clear();try{localStorage.setItem('joy',joyMode?'1':'0')}catch(e){}};
$('reset').onclick=()=>{reset();fastT=sonic=0;wake=[];view.z=1;view.x=view.y=0;overview=false;anim=null;ret=0;closeMenus()};
$('skip').onclick=()=>$('rot').hidden=true;
$('full').onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}};
// Start directly in game
home=false;
clean();
$('bar').hidden=false;
$('settings').hidden=true;
$('load').hidden=true;
