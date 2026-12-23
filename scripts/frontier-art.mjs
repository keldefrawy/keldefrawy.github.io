// Regenerate the two local illustrations with node scripts/frontier-art.mjs.
import {readFileSync, writeFileSync} from 'node:fs';
const areas = JSON.parse(readFileSync('_data/crypto_notes.json'));
const round = n => +n.toFixed(1);
const point = (x,y) => round(x)+','+round(y);
const write = (name,w,h,art) => writeFileSync((name==='crypto-notes'?'_includes/':'assets/images/')+name+'.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="none">\n${art}</svg>\n`);

// A family of cubic curves. Both ends taper to the paper color.
let wave = `<defs><linearGradient id="etch"><stop stop-color="#0969da" stop-opacity="0"/><stop offset=".16" stop-color="#0550ae"/><stop offset=".83" stop-color="#218bff"/><stop offset="1" stop-color="#0969da" stop-opacity="0"/></linearGradient></defs>\n<g stroke="url(#etch)" stroke-width=".82">\n`;
for(let i=0;i<=64;i++){
  const t=i/64;
  const s=Math.sin(t*Math.PI);
  wave+=`<path d="M${point(0,157-62*t)}C${point(135,223-215*t)} ${point(165+40*t,-62+338*t)} ${point(295+50*t,120+48*t-64*s)}S${point(437+55*t,259-350*t)} ${point(620,81+72*t)}"/>\n`;
}
write('frontier-wave',620,260,wave+'</g>');

// Each patch is one editorial topic, with a shared color for its parent area.
// Deterministic positions for the simplified timeline illustration.
const clusters = [
  ['#fac662', [126,131],[183,82],[218,151]],
  ['#ff814f', [302,206],[368,127],[269,109],[413,232],[323,288]],
  ['#7fcfe8', [159,303],[170,222],[246,374]],
  ['#ef91b0', [68,228],[83,329],[124,394]],
  ['#aa9cfb', [523,152],[465,77],[594,230],[608,123]],
  ['#64dac0', [579,344],[486,308]],
  ['#ffb17a', [337,414],[408,360],[466,427]]
];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const xy=p=>point(p.x,p.y);
let seed=113;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
const nodes=areas.flatMap((area,i)=>area.topics.flatMap((topic,t)=>{
  const [cx,cy]=clusters[i][t+1];
  return topic.notes.map(({id,files},j)=>{
    const theta=2.4*j+.45*rand()+t*2;
    const radius=19*Math.sqrt(j)*(.85+rand()*.55);
    const x=cx+radius*Math.cos(theta), y=cy+radius*Math.sin(theta);
    return {x,y,ox:x,oy:y,id,area:i,topic:t,r:2.6+Math.min(7,Math.sqrt(files)/8.5)};
  });
}));
// Resolve overlapping targets. Node radii are a compressed, capped encoding of path counts.
for(let k=0;k<90;k++) {
  for(const p of nodes) {
    p.x+=.08*(p.ox-p.x);
    p.y+=.08*(p.oy-p.y);
    for(const q of nodes) {
      if(q===p) continue;
      const d=dist(p,q), space=p.r+q.r+12;
      if(d>=space)continue;
      const m=.38*(space-d)/d;
      const dx=(p.x-q.x)*m,dy=(p.y-q.y)*m;
      p.x+=dx;p.y+=dy;q.x-=dx;q.y-=dy;
    }
    p.y=Math.max(34,Math.min(472,p.y));
    p.x=Math.max(34,Math.min(686,p.x));
  }
}
const citations = areas.flatMap(area => area.topics.flatMap(topic =>
  topic.notes.flatMap(note => (note.cites || []).map(id=>[note.id,id]))));
let lines='',circles='';
for (const [i,[color]] of clusters.entries()){
  lines+=`<g stroke="${color}" stroke-width="1">\n`;
  circles+=`<g fill="${color}">\n`;
  const topicEdges=[];
  const local=nodes.filter(p=>p.area===i);
  for(const p of local){
    for(const q of local){
      if (p.id < q.id && p.topic === q.topic) topicEdges.push(`M${xy(p)}L${xy(q)}`);
    }
    circles+=`<circle data-id="${p.id}" cx="${round(p.x)}" cy="${round(p.y)}" r="${round(p.r)}"/>\n`;
  }
  lines+=`<path opacity=".35" d="${topicEdges.join('')}"/>`;
  lines+='</g>\n';
  circles+='</g>\n';
}
const links = citations.map(pair => {
  const [a,b]=pair.map(id=>nodes.find(n=>n.id===id));
  return `<path data-link="${pair.join(' ')}" d="M${xy(a)} L${xy(b)}" stroke="white" stroke-width="2.5"/>`;
});
write('crypto-notes',720,504,lines+links.join('\n')+'\n'+circles);
