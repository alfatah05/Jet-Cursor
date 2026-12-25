let ac,master,thG,thF,hum,humG,scG,noise,muted=false;
function loopNoise(type,f){const n=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();n.buffer=noise;n.loop=true;fl.type=type;fl.frequency.value=f;g.gain.value=0;n.connect(fl).connect(g).connect(master);n.start();return[g,fl]}
function audio(){if(ac){ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;master=ac.createGain();master.gain.value=muted?0:.6;master.connect(ac.destination);
noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
[thG,thF]=loopNoise('lowpass',900);[scG]=loopNoise('bandpass',2500);
hum=ac.createOscillator();humG=ac.createGain();hum.type='triangle';humG.gain.value=0;hum.connect(humG).connect(master);hum.start();
screech=ac.createOscillator();screech.type='sawtooth';screech.frequency.value=2100;screechF=ac.createBiquadFilter();screechF.type='bandpass';screechF.frequency.value=2600;screechF.Q.value=6;screechG=ac.createGain();screechG.gain.value=0;screech.connect(screechF).connect(screechG).connect(master);screech.start()}
function tone(f,end,vol,dur,type){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur)}
function whoosh(v){if(!ac)return;const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;n.buffer=noise;f.type='bandpass';f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(3000,t+.25);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);n.connect(f).connect(g).connect(master);n.start(t);n.stop(t+.25)}
const buzz=ms=>{if(home)return;try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
