function drawShip(q,gem){const C=THEMES[theme];q.fillStyle='#fff';const poly=a=>{q.beginPath();a.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.fill()};
 if(ship==='panah'){poly([[0,-14],[10,10],[0,5],[-10,10]]);return}
 poly([[0,-19],[9,1],[0,10],[-9,1]]);
 q.fillStyle=C[0];poly([[0,-9],[4.2,0.5],[0,5],[-4.2,0.5]]);
 q.fillStyle=C[1];poly([[0,-6.5],[3,0.3],[0,3.5],[-3,0.3]]);}
function preview(){const c=$('pv'),q=c.getContext('2d'),C=THEMES[theme],h=34+Math.random()*8;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,240,240);q.setTransform(4,0,0,4,120,100);
 q.fillStyle=C[1];q.globalAlpha=.8;q.beginPath();q.moveTo(-5,8);q.lineTo(0,h);q.lineTo(5,8);q.fill();q.globalAlpha=1;drawShip(q)}
