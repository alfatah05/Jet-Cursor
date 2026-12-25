const K=1.5;
const MAP=1.5,U=1.4*MAP; // MAP: makin besar, cursor makin kecil dibanding jalan
const T={thrust:190*K,turn:3.65,drag:.43,wall:420*K,jet:52*K,bounce:.34,grip:.82};
const range={thrust:[100,600],turn:[1,7],drag:[0,1.5],wall:[0,1200],jet:[30,140],bounce:[0,1],grip:[.5,1]};
const names={thrust:'Daya jet',turn:'Kecepatan putar',drag:'Hambatan',wall:'Daya tolak tembok',jet:'Panjang semburan',bounce:'Pantulan tabrak',grip:'Sisa kecepatan saat serempet'};
