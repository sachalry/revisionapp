/* =========================================================
   MécaRevise — Révisions de Mécanique du Point (S1)
   Contenu basé sur : cours cinématique/dynamique/énergie/
   oscillateurs/ondes + TD1 à TD7 (énoncés + corrections)
   ========================================================= */

/* ---------------------- SCHÉMAS SVG (générés en JS) ---------------------- */
function arrowDefs(p){
  const colors = {muted:"var(--muted)",text:"var(--text)",accent:"var(--accent)",accent2:"var(--accent2)",good:"var(--good)",warn:"var(--warn)",bad:"var(--bad)"};
  return "<defs>"+Object.entries(colors).map(([name,col])=>
    `<marker id="${p}-${name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${col}"/></marker>`
  ).join("")+"</defs>";
}
function sampleCurve(f,xMin,xMax,yMin,yMax,n,box){
  const {w,h,padL,padR,padT,padB}=box;
  const plotW=w-padL-padR, plotH=h-padT-padB;
  let d="";
  for(let i=0;i<=n;i++){
    const x=xMin+(xMax-xMin)*i/n;
    const y=f(x);
    const px=padL+plotW*(x-xMin)/(xMax-xMin);
    const py=padT+plotH*(1-(y-yMin)/(yMax-yMin));
    d+=(i===0?"M":"L")+px.toFixed(2)+","+py.toFixed(2)+" ";
  }
  return d;
}
function toPx(x,y,xMin,xMax,yMin,yMax,box){
  const {w,h,padL,padR,padT,padB}=box;
  const plotW=w-padL-padR, plotH=h-padT-padB;
  return [padL+plotW*(x-xMin)/(xMax-xMin), padT+plotH*(1-(y-yMin)/(yMax-yMin))];
}

function diagCart(){
  const p="cart";
  return `<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="40" y1="200" x2="290" y2="200" stroke="var(--muted)" stroke-width="2" marker-end="url(#${p}-muted)"/>
    <line x1="40" y1="200" x2="40" y2="20" stroke="var(--muted)" stroke-width="2" marker-end="url(#${p}-muted)"/>
    <text x="296" y="205" fill="var(--text)" font-size="14">x</text>
    <text x="26" y="20" fill="var(--text)" font-size="14">y</text>
    <text x="20" y="216" fill="var(--text)" font-size="13">O</text>
    <line x1="200" y1="200" x2="200" y2="80" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="40" y1="80" x2="200" y2="80" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="40" y1="200" x2="200" y2="80" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#${p}-accent)"/>
    <circle cx="200" cy="80" r="4" fill="var(--accent)"/>
    <text x="208" y="76" fill="var(--accent)" font-size="14">M</text>
    <text x="192" y="216" fill="var(--text)" font-size="12">x</text>
    <text x="18" y="84" fill="var(--text)" font-size="12">y</text>
    <line x1="40" y1="200" x2="68" y2="200" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
    <text x="60" y="217" fill="var(--good)" font-size="12">ux</text>
    <line x1="40" y1="200" x2="40" y2="172" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
    <text x="8" y="178" fill="var(--good)" font-size="12">uy</text>
    <text x="108" y="134" fill="var(--accent)" font-size="13">OM</text>
  </svg>`;
}

function diagPolar(){
  const p="polar";
  const O=[50,200], M=[173,114];
  const ur=[M[0]+26,M[1]-18];
  const uth=[M[0]-18,M[1]-26];
  return `<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${O[0]}" y1="${O[1]}" x2="290" y2="${O[1]}" stroke="var(--muted)" stroke-width="2" marker-end="url(#${p}-muted)"/>
    <line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="20" stroke="var(--muted)" stroke-width="2" marker-end="url(#${p}-muted)"/>
    <text x="296" y="${O[1]+5}" fill="var(--text)" font-size="14">x</text>
    <text x="${O[0]+8}" y="20" fill="var(--text)" font-size="14">y</text>
    <text x="${O[0]-18}" y="${O[1]+16}" fill="var(--text)" font-size="13">O</text>
    <path d="M ${O[0]+40} ${O[1]} A 40 40 0 0 0 ${O[0]+33} ${O[1]-26}" stroke="var(--warn)" stroke-width="2" fill="none"/>
    <text x="${O[0]+46}" y="${O[1]-18}" fill="var(--warn)" font-size="13">θ</text>
    <line x1="${O[0]}" y1="${O[1]}" x2="${M[0]}" y2="${M[1]}" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#${p}-accent)"/>
    <text x="${(O[0]+M[0])/2-6}" y="${(O[1]+M[1])/2+16}" fill="var(--accent)" font-size="13">r</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${uth[0]}" y2="${uth[1]}" stroke="var(--accent2)" stroke-width="2.5" marker-end="url(#${p}-accent2)"/>
    <text x="${uth[0]-26}" y="${uth[1]-4}" fill="var(--accent2)" font-size="12">uθ</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${ur[0]}" y2="${ur[1]}" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
    <text x="${ur[0]+6}" y="${ur[1]-2}" fill="var(--good)" font-size="12">ur</text>
    <circle cx="${M[0]}" cy="${M[1]}" r="4" fill="var(--text)" stroke="var(--bg)" stroke-width="2"/>
    <text x="${M[0]+10}" y="${M[1]+22}" fill="var(--text)" font-size="14">M</text>
  </svg>`;
}

function diagIncline(){
  const p="inc";
  // Tout est calculé à partir des points réels (pas de coordonnées d'arc devinées à la main).
  const rampStart=[30,200], rampEnd=[250,70];
  const rd=[rampEnd[0]-rampStart[0], rampEnd[1]-rampStart[1]];
  const rl=Math.hypot(rd[0],rd[1]);
  const rampDir=[rd[0]/rl, rd[1]/rl]; // ≈ (0.861,-0.509)
  const horizDir=[1,0];
  const arcR=36;
  const arcA=[rampStart[0]+arcR*horizDir[0], rampStart[1]+arcR*horizDir[1]];
  const arcB=[rampStart[0]+arcR*rampDir[0], rampStart[1]+arcR*rampDir[1]];
  const bis=[horizDir[0]+rampDir[0], horizDir[1]+rampDir[1]];
  const bl=Math.hypot(bis[0],bis[1]);
  const labelPos=[rampStart[0]+(bis[0]/bl)*(arcR+16), rampStart[1]+(bis[1]/bl)*(arcR+16)];
  // bloc décalé perpendiculairement à la rampe, pour qu'il repose VISIBLEMENT dessus
  // (et non centré sur la ligne) ; normale sortante (vers le haut) ≈ (-0.509,-0.861)
  const normal=[rampDir[1], -rampDir[0]];
  const onLine=[150,140];
  const shift=22;
  const block=[onLine[0]+normal[0]*shift, onLine[1]+normal[1]*shift];
  return `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="30" y1="200" x2="270" y2="200" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="30" y1="200" x2="250" y2="70" stroke="var(--text)" stroke-width="3"/>
    <path d="M ${arcA[0].toFixed(1)} ${arcA[1].toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${arcB[0].toFixed(1)} ${arcB[1].toFixed(1)}" stroke="var(--warn)" stroke-width="1.5" fill="none"/>
    <text x="${labelPos[0].toFixed(1)}" y="${labelPos[1].toFixed(1)}" fill="var(--warn)" font-size="12">α</text>
    <circle cx="${block[0]}" cy="${block[1]}" r="9" fill="var(--card2)" stroke="var(--text)" stroke-width="1.5"/>
    <line x1="${block[0]}" y1="${block[1]}" x2="${block[0]}" y2="${block[1]+55}" stroke="var(--bad)" stroke-width="2.5" marker-end="url(#${p}-bad)"/>
    <text x="${block[0]+6}" y="${block[1]+68}" fill="var(--bad)" font-size="13">P</text>
    <line x1="${block[0]}" y1="${block[1]}" x2="${block[0]-29}" y2="${block[1]-53}" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#${p}-accent)"/>
    <text x="${block[0]-50}" y="${block[1]-56}" fill="var(--accent)" font-size="13">R</text>
    <line x1="${block[0]}" y1="${block[1]}" x2="${block[0]+61}" y2="${block[1]-34}" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
    <text x="${block[0]+66}" y="${block[1]-38}" fill="var(--good)" font-size="13">Fp</text>
    <line x1="${block[0]}" y1="${block[1]}" x2="${block[0]-44}" y2="${block[1]+24}" stroke="var(--accent2)" stroke-width="2.5" marker-end="url(#${p}-accent2)"/>
    <text x="${block[0]-70}" y="${block[1]+30}" fill="var(--accent2)" font-size="13">f</text>
  </svg>`;
}

function diagWork(){
  const p="work";
  // M est placé sur la partie montante de la trajectoire (pas au sommet, où la
  // tangente serait horizontale) ; la tangente y est calculée analytiquement pour
  // que f∥ soit réellement colinéaire à la courbe, et f⊥ réellement perpendiculaire.
  const M=[130,110];
  const tanAngle = -25*Math.PI/180; // tangente à ~25° au-dessus de l'horizontale
  const tHat=[Math.cos(tanAngle), Math.sin(tanAngle)];
  const nHat=[-tHat[1], tHat[0]]; // normale (rotation +90°)
  const fAngle = -65*Math.PI/180; // f fait 40° avec la tangente
  const fLen=68;
  const fVec=[fLen*Math.cos(fAngle), fLen*Math.sin(fAngle)];
  const fPar = fVec[0]*tHat[0]+fVec[1]*tHat[1];
  const fPerp = fVec[0]*nHat[0]+fVec[1]*nHat[1];
  const fTip=[M[0]+fVec[0], M[1]+fVec[1]];
  const parTip=[M[0]+fPar*tHat[0], M[1]+fPar*tHat[1]];
  const perpTip=[M[0]+fPerp*nHat[0], M[1]+fPerp*nHat[1]];
  // Courbe passant par M avec la tangente ci-dessus (raccord tangent exact)
  const ctrl1=[M[0]-60*tHat[0], M[1]-60*tHat[1]];
  const d = `M20,190 Q${ctrl1[0].toFixed(1)},${ctrl1[1].toFixed(1)} ${M[0]},${M[1]} Q230,40 320,140`;
  return `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <path d="${d}" stroke="var(--muted)" stroke-width="2" fill="none"/>
    <line x1="${parTip[0].toFixed(1)}" y1="${parTip[1].toFixed(1)}" x2="${fTip[0].toFixed(1)}" y2="${fTip[1].toFixed(1)}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="${perpTip[0].toFixed(1)}" y1="${perpTip[1].toFixed(1)}" x2="${fTip[0].toFixed(1)}" y2="${fTip[1].toFixed(1)}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="${M[0]}" y1="${M[1]}" x2="${parTip[0].toFixed(1)}" y2="${parTip[1].toFixed(1)}" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
    <text x="${parTip[0]+8}" y="${parTip[1]+14}" fill="var(--good)" font-size="13">f∥</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${perpTip[0].toFixed(1)}" y2="${perpTip[1].toFixed(1)}" stroke="var(--warn)" stroke-width="2.5" marker-end="url(#${p}-warn)"/>
    <text x="${perpTip[0]-34}" y="${perpTip[1]+4}" fill="var(--warn)" font-size="13">f⊥</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${fTip[0].toFixed(1)}" y2="${fTip[1].toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#${p}-accent)"/>
    <text x="${fTip[0]+8}" y="${fTip[1]-4}" fill="var(--accent)" font-size="14">f</text>
    <circle cx="${M[0]}" cy="${M[1]}" r="4" fill="var(--text)"/>
    <text x="${M[0]-4}" y="${M[1]+22}" fill="var(--text)" font-size="13">M</text>
  </svg>`;
}

function springZigzag(x1,x2,y,amp,n){
  const seg=(x2-x1)/n;
  let pts=[`${x1},${y}`];
  for(let i=1;i<n;i++){
    pts.push(`${(x1+i*seg).toFixed(1)},${(y+(i%2===0?amp:-amp)).toFixed(1)}`);
  }
  pts.push(`${x2},${y}`);
  return pts.join(" ");
}
function diagSpring(){
  const p="spr";
  // Les flèches de force sont tracées AU-DESSUS de l'axe du ressort (avec un petit
  // connecteur en pointillés) pour ne jamais croiser les dents du zigzag.
  return `<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <g>
      <rect x="18" y="34" width="8" height="34" fill="var(--muted)"/>
      <polyline points="${springZigzag(26,150,51,8,10)}" stroke="var(--text)" stroke-width="2" fill="none"/>
      <circle cx="164" cy="51" r="10" fill="var(--card2)" stroke="var(--text)" stroke-width="1.5"/>
      <text x="70" y="22" fill="var(--muted)" font-size="12">longueur naturelle ℓ0</text>
    </g>
    <g>
      <rect x="18" y="100" width="8" height="34" fill="var(--muted)"/>
      <polyline points="${springZigzag(26,105,117,8,7)}" stroke="var(--text)" stroke-width="2" fill="none"/>
      <circle cx="119" cy="117" r="10" fill="var(--card2)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="119" y1="107" x2="119" y2="93" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="119" y1="93" x2="165" y2="93" stroke="var(--good)" stroke-width="2.5" marker-end="url(#${p}-good)"/>
      <text x="100" y="80" fill="var(--good)" font-size="12">F (comprimé → pousse)</text>
    </g>
    <g>
      <rect x="18" y="166" width="8" height="34" fill="var(--muted)"/>
      <polyline points="${springZigzag(26,195,183,8,12)}" stroke="var(--text)" stroke-width="2" fill="none"/>
      <circle cx="209" cy="183" r="10" fill="var(--card2)" stroke="var(--text)" stroke-width="1.5"/>
      <line x1="209" y1="173" x2="209" y2="159" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="209" y1="159" x2="165" y2="159" stroke="var(--bad)" stroke-width="2.5" marker-end="url(#${p}-bad)"/>
      <text x="95" y="212" fill="var(--bad)" font-size="12">F (étiré → rappelle)</text>
    </g>
  </svg>`;
}

function diagOscGraph(){
  const p="osc";
  const box={w:320,h:190,padL:44,padR:16,padT:22,padB:34};
  const xMin=0,xMax=2,yMin=-1.3,yMax=1.3;
  const d=sampleCurve(x=>Math.cos(2*Math.PI*x),xMin,xMax,yMin,yMax,160,box);
  const [,oy]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [,yA]=toPx(0,1,xMin,xMax,yMin,yMax,box);
  const [,yNA]=toPx(0,-1,xMin,xMax,yMin,yMax,box);
  const [xT0a]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [xT0b]=toPx(1,0,xMin,xMax,yMin,yMax,box);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${box.padL}" y1="${oy}" x2="${box.w-box.padR}" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#${p}-muted)"/>
    <line x1="${box.padL}" y1="${box.h-box.padB}" x2="${box.padL}" y2="${box.padT}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#${p}-muted)"/>
    <line x1="${box.padL}" y1="${yA}" x2="${box.w-box.padR}" y2="${yA}" stroke="var(--warn)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="${box.padL}" y1="${yNA}" x2="${box.w-box.padR}" y2="${yNA}" stroke="var(--warn)" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <text x="${box.w-box.padR-8}" y="${oy-6}" fill="var(--text)" font-size="12">t</text>
    <text x="${box.padL-30}" y="${box.padT+2}" fill="var(--text)" font-size="12">x(t)</text>
    <text x="${box.padL-24}" y="${yA+4}" fill="var(--warn)" font-size="11">A</text>
    <text x="${box.padL-28}" y="${yNA+4}" fill="var(--warn)" font-size="11">-A</text>
    <line x1="${xT0a}" y1="${box.h-10}" x2="${xT0b}" y2="${box.h-10}" stroke="var(--good)" stroke-width="1.5"/>
    <text x="${(xT0a+xT0b)/2-10}" y="${box.h-14}" fill="var(--good)" font-size="11">T0</text>
  </svg>`;
}

function diagEnergyGraph(){
  const p="nrg";
  const box={w:320,h:190,padL:44,padR:16,padT:22,padB:34};
  const xMin=0,xMax=1.0,yMin=0,yMax=1.18;
  const dEc=sampleCurve(x=>Math.sin(2*Math.PI*x)**2,xMin,xMax,yMin,yMax,160,box);
  const dEp=sampleCurve(x=>Math.cos(2*Math.PI*x)**2,xMin,xMax,yMin,yMax,160,box);
  const [,oy]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [,yEm]=toPx(0,1,xMin,xMax,yMin,yMax,box);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${box.padL}" y1="${oy}" x2="${box.w-box.padR}" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#${p}-muted)"/>
    <line x1="${box.padL}" y1="${box.h-box.padB}" x2="${box.padL}" y2="${box.padT}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#${p}-muted)"/>
    <line x1="${box.padL}" y1="${yEm}" x2="${box.w-box.padR}" y2="${yEm}" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>
    <path d="${dEc}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <path d="${dEp}" fill="none" stroke="var(--accent2)" stroke-width="2.5"/>
    <text x="${box.w-box.padR-8}" y="${oy-6}" fill="var(--text)" font-size="12">t</text>
    <rect x="${box.w-110}" y="10" width="9" height="9" fill="var(--accent)"/><text x="${box.w-97}" y="18" fill="var(--accent)" font-size="11">Ec</text>
    <rect x="${box.w-70}" y="10" width="9" height="9" fill="var(--accent2)"/><text x="${box.w-57}" y="18" fill="var(--accent2)" font-size="11">Ep</text>
    <rect x="${box.w-32}" y="10" width="9" height="9" fill="var(--warn)"/><text x="${box.w-19}" y="18" fill="var(--warn)" font-size="11">Em</text>
  </svg>`;
}

function diagWave(){
  const p="wav";
  const box={w:320,h:190,padL:30,padR:16,padT:22,padB:40};
  const xMin=0,xMax=2.5,yMin=-1.3,yMax=1.3;
  const d=sampleCurve(x=>Math.cos(2*Math.PI*x),xMin,xMax,yMin,yMax,180,box);
  const [,oy]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [,yA]=toPx(0,1,xMin,xMax,yMin,yMax,box);
  const [xl0]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [xl1]=toPx(1,0,xMin,xMax,yMin,yMax,box);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${box.padL}" y1="${oy}" x2="${box.w-box.padR}" y2="${oy}" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#${p}-muted)"/>
    <line x1="${box.padL}" y1="${yA}" x2="${box.w-box.padR}" y2="${yA}" stroke="var(--warn)" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <text x="${box.w-box.padR-8}" y="${oy-6}" fill="var(--text)" font-size="12">x</text>
    <text x="${box.padL+4}" y="${yA-6}" fill="var(--warn)" font-size="11">A</text>
    <line x1="${xl0}" y1="${box.h-14}" x2="${xl1}" y2="${box.h-14}" stroke="var(--good)" stroke-width="1.5"/>
    <text x="${(xl0+xl1)/2-10}" y="${box.h-18}" fill="var(--good)" font-size="11">λ</text>
  </svg>`;
}

function diagStanding(){
  const p="std";
  const box={w:320,h:170,padL:24,padR:24,padT:20,padB:40};
  const xMin=0,xMax=1,yMin=-1.2,yMax=1.2;
  const d=sampleCurve(x=>Math.sin(2*Math.PI*x),xMin,xMax,yMin,yMax,160,box);
  const [,oy]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [x0]=toPx(0,0,xMin,xMax,yMin,yMax,box);
  const [x25]=toPx(0.25,0,xMin,xMax,yMin,yMax,box);
  const [x5]=toPx(0.5,0,xMin,xMax,yMin,yMax,box);
  const [x75]=toPx(0.75,0,xMin,xMax,yMin,yMax,box);
  const [x1]=toPx(1,0,xMin,xMax,yMin,yMax,box);
  return `<svg viewBox="0 0 ${box.w} ${box.h}" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${box.padL}" y1="${oy}" x2="${box.w-box.padR}" y2="${oy}" stroke="var(--muted)" stroke-width="1"/>
    <line x1="${x0}" y1="${oy-14}" x2="${x0}" y2="${oy+14}" stroke="var(--text)" stroke-width="3"/>
    <line x1="${x1}" y1="${oy-14}" x2="${x1}" y2="${oy+14}" stroke="var(--text)" stroke-width="3"/>
    <path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    <circle cx="${x0}" cy="${oy}" r="4" fill="var(--bad)"/>
    <circle cx="${x5}" cy="${oy}" r="4" fill="var(--bad)"/>
    <circle cx="${x1}" cy="${oy}" r="4" fill="var(--bad)"/>
    <text x="${x25-14}" y="${oy-30}" fill="var(--good)" font-size="11">ventre</text>
    <text x="${x75-14}" y="${oy+42}" fill="var(--good)" font-size="11">ventre</text>
    <text x="${x5-10}" y="${oy+28}" fill="var(--bad)" font-size="11">nœud</text>
    <line x1="${x0}" y1="${box.h-12}" x2="${x1}" y2="${box.h-12}" stroke="var(--muted)" stroke-width="1.5"/>
    <text x="${(x0+x1)/2-5}" y="${box.h-16}" fill="var(--muted)" font-size="11">L</text>
  </svg>`;
}

function diagPendulum(){
  const p="pen";
  const O=[170,24], M=[250,135];
  const Tend=[O[0]+(M[0]-O[0])*0.32, O[1]+(M[1]-O[1])*0.32];
  // Arc d'angle θ calculé à partir de la verticale (O vers le bas) et de la direction
  // réelle du fil (O vers M), au lieu de coordonnées devinées à la main.
  const vDown=[0,1];
  const sd=[M[0]-O[0], M[1]-O[1]];
  const sl=Math.hypot(sd[0],sd[1]);
  const stringDir=[sd[0]/sl, sd[1]/sl];
  const arcR=34;
  const arcA=[O[0]+arcR*vDown[0], O[1]+arcR*vDown[1]];
  const arcB=[O[0]+arcR*stringDir[0], O[1]+arcR*stringDir[1]];
  const bis=[vDown[0]+stringDir[0], vDown[1]+stringDir[1]];
  const bl=Math.hypot(bis[0],bis[1]);
  const labelPos=[O[0]+(bis[0]/bl)*(arcR+16), O[1]+(bis[1]/bl)*(arcR+16)];
  return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
    ${arrowDefs(p)}
    <line x1="${O[0]}" y1="${O[1]}" x2="${O[0]}" y2="190" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 3"/>
    <circle cx="${O[0]}" cy="${O[1]}" r="4" fill="var(--text)"/>
    <text x="${O[0]-14}" y="${O[1]-8}" fill="var(--text)" font-size="12">O</text>
    <line x1="${O[0]}" y1="${O[1]}" x2="${M[0]}" y2="${M[1]}" stroke="var(--text)" stroke-width="2"/>
    <path d="M ${arcA[0].toFixed(1)} ${arcA[1].toFixed(1)} A ${arcR} ${arcR} 0 0 0 ${arcB[0].toFixed(1)} ${arcB[1].toFixed(1)}" stroke="var(--warn)" stroke-width="2" fill="none"/>
    <text x="${labelPos[0].toFixed(1)}" y="${labelPos[1].toFixed(1)}" fill="var(--warn)" font-size="13">θ</text>
    <circle cx="${M[0]}" cy="${M[1]}" r="11" fill="var(--card2)" stroke="var(--text)" stroke-width="1.5"/>
    <text x="${M[0]+14}" y="${M[1]+4}" fill="var(--text)" font-size="13">M</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${M[0]}" y2="${M[1]+55}" stroke="var(--bad)" stroke-width="2.5" marker-end="url(#${p}-bad)"/>
    <text x="${M[0]+6}" y="${M[1]+68}" fill="var(--bad)" font-size="13">P</text>
    <line x1="${M[0]}" y1="${M[1]}" x2="${Tend[0]}" y2="${Tend[1]}" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#${p}-accent)"/>
    <text x="${Tend[0]+6}" y="${Tend[1]-8}" fill="var(--accent)" font-size="13">T</text>
  </svg>`;
}

const DIAGRAMS = {
  cart: diagCart(), polar: diagPolar(), incline: diagIncline(), work: diagWork(),
  spring: diagSpring(), oscgraph: diagOscGraph(), energygraph: diagEnergyGraph(),
  wave: diagWave(), standing: diagStanding(), pendulum: diagPendulum()
};
function diagramCard(title, key, caption){
  return {
    type: "diagram",
    label: "Schéma",
    title: title,
    html: `<div class="diagram-box">${DIAGRAMS[key]}</div><div class="diagram-caption">${caption}</div>`
  };
}

/* ---------------------- DONNÉES : COURS ---------------------- */
const COURS = {
  cinematique: {
    title: "Cinématique cartésienne",
    sections: [
      {
        type: "def",
        label: "Définition",
        title: "Point matériel, référentiel, système de coordonnées",
        html: `<ul class="tight">
          <li><b>Point matériel</b> : système dont on néglige l'extension spatiale et la rotation propre (dépend du problème étudié).</li>
          <li><b>Référentiel</b> : repère d'espace et de temps choisi (terrestre, géocentrique, héliocentrique...). Il est <b>galiléen</b> s'il ne subit aucune accélération.</li>
          <li><b>Système de coordonnées</b> : outil pour repérer un point M dans l'espace (cartésien, polaire...).</li>
        </ul>`
      },
      {
        type: "formula",
        label: "Coordonnées cartésiennes",
        title: "Vecteur position, vitesse, accélération",
        html: `<p>Base fixe \\((\\vec{u_x};\\vec{u_y})\\) orthonormée directe.</p>
        <div class="formula-box">\\(\\vec{OM}(t) = x\\,\\vec{u_x} + y\\,\\vec{u_y}\\)</div>
        <div class="formula-box">\\(\\vec{v}(t) = \\dfrac{d\\vec{OM}}{dt} = \\dot{x}\\,\\vec{u_x} + \\dot{y}\\,\\vec{u_y}\\), \\quad \\(\\|\\vec v\\| = \\sqrt{\\dot x^2+\\dot y^2}\\)</div>
        <div class="formula-box">\\(\\vec{a}(t) = \\dfrac{d\\vec{v}}{dt} = \\ddot{x}\\,\\vec{u_x} + \\ddot{y}\\,\\vec{u_y}\\)</div>
        <p>Adapté à la majorité des mouvements <b>plans</b>, sauf les mouvements circulaires (→ polaire).</p>`
      },
      diagramCard("Repère cartésien", "cart", "Le point M est repéré par (x,y). Le vecteur position \\(\\vec{OM}\\) se décompose sur la base fixe \\((\\vec u_x,\\vec u_y)\\)."),
      {
        type: "def",
        label: "À retenir",
        title: "Effet de l'accélération sur le mouvement (signe de v·a)",
        html: `<ul class="tight">
          <li>\\(\\vec v\\cdot\\vec a > 0\\) → mouvement <b>accéléré</b></li>
          <li>\\(\\vec v\\cdot\\vec a = 0\\) → vitesse constante en norme, seule la <b>trajectoire</b> change (si \\(a\\ne 0\\))</li>
          <li>\\(\\vec v\\cdot\\vec a < 0\\) → mouvement <b>décéléré</b></li>
          <li>Si \\(\\vec v\\) et \\(\\vec a\\) colinéaires → trajectoire rectiligne, pas de changement de direction.</li>
        </ul>`
      },
      {
        type: "formula",
        label: "Exemple classique",
        title: "Chute libre (sans frottement)",
        html: `<p>PFD : \\(\\vec P = m\\vec a \\Rightarrow a = -g\\).</p>
        <div class="formula-box">\\(v(t) = -gt + v_0\\)</div>
        <div class="formula-box">\\(y(t) = -\\dfrac{g t^2}{2} + v_0 t + y_0\\)</div>
        <p>Vitesse au sol : \\(v = \\sqrt{2gh}\\) (retrouvée aussi par le théorème de l'énergie cinétique).</p>`
      },
      {
        type: "def",
        label: "Mouvement parabolique (tir / projectile)",
        title: "Méthode type (TD1, TD3)",
        html: `<ol class="tight">
          <li>Cadre d'étude : référentiel terrestre supposé galiléen, système = point matériel, coordonnées cartésiennes.</li>
          <li>PFD → seule force : le poids → \\(\\vec a = (0,-g)\\).</li>
          <li>Intégration : \\(v_x=v_0\\cos\\alpha\\) (constant), \\(v_y = -gt+v_0\\sin\\alpha\\).</li>
          <li>Position : \\(x(t)=v_0\\cos\\alpha\\,t\\), \\(y(t)=v_0\\sin\\alpha\\,t-\\tfrac{g}{2}t^2\\).</li>
          <li>Trajectoire \\(y(x)\\) : en éliminant t, c'est une <b>parabole</b>.</li>
          <li>Portée : \\(x_{max}=\\dfrac{2v_0^2\\cos\\alpha\\sin\\alpha}{g}\\). Sommet quand \\(v_y=0\\).</li>
        </ol>`
      }
    ]
  },

  polaire: {
    title: "Cinématique polaire",
    sections: [
      {
        type: "def",
        label: "Définition",
        title: "Coordonnées polaires (r, θ)",
        html: `<ul class="tight">
          <li>\\(r\\) : distance OM (toujours \\(>0\\))</li>
          <li>\\(\\theta\\) : angle orienté entre \\(\\vec{OM}\\) et \\(\\vec{u_x}\\)</li>
          <li>Base mobile \\((\\vec{u_r};\\vec{u_\\theta})\\) orthonormée directe, \\(\\vec u_\\theta\\) = rotation de \\(\\vec u_r\\) de \\(+\\pi/2\\).</li>
        </ul>
        <div class="formula-box">\\(\\vec{OM} = r\\,\\vec{u_r}\\)</div>
        <p>Adapté aux mouvements <b>circulaires</b>.</p>`
      },
      diagramCard("Repère polaire", "polar", "Base mobile \\((\\vec u_r,\\vec u_\\theta)\\) : \\(\\vec u_r\\) pointe de O vers M, \\(\\vec u_\\theta\\) lui est perpendiculaire (rotation de +90°)."),
      {
        type: "formula",
        label: "Dérivées de la base mobile — résultat clé",
        title: "Vitesse et accélération en polaire",
        html: `<div class="formula-box">\\(\\dfrac{d\\vec u_r}{dt} = \\dot\\theta\\,\\vec u_\\theta \\qquad \\dfrac{d\\vec u_\\theta}{dt} = -\\dot\\theta\\,\\vec u_r\\)</div>
        <div class="formula-box">\\(\\vec v(t) = \\dot r\\,\\vec u_r + r\\dot\\theta\\,\\vec u_\\theta\\)</div>
        <div class="formula-box">\\(\\vec a(t) = (\\ddot r - r\\dot\\theta^2)\\,\\vec u_r + (2\\dot r\\dot\\theta + r\\ddot\\theta)\\,\\vec u_\\theta\\)</div>
        <p><b>Cas particulier mouvement circulaire</b> (r = cste) : \\(\\vec v = r\\dot\\theta\\,\\vec u_\\theta\\) (norme \\(v=r\\omega\\)), \\(\\vec a = -r\\dot\\theta^2\\,\\vec u_r\\) (accélération centripète, norme \\(a=\\dfrac{v^2}{r}=r\\omega^2\\)).</p>`
      },
      {
        type: "def",
        label: "Application : satellite (TD5)",
        title: "Orbite circulaire — vitesse et période",
        html: `<p>PFD avec la gravitation projetée en polaire montre que \\(\\dot\\theta=\\omega=\\)cste (pas de composante sur \\(\\vec u_\\theta\\)), puis :</p>
        <div class="formula-box">\\(v = \\sqrt{\\dfrac{G M_T}{r}}\\) \\quad avec \\(r=R_T+h\\)</div>
        <div class="formula-box">\\(T = \\dfrac{2\\pi r}{v} = 2\\pi r\\sqrt{\\dfrac{r}{GM_T}}\\)</div>`
      }
    ]
  },

  dynamique: {
    title: "Dynamique (lois de Newton & forces)",
    sections: [
      {
        type: "def",
        label: "Les 3 principes de Newton",
        title: "Postulats fondamentaux",
        html: `<ul class="tight">
          <li><b>1er principe (inertie)</b> : dans un référentiel galiléen, un point matériel isolé reste au repos ou en MRU.</li>
          <li><b>2e principe (PFD)</b> : \\(\\sum \\vec F_i = \\dfrac{d\\vec p}{dt}=m\\vec a\\) (masse constante). Quantité de mouvement \\(\\vec p = m\\vec v\\).</li>
          <li><b>3e principe (actions réciproques)</b> : \\(\\vec F_{1\\to2} = -\\vec F_{2\\to1}\\).</li>
        </ul>`
      },
      {
        type: "formula",
        label: "Catalogue de forces à connaître",
        title: "Expressions classiques",
        html: `<div class="formula-box">Gravitation : \\(\\vec F_{1\\to2} = G\\dfrac{m_1 m_2}{d^2}\\vec u_{12}\\), \\(G=6{,}67\\times10^{-11}\\,N.m^2.kg^{-2}\\)</div>
        <div class="formula-box">Poids : \\(\\vec P = m\\vec g\\), \\(g\\approx9{,}81\\,m.s^{-2}\\)</div>
        <div class="formula-box">Coulomb : \\(\\vec F_{1\\to2}=k\\dfrac{q_1q_2}{d^2}\\vec u_{12}\\), \\(k\\approx9\\times10^9\\,N.m^2.C^{-2}\\)</div>
        <div class="formula-box">Frottement fluide : \\(\\vec f = -\\alpha\\vec v\\) (s'oppose toujours au mouvement)</div>
        <div class="formula-box">Ressort (rappel) : \\(\\vec F = -k\\Delta\\ell\\,\\vec u\\), avec \\(\\Delta\\ell=\\ell-\\ell_0\\)</div>
        <p><b>Réaction normale</b> \\(\\vec R\\) et <b>tension de fil</b> \\(\\vec T\\) : pas de formule générale, à déterminer au cas par cas (toujours ⟂ au support pour R).</p>`
      },
      diagramCard("Bilan des forces sur un plan incliné", "incline", "Exemple type (TD4, robot) : poids P, réaction normale R, poussée motrice Fp et frottement f — à projeter sur les axes du plan incliné."),
      {
        type: "def",
        label: "Méthode de résolution type",
        title: "Les étapes d'un exercice de dynamique",
        html: `<ol class="tight">
          <li>Définir le <b>cadre d'étude</b> : référentiel (souvent terrestre galiléen), système, coordonnées.</li>
          <li>Faire le <b>bilan des forces</b> (schéma).</li>
          <li>Appliquer le <b>PFD</b> : \\(\\sum \\vec F_i = m\\vec a\\).</li>
          <li><b>Projeter</b> sur les axes pertinents → équation(s) différentielle(s).</li>
          <li><b>Intégrer</b> pour obtenir v(t) puis x(t), à l'aide des <b>conditions initiales</b>.</li>
        </ol>
        <p>Avec frottement \\(\\vec f=-\\alpha\\vec v\\), on obtient typiquement \\(\\dfrac{dv}{dt}+\\dfrac{v}{\\tau}=-g\\) avec \\(\\tau=m/\\alpha\\) : équation différentielle d'ordre 1, solution homogène + particulière.</p>`
      }
    ]
  },

  energie: {
    title: "Étude énergétique",
    sections: [
      {
        type: "formula",
        label: "Travail et puissance",
        title: "Définitions",
        html: `<div class="formula-box">\\(W_{A\\to B} = \\displaystyle\\int_{\\mathcal C} \\vec f\\cdot d\\vec \\ell\\) \\quad (si \\(\\vec f\\) constante : \\(W_{AB}=\\vec f\\cdot\\vec{AB}\\))</div>
        <div class="formula-box">\\(P = \\dfrac{dW}{dt} = \\vec f \\cdot \\vec v\\)</div>
        <ul class="tight">
          <li>\\(W>0\\) : travail <b>moteur</b> (accélère)</li>
          <li>\\(W=0\\) : force ⟂ trajectoire (change juste la direction)</li>
          <li>\\(W<0\\) : travail <b>résistant</b> (ralentit)</li>
        </ul>`
      },
      diagramCard("Décomposition d'une force le long d'une trajectoire", "work", "La force \\(\\vec f\\) se décompose en une composante tangentielle \\(\\vec f_\\parallel\\) (fait varier la vitesse → travail) et une composante normale \\(\\vec f_\\perp\\) (fait varier la trajectoire, ne travaille pas)."),
      {
        type: "formula",
        label: "Les deux théorèmes à connaître par cœur",
        title: "TEC et TEM",
        html: `<div class="formula-box"><b>Théorème de l'énergie cinétique (TEC)</b><br>\\(\\sum_i W_i = \\Delta E_c = \\tfrac12 m v_B^2 - \\tfrac12 m v_A^2\\)</div>
        <div class="formula-box"><b>Théorème de l'énergie mécanique (TEM)</b><br>\\(E_M = E_c + E_p = \\text{cste}\\) (si toutes les forces non conservatives ne travaillent pas)</div>
        <p>Énergie potentielle de pesanteur : \\(E_p = mgh\\). Énergie potentielle élastique : \\(E_{pe}=\\tfrac12 k x^2\\).</p>
        <p><b>Astuce</b> : TEM utilisable seulement si système conservatif (pas de frottement qui travaille, ou alors on repasse par TEC en incluant leur travail négatif).</p>`
      },
      {
        type: "def",
        label: "Méthode",
        title: "Quand utiliser TEC vs TEM ?",
        html: `<ul class="tight">
          <li><b>TEC</b> : toujours valable, fait intervenir <i>toutes</i> les forces (y compris frottements, moteur...).</li>
          <li><b>TEM</b> : plus rapide, mais seulement si l'énergie mécanique se conserve (pas de frottement qui dissipe).</li>
          <li>Exemple chute libre : \\(v_{sol}=\\sqrt{2gh}\\) retrouvé des deux façons (voir Exercices).</li>
        </ul>`
      }
    ]
  },

  oscillateurs: {
    title: "Systèmes oscillants",
    sections: [
      {
        type: "formula",
        label: "Oscillateur harmonique (sans frottement)",
        title: "Équation différentielle & solution",
        html: `<p>PFD projeté sur l'axe du ressort → <b>équation canonique</b> :</p>
        <div class="formula-box">\\(\\ddot x + \\omega_0^2 x = 0\\), \\quad \\(\\omega_0=\\sqrt{\\dfrac{k}{m}}\\)</div>
        <div class="formula-box">Solution : \\(x(t)=A\\cos(\\omega_0 t)+B\\sin(\\omega_0 t) = A\\cos(\\omega_0 t+\\varphi)\\)</div>
        <p>A, B (ou A, φ) déterminés par les <b>conditions initiales</b> \\(x(0)\\) et \\(\\dot x(0)\\).</p>
        <div class="formula-box">Période propre : \\(T_0=\\dfrac{2\\pi}{\\omega_0}=2\\pi\\sqrt{\\dfrac{m}{k}}\\)</div>`
      },
      diagramCard("Système masse-ressort", "spring", "Selon que le ressort est comprimé ou étiré, la force de rappel change de sens mais tend toujours à ramener la masse vers la position d'équilibre (longueur naturelle)."),
      diagramCard("Allure de x(t)", "oscgraph", "Oscillation sinusoïdale d'amplitude A et de période propre T0, sans amortissement."),
      {
        type: "formula",
        label: "Lien avec l'énergie",
        title: "Conservation de l'énergie mécanique",
        html: `<div class="formula-box">\\(E_c=\\tfrac12 kA^2\\sin^2(\\omega_0t+\\varphi)\\), \\(E_{pe}=\\tfrac12 kA^2\\cos^2(\\omega_0t+\\varphi)\\)</div>
        <div class="formula-box">\\(E_M = E_c+E_{pe} = \\tfrac12 kA^2 = \\text{cste}\\)</div>
        <p>L'énergie totale est proportionnelle au <b>carré de l'amplitude</b>.</p>`
      },
      diagramCard("Énergies de l'oscillateur harmonique", "energygraph", "Ec et Ep oscillent en opposition (quand l'une est max, l'autre est nulle), leur somme Em reste constante."),
      {
        type: "def",
        label: "Avec frottement fluide",
        title: "Les 3 régimes (équation \\(\\ddot x+\\tfrac1\\tau\\dot x+\\omega_0^2x=0\\))",
        html: `<ul class="tight">
          <li><b>Pseudo-périodique</b> (\\(\\lambda<\\omega_0\\)) : \\(x(t)=e^{-\\lambda t}(A\\cos\\omega t+B\\sin\\omega t)\\) — oscillations amorties.</li>
          <li><b>Apériodique</b> (\\(\\lambda>\\omega_0\\)) : \\(x(t)=Ae^{r_1t}+Be^{r_2t}\\), \\(r_1,r_2<0\\) — retour lent, pas d'oscillation.</li>
          <li><b>Critique</b> (\\(\\lambda=\\omega_0\\)) : \\(x(t)=(A+Bt)e^{-\\omega_0 t}\\) — retour à l'équilibre le <b>plus rapide</b> sans oscillation.</li>
        </ul>`
      },
      {
        type: "def",
        label: "Pendule simple (TD7)",
        title: "Rappel coordonnées polaires appliquées au pendule",
        html: `<p>Avec \\(r=\\ell\\) constant, l'accélération polaire \\((\\ddot r-r\\dot\\theta^2)\\vec u_r+(2\\dot r\\dot\\theta+r\\ddot\\theta)\\vec u_\\theta\\) se simplifie. En projetant le PFD (poids + tension) sur \\(\\vec u_\\theta\\), on obtient pour les petites oscillations :</p>
        <div class="formula-box">\\(\\ddot\\theta + \\dfrac{g}{\\ell}\\theta = 0\\) \\quad (oscillateur harmonique, \\(\\omega_0=\\sqrt{g/\\ell}\\))</div>`
      },
      diagramCard("Pendule simple", "pendulum", "Le poids P et la tension T s'exercent sur la masse. La composante tangentielle du poids est la force de rappel qui crée l'oscillation autour de la verticale.")
    ]
  },

  ondes: {
    title: "Ondes et signaux",
    sections: [
      {
        type: "def",
        label: "Vocabulaire du signal",
        title: "Grandeurs caractéristiques",
        html: `<ul class="tight">
          <li>Amplitude A, célérité c, période T, fréquence \\(f=1/T\\)</li>
          <li>Longueur d'onde : \\(\\lambda = c/f\\)</li>
          <li>Pulsation temporelle \\(\\omega=2\\pi f\\), pulsation spatiale \\(k=\\omega/c\\)</li>
        </ul>`
      },
      {
        type: "formula",
        label: "Onde plane progressive monochromatique (OPPM)",
        title: "Expression générale",
        html: `<div class="formula-box">\\(s(x,t) = A\\cos(\\omega t - kx + \\varphi)\\) (propagation sens x croissant)</div>
        <p>Sens x décroissant : \\(s(x,t)=f(t+x/c)\\).</p>
        <div class="formula-box">Déphasage : \\(\\Delta\\varphi = \\varphi_2-\\varphi_1=-\\omega\\Delta t\\)</div>
        <ul class="tight">
          <li>\\(\\Delta\\varphi=0\\) : signaux en phase</li>
          <li>\\(\\Delta\\varphi=\\pi\\) : opposition de phase</li>
          <li>\\(\\Delta\\varphi=\\pi/2\\) : quadrature de phase</li>
        </ul>`
      },
      diagramCard("Onde progressive (OPPM)", "wave", "Allure spatiale d'une onde sinusoïdale à un instant donné : amplitude A et longueur d'onde λ (distance entre deux maxima consécutifs)."),
      {
        type: "def",
        label: "Ondes stationnaires",
        title: "Modes de vibration (corde fixée aux 2 bouts)",
        html: `<p>Superposition de 2 ondes contra-propagatives : \\(s(x,t)=2A\\sin(\\omega t)\\sin(kx)\\) (découplage temps/espace).</p>
        <div class="formula-box">Condition aux limites (corde longueur L) : \\(\\lambda_n = \\dfrac{2L}{n}, \\ n\\in\\mathbb N^*\\)</div>
        <p><b>Nœuds</b> = amplitude nulle, <b>ventres</b> = amplitude maximale. n=1 → fondamental, n≥2 → harmoniques.</p>`
      },
      diagramCard("Mode n=2 d'une corde fixée aux 2 bouts", "standing", "3 nœuds (dont les 2 extrémités fixes) et 2 ventres pour le mode n=2.")
    ]
  }
};

/* ---------------------- DONNÉES : FORMULAIRE ---------------------- */
const FORMULAIRE = [
  {chap:"Cinématique cartésienne", key:"cinematique", items:[
    "\\(\\vec{OM}=x\\vec u_x+y\\vec u_y\\)",
    "\\(\\vec v=\\dot x\\vec u_x+\\dot y\\vec u_y\\), \\(\\|v\\|=\\sqrt{\\dot x^2+\\dot y^2}\\)",
    "\\(\\vec a=\\ddot x\\vec u_x+\\ddot y\\vec u_y\\)"
  ]},
  {chap:"Cinématique polaire", key:"polaire", items:[
    "\\(\\vec{OM}=r\\vec u_r\\)",
    "\\(\\vec v=\\dot r\\vec u_r+r\\dot\\theta\\vec u_\\theta\\)",
    "\\(\\vec a=(\\ddot r-r\\dot\\theta^2)\\vec u_r+(2\\dot r\\dot\\theta+r\\ddot\\theta)\\vec u_\\theta\\)",
    "Circulaire (r=cste): \\(v=r\\omega\\), \\(a=r\\omega^2=v^2/r\\)"
  ]},
  {chap:"Dynamique", key:"dynamique", items:[
    "PFD : \\(\\sum\\vec F_i=m\\vec a\\)",
    "\\(\\vec p=m\\vec v\\)",
    "Gravitation : \\(F=Gm_1m_2/d^2\\), \\(G=6{,}67.10^{-11}\\)",
    "Poids : \\(P=mg\\), \\(g\\approx9{,}81\\)",
    "Coulomb : \\(F=kq_1q_2/d^2\\), \\(k\\approx9.10^9\\)",
    "Frottement fluide : \\(\\vec f=-\\alpha\\vec v\\)",
    "Ressort : \\(\\vec F=-k\\Delta\\ell\\,\\vec u\\)"
  ]},
  {chap:"Énergie", key:"energie", items:[
    "\\(W_{AB}=\\vec f\\cdot\\vec{AB}\\) (force cste)",
    "\\(P=\\vec f\\cdot\\vec v\\)",
    "TEC : \\(\\sum W_i=\\Delta E_c=\\tfrac12mv_B^2-\\tfrac12mv_A^2\\)",
    "TEM : \\(E_M=E_c+E_p=\\)cste",
    "\\(E_c=\\tfrac12mv^2\\), \\(E_p=mgh\\), \\(E_{pe}=\\tfrac12kx^2\\)"
  ]},
  {chap:"Oscillateurs", key:"oscillateurs", items:[
    "\\(\\ddot x+\\omega_0^2x=0\\), \\(\\omega_0=\\sqrt{k/m}\\)",
    "\\(x(t)=A\\cos(\\omega_0t+\\varphi)\\)",
    "\\(T_0=2\\pi/\\omega_0=2\\pi\\sqrt{m/k}\\)",
    "\\(E_M=\\tfrac12kA^2=\\)cste",
    "Amorti : \\(\\ddot x+\\tfrac1\\tau\\dot x+\\omega_0^2x=0\\)"
  ]},
  {chap:"Ondes", key:"ondes", items:[
    "\\(\\lambda=c/f\\), \\(f=1/T\\), \\(\\omega=2\\pi f\\), \\(k=\\omega/c\\)",
    "OPPM : \\(s(x,t)=A\\cos(\\omega t-kx+\\varphi)\\)",
    "\\(\\Delta\\varphi=-\\omega\\Delta t\\)",
    "Corde fixée : \\(\\lambda_n=2L/n\\)"
  ]}
];

/* ---------------------- DONNÉES : FLASHCARDS ---------------------- */
const FLASHCARDS = [
  {chap:"Cinématique", front:"Définition d'un point matériel", back:"Système dont on néglige l'extension spatiale ET la rotation propre. Dépend du problème étudié (ex : la Terre est un point matériel pour son orbite, pas pour sa rotation propre)."},
  {chap:"Cinématique", front:"Référentiel galiléen ?", back:"Référentiel qui ne subit aucune accélération."},
  {chap:"Cinématique", front:"Vecteur vitesse en cartésien", back:"\\(\\vec v(t)=\\dot x\\,\\vec u_x+\\dot y\\,\\vec u_y\\), norme \\(\\sqrt{\\dot x^2+\\dot y^2}\\)"},
  {chap:"Cinématique", front:"Effet de l'accélération si \\(\\vec v\\cdot\\vec a=0\\)", back:"Seule la trajectoire change, la norme de la vitesse reste constante (mouvement uniforme)."},
  {chap:"Cinématique", front:"Quand le mouvement est-il accéléré ?", back:"Quand \\(\\vec v\\cdot\\vec a > 0\\)."},
  {chap:"Polaire", front:"\\(\\vec{OM}\\) en polaire", back:"\\(\\vec{OM}=r\\,\\vec u_r\\)"},
  {chap:"Polaire", front:"Dérivée de \\(\\vec u_r\\) par rapport au temps", back:"\\(\\dfrac{d\\vec u_r}{dt}=\\dot\\theta\\,\\vec u_\\theta\\)"},
  {chap:"Polaire", front:"Dérivée de \\(\\vec u_\\theta\\) par rapport au temps", back:"\\(\\dfrac{d\\vec u_\\theta}{dt}=-\\dot\\theta\\,\\vec u_r\\)"},
  {chap:"Polaire", front:"Accélération en polaire (cas général)", back:"\\(\\vec a=(\\ddot r-r\\dot\\theta^2)\\vec u_r+(2\\dot r\\dot\\theta+r\\ddot\\theta)\\vec u_\\theta\\)"},
  {chap:"Polaire", front:"Accélération d'un mouvement circulaire uniforme", back:"\\(\\vec a=-r\\omega^2\\,\\vec u_r\\), dirigée vers le centre (centripète), norme \\(v^2/r\\)"},
  {chap:"Dynamique", front:"Énoncé du 1er principe de Newton", back:"Dans un référentiel galiléen, un point matériel isolé (sans interaction) reste au repos ou en mouvement rectiligne uniforme."},
  {chap:"Dynamique", front:"PFD (2e principe)", back:"\\(\\sum \\vec F_i = \\dfrac{d\\vec p}{dt}=m\\vec a\\)"},
  {chap:"Dynamique", front:"3e principe de Newton", back:"\\(\\vec F_{1\\to2}=-\\vec F_{2\\to1}\\) (actions réciproques)"},
  {chap:"Dynamique", front:"Force de gravitation", back:"\\(\\vec F=G\\dfrac{m_1m_2}{d^2}\\vec u_{12}\\), \\(G=6{,}67.10^{-11}\\,N.m^2.kg^{-2}\\)"},
  {chap:"Dynamique", front:"Force de frottement fluide", back:"\\(\\vec f=-\\alpha\\vec v\\) — toujours opposée au mouvement"},
  {chap:"Dynamique", front:"Force de rappel d'un ressort", back:"\\(\\vec F=-k\\Delta\\ell\\,\\vec u_x\\), \\(\\Delta\\ell=\\ell-\\ell_0\\)"},
  {chap:"Dynamique", front:"Unité de la force / masse", back:"Force : Newton = kg.m.s⁻². Masse : kg."},
  {chap:"Énergie", front:"Formule du travail d'une force constante", back:"\\(W_{AB}=\\vec f\\cdot\\vec{AB}\\)"},
  {chap:"Énergie", front:"Théorème de l'énergie cinétique (TEC)", back:"\\(\\sum_i W_i=\\Delta E_c=\\tfrac12mv_B^2-\\tfrac12mv_A^2\\)"},
  {chap:"Énergie", front:"Théorème de l'énergie mécanique (TEM)", back:"\\(E_M=E_c+E_p=\\)cste si le système est conservatif"},
  {chap:"Énergie", front:"Énergie potentielle de pesanteur", back:"\\(E_p=mgh\\)"},
  {chap:"Énergie", front:"Énergie potentielle élastique", back:"\\(E_{pe}=\\tfrac12kx^2\\)"},
  {chap:"Énergie", front:"Formule de la puissance", back:"\\(P=\\dfrac{dW}{dt}=\\vec f\\cdot\\vec v\\)"},
  {chap:"Énergie", front:"Vitesse au sol en chute libre de hauteur h", back:"\\(v=\\sqrt{2gh}\\)"},
  {chap:"Oscillateurs", front:"Équation canonique de l'oscillateur harmonique", back:"\\(\\ddot x+\\omega_0^2x=0\\)"},
  {chap:"Oscillateurs", front:"Pulsation propre d'un système masse-ressort", back:"\\(\\omega_0=\\sqrt{k/m}\\)"},
  {chap:"Oscillateurs", front:"Solution générale de l'oscillateur harmonique", back:"\\(x(t)=A\\cos(\\omega_0t)+B\\sin(\\omega_0t)=A\\cos(\\omega_0t+\\varphi)\\)"},
  {chap:"Oscillateurs", front:"Période propre T0", back:"\\(T_0=2\\pi/\\omega_0=2\\pi\\sqrt{m/k}\\)"},
  {chap:"Oscillateurs", front:"Énergie mécanique d'un oscillateur harmonique", back:"\\(E_M=\\tfrac12kA^2\\) (constante, proportionnelle au carré de l'amplitude)"},
  {chap:"Oscillateurs", front:"Les 3 régimes d'un oscillateur amorti", back:"Pseudo-périodique (λ<ω0), critique (λ=ω0), apériodique (λ>ω0)"},
  {chap:"Oscillateurs", front:"Quel régime amorti revient le plus vite à l'équilibre ?", back:"Le régime critique (λ=ω0), sans oscillation."},
  {chap:"Ondes", front:"Relation longueur d'onde / célérité / fréquence", back:"\\(\\lambda=c/f\\)"},
  {chap:"Ondes", front:"Expression d'une OPPM", back:"\\(s(x,t)=A\\cos(\\omega t-kx+\\varphi)\\)"},
  {chap:"Ondes", front:"Condition pour une opposition de phase", back:"\\(\\Delta\\varphi=\\pi\\)"},
  {chap:"Ondes", front:"Longueurs d'onde des modes d'une corde de longueur L fixée aux 2 bouts", back:"\\(\\lambda_n=2L/n\\), \\(n\\in\\mathbb N^*\\)"}
];

/* ---------------------- DONNÉES : QUIZ ---------------------- */
const QUIZ = [
  {chap:"Cinématique", q:"Un point matériel a une vitesse et une accélération telles que \\(\\vec v\\cdot\\vec a < 0\\). Que peut-on en conclure ?",
   options:["Le mouvement est accéléré","Le mouvement est décéléré","La trajectoire seule est modifiée","Le point est immobile"], correct:1,
   explain:"Si le produit scalaire v·a est négatif, l'accélération s'oppose à la vitesse : le mouvement ralentit (décéléré)."},
  {chap:"Cinématique", q:"En coordonnées cartésiennes, quelle est l'expression du vecteur accélération ?",
   options:["\\(\\vec a=\\dot x\\vec u_x+\\dot y\\vec u_y\\)","\\(\\vec a=\\ddot x\\vec u_x+\\ddot y\\vec u_y\\)","\\(\\vec a=x\\vec u_x+y\\vec u_y\\)","\\(\\vec a=\\sqrt{\\dot x^2+\\dot y^2}\\)"], correct:1,
   explain:"L'accélération est la dérivée seconde de la position : \\(\\vec a=\\ddot x\\vec u_x+\\ddot y\\vec u_y\\)."},
  {chap:"Cinématique", q:"Un objet est en chute libre sans vitesse initiale depuis y(0)=h. Quelle est sa vitesse en arrivant au sol ?",
   options:["\\(v=gh\\)","\\(v=\\sqrt{gh}\\)","\\(v=\\sqrt{2gh}\\)","\\(v=2gh\\)"], correct:2,
   explain:"Par intégration ou par le TEM : \\(v_{sol}=\\sqrt{2gh}\\)."},
  {chap:"Cinématique", q:"Pour un mouvement parabolique (tir), la trajectoire y(x) obtenue est :",
   options:["Une droite","Une parabole","Un cercle","Une exponentielle"], correct:1,
   explain:"En éliminant t entre x(t) et y(t), on trouve y(x) de la forme \\(-\\tfrac{g}{2v_0^2\\cos^2\\alpha}x^2+x\\tan\\alpha\\) : une parabole."},
  {chap:"Cinématique", q:"Quel système de coordonnées est le mieux adapté à un mouvement circulaire ?",
   options:["Cartésien","Polaire","Sphérique","Cylindrique uniquement"], correct:1,
   explain:"Le cours précise que le système cartésien est adapté à la majorité des mouvements plans, sauf les mouvements circulaires, où le polaire est préférable."},

  {chap:"Polaire", q:"Quelle est la dérivée temporelle de \\(\\vec u_r\\) ?",
   options:["\\(\\dot\\theta\\,\\vec u_\\theta\\)","\\(-\\dot\\theta\\,\\vec u_\\theta\\)","\\(\\dot r\\,\\vec u_\\theta\\)","\\(0\\)"], correct:0,
   explain:"\\(\\dfrac{d\\vec u_r}{dt}=\\dot\\theta\\,\\vec u_\\theta\\), car faire varier θ fait tourner la base mobile."},
  {chap:"Polaire", q:"Pour un mouvement circulaire (r constant), l'accélération vaut :",
   options:["\\(r\\ddot\\theta\\,\\vec u_\\theta\\)","\\(-r\\dot\\theta^2\\,\\vec u_r\\)","\\(\\dot r\\,\\vec u_r\\)","\\(0\\)"], correct:1,
   explain:"Avec r=cste, \\(\\dot r=\\ddot r=0\\), il reste \\(\\vec a=-r\\dot\\theta^2\\vec u_r\\) (accélération centripète)."},
  {chap:"Polaire", q:"Dans le mouvement d'un satellite en orbite circulaire, pourquoi \\(\\dot\\theta=\\omega\\) est-il constant ?",
   options:["Parce que la vitesse est constante","Parce que la force gravitationnelle n'a pas de composante selon \\(\\vec u_\\theta\\)","Parce que r est constant","Par définition d'une orbite"], correct:1,
   explain:"Le PFD projeté sur u_θ donne \\(r\\ddot\\theta=0\\) car la seule force (gravité) est selon u_r : donc θ̇ est constant."},
  {chap:"Polaire", q:"La norme de la vitesse d'un point en mouvement circulaire uniforme de rayon r et vitesse angulaire ω est :",
   options:["\\(r\\omega^2\\)","\\(r/\\omega\\)","\\(r\\omega\\)","\\(\\omega/r\\)"], correct:2,
   explain:"\\(\\vec v=r\\dot\\theta\\,\\vec u_\\theta\\) donc \\(\\|v\\|=r\\omega\\)."},

  {chap:"Dynamique", q:"Que dit le principe d'inertie (1er principe de Newton) ?",
   options:["La somme des forces est toujours nulle","Un point isolé dans un référentiel galiléen reste au repos ou en MRU","L'accélération est proportionnelle à la force","Toute force a une réaction opposée"], correct:1,
   explain:"C'est la définition même du principe d'inertie."},
  {chap:"Dynamique", q:"Le PFD s'écrit (masse constante) :",
   options:["\\(\\sum\\vec F_i=m\\vec v\\)","\\(\\sum\\vec F_i=m\\vec a\\)","\\(\\sum\\vec F_i=\\vec a/m\\)","\\(\\sum\\vec F_i=m/\\vec a\\)"], correct:1,
   explain:"\\(\\sum\\vec F_i=\\dfrac{d\\vec p}{dt}=m\\vec a\\) à masse constante."},
  {chap:"Dynamique", q:"Une force de frottement fluide s'écrit \\(\\vec f=-\\alpha\\vec v\\). Que représente cette expression ?",
   options:["Une force toujours motrice","Une force toujours orthogonale à v","Une force toujours opposée à la vitesse","Une force constante"], correct:2,
   explain:"Le signe moins indique que f est colinéaire et opposée à v : elle s'oppose toujours au mouvement."},
  {chap:"Dynamique", q:"La réaction normale du support R :",
   options:["A une formule générale universelle","Est toujours orthogonale au support","Est toujours égale au poids","N'existe qu'en l'absence de frottement"], correct:1,
   explain:"Il n'existe pas de formule générale pour R ; on sait seulement qu'elle est toujours orthogonale au support."},
  {chap:"Dynamique", q:"Pour une chute avec frottement \\(f=-\\alpha v\\), l'équation différentielle de la vitesse s'écrit \\(\\dfrac{dv}{dt}+\\dfrac{v}{\\tau}=-g\\). Que vaut τ ?",
   options:["\\(\\tau=\\alpha/m\\)","\\(\\tau=m/\\alpha\\)","\\(\\tau=mg/\\alpha\\)","\\(\\tau=\\alpha g\\)"], correct:1,
   explain:"On pose \\(\\tau=m/\\alpha\\), c'est le temps caractéristique du régime transitoire."},

  {chap:"Énergie", q:"Le théorème de l'énergie cinétique relie :",
   options:["Le travail des forces à la variation d'énergie cinétique","La puissance à l'énergie potentielle","La masse à l'accélération","La vitesse à la position"], correct:0,
   explain:"\\(\\sum W_i=\\Delta E_c\\)."},
  {chap:"Énergie", q:"Quelle condition permet d'utiliser le théorème de l'énergie mécanique (TEM) ?",
   options:["Le système doit être isolé","Le système doit être conservatif (pas de force dissipative qui travaille)","Il faut toujours une vitesse initiale nulle","Il faut un mouvement rectiligne"], correct:1,
   explain:"Le TEM (E_M=cste) n'est valable que si les forces non conservatives (frottements...) ne travaillent pas."},
  {chap:"Énergie", q:"L'énergie potentielle élastique d'un ressort de raideur k étiré de x vaut :",
   options:["\\(kx\\)","\\(\\tfrac12kx\\)","\\(\\tfrac12kx^2\\)","\\(kx^2\\)"], correct:2,
   explain:"\\(E_{pe}=\\tfrac12kx^2\\)."},
  {chap:"Énergie", q:"La puissance d'une force \\(\\vec f\\) s'exprime par :",
   options:["\\(P=\\vec f\\cdot\\vec v\\)","\\(P=\\vec f\\cdot\\vec a\\)","\\(P=m\\vec f\\)","\\(P=\\vec f/\\vec v\\)"], correct:0,
   explain:"\\(P=dW/dt=\\vec f\\cdot\\vec v\\)."},
  {chap:"Énergie", q:"Si le travail d'une force est négatif, cela signifie que :",
   options:["La force est motrice","La force est résistante, le système ralentit","La force ne travaille pas","La trajectoire est circulaire"], correct:1,
   explain:"W<0 : travail résistant, le système décélère."},

  {chap:"Oscillateurs", q:"L'équation canonique de l'oscillateur harmonique est :",
   options:["\\(\\ddot x+\\omega_0x=0\\)","\\(\\ddot x+\\omega_0^2x=0\\)","\\(\\dot x+\\omega_0^2x=0\\)","\\(\\ddot x-\\omega_0^2x=0\\)"], correct:1,
   explain:"\\(\\ddot x+\\omega_0^2x=0\\), avec \\(\\omega_0=\\sqrt{k/m}\\)."},
  {chap:"Oscillateurs", q:"La pulsation propre d'un système masse-ressort (masse m, raideur k) est :",
   options:["\\(\\omega_0=k/m\\)","\\(\\omega_0=\\sqrt{m/k}\\)","\\(\\omega_0=\\sqrt{k/m}\\)","\\(\\omega_0=m/k\\)"], correct:2,
   explain:"\\(\\omega_0=\\sqrt{k/m}\\), d'où \\(T_0=2\\pi\\sqrt{m/k}\\)."},
  {chap:"Oscillateurs", q:"L'énergie mécanique d'un oscillateur harmonique non amorti vaut :",
   options:["\\(E_M=kA\\)","\\(E_M=\\tfrac12kA^2\\)","\\(E_M=\\tfrac12m\\omega_0A\\)","Elle varie dans le temps"], correct:1,
   explain:"\\(E_M=\\tfrac12kA^2\\), constante, proportionnelle au carré de l'amplitude."},
  {chap:"Oscillateurs", q:"Parmi les 3 régimes d'un oscillateur amorti, lequel revient le plus vite à l'équilibre sans osciller ?",
   options:["Pseudo-périodique","Apériodique","Critique","Harmonique pur"], correct:2,
   explain:"Le régime critique (λ=ω0) est le retour à l'équilibre le plus rapide parmi toutes les solutions sans oscillation."},
  {chap:"Oscillateurs", q:"Dans le régime pseudo-périodique, la solution a la forme :",
   options:["\\(x(t)=Ae^{r_1t}+Be^{r_2t}\\)","\\(x(t)=e^{-\\lambda t}(A\\cos\\omega t+B\\sin\\omega t)\\)","\\(x(t)=(A+Bt)e^{-\\omega_0t}\\)","\\(x(t)=A\\cos(\\omega_0t)\\) seul"], correct:1,
   explain:"Oscillations amorties par une enveloppe exponentielle décroissante : \\(e^{-\\lambda t}(A\\cos\\omega t+B\\sin\\omega t)\\)."},
  {chap:"Oscillateurs", q:"Pour un pendule simple de longueur ℓ aux petites oscillations, la pulsation propre vaut :",
   options:["\\(\\omega_0=\\sqrt{g/\\ell}\\)","\\(\\omega_0=\\sqrt{\\ell/g}\\)","\\(\\omega_0=g\\ell\\)","\\(\\omega_0=g/\\ell\\)"], correct:0,
   explain:"\\(\\ddot\\theta+\\tfrac{g}{\\ell}\\theta=0\\) donne \\(\\omega_0=\\sqrt{g/\\ell}\\)."},

  {chap:"Ondes", q:"La longueur d'onde λ, la célérité c et la fréquence f sont liées par :",
   options:["\\(\\lambda=cf\\)","\\(\\lambda=c/f\\)","\\(\\lambda=f/c\\)","\\(\\lambda=1/(cf)\\)"], correct:1,
   explain:"\\(\\lambda=c/f\\) (ou \\(\\lambda=cT\\))."},
  {chap:"Ondes", q:"Une OPPM se propageant dans le sens des x croissants s'écrit :",
   options:["\\(s(x,t)=A\\cos(\\omega t-kx+\\varphi)\\)","\\(s(x,t)=A\\cos(\\omega t+kx+\\varphi)\\)","\\(s(x,t)=A\\sin(kx)\\)","\\(s(x,t)=A e^{-kx}\\)"], correct:0,
   explain:"Sens x croissant → \\(\\cos(\\omega t-kx+\\varphi)\\)."},
  {chap:"Ondes", q:"Deux signaux sont en opposition de phase quand :",
   options:["\\(\\Delta\\varphi=0\\)","\\(\\Delta\\varphi=\\pi/2\\)","\\(\\Delta\\varphi=\\pi\\)","\\(\\Delta\\varphi=2\\pi\\)"], correct:2,
   explain:"Opposition de phase : déphasage de π."},
  {chap:"Ondes", q:"Pour une corde de longueur L fixée à ses deux extrémités, les longueurs d'onde des modes propres sont :",
   options:["\\(\\lambda_n=L/n\\)","\\(\\lambda_n=2L/n\\)","\\(\\lambda_n=nL\\)","\\(\\lambda_n=2L\\cdot n\\)"], correct:1,
   explain:"Condition s(L,t)=0 ∀t → \\(\\lambda_n=2L/n\\), n entier non nul."},
  {chap:"Ondes", q:"Sur une onde stationnaire, un nœud de vibration est un point où :",
   options:["L'amplitude est maximale","L'amplitude est nulle","La fréquence est nulle","La vitesse est maximale"], correct:1,
   explain:"Un nœud = amplitude nulle ; un ventre = amplitude maximale."}
];

/* ---------------------- DONNÉES : EXERCICES (sélection TD1-TD7) ---------------------- */
const EXERCICES = [
  {chap:"Cinématique", diff:1, title:"TD1 Ex.1 — Mouvement d'une voiture",
   statement:"x(t)=1,25t²+7 (m). 1) Position initiale ? 2) Temps pour atteindre v=10 m/s ? 3) Distance parcourue à cet instant ? 4) Accélération ?",
   steps:[
     "x(0) = 7 m → la voiture est garée à 7 m du domicile.",
     "v(t) = dx/dt = 2,5t. Pour v=10 : t = 10/2,5 = 4 s.",
     "x(4) = 1,25×16+7 = 27 m.",
     "a(t) = dv/dt = 2,5 m.s⁻² (constante)."
   ]},
  {chap:"Cinématique", diff:1, title:"TD1 Ex.2 — TGV",
   statement:"Le TGV passe de 90 à 320 km/h en 5min20s sur la ligne à grande vitesse. Calculer l'accélération moyenne et l'exprimer en g.",
   steps:[
     "Δv = 320-90 = 230 km/h = 64 m/s, Δt = 320 s.",
     "a = Δv/Δt = 64/320 = 0,2 m.s⁻².",
     "En g (g=10) : a = 0,2/10 = 0,02 g → accélération très faible, les passagers ne sont pas secoués."
   ]},
  {chap:"Cinématique", diff:2, title:"TD1 Ex.3 — Mouvement parabolique (tir)",
   statement:"x(t)=v0cos(α)t, y(t)=v0sin(α)t − (g/2)t². Établir y(x), les vecteurs vitesse/accélération, et la portée xmax.",
   steps:[
     "t = x/(v0 cosα) à partir de x(t), injecté dans y(t) → y(x) = x·tanα − g x²/(2v0²cos²α) : c'est une parabole.",
     "v = (v0cosα ; v0sinα − gt), a = (0 ; −g), ‖a‖=g=10 m.s⁻².",
     "Sur x : mouvement uniforme. Sur y : décéléré puis accéléré (change de sens au sommet).",
     "xmax (portée) : y=0 (hors origine) → t_max = 2v0 sinα/g, donc xmax = 2v0²cosα sinα/g."
   ]},
  {chap:"Cinématique", diff:2, title:"TD1 Ex.4 — Profondeur d'un puits",
   statement:"x(t)=0,5t, y(t)=−5t². Le caillou touche le sol après 2,0 s. Profondeur du puits ?",
   steps:[
     "vx=0,5 (constant), vy=−10t → mouvement uniforme sur x, accéléré sur y.",
     "ax=0, ay=−10 = −g : le caillou est bien en chute libre.",
     "y(2) = −5×2² = −20 m → profondeur du puits = 20 m."
   ]},
  {chap:"Polaire", diff:2, title:"TD5 Ex.2 — Manège (mouvement circulaire)",
   statement:"x(t)=r0cos(ωt), y(t)=r0sin(ωt). Donner vecteur vitesse et accélération en polaire.",
   steps:[
     "OM = R·u_r.",
     "v(t) = ṙ·u_r + r·θ̇·u_θ = R·θ̇·u_θ (car r=R constant), avec θ̇=ω.",
     "a(t) = (r̈ − rθ̇²)u_r + (2ṙθ̇+rθ̈)u_θ = −Rω²·u_r (accélération centripète)."
   ]},
  {chap:"Polaire", diff:3, title:"TD5 Ex.3 — Satellite en orbite",
   statement:"Satellite masse m=300kg, h=400km, RT=6400km. Trouver v et la période T de révolution.",
   steps:[
     "PFD en polaire avec gravitation (selon −u_r uniquement) → la composante selon u_θ est nulle : rθ̈=0, donc θ̇=ω=cste.",
     "Projection sur u_r : −GmMT/r² = −m r ω² → v²=GMT/r avec v=rω.",
     "v = √(GMT/(RT+h)).",
     "T = 2πr/v = 2π(RT+h)^{3/2}/√(GMT) ≈ 1,54 h (application numérique du corrigé)."
   ]},
  {chap:"Dynamique", diff:2, title:"TD3 Ex.1a — Chute libre d'un parachutiste (sans frottement)",
   statement:"Parachutiste m=80kg, saute de y(0)=3000m, sans frottement. Durée de la chute, vitesse au sol ?",
   steps:[
     "PFD : P=ma → a=−g.",
     "v(t)=−gt, y(t)=−gt²/2+3000.",
     "y(T)=0 → T=√(6000/g) ≈ 24,7 s.",
     "v(T) = −gT ≈ 242 m.s⁻¹ (très rapide : irréaliste sans frottement, d'où l'intérêt de la partie b)."
   ]},
  {chap:"Dynamique", diff:3, title:"TD3 Ex.1b — Chute avec frottement (f=−αv)",
   statement:"Même parachutiste, avec frottement de l'air f=−αv. Établir et résoudre l'équation différentielle de v(t).",
   steps:[
     "PFD : mg − αv = ma → dv/dt + v/τ = −g, avec τ=m/α (équation différentielle d'ordre 1).",
     "Solution homogène : vh = A·e^(−t/τ). Solution particulière constante : vp = −gτ.",
     "Solution générale (v(0)=0) : v(t) = gτ(e^(−t/τ) − 1).",
     "Vitesse maximale (limite t→∞) : vmax = −gτ ≈ 69,5 m.s⁻¹ — bien plus faible qu'en chute libre sans frottement (242 m/s), ce qui est physiquement cohérent."
   ]},
  {chap:"Dynamique", diff:3, title:"TD3 Ex.2 — Pénalité au rugby (tir parabolique)",
   statement:"Ballon m=420g, v0=23 m/s, β=38°, distance aux poteaux d=40m, barre à 3m. Le joueur marque-t-il ?",
   steps:[
     "Cadre : référentiel terrestre galiléen, système=ballon, coordonnées cartésiennes.",
     "PFD → a=(0,−g). Intégration → v(t) et OM(t) comme dans l'exercice parabolique classique.",
     "y(x) = −gx²/(2v0²cos²β) + x·tanβ (équation de la trajectoire, parabole).",
     "On évalue y(40) ≈ 7,36 m > 3 m (hauteur de la barre) → le joueur marque le but."
   ]},
  {chap:"Énergie", diff:1, title:"TD4 Ex.1 — Chute libre, approche énergétique",
   statement:"Balle m lâchée sans vitesse de y(0)=h. Retrouver vsol via TEM puis via TEC.",
   steps:[
     "Tableau énergies : en haut Ec=0, Ep=mgh ; au sol Ec=½mv²sol, Ep=0.",
     "TEM (énergie conservée, pas de frottement) : mgh = ½mv²sol → vsol=√(2gh).",
     "TEC : ΣWi = ΔEc → W(P) = mgh = ½mv²sol → même résultat vsol=√(2gh)."
   ]},
  {chap:"Énergie", diff:2, title:"TD4 Ex.2 — Travail d'une force",
   statement:"‖F‖=3N déplace M de A à B. Ballon m=500g, WAB(poids)=5,4J : monte ou descend ? Enfant tire un jouet, T=10N, α=40°, AB=5m : calculer WAB(T).",
   steps:[
     "WAB(T)=T·AB·cos(angle entre F et déplacement).",
     "Le travail du poids étant positif (5,4J>0), le ballon descend (le poids est moteur quand le système descend).",
     "Δaltitude = WAB(P)/(mg) ≈ 1,1 m.",
     "WAB(T) = AB·T·cos(40°) ≈ 38 J."
   ]},
  {chap:"Énergie", diff:3, title:"TD4 Ex.3 — Robot sur plan incliné (TEC)",
   statement:"Robot m=100kg, Fp=250N (poussée), f=50N (frottement constant), AB=10m horizontal, puis montée BC (α=30°, hc=20m). Vitesse en B puis en C ?",
   steps:[
     "Sur AB : seules Fp et f travaillent (R et P sont ⟂ au déplacement horizontal). TEC : AB(Fp−f) = ½mv²B → vB=√(2·AB·(Fp−f)/m) = √40 m/s.",
     "Sur BC (montée) : le poids devient résistant (−mg sinα), Fp motrice, f résistante. TEC entre B et C donne vC ≈ 4 m/s > 0 : le robot atteint C, son moteur est donc assez puissant.",
     "Méthode générale : toujours identifier quelles forces travaillent (⟂ au déplacement → W=0), puis appliquer le TEC entre les deux points d'intérêt."
   ]},
  {chap:"Oscillateurs", diff:2, title:"TD6 Ex.2 — Ressort vertical lâché",
   statement:"Masse m suspendue à un ressort vertical (k, ℓ0). Lâchée sans vitesse d'une longueur L=3ℓ0/2. Trouver z(t).",
   steps:[
     "PFD (poids + tension) projeté sur z : position d'équilibre zeq = −ℓ0 − mg/k.",
     "Changement de variable Z=z−zeq → équation canonique Z̈+ (k/m)Z = 0, oscillateur harmonique de pulsation ω0=√(k/m).",
     "Avec les conditions initiales (Z(0)=−3ℓ0/2−zeq, Ż(0)=0) : Z(t) = A·cos(ω0t) avec A=−3ℓ0/2−zeq.",
     "Résultat final : z(t) = zeq − (3ℓ0/2+zeq)·cos(ω0t)."
   ]},
  {chap:"Oscillateurs", diff:3, title:"TD6 Ex.3 — Vibration de la molécule HCl",
   statement:"f=8,5.10¹³Hz. MH=1,0 g/mol, MCl=35,5 g/mol. Modèle : H mobile relié à Cl fixe par un ressort de raideur k. Trouver k, vmax, amplitude A.",
   steps:[
     "Cl beaucoup plus lourd que H → on peut le considérer fixe, H oscille comme un oscillateur harmonique (masse mH=MH/NA).",
     "f=(1/2π)√(k/mH) → k = 4π²f²MH/NA ≈ 4,7.10² N/m.",
     "Énergie totale = Ec max = ½hf = ½mHv²max → vmax=√(hfNA/MH) ≈ 5,8.10³ m/s.",
     "Énergie totale = Epe max = ½hf = ½kA² → A=√(hNA/(4π²f²MH)) ≈ 11 pm (≈10% de la longueur de liaison 127pm)."
   ]},
  {chap:"Oscillateurs", diff:2, title:"TD7 Ex.1 — Pendule simple (équation du mouvement)",
   statement:"Masse M au bout d'un fil de longueur ℓ, angle initial θ0, vitesse angulaire initiale nulle. Établir l'équation différentielle.",
   steps:[
     "Bilan des forces : poids P et tension du fil T.",
     "PFD projeté en polaire (r=ℓ constant) : sur u_θ, −mg sinθ = mℓθ̈ (la tension n'a pas de composante sur u_θ).",
     "Équation : θ̈ + (g/ℓ)sinθ = 0. Pour petites oscillations (sinθ≈θ) : θ̈+(g/ℓ)θ=0, oscillateur harmonique ω0=√(g/ℓ).",
     "Avec θ̇(0)=0 et θ(0)=θ0 : θ(t)=θ0 cos(ω0 t)."
   ]},
  {chap:"Oscillateurs", diff:2, title:"TD7 Ex.2 — Pendule, étude énergétique",
   statement:"Masse m, fil ℓ, angle θ, frottements négligés. Exprimer Ep, Ec, EM, puis retrouver l'équation du mouvement par conservation de l'énergie.",
   steps:[
     "Ep(θ) = −mgℓcosθ (+cste selon l'origine choisie) : maximale en position horizontale, minimale au point bas.",
     "Ec = ½mℓ²θ̇² : maximale au point bas (θ=0), nulle aux extrema de l'oscillation.",
     "EM = Ec+Ep = cste (système conservatif, pas de frottement).",
     "En dérivant EM par rapport au temps (dEM/dt=0) on retrouve l'équation différentielle de l'oscillateur ; avec θ(0)=θ0 et θ̇(0)=0 : θ(t)=θ0cos(√(g/ℓ)·t)."
   ]}
];

/* ---------------------- MOTEUR DE L'APP ---------------------- */
const STORAGE_KEY = "mecarevise_v1";
function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return {xp:0, flashSeen:{}, quizBest:0, quizDone:0, exOpened:{}};
}
function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
}
let state = loadState();

function renderMath(el){
  try{
    if(window.renderMathInElement){
      renderMathInElement(el, {
        delimiters:[
          {left:"\\(", right:"\\)", display:false},
          {left:"\\[", right:"\\]", display:true}
        ]
      });
    }
  }catch(e){}
}

function addXP(n){
  state.xp += n;
  saveState();
  updateScorePill();
}
function updateScorePill(){
  document.getElementById("scorePill").textContent = "🔥 " + state.xp;
  const totalPossible = 40; // flashcards known + quiz etc, rough progress heuristic
  const knownFlash = Object.keys(state.flashSeen).length;
  const pct = Math.min(100, Math.round(((knownFlash/FLASHCARDS.length)*50) + (state.quizBest/QUIZ.length*50)));
  document.getElementById("progressFill").style.width = pct+"%";
  document.getElementById("progressLabel").textContent = "Progression : "+pct+"%";
}

const viewRoot = document.getElementById("viewRoot");
const navButtons = document.querySelectorAll("#mainNav button");
navButtons.forEach(btn=>{
  btn.addEventListener("click", ()=>{
    navButtons.forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderView(btn.dataset.view);
  });
});

function renderView(view, param){
  viewRoot.innerHTML = "";
  viewRoot.classList.remove("fade");
  void viewRoot.offsetWidth; // restart animation
  viewRoot.classList.add("fade");
  if(view==="home") renderHome();
  else if(view==="cours") renderCours(param);
  else if(view==="formulaire") renderFormulaire();
  else if(view==="flashcards") renderFlashcards();
  else if(view==="quiz") renderQuizSetup();
  else if(view==="exercices") renderExercices();
  window.scrollTo({top:0,behavior:"smooth"});
}

function goTo(view, param){
  navButtons.forEach(b=>b.classList.toggle("active", b.dataset.view===view));
  renderView(view, param);
}

/* ---------- HOME ---------- */
function renderHome(){
  const nbEx = EXERCICES.length, nbQ = QUIZ.length, nbF = FLASHCARDS.length;
  viewRoot.innerHTML = `
    <div class="hero">
      <h1>Objectif 20/20 — Mécanique du point 🚀</h1>
      <p class="subtitle" style="margin-bottom:0;">Basé sur ton cours (cinématique, dynamique, énergie, oscillateurs, ondes) et les TD1 à TD7. Choisis un mode de révision ci-dessous.</p>
      <div class="stat-row">
        <div class="stat"><b>${nbF}</b>Flashcards</div>
        <div class="stat"><b>${nbQ}</b>Questions de quiz</div>
        <div class="stat"><b>${nbEx}</b>Exercices corrigés</div>
        <div class="stat"><b>${state.xp}</b>XP accumulés</div>
      </div>
    </div>
    <div class="grid">
      <div class="tile" data-go="cours"><div class="emoji">📘</div><h3>Cours</h3><p>Relire les notions clés chapitre par chapitre, avec les formules.</p></div>
      <div class="tile" data-go="formulaire"><div class="emoji">🧮</div><h3>Formulaire</h3><p>Fiche condensée de toutes les formules à connaître par cœur.</p></div>
      <div class="tile" data-go="flashcards"><div class="emoji">🃏</div><h3>Flashcards</h3><p>Mémorise définitions et formules en les retournant.</p></div>
      <div class="tile" data-go="quiz"><div class="emoji">🎯</div><h3>Quiz</h3><p>QCM chronométré pour tester tes connaissances et gagner de l'XP.</p></div>
      <div class="tile" data-go="exercices"><div class="emoji">✏️</div><h3>Exercices</h3><p>Exercices types des TD avec correction détaillée étape par étape.</p></div>
    </div>
  `;
  viewRoot.querySelectorAll("[data-go]").forEach(t=>{
    t.addEventListener("click", ()=>goTo(t.dataset.go));
  });
}

/* ---------- COURS ---------- */
function renderCours(initialKey){
  const keys = Object.keys(COURS);
  let activeKey = (initialKey && COURS[initialKey]) ? initialKey : keys[0];
  const container = document.createElement("div");
  container.innerHTML = `
    <h1>📘 Cours</h1>
    <p class="subtitle">Les notions essentielles, chapitre par chapitre.</p>
    <div class="chapter-tabs" id="chapTabs"></div>
    <div id="chapContent"></div>
  `;
  viewRoot.appendChild(container);
  const tabsEl = container.querySelector("#chapTabs");
  keys.forEach(k=>{
    const b = document.createElement("button");
    b.textContent = COURS[k].title;
    b.dataset.key = k;
    if(k===activeKey) b.classList.add("active");
    b.addEventListener("click", ()=>{
      tabsEl.querySelectorAll("button").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");
      renderChapter(k);
    });
    tabsEl.appendChild(b);
  });
  function renderChapter(key){
    const chap = COURS[key];
    const cc = container.querySelector("#chapContent");
    cc.innerHTML = chap.sections.map(s=>`
      <div class="card ${s.type}">
        <div class="label">${s.label}</div>
        <h3>${s.title}</h3>
        ${s.html}
      </div>
    `).join("");
    renderMath(cc);
  }
  renderChapter(activeKey);
}

/* ---------- FORMULAIRE ---------- */
function renderFormulaire(){
  viewRoot.innerHTML = `
    <h1>🧮 Formulaire</h1>
    <p class="subtitle">Toutes les formules à connaître par cœur avant l'examen, groupées par thème.</p>
    <div class="formulaire-grid" id="fgrid"></div>
  `;
  const grid = viewRoot.querySelector("#fgrid");
  FORMULAIRE.forEach(block=>{
    const div = document.createElement("div");
    div.className = "fcard";
    div.innerHTML = `
      <h4>${block.chap} <a href="#" class="fcard-link" data-key="${block.key}">📘 voir le cours →</a></h4>
      ${block.items.map(i=>`<div class="formula-box">${i}</div>`).join("")}
    `;
    grid.appendChild(div);
  });
  grid.querySelectorAll(".fcard-link").forEach(a=>{
    a.addEventListener("click", (e)=>{
      e.preventDefault();
      goTo("cours", a.dataset.key);
    });
  });
  renderMath(grid);
}

/* ---------- FLASHCARDS ---------- */
let flashDeck = [];
let flashIndex = 0;
function renderFlashcards(){
  const chapters = ["Tous", ...new Set(FLASHCARDS.map(f=>f.chap))];
  viewRoot.innerHTML = `
    <h1>🃏 Flashcards</h1>
    <p class="subtitle">Clique sur la carte pour voir la réponse, puis indique si tu la savais.</p>
    <div class="quiz-setup">
      <select id="flashChap">${chapters.map(c=>`<option value="${c}">${c}</option>`).join("")}</select>
      <button class="btn" id="shuffleBtn">🔀 Mélanger</button>
    </div>
    <div class="flash-wrap">
      <div class="flash-meta" id="flashMeta"></div>
      <div class="flashcard" id="flashcard">
        <div class="flashcard-inner">
          <div class="flash-face flash-front">
            <span class="flash-tag" id="flashTagF"></span>
            <div id="flashFrontText" style="font-size:1.15rem;"></div>
            <span class="flash-hint">clique pour retourner</span>
          </div>
          <div class="flash-face flash-back">
            <span class="flash-tag" id="flashTagB"></span>
            <div id="flashBackText" style="font-size:1.05rem;"></div>
          </div>
        </div>
      </div>
      <div class="flash-controls">
        <button class="btn bad" id="dontKnow">❌ Je ne savais pas</button>
        <button class="btn good" id="know">✅ Je savais</button>
      </div>
      <div class="flash-controls">
        <button class="btn" id="prevCard">← Précédent</button>
        <button class="btn" id="nextCard">Suivant →</button>
      </div>
    </div>
  `;
  function buildDeck(){
    const chap = viewRoot.querySelector("#flashChap").value;
    flashDeck = FLASHCARDS.filter(f=>chap==="Tous"||f.chap===chap);
    flashIndex = 0;
    showCard();
  }
  function shuffle(){
    for(let i=flashDeck.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [flashDeck[i],flashDeck[j]]=[flashDeck[j],flashDeck[i]];
    }
    flashIndex=0; showCard();
  }
  function showCard(){
    const card = viewRoot.querySelector("#flashcard");
    card.classList.remove("flipped");
    if(flashDeck.length===0){
      viewRoot.querySelector("#flashMeta").textContent = "Aucune carte dans cette catégorie.";
      return;
    }
    const f = flashDeck[flashIndex];
    viewRoot.querySelector("#flashMeta").textContent = `Carte ${flashIndex+1}/${flashDeck.length} — ${f.chap}`;
    viewRoot.querySelector("#flashTagF").textContent = f.chap;
    viewRoot.querySelector("#flashTagB").textContent = f.chap;
    viewRoot.querySelector("#flashFrontText").innerHTML = f.front;
    viewRoot.querySelector("#flashBackText").innerHTML = f.back;
    renderMath(card);
  }
  viewRoot.querySelector("#flashcard").addEventListener("click", (e)=>{
    e.currentTarget.classList.toggle("flipped");
  });
  viewRoot.querySelector("#flashChap").addEventListener("change", buildDeck);
  viewRoot.querySelector("#shuffleBtn").addEventListener("click", shuffle);
  viewRoot.querySelector("#nextCard").addEventListener("click", ()=>{
    if(flashDeck.length===0) return;
    flashIndex = (flashIndex+1)%flashDeck.length; showCard();
  });
  viewRoot.querySelector("#prevCard").addEventListener("click", ()=>{
    if(flashDeck.length===0) return;
    flashIndex = (flashIndex-1+flashDeck.length)%flashDeck.length; showCard();
  });
  viewRoot.querySelector("#know").addEventListener("click", ()=>{
    if(flashDeck.length===0) return;
    const key = flashDeck[flashIndex].front;
    if(!state.flashSeen[key]){ state.flashSeen[key]=true; addXP(2); }
    flashIndex = (flashIndex+1)%flashDeck.length; showCard();
  });
  viewRoot.querySelector("#dontKnow").addEventListener("click", ()=>{
    if(flashDeck.length===0) return;
    flashIndex = (flashIndex+1)%flashDeck.length; showCard();
  });
  buildDeck();
}

/* ---------- QUIZ ---------- */
let quizSession = {questions:[], index:0, score:0, answered:false};
function renderQuizSetup(){
  const chapters = ["Tous", ...new Set(QUIZ.map(q=>q.chap))];
  viewRoot.innerHTML = `
    <h1>🎯 Quiz</h1>
    <p class="subtitle">Teste tes connaissances. Meilleur score : <b>${state.quizBest}/${QUIZ.length}</b></p>
    <div class="quiz-setup">
      <select id="quizChap">${chapters.map(c=>`<option value="${c}">${c}</option>`).join("")}</select>
      <button class="btn primary" id="startQuiz">Commencer le quiz</button>
    </div>
  `;
  viewRoot.querySelector("#startQuiz").addEventListener("click", ()=>{
    const chap = viewRoot.querySelector("#quizChap").value;
    let pool = QUIZ.filter(q=>chap==="Tous"||q.chap===chap);
    pool = pool.slice().sort(()=>Math.random()-0.5);
    quizSession = {questions:pool, index:0, score:0, answered:false};
    renderQuizQuestion();
  });
}
function renderQuizQuestion(){
  if(quizSession.index >= quizSession.questions.length){
    return renderQuizResult();
  }
  const q = quizSession.questions[quizSession.index];
  viewRoot.innerHTML = `
    <h1>🎯 Quiz — ${q.chap}</h1>
    <div class="q-progress">Question ${quizSession.index+1} / ${quizSession.questions.length} — Score : ${quizSession.score}</div>
    <div class="q-card">
      <div class="q-text">${q.q}</div>
      <div class="q-options" id="qOptions"></div>
      <div class="q-explain" id="qExplain"></div>
      <div style="margin-top:18px;text-align:right;">
        <button class="btn primary" id="nextQ" style="display:none;">Question suivante →</button>
      </div>
    </div>
  `;
  const optsEl = viewRoot.querySelector("#qOptions");
  q.options.forEach((opt,i)=>{
    const b = document.createElement("button");
    b.className = "q-opt";
    b.innerHTML = opt;
    b.addEventListener("click", ()=>{
      if(quizSession.answered) return;
      quizSession.answered = true;
      const correct = i===q.correct;
      if(correct){ quizSession.score++; addXP(5); }
      optsEl.querySelectorAll(".q-opt").forEach((el,j)=>{
        if(j===q.correct) el.classList.add("correct");
        else if(j===i && !correct) el.classList.add("wrong");
      });
      const ex = viewRoot.querySelector("#qExplain");
      ex.innerHTML = (correct ? "✅ Bonne réponse ! " : "❌ Pas tout à fait. ") + q.explain;
      ex.classList.add("show");
      renderMath(ex);
      viewRoot.querySelector("#nextQ").style.display = "inline-block";
    });
    optsEl.appendChild(b);
  });
  renderMath(viewRoot);
  viewRoot.querySelector("#nextQ").addEventListener("click", ()=>{
    quizSession.index++;
    quizSession.answered = false;
    renderQuizQuestion();
  });
}
function renderQuizResult(){
  const total = quizSession.questions.length;
  const score = quizSession.score;
  const noteSur20 = total>0 ? Math.round((score/total)*20*10)/10 : 0;
  if(score > state.quizBest){ state.quizBest = score; }
  state.quizDone++;
  saveState();
  updateScorePill();
  let msg = "Continue à réviser, tu vas y arriver 💪";
  if(noteSur20>=16) msg = "Excellent, l'objectif 20/20 est à portée de main ! 🏆";
  else if(noteSur20>=12) msg = "Bien joué, encore un peu d'entraînement ! 👍";
  viewRoot.innerHTML = `
    <div class="quiz-result">
      <h1>Résultat du quiz</h1>
      <div class="big">${score} / ${total}</div>
      <p style="font-size:1.3rem;">Soit environ <b>${noteSur20} / 20</b></p>
      <p class="subtitle">${msg}</p>
      <button class="btn primary" id="retryQuiz">Refaire un quiz</button>
    </div>
  `;
  viewRoot.querySelector("#retryQuiz").addEventListener("click", renderQuizSetup);
}

/* ---------- EXERCICES ---------- */
function renderExercices(){
  const chapters = ["Tous", ...new Set(EXERCICES.map(e=>e.chap))];
  viewRoot.innerHTML = `
    <h1>✏️ Exercices corrigés</h1>
    <p class="subtitle">Exercices types issus des TD, avec la méthode de résolution détaillée. Essaie de résoudre avant de regarder la correction !</p>
    <div class="ex-filters" id="exFilters"></div>
    <div id="exList"></div>
  `;
  const filtersEl = viewRoot.querySelector("#exFilters");
  let activeChap = "Tous";
  chapters.forEach(c=>{
    const b = document.createElement("button");
    b.textContent = c;
    if(c===activeChap) b.classList.add("active");
    b.addEventListener("click", ()=>{
      activeChap = c;
      filtersEl.querySelectorAll("button").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");
      renderList();
    });
    filtersEl.appendChild(b);
  });
  function renderList(){
    const listEl = viewRoot.querySelector("#exList");
    const items = EXERCICES.filter(e=>activeChap==="Tous"||e.chap===activeChap);
    listEl.innerHTML = items.map((ex,i)=>`
      <div class="ex-item">
        <div class="ex-head" data-idx="${i}">
          <div class="ex-title">${ex.title}</div>
          <div><span class="ex-badge">${ex.chap}</span> <span class="ex-badge">${"⭐".repeat(ex.diff)}</span></div>
        </div>
        <div class="ex-body" id="exBody${i}">
          <p>${ex.statement}</p>
          <button class="btn" data-sol="${i}">👁️ Voir la correction</button>
          <div class="ex-sol" id="exSol${i}">
            ${ex.steps.map((s,k)=>`<div class="ex-step">${k+1}. ${s}</div>`).join("")}
          </div>
        </div>
      </div>
    `).join("");
    listEl.querySelectorAll(".ex-head").forEach(h=>{
      h.addEventListener("click", ()=>{
        const idx = h.dataset.idx;
        const body = listEl.querySelector("#exBody"+idx);
        body.classList.toggle("open");
        if(body.classList.contains("open") && !state.exOpened[items[idx].title]){
          state.exOpened[items[idx].title]=true; addXP(1); saveState();
        }
      });
    });
    listEl.querySelectorAll("[data-sol]").forEach(btn=>{
      btn.addEventListener("click", (e)=>{
        e.stopPropagation();
        const idx = btn.dataset.sol;
        const sol = listEl.querySelector("#exSol"+idx);
        sol.classList.toggle("show");
        btn.textContent = sol.classList.contains("show") ? "🙈 Masquer la correction" : "👁️ Voir la correction";
      });
    });
    renderMath(listEl);
  }
  renderList();
}

/* ---------------------- INIT ---------------------- */
updateScorePill();
renderHome();
