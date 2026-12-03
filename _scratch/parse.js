const fs = require('fs');
const path = require('path');
const file = path.resolve(process.argv[2]);
const data = JSON.parse(fs.readFileSync(file,'utf8'));
const nodeId = process.argv[3] || Object.keys(data.nodes)[0];
const doc = data.nodes[nodeId].document;

function hex(c){ if(!c) return '?'; const r=Math.round((c.r||0)*255), g=Math.round((c.g||0)*255), b=Math.round((c.b||0)*255), a=c.a; return (a===undefined||a===1) ? `#${[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('')}` : `#${[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('')}@${Math.round(a*100)}`; }
function paint(f){ if(!f) return null; if(f.type==='SOLID') return hex(f.color); return f.type; }
function outline(n, depth){
  if(!n) return;
  const pad = '  '.repeat(depth);
  const type = n.type;
  if(type==='TEXT'){
    const s=n.style||{};
    const fill = paint((n.fills||[])[0]);
    const bb=n.absoluteBoundingBox||{};
    console.log(`${pad}T| ${s.fontFamily} ${s.fontWeight} ${s.fontSize}px ${s.textCase||''} | ${JSON.stringify(n.characters)} | ${fill} | x${Math.round(bb.x)} y${Math.round(bb.y)}`);
  } else {
    const fill = paint((n.fills||[])[0]);
    const bg = n.background && n.background[0] ? paint(n.background[0]) : null;
    const bb=n.absoluteBoundingBox||{};
    const extra = [];
    if(fill) extra.push(`f=${fill}`);
    if(bg) extra.push(`bg=${bg}`);
    if(/hero|header|footer|section|nav|cta|button|card|banner|feature|logo|grid|stats|metric|pill|tag/i.test(n.name||'')) extra.push(`"${n.name}"`);
    if(['FRAME','RECTANGLE','GROUP','COMPONENT','INSTANCE','SECTION','LINE','ELLIPSE','VECTOR','BOOLEAN_OPERATION'].includes(type))
      console.log(`${pad}${type} x${Math.round(bb.x)} y${Math.round(bb.y)} w${Math.round(bb.width)} h${Math.round(bb.height)} ${extra.join(' ')}`);
  }
  (n.children||[]).forEach(c=>outline(c,depth+1));
}
outline(doc,0);
