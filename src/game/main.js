let last=performance.now(),acc=0;
function frame(now){const el=Math.max(0,Math.min(.05,(now-last)/1000));acc+=el;last=now;while(acc>=.01){step(.01);acc-=.01}draw(el*REF);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
