// is what the site plays exactly what the score files say, for all 1440 minutes?
import fs from 'node:fs'; import { parse, compile } from './score.mjs';
const R=new URL('..',import.meta.url).pathname; let n=0,bad=[]; for (let h=0;h<24;h++){const H=String(h).padStart(2,'0'),J=JSON.parse(fs.readFileSync(`${R}orchestra/scores/${H}.json`)); for(const id in J){n++; if(JSON.stringify(compile(parse(fs.readFileSync(`${R}scores/${id}.txt`,'utf8'),id)))!==JSON.stringify(J[id].n))bad.push(id);}}
console.log(n,'minutes compared, different:',bad.join(' ')||'none');
