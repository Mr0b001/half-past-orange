// 1440 · Q2. The caller owns the AudioContext, the minute clock and the flap.
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const budget=112000000; // leave space for one transient decode and the stereo impulse
const sampleBytes=8;
function mixer(ac,out){
  const master=ac.createWaveShaper();
  master.curve=Float32Array.from({length:4097},(_,i)=>{
    const x=i/2048-1, a=Math.abs(x);
    return a<=.48?x:Math.sign(x)*(.48+.28*Math.tanh((a-.48)/.28));
  });
  master.oversample='2x';master.connect(out);
  // One recital hall for everybody. The players sit on a stage of 12 × 19 × 8.5 m; the tail is that of the whole hall, about two seconds, and it starts a little later, so that the tune stays clear (chosen in blind pairs: with it the players sound alive, without it like samples). The first reflections are computed for the chair of every player (mirror images of the walls, heard by two microphones); the tail is common.
  const rate=ac.sampleRate,room=ac.createConvolver(),ir=ac.createBuffer(2,Math.round(rate*2.5),rate),pole=hz=>1-Math.exp(-2*Math.PI*hz/rate);
  let seed=170;const white=()=>(seed=(Math.imul(seed,1664525)+1013904223)|0)/2147483648;
  const cut=[pole(380),pole(2600)],T60=[2.2,2,1.2],W=[1.8,1.15,.64];
  for(let ch=0;ch<2;ch++){
    const data=ir.getChannelData(ch);let lo=0,mid=0,sum=0;
    for(let i=0;i<data.length;i++){
      const t=i/rate,x=white();lo+=cut[0]*(x-lo);mid+=cut[1]*(x-mid);
      const y=(W[0]*lo*Math.exp(-6.91*t/T60[0])+W[1]*(mid-lo)*Math.exp(-6.91*t/T60[1])+W[2]*(x-mid)*Math.exp(-6.91*t/T60[2]))*clamp((t-.036)/.05,0,1)**1.5;
      data[i]=y;sum+=y*y;
    }
    for(let i=0;i<data.length;i++)data[i]*=1/Math.sqrt(sum);
  }
  room.normalize=false;room.buffer=ir;room.connect(master);
  const walls=new Map();
  function wallsOf(k){ // mono in, two microphones out
    if(walls.has(k))return walls.get(k);
    const [sx,sy,sz]=CHAIR[k],X=12,Y=19,Z=8.5,mic=[6,6.4,2.7],d0=Math.hypot(sx-mic[0],sy-mic[1],sz-mic[2]),node=ac.createConvolver(),b=ac.createBuffer(2,Math.round(rate*.095),rate);
    for(let nx=-2;nx<=2;nx++)for(let ny=-1;ny<=2;ny++)for(let nz=-1;nz<=1;nz++)for(let m=0;m<8;m++){
      const px=m&1,py=m>>1&1,pz=m>>2&1,bounce=Math.abs(2*nx-px)+Math.abs(2*ny-py)+Math.abs(2*nz-pz);if(!bounce||bounce>4)continue;
      const dx=(px?-sx:sx)+2*nx*X-mic[0],dy=(py?-sy:sy)+2*ny*Y-mic[1],dz=(pz?-sz:sz)+2*nz*Z-mic[2],d=Math.hypot(dx,dy,dz),floor=Math.abs(nz-pz)>0?.72:1;
      for(let ch=0;ch<2;ch++){
        const side=ch?1:-1,dd=Math.hypot(dx-side*.16,dy,dz),at=Math.round((dd-d0)/343*rate),face=Math.atan2(dx,-dy)-side*.95,look=.5+.5*Math.cos(face); // two cardioids, 32 cm apart, turned 55° outwards
        const g=d0/dd*.84**bounce*floor*look*(bounce%2?-1:1)*(.9+.2*Math.abs(white())),a=pole(11000/(1+.75*bounce)),buf=b.getChannelData(ch);
        for(let i=0,v=a;i<60&&at+i<buf.length&&at>=0;i++,v*=1-a)buf[at+i]+=g*v;
      }
    }
    node.normalize=false;node.buffer=b;node.connect(master);walls.set(k,node);return node;
  }
  return {room,master,wallsOf};
}
const CHAIR={r:[3.9,3.3,1.1],f:[6.5,2.9,1.5],v:[8.4,3.8,1.4],k:[7.2,3.6,1],b:[4.9,2.2,1],s:[7.8,3,.8],a:[7,3.2,1],p:[5.4,2.9,1.1],g:[8,2.3,1.1]}; // metres: across, from the wall behind, up
const SEND={r:.7,f:.82,v:.95,k:.62,b:.6,s:.38,a:1.5,p:.28,g:.88}; // how much of the common tail every player gets
const NEAR={r:1.08,f:1.25,v:1.15,k:.95,b:.95,s:.8,a:1.85,p:.66,g:1.08}; // how much of the first reflections: close, dry recordings need more of the room
const FAR={k:-5,a:-6,g:-4,v:-3.5,f:-4,s:-1.5}; // dB above 4.5 kHz: a close microphone hears more air than a listener
const FADE={r:.05,f:.06,s:.1,a:.05,v:.07,b:.1,k:.16,g:.3,p:.11}; // time constant after the end of a note
const TONE={b:[['lowshelf',80,-3.5],['peaking',270,5,.8]],a:[['peaking',2200,-5,.7]],s:[['peaking',2600,-2.5,.8]],f:[['peaking',3200,-2,.8]]}; // the string of the bass, not only its thump (it must be a note on a phone too); less edge for reed, bow and high flute
const SEAT={r:.91,f:.92,v:.73,k:.72,s:1.29,a:.65,b:.9,p:1.26}; // last balance by ear of the blind listener
const AIR=10**(-62/20); // the hall itself, very quiet: never digital silence
const CENTS={r:5,f:4,s:5,v:6,b:5,a:1}; // people play almost, never exactly, in tune
function eventsFor(score,bank){
  const used=new Map(),events=[];let count=0;
  for(const [time,k,n,len,v,touch,from,to] of [...score.n].sort((a,b)=>a[0]-b[0])){
    const voice=bank[k];
    if(!voice || !voice.ranges.some(([a,b])=>n>=a&&n<=b))throw Error('No Q2 recording for '+k+n);
    if(![time,n,len,v,touch].every(Number.isFinite)||time<0||len<=0||time>=6000||v<1||v>100||![0,1,2].includes(touch))throw Error('Invalid note at '+time);
    const short=touch===1 && voice.short.some(s=>Math.abs(n-s.root)<=2);
    let near=(short?voice.short:voice.normal).filter(s=>Math.abs(n-s.root)<=(short?2:voice.reach));
    if(!near.length)near=[voice.normal.reduce((a,b)=>Math.abs(n-b.root)<Math.abs(n-a.root)?b:a)];
    const plucked='vkbg'.includes(k),wish={v:.45,k:.62,b:.9,g:.8}[k]; // a pluck that rings beats a dry one next to it
    // One recording per note. Strength picks its layer; the least used neighbour keeps repeated notes different.
    const levels=[...new Set(near.map(s=>s.level))].sort((a,b)=>a-b);
    const want=clamp((v-30)/58,0,1)*(levels.length-1)+((count++*.618)%1-.5)*.3;
    const cost=s=>(plucked?.42:1.1)*Math.abs(n-s.root)+(plucked?5*Math.max(0,wish-s.ring/2**((n-s.root)/12)):0)+1.7*Math.abs(levels.indexOf(s.level)-want)+Math.max(0,2.6-1.3*Math.max(0,time-(used.get(s.file)??-999))/60);
    const sample=near.reduce((a,b)=>cost(b)<cost(a)?b:a);used.set(sample.file,time);
    const cents=(CENTS[k]||0)*((count*.7548)%1*2-1),t=time/100,rate=2**((n+cents/100-sample.root)/12),level=.80*(v/65)**1.32*(SEAT[k]||1);
    // Softer notes are darker, also between the layers.
    const color=k==='g'||k==='k'?3400+15000*(v/100)**1.1:1900+16500*(v/100)**1.25;
    const natural=t+(sample.seconds-sample.on)/rate;
    const end=Math.min(59.7,short?Math.max(t+len/100,natural-.02):t+len/100);
    events.push({t,k,n,v,color,end,level,touch,short,parts:[{sample,weight:1}],rate,from:from??null,to:to??null,skip:sample.on,joinIn:0,joinOut:0});
  }
  events.sort((a,b)=>a.t-b.t);
  // Match adjacent phrases by onset, not by array index: other voices and chords may intervene.
  for(const e of events){
    if(e.touch!==2||!'rfsa'.includes(e.k))continue;
    const target=e.end-.05;
    const next=events.filter(x=>x.k===e.k && x.t>e.t+.025 && !x.joinIn && Math.abs(x.t-target)<.081)
      .sort((a,b)=>Math.abs(a.t-target)-Math.abs(b.t-target)||Math.abs(a.n-e.n)-Math.abs(b.n-e.n))[0];
    if(!next)continue;
    const cross=Math.min(.055,(next.end-next.t)*.5);
    e.end=next.t+cross;e.joinOut=cross;next.joinIn=cross;next.skip=next.parts[0].sample.on+.1;
  }
  return events;
}
export function createOrchestra(ac,{base,out=ac.destination,read}={}){ // read(path) → ArrayBuffer replaces the network, for the single file
  const offline=typeof ac.startRendering==='function';
  const {room,master,wallsOf}=mixer(ac,out);
  const slots=new Map(),tracks=new Set(),cache=new Map(),hours=new Map(),decoders=new Map();
  let still;
  function airOf(){ // seven seconds of an empty hall, a loop without a seam
    if(still)return still;
    let seed=41;const w=()=>(seed=(Math.imul(seed,1664525)+1013904223)|0)/2147483648,rate=ac.sampleRate,b=ac.createBuffer(2,Math.round(rate*7),rate),cut=[90,420,2400].map(hz=>1-Math.exp(-2*Math.PI*hz/rate)),f=Math.round(rate*.5);
    for(let ch=0;ch<2;ch++){
      const a=b.getChannelData(ch);let x1=0,x2=0,x3=0,sum=0;
      for(let i=0;i<a.length;i++){const n=w();x1+=cut[0]*(n-x1);x2+=cut[1]*(n-x2);x3+=cut[2]*(n-x3);a[i]=(5*x1+2.2*(x2-x1)+.42*(x3-x2)+.015*(n-x3))*(1+.22*Math.sin(4*Math.PI*i/a.length+ch*1.9)+.14*Math.sin(10*Math.PI*i/a.length+ch));}
      for(let i=0;i<f;i++){const u=i/f;a[i]=a[i]*Math.sqrt(u)+a[a.length-f+i]*Math.sqrt(1-u);}
      for(let i=0;i<a.length;i++)sum+=a[i]*a[i];
      const g=AIR/Math.sqrt(sum/a.length);for(let i=0;i<a.length;i++)a[i]*=g;
    }
    return still=b;
  }
  let active=null,bank,ids=new Set(),scheduled=0,peak=0;
  const root=read?null:new URL(String(base||new URL('./',import.meta.url)).replace(/\/?$/,'/'),import.meta.url);
  read||=async path=>{
    const res=await fetch(new URL(path,root));
    if(!res.ok)throw Error(path+' HTTP '+res.status);
    return res.arrayBuffer();
  };
  const json=async path=>JSON.parse(new TextDecoder().decode(await read(path)));
  const ready=Promise.all([json('index.json'),json('scores/index.json')]).then(([index,list])=>{
    bank=index.voices;ids=new Set(list);
  });
  const has=id=>ids.has(id);
  function scoreFor(id){
    const hour=id.slice(0,2);
    if(!hours.has(hour))hours.set(hour,json('scores/'+hour+'.json').catch(err=>{hours.delete(hour);throw err;}));
    return hours.get(hour).then(data=>data[id]);
  }
  const bytes=()=>[...cache.values()].reduce((sum,x)=>sum+x.length*x.numberOfChannels*4,0);
  function trim(){
    const used=new Set();
    for(const slot of slots.values())for(const key of slot.keys||[])used.add(key);
    for(const key of cache.keys())if(!used.has(key))cache.delete(key);
    for(const h of hours.keys())if(![...slots.keys()].some(id=>id.startsWith(h)))hours.delete(h);
  }
  // Serialize decoding. A seek supersedes stale work between individual fetches.
  let pending=Promise.resolve();
  async function prepare(id,slot){
    await ready;
    if(!has(id))throw Error('No score '+id);
    if(slots.get(id)!==slot)return;
    const score=await scoreFor(id);
    if(slots.get(id)!==slot)return;
    if(!score?.n||!Number.isFinite(score.g))throw Error('Invalid Q2 score '+id);
    const events=eventsFor(score,bank),needed=new Map(),loops=new Map(),gains=new Map(),widths=new Map();
    for(const e of events)for(const {sample:s} of e.parts){
      const length=Math.min(s.seconds,e.skip+(e.end-e.t+s.lead+FADE[e.k]*5)*e.rate+.035);
      if(s.loop)loops.set(s.file,s.loop);
      gains.set(s.file,s.gain);widths.set(s.file,bank[e.k].width);
      needed.set(s.file,Math.max(length,needed.get(s.file)||0));
    }
    slot.keys=new Set(needed.keys());trim();
    const jobs=[...needed].filter(([key,len])=>!cache.has(key)||cache.get(key).duration+.01<len);
    const seconds=jobs.reduce((sum,job)=>sum+job[1],0);
    const sampleRate=[44100,32000,24000,22050,16000].find(rate=>bytes()+seconds*rate*sampleBytes+jobs.length*8<=budget);
    if(!sampleRate)throw Error('Q2 score exceeds decoded memory budget: '+id);
    if(!decoders.has(sampleRate))decoders.set(sampleRate,new OfflineAudioContext(2,1,sampleRate));
    const decoder=decoders.get(sampleRate);
    // Six downloads run ahead of the decoder: on a slow line one at a time took many seconds.
    const coming=new Map(),fetchFrom=i=>{for(const [key] of jobs.slice(i,i+6))if(!coming.has(key)){const p=read('samples/'+key+'.m4a');p.catch(()=>{});coming.set(key,p);}};
    for(const [i,[key,len]] of jobs.entries()){
      if(slots.get(id)!==slot)return;
      fetchFrom(i);const ab=await coming.get(key);coming.delete(key);
      if(slots.get(id)!==slot)return;
      const full=await decoder.decodeAudioData(ab);
      if(slots.get(id)!==slot)return;
      const frames=Math.min(full.length,Math.ceil(len*sampleRate));
      const buf=frames===full.length?full:decoder.createBuffer(2,frames,sampleRate);
      for(let ch=0;ch<2;ch++){
        const channel=buf.getChannelData(ch);
        if(ch===0){ // even loudness, steady seat, a narrower picture
          const [a,b]=[full.getChannelData(0),full.getChannelData(full.numberOfChannels>1?1:0)],[gl,gr]=gains.get(key),w=widths.get(key),R=buf.getChannelData(1);
          for(let i=0;i<frames;i++){const l=a[i]*gl,r=b[i]*gr,m=(l+r)/2,d=(l-r)/2*w;channel[i]=m+d;R[i]=m-d;}
        }
        // Match the seam in decoded PCM. AAC priming and resampling vary by browser.
        if(loops.has(key)){
          const [a,b]=loops.get(key).map(t=>Math.round(t*sampleRate));
          if(b<frames){
            const count=Math.min(a,Math.round(.072*sampleRate));
            for(let i=0;i<count;i++){
              const w=.5-.5*Math.cos(Math.PI*i/(count-1));
              channel[b-count+i]=(1-w)*channel[b-count+i]+w*channel[a-count+i];
            }
          }
        }
      }
      cache.set(key,buf);peak=Math.max(peak,bytes());
    }
    if(slots.get(id)===slot){slot.events=events;slot.gain=score.g;}
  }
  function load(id){
    if(slots.has(id))return slots.get(id).promise;
    if(active===null && slots.size===2)slots.clear();
    if(slots.size===2)slots.delete([...slots.keys()].find(x=>x!==active));
    const slot={};slots.set(id,slot);trim();
    slot.promise=pending.then(()=>prepare(id,slot)).catch(err=>{
      if(slots.get(id)===slot)slots.delete(id);trim();throw err;
    });
    pending=slot.promise.catch(()=>{});
    return slot.promise;
  }
  function play(id,sec=0){
    const slot=slots.get(id);
    if(!slot?.events)throw Error('Await load('+id+') before play');
    if(!Number.isFinite(sec)||sec<0||sec>=60)throw RangeError('Invalid second');
    const minute=Number(id.slice(0,2))*60+Number(id.slice(2));
    active=id;
    for(const key of slots.keys()){
      const other=Number(key.slice(0,2))*60+Number(key.slice(2));
      if(key!==id && other!==(minute+1)%1440)slots.delete(key);
    }
    trim();
    for(const track of tracks)if(track.more)hush(track,.35); // somebody went on before the end; a minute that has given all its notes may ring
    const origin=ac.currentTime-sec,bus=ac.createGain(),seats={};
    const hall=ac.createGain();
    bus.gain.value=hall.gain.value=slot.gain;bus.connect(master);hall.connect(room);
    const track={bus,hall,near:[],nodes:new Set(),more:true};tracks.add(track);
    function finish(){
      if(track.nodes.size||track.more)return;
      bus.disconnect();hall.disconnect();track.near.forEach(n=>n.disconnect());tracks.delete(track);
    }
    { // the air of the hall is there before the first note and stays a little after the last one
      const src=ac.createBufferSource(),g=ac.createGain(),from=ac.currentTime,last=slot.events.reduce((m,e)=>Math.max(m,e.end),0),till=Math.max(from+1.2,origin+Math.min(59.95,last+3.2));
      src.buffer=airOf();src.loop=true;src.loopEnd=src.buffer.duration-.5;
      g.gain.setValueAtTime(0,from);g.gain.linearRampToValueAtTime(1,from+.9);g.gain.setValueAtTime(1,Math.max(from+.95,till-2.6));g.gain.linearRampToValueAtTime(0,till);
      src.connect(g).connect(master);track.near.push(g);track.nodes.add(src);
      src.onended=()=>{track.nodes.delete(src);src.disconnect();finish();};
      src.start(from,(origin%6+6)%6);src.stop(till);
    }
    function note(e,part,now){
      const {sample,weight}=part,buf=cache.get(sample.file);if(!buf)return;
      const early=e.joinIn?0:sample.lead/e.rate,due=origin+e.t-early; // it starts before the beat so that we hear it on the beat
      const start=Math.max(now,due),elapsed=Math.max(0,start-due);
      const loop=sample.loop && buf.duration>=sample.loop[1] && !e.short;
      let offset=e.skip+elapsed*e.rate;
      if(loop && offset>=sample.loop[1]){
        const [a,b]=sample.loop;offset=a+(offset-a)%(b-a);
      }
      const natural=loop?Infinity:start+(buf.duration-offset)/e.rate;
      const end=Math.min(origin+e.end,natural),tau=FADE[e.k]*(e.short?.8:1);
      if(end-start<.002)return;
      const src=ac.createBufferSource(),env=ac.createGain();
      src.buffer=buf;src.playbackRate.value=e.rate;
      if(loop){src.loop=true;[src.loopStart,src.loopEnd]=sample.loop;}
      const seat=e.k+(e.short||e.touch===1?1:0);
      if(!seats[seat]){ // a short note ends in the room, so it gets more of it
        const pan=ac.createStereoPanner(),send=ac.createGain(),near=ac.createGain(),short=seat.endsWith('1');let head=pan;pan.pan.value=bank[e.k].pan;send.gain.value=SEND[e.k]*(e.k==='p'?(short?2.1:1.12):short?1.5:1);near.channelCount=1;near.channelCountMode='explicit';near.gain.value=slot.gain*NEAR[e.k]*(short?1.2:1);
        if(FAR[e.k]){head=ac.createBiquadFilter();head.type='highshelf';head.frequency.value=4500;head.gain.value=FAR[e.k];head.connect(pan);}
        for(const [type,hz,gain,q] of TONE[e.k]||[]){const f=ac.createBiquadFilter();f.type=type;f.frequency.value=hz;f.gain.value=gain;if(q)f.Q.value=q;f.connect(head);head=f;}
        pan.connect(bus);pan.connect(send).connect(hall);pan.connect(near).connect(wallsOf(e.k));track.near.push(near);seats[seat]=head;
      }
      const amp=weight*e.level,g=env.gain,long=e.end-e.t,sung='rfsa'.includes(e.k)&&!e.short;
      const attack=Math.min((end-start)*.45,elapsed>.001?.009:e.joinIn||(sung?Math.min(.03,.4*early+.004):.0015));
      // A held note lives: it opens, reaches its middle and lets go. from/to = a crescendo or diminuendo in percent.
      const breath=sung?clamp((long-(e.k==='a'?.2:.32))/(e.k==='a'?.7:1),0,1):0,deep=e.k==='a'?1.35:1,a0=(e.from??100)/100*(e.joinIn?1-.1*breath:1-.27*breath*deep),a1=(e.to??100)/100*(e.joinOut?1-.1*breath:1-.38*breath*deep),mid=((e.from??100)+(e.to??100))/200;
      const top=origin+e.t+Math.min(long*.45,1.3),shape=t=>t<=top?a0+(mid-a0)*clamp((t-origin-e.t)/Math.max(.01,top-origin-e.t),0,1):mid+(a1-mid)*clamp((t-top)/Math.max(.01,origin+e.end-top),0,1);
      g.setValueAtTime(0,start);
      g.linearRampToValueAtTime(amp*shape(start+attack),start+attack);
      const stop=e.joinOut?end-e.joinOut:end;
      if(breath&&top>start+attack+.01&&top<stop-.01)g.linearRampToValueAtTime(amp*shape(top),top);
      if(stop>start+attack+.001)g.linearRampToValueAtTime(amp*shape(stop),stop);
      let off;
      if(e.joinOut){g.linearRampToValueAtTime(0,end);off=end;}
      else if(end>=natural-.03){g.linearRampToValueAtTime(0,end);off=end;}
      else{off=Math.min(natural,end+tau*5);g.setTargetAtTime(0,end,tau);}
      if(e.color){
        const filter=ac.createBiquadFilter();filter.type='lowpass';
        const f=filter.frequency,hz=x=>Math.min(ac.sampleRate*.45,e.color*x);filter.Q.value=-3.01;
        if(breath){f.setValueAtTime(hz(.45+.55*a0*a0),start);f.linearRampToValueAtTime(hz(1.12),Math.max(start+.02,top));f.linearRampToValueAtTime(hz(.4+.6*a1*a1),Math.max(start+.03,stop));}else f.value=hz(1);
        src.connect(filter).connect(env);
      }else src.connect(env);
      env.connect(seats[seat]);
      src.onended=()=>{track.nodes.delete(src);src.disconnect();env.disconnect();finish();};
      src.start(start,offset);track.nodes.add(src);src.stop(off);scheduled++;
    }
    let i=0;
    function pump(){
      const now=ac.currentTime,at=now-origin;
      const limit=offline||globalThis.document?.hidden?60:at+3.4;
      while(i<slot.events.length && slot.events[i].t<=limit){
        const e=slot.events[i++];if(e.end<=at)continue;
        for(const part of e.parts)note(e,part,now);
      }
      track.more=i<slot.events.length;
      if(track.more)track.timer=setTimeout(pump,300);
      else{globalThis.document?.removeEventListener('visibilitychange',wake);finish();}
    }
    function wake(){clearTimeout(track.timer);pump();}
    track.wake=wake;
    if(!offline)globalThis.document?.addEventListener('visibilitychange',wake);
    pump();
  }
  function hush(track,fade){
    const now=ac.currentTime,until=now+Math.max(0,fade);
    clearTimeout(track.timer);track.more=false;globalThis.document?.removeEventListener('visibilitychange',track.wake);
    for(const {gain:g} of [track.bus,track.hall,...track.near]){g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,until);}
    for(const src of track.nodes){
      src.stop(until);
      if(until===now){src.onended=null;src.disconnect();track.nodes.delete(src);}
    }
    if(!track.nodes.size){track.bus.disconnect();track.hall.disconnect();track.near.forEach(n=>n.disconnect());tracks.delete(track);}
  }
  function stop(fade=.1){
    active=null;for(const track of tracks)hush(track,fade);
  }
  function info(){
    return {active,loaded:[...slots.keys()].filter(k=>slots.get(k).events),voices:[...tracks].reduce((n,t)=>n+t.nodes.size,0),
      scheduled,samples:cache.size,bytes:bytes(),peakBytes:peak};
  }
  return {ready,has,load,play,stop,info};
}
