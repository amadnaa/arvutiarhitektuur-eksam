// Generaatorid: sama ülesandetüüp uute numbritega. Iga funktsioon saab algse küsimuse ja tagastab uue küsimuse objekti.
window.GEN = (() => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const b8 = x => x.toString(2).padStart(8, '0');
const bits = n => Array.from({length: n}, () => R(0, 1)).join('');
const H = x => x.toString(16).toUpperCase();
const r2 = x => Math.round(x * 100) / 100;
const fmt = (x, d) => x.toFixed(d);
const base = (q, o) => Object.assign({id: q.id, t: q.t, src: q.src + ' · uued numbrid', variant: true, img: q.img}, o);
const fracRows = (x, b) => { let rows = '', s = ''; for (let i = 0; i < 12 && x > 0; i++) { const y = x * b, d = Math.floor(y + 1e-12); rows += `<tr><td>${+x.toFixed(10)} × ${b} = ${+y.toFixed(10)}</td><td>→ ${H(d)}</td></tr>`; s += H(d); x = y - d; } return {rows, s}; };
const ASCIIP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const CTL = [[0,'NUL'],[7,'BEL'],[8,'BS'],[9,'HT'],[10,'LF'],[13,'CR'],[27,'ESC'],[127,'DEL']];
const asciiNote = `<p>ASCII: 'A' = 65, 'a' = 97, '0' = 48. Juhtmärgid: 8 BS, 9 HT, 10 LF, 13 CR, 27 ESC.</p>`;

function rot(op, r, c, n) {
  const rows = [[r, c]];
  for (let i = 0; i < n; i++) {
    let nc;
    switch (op) {
      case 'LShiftL': nc = (r >> 7) & 1; r = (r << 1) & 255; break;
      case 'LShiftR': nc = r & 1; r = r >> 1; break;
      case 'AShiftR': nc = r & 1; r = (r >> 1) | (r & 128); break;
      case 'RotateL': nc = (r >> 7) & 1; r = ((r << 1) & 255) | nc; break;
      case 'RotateR': nc = r & 1; r = (r >> 1) | (nc << 7); break;
      case 'RotateLC': nc = (r >> 7) & 1; r = ((r << 1) & 255) | c; break;
      case 'RotateRC': nc = r & 1; r = (r >> 1) | (c << 7); break;
    }
    c = nc; rows.push([r, c]);
  }
  return rows;
}
const ROTX = {LShiftL:'bitid vasakule, paremalt tulevad nullid', LShiftR:'bitid paremale, vasakult tulevad nullid', AShiftR:'bitid paremale, vasakult tuleb märgibiti koopia', RotateL:'vasakult väljuv bitt siseneb paremalt (C ainult koopia)', RotateR:'paremalt väljuv bitt siseneb vasakult (C ainult koopia)', RotateLC:'9-bitine ring läbi Carry: vanim bitt → C, vana C → noorim bitt', RotateRC:'9-bitine ring läbi Carry: noorim bitt → C, vana C → vanim bitt'};

const G = {
twos(q) { const x = R(129, 254), inv = (~x) & 255, t = (inv + 1) & 255;
  return base(q, {type:'text', q:`Leia arvu <code>${b8(x)}</code> kahe-täiend (<i>2's complement</i>).`, a:b8(t), acc:[b8(t)],
  ex:`<ol><li>Pööra bitid: <code>${b8(x)}</code> → <code>${b8(inv)}</code></li><li>Liida 1: <code>${b8(t)}</code></li></ol>`}); },
frac2(q) { const k = R(1, 15) * 2 + 1, x = k / 32, f = fracRows(x, 2);
  return base(q, {type:'text', q:`Kirjuta kümnendkoodis esitatud arv <code>${x}</code> kahendkoodis.`, a:'0.' + f.s, acc:['0.' + f.s, '.' + f.s], ex:`<p>Korruta järjest 2-ga, täisosa = järgmine bitt:</p><table>${f.rows}</table><p>Vastus: <b>0.${f.s}</b></p>`}); },
frac8(q) { const k = R(1, 255) * 2 + 1, x = k / 512, f = fracRows(x, 8);
  return base(q, {type:'text', q:`Kirjuta kümnendkoodis esitatud arv <code>${x}</code> kaheksandkoodis.`, a:'0.' + f.s, acc:['0.' + f.s, '.' + f.s], ex:`<p>Korruta järjest 8-ga, täisosa = järgmine number:</p><table>${f.rows}</table><p>Vastus: <b>0.${f.s}</b>₈</p>`}); },
hex2dec(q) { const x = R(4096, 65535), h = H(x), d = h.split('');
  const parts = d.map((c, i) => `${c}·16<sup>${d.length - 1 - i}</sup>`).join(' + '), vals = d.map((c, i) => parseInt(c, 16) * 16 ** (d.length - 1 - i)).join(' + ');
  return base(q, {type:'text', q:`Heksakoodis arv <code>${h}</code> on kümnendkoodis…`, a:String(x), acc:[String(x)], ex:`<p>${parts}<br>= ${vals} = <b>${x}</b></p><p>A=10, B=11, C=12, D=13, E=14, F=15</p>`}); },
bin2dec(q) { const x = R(129, 255), s = b8(x), w = [128,64,32,16,8,4,2,1];
  return base(q, {type:'text', q:`Kahendkoodi arv <code>${s}</code> on kümnendkoodis…`, a:String(x), acc:[String(x)], ex:`<p>Liida kaalud, kus bitt = 1: ${w.filter((v, i) => s[i] === '1').join(' + ')} = <b>${x}</b></p>`}); },
bin2hex(q) { const n = [R(8, 15), R(0, 15), R(0, 15)], f = R(1, 15), nib = v => v.toString(2).padStart(4, '0');
  const ans = n.map(H).join('') + '.' + H(f);
  return base(q, {type:'text', q:`Kirjuta kahendkoodis esitatud arv <code>${n.map(nib).join(' ')} , ${nib(f)}</code> heksakoodis.`, a:ans, acc:[ans.toLowerCase()], ex:`<p>Iga 4 bitti = üks heksanumber: ${n.map(v => `${nib(v)}=${H(v)}`).join(', ')}, koma järel ${nib(f)}=${H(f)} ⇒ <b>${ans}</b></p>`}); },
dec2hex(q) { const n = R(100, 999), fr = pick([0.5, 0.25, 0.75]), x = n + fr, fh = H(fr * 16);
  let steps = '', m = n; while (m > 0) { steps += `${m} / 16 = ${Math.floor(m / 16)} jääk ${m % 16} (${H(m % 16)})<br>`; m = Math.floor(m / 16); }
  const ans = H(n) + '.' + fh;
  return base(q, {type:'text', q:`Kirjuta kümnendkoodis esitatud arv <code>${String(x).replace('.', ',')}</code> heksakoodis.`, a:ans, acc:[ans.toLowerCase()], ex:`<p><b>Täisosa</b> (jäägid alt üles):<br>${steps}⇒ ${H(n)}</p><p><b>Murdosa:</b> ${fr} × 16 = ${fr * 16} ⇒ ${fh}</p><p>Vastus: <b>${ans}</b></p>`}); },
bytes(q) { const u = pick([['KiB',2**10,'2¹⁰'],['MiB',2**20,'2²⁰'],['GiB',2**30,'2³⁰'],['KB',1e3,'10³'],['MB',1e6,'10⁶'],['GB',1e9,'10⁹']]), n = R(2, 9), v = n * u[1];
  return base(q, {type:'text', q:`Mitu baiti on <b>${n} ${u[0]}</b>?`, a:String(v), acc:[String(v)], ex:`<p>${u[0].includes('i') ? 'i-ga ühik on kahendprefiks' : 'ilma i-ta on kümnendprefiks'}: 1 ${u[0]} = ${u[2]} baiti.</p><p>${n} · ${u[1]} = <b>${v}</b></p>`}); },
eaIndex(q) { const r1 = R(10, 60) * 100, r2 = R(10, 60) * 100, x = R(1, 99) * 4;
  return base(q, {type:'text', q:`Registrite R1 ja R2 sisu on vastavalt ${r1} ja ${r2}. Milline on teise operandi efektiivne (mälu)aadress käsus <code>Load R5,${x}(R2)</code>?`, a:String(x + r2), acc:[String(x + r2)], ex:`<p>Indeksadresseerimine X(Ri): EA = X + [Ri] = ${x} + ${r2} = <b>${x + r2}</b></p>`}); },
eaBase(q) { const r1 = R(10, 60) * 100, r2 = R(10, 60) * 100;
  return base(q, {type:'text', q:`Registrite R1 ja R2 sisu on vastavalt ${r1} ja ${r2}. Milline on esimese operandi efektiivne (mälu)aadress käsus <code>Add (R1,R2),R5</code>?`, a:String(r1 + r2), acc:[String(r1 + r2)], ex:`<p>Baas + indeks (Ri,Rj): EA = [Ri] + [Rj] = ${r1} + ${r2} = <b>${r1 + r2}</b></p>`}); },
eaAuto(q) { const r1 = R(10, 60) * 100, r2 = R(10, 60) * 100, w = pick([2, 4, 8]), dec = Math.random() < .5, reg = pick(['R1', 'R2']), v = reg === 'R1' ? r1 : r2;
  const ea = dec ? v - w : v;
  return base(q, {type:'text', q:`Registrite R1, R2 ja R5 sisu on vastavalt ${r1}, ${r2} ja 28. Milline on teise operandi efektiivne (mälu)aadress käsus <code>Add R5,${dec ? `-(${reg})` : `(${reg})+`}</code>? Sõna pikkus on ${w} baiti, mälu on bait-adresseeritav.`, a:String(ea), acc:[String(ea)],
  ex: dec ? `<p>-(Ri) autodekrement: kõigepealt Ri = Ri − ${w}, siis kasutatakse seda aadressina. EA = ${v} − ${w} = <b>${ea}</b></p>` : `<p>(Ri)+ autoinkrement: aadressina kasutatakse praegust väärtust, suurendatakse alles pärast. EA = <b>${v}</b> (pärast on ${reg} = ${v + w})</p>`}); },
regseq(q) { const r1 = R(10, 50) * 100, r5 = R(1000, 3000), k = R(1000, 6000);
  return base(q, {type:'text', q:`Registrite R1, R2 ja R5 sisu on vastavalt ${r1}, 3800 ja ${r5}. Milline on registri <b>R5</b> sisu peale käskude täitmist?<pre>Add  R5,R5,R1\nMove R5,#${k}\nAdd  R1,R1,R5</pre>`, a:String(k), acc:[String(k)], ex:`<ol><li>R5 = ${r5} + ${r1} = ${r5 + r1}</li><li>Move R5,#${k}: R5 = ${k}</li><li>Add R1,R1,R5 muudab R1-te (= ${r1 + k})</li></ol><p>R5 = <b>${k}</b></p>`}); },
addi(q) { const r = R(1000, 9000), im = R(16, 255), p = pick(['0x', '$']);
  return base(q, {type:'text', q:`Registri R7 sisu on praegu ${r}. Mis on registri R7 sisu peale tehte <code>Addi R7,R7,${p}${H(im)}</code>? Vastus kümnendkoodis.`, a:String(r + im), acc:[String(r + im)], ex:`<p>${p}${H(im)} = ${H(im).split('').map((c, i, a) => `${parseInt(c, 16)}·16<sup>${a.length - 1 - i}</sup>`).join(' + ')} = ${im}</p><p>R7 = ${r} + ${im} = <b>${r + im}</b></p>`}); },
riscprog(q) { const r1 = R(1000, 2000), r2 = R(1000, 2000), loc = R(1000, 2000);
  return base(q, {type:'text', q:`RISC-protsessoris:<pre>1000 Load     R1,LOC1\n1004 Add      R1,R1,R2\n1008 Store    R1,LOC1\n1012 Subtract R5,R2,#10</pre>Milline on <b>R1</b> sisu programmi järel, kui algselt R1 = ${r1}, R2 = ${r2}, R5 = 1993 ja LOC1 = ${loc}? (Sihtkoht esimene, Store puhul viimane.)`, a:String(loc + r2), acc:[String(loc + r2)], ex:`<ol><li>R1 = ${loc}</li><li>R1 = ${loc} + ${r2} = ${loc + r2}</li><li>Store ei muuda R1</li><li>Subtract muudab R5</li></ol><p>R1 = <b>${loc + r2}</b></p>`}); },
ciscprog(q) { const r1 = R(1000, 2000), r2 = R(1000, 2000), loc = R(1000, 2000), v = loc + r2 + 4;
  return base(q, {type:'text', q:`CISC-protsessoris (sihtkoht esimene, 32-bitine sõna):<pre>1000 Move     R1,LOC1\n1004 Add      R1,R1,R2\n1008 Move     LOC1,R1\n1012 Subtract R5,(R1)+,#10</pre>Milline on <b>R1</b> sisu programmi järel, kui R1 = ${r1}, R2 = ${r2}, R5 = 1829 ja LOC1 = ${loc}?`, a:String(v), acc:[String(v)], ex:`<ol><li>R1 = ${loc}</li><li>R1 = ${loc + r2}</li><li>LOC1 = ${loc + r2}</li><li>(R1)+ ⇒ R1 += 4 ⇒ ${v}</li></ol><p>R1 = <b>${v}</b></p>`}); },
stack(q) { const sp = R(100, 250) * 10, p = R(1, 5), l = R(1, 5), rg = R(1, 6), w = pick([[1,'8 bitti'],[2,'2 baiti'],[4,'4 baiti'],[2,'16 bitti'],[4,'32 bitti']]), n = p + 2 + l + rg;
  return base(q, {type:'text', q:`<i>Stack pointer</i> viitab mälupesale ${sp}. Programm lisab pinusse ${p} parameetrit, kutsub välja alamprogrammi. Alamprogramm salvestab pinus tagasipöördumise aadressi, <i>Frame pointeri</i> sisu, ${l} lokaalmuutujat ja ${rg} registri sisu. Milline on <i>Stack pointeri</i> väärtus, kui sõna pikkuseks on ${w[1]} ja mälu on bait-adresseeritav?`, a:String(sp - n * w[0]), acc:[String(sp - n * w[0])], ex:`<p>Sõnu: ${p} + 1 + 1 + ${l} + ${rg} = ${n}. Sõna = ${w[0]} baiti ⇒ ${n * w[0]} baiti.</p><p>Pinu kasvab allapoole: SP = ${sp} − ${n * w[0]} = <b>${sp - n * w[0]}</b></p>`}); },
shift(q) { const op = pick(Object.keys(ROTX)), r = R(1, 254), c = R(0, 1), n = R(1, 3), rows = rot(op, r, c, n), res = rows[rows.length - 1][0];
  const arch = pick(['CISC', 'RISC']);
  return base(q, {type:'text', q:`Protsessor kasutab ${arch}-arhitektuurile vastavat käsustikku (sihtkoht esimesel positsioonil). Mis on tehte <code>${op} R1,${arch === 'RISC' ? '#' : ''}${n}</code> vastuseks, kui registris R1 on arv <code>${b8(r)}</code> ja Carry välja väärtus on ${c}?`, a:b8(res), acc:[b8(res)],
  ex:`<p><b>${op}</b>: ${ROTX[op]}.</p><table><tr><th>samm</th><th>R1</th><th>C</th></tr>${rows.map((x, i) => `<tr><td>${i || 'algus'}</td><td>${b8(x[0])}</td><td>${x[1]}</td></tr>`).join('')}</table><p>Vastus: <b>${b8(res)}</b></p>`}); },
ascii(q) { const ch = pick(ASCIIP.split('')), v = ch.charCodeAt(0), s = v.toString(2).padStart(7, '0');
  return base(q, {type:'text', q:`Kirjuta 7-bitises ASCII koodis ${/[0-9]/.test(ch) ? 'number' : 'täht'} <code>'${ch}'</code>.`, a:s, acc:[s], ex:`${asciiNote}<p>'${ch}' = ${v} = <b>${s}</b></p>`}); },
asciictl(q) { const [v, n] = pick(CTL), s = v.toString(2).padStart(7, '0');
  return base(q, {type:'text', q:`Kirjuta ingliskeelne lühend, mis vastab ASCII koodis esitatud arvule <code>${s}</code>.`, a:n, acc:[n.toLowerCase()], ex:`<p>${s} = ${v}.</p>${asciiNote}<p>Vastus: <b>${n}</b></p>`}); },
ieee(q) { const m = pick([[1.25,'01'],[1.5,'1'],[1.75,'11'],[1.125,'001'],[1.375,'011'],[1.625,'101'],[1.875,'111']]), e = R(-10, 20), neg = Math.random() < .5, E = e + 127;
  const Es = E.toString(2).padStart(8, '0'), M = m[1].padEnd(23, '0'), all = (neg ? '1' : '0') + Es + M;
  return base(q, {type:'text', q:`Kirjuta IEEE standardile vastavas 32-bitises kahendkoodis arv <code>${neg ? '−' : ''}${String(m[0]).replace('.', ',')} × 2<sup>${e}</sup></code>`, a:`${neg ? 1 : 0} ${Es} ${M}`, acc:[all],
  ex:`<ol><li>S = ${neg ? 1 : 0}</li><li>E = ${e} + 127 = ${E} = ${Es}</li><li>${m[0]} = 1.${m[1]}₂ ⇒ M = ${m[1]} + nullid</li></ol><p><b>${neg ? 1 : 0} ${Es} ${M}</b></p>`}); },
loop(q) { const N = R(800, 2500), L = R(20, 120), k = R(500, 9000), M = R(5, 20), C = 1;
  const t1 = (N - L + L * k) * M, t2 = (N - L) * M + L * M + L * (k - 1) * C, s = t1 / t2;
  return base(q, {type:'text', q:`Arvuta, kui mitu korda läheb töö kiiremaks vahemälu lisamisel: programmis ${N} käsku, neist ${L} kirjeldab tsüklit, mida käivitatakse ${k} korda; põhimälust ${M} ajaühikut, vahemälust 1,0 ajaühikut; vahemälu alguses tühi ja mahutab kogu tsükli. Kahe komakoha täpsusega.`, a:fmt(s, 2), num:[s, 0.006],
  ex:`<p>T₁ = (${N - L} + ${L}·${k}) · ${M} = ${t1}</p><p>T₂ = ${N - L}·${M} + ${L}·${M} + ${L}·${k - 1}·1 = ${t2}</p><p>T₁/T₂ = <b>${fmt(s, 2)}</b></p>`}); },
gate(q) { const g = pick(['AND','OR','XOR','NAND','NOR']), a = bits(8), b = bits(8);
  const f = {AND:(x,y)=>x&y, OR:(x,y)=>x|y, XOR:(x,y)=>x^y, NAND:(x,y)=>1-(x&y), NOR:(x,y)=>1-(x|y)}[g];
  const r = a.split('').map((c, i) => f(+c, +b[i])).join('');
  const rule = {AND:'1 ainult siis, kui mõlemad on 1', OR:'1, kui vähemalt üks on 1', XOR:'1, kui sisendid erinevad', NAND:'AND eitus: 0 ainult siis, kui mõlemad on 1', NOR:'OR eitus: 1 ainult siis, kui mõlemad on 0'}[g];
  return base(q, {type:'text', img:null, q:`Loogikaelemendi <b>${g}</b> sisenditesse antakse:<br>sisend 1: <code>${a}</code><br>sisend 2: <code>${b}</code><br>Kirjuta signaal väljundis.`, a:r, acc:[r], ex:`<p>${g}: ${rule}.</p><pre>  ${a}\n  ${b}\n= ${r}</pre>`}); },
mux(q) { const xs = [bits(8), bits(8), bits(8), bits(8)], s1 = R(0, 1), s2 = R(0, 1), i = s2 * 2 + s1;
  return base(q, {type:'text', q:`Joonisel kujutatud multiplekseri sisendis S₁ on väärtus ${s1} ja sisendis S₂ on väärtus ${s2}.<br>x₁ = <code>${xs[0]}</code>, x₂ = <code>${xs[1]}</code>, x₃ = <code>${xs[2]}</code>, x₄ = <code>${xs[3]}</code><br>Milline on bitijada multiplekseri väljundis?`, a:xs[i], acc:[xs[i]], ex:`<p>Väravad: x₁: S₂'S₁', x₂: S₂'S₁, x₃: S₂S₁', x₄: S₂S₁. S₁ = ${s1}, S₂ = ${s2} ⇒ läbi pääseb x${['₁','₂','₃','₄'][i]} = <b>${xs[i]}</b></p>`}); },
decoder(q) { const x1 = R(0, 1), x2 = R(0, 1), idx = x2 ? (x1 ? 0 : 1) : (x1 ? 2 : 3);
  return base(q, {type:'single', q:`Milline joonisel kujutatud dekoodri väljunditest on aktiivne (1), kui sisendis x₁ on väärtus ${x1} ja sisendis x₂ on väärtus ${x2}?`, opts:['a)','b)','c)','d)'], ans:idx, ex:`<p>a = x₂x₁, b = x₂x₁', c = x₂'x₁, d = x₂'x₁'. ⇒ <b>${'abcd'[idx]})</b></p>`}); },
prio(q) { let v; do v = bits(4); while (v === '0000'); const x = v.split('').map(Number); let out;
  if (x[3]) out = '00'; else if (x[2]) out = '01'; else if (x[1]) out = '10'; else out = '11';
  return base(q, {type:'text', q:`Joonisel kujutatud prioriteedikoodri sisendisse antakse signaal x₁x₂x₃x₄ = <code>${v}</code>. Milline on signaal (f₁f₂) koodri väljundis?`, a:out, acc:[out], ex:`<p>Kõrgeim prioriteet on x₄: x₄ → 00, x₃ → 01, x₂ → 10, x₁ → 11 (kui ükski kõrgem pole aktiivne).</p><p>Vastus: <b>${out}</b></p>`}); },
tff(q) { const T = bits(8), clk = '01010101', q0 = R(0, 1); let s = q0, out = '';
  for (let t = 0; t < 8; t++) { if (t > 0 && clk[t] === '1' && clk[t - 1] === '0' && T[t] === '1') s ^= 1; out += s; }
  return base(q, {type:'text', q:`T-trigeri sisenditesse antakse: a₀ (T) = <code>${T}</code>, a₁ (takt) = <code>${clk}</code>. Milline on signaal väljundis f₀ kogu tsükli jooksul, kui väljundi seniseks väärtuseks oli ${q0}? Kirjuta kaheksa numbrit.`, a:out, acc:[out], ex:`<p>Tõusvatel frontidel (t = 1, 3, 5, 7) pööratakse väljund, kui T = 1. T nendel hetkedel: ${[1,3,5,7].map(t => T[t]).join(', ')}.</p><p>Vastus: <b>${out}</b></p>`}); },
dff(q) { const D = bits(8), clk = '01010101', q0 = R(0, 1); let s = q0, out = '';
  for (let t = 0; t < 8; t++) { if (t > 0 && clk[t] === '1' && clk[t - 1] === '0') s = +D[t]; out += s; }
  return base(q, {type:'text', q:`D-trigeri sisenditesse antakse: a₀ (D) = <code>${D}</code>, a₁ (takt) = <code>${clk}</code>. Milline on signaal väljundis f₀ kogu tsükli jooksul, kui väljundi seniseks väärtuseks oli ${q0}? Kirjuta kaheksa numbrit.`, a:out, acc:[out], ex:`<p>Tõusvatel frontidel (t = 1, 3, 5, 7) kopeeritakse D väljundisse. D nendel hetkedel: ${[1,3,5,7].map(t => D[t]).join(', ')}.</p><p>Vastus: <b>${out}</b></p>`}); },
shiftreg(q) { const a = Array.from({length: 6}, () => bits(8)); if (Math.random() < .5) a[1] = '11111111';
  let f = [0, 0, 0, 0], log = '';
  for (let t = 1; t < 8; t += 2) { if (a[1][t] === '1') f = [+a[2][t], +a[3][t], +a[4][t], +a[5][t]]; else f = [+a[0][t], f[0], f[1], f[2]]; log += `t=${t}: ${a[1][t] === '1' ? 'laadimine' : 'nihe'} ⇒ ${f.join('')}<br>`; }
  const ans = f.join('');
  return base(q, {type:'text', q:`Nihkeregistri sisendid: ${a.map((s, i) => `a${'₀₁₂₃₄₅'[i]} = <code>${s}</code>`).join(', ')}, a₆ (takt) = <code>01010101</code>. Milline on f₀f₁f₂f₃ tsükli lõpuks? (Algolek 0000.)`, a:ans, acc:[ans], ex:`<p>a₁ = 1 ⇒ laetakse a₂…a₅; a₁ = 0 ⇒ nihe (f₀ ← a₀, f₁ ← f₀, …). Takti tõusvad frondid t = 1, 3, 5, 7:</p><p>${log}</p><p>Vastus: <b>${ans}</b></p>`}); },
dp(q) { const rr = () => R(1000, 9000), r = {1: rr(), 2: rr(), 3: rr(), 15: rr(), 31: rr()};
  const kind = pick(['RB', 'RA', 'RZimm', 'RY', 'R15', 'R31']);
  const regs = `Registrid: R0 = 0, R1 = ${r[1]}, R2 = ${r[2]}, R3 = ${r[3]}, …, R15 = ${r[15]}, …, R31 = ${r[31]}`;
  const head = `${q.q.split('<pre>')[0]}`;
  if (kind === 'RZimm') { const im = R(1, 300), ib = im.toString(2).padStart(16, '0');
    return base(q, {type:'text', q:`${head}<pre>00001 00010 ${ib} 000100</pre>ValiB = 1 (otsene väärtus liidetakse registrile). <b>Mis on RZ sisu 3. sammu järel?</b><br>${regs}`, a:String(r[1] + im), acc:[String(r[1] + im)], ex:`<p>RA = R1 = ${r[1]}, otsene väärtus = ${im}. RZ = ${r[1] + im}</p>`}); }
  const ask = {RB:'Mis on RB sisu 2. sammu lõpuks?', RA:'Mis on RA sisu 2. sammu lõpuks?', RY:'Mis on RY sisu 4. sammu järel? (ValiB = 0, liitmine, Vali_Y = 00)', R15:'Mis on registri R15 sisu käsu täitmise järel? (liitmine, Vali_C = 01)', R31:'Mis on registri R31 sisu käsu täitmise järel? (liitmine, Vali_C = 01)'}[kind];
  const val = {RB:r[2], RA:r[1], RY:r[1] + r[2], R15:r[1] + r[2], R31:r[31]}[kind];
  return base(q, {type:'text', q:`${head}<pre>00001 00010 01111 0000000000000011</pre><b>${ask}</b><br>${regs}`, a:String(val), acc:[String(val)], ex:`<p>IR31–27 = 00001 ⇒ RA = R1 = ${r[1]}; IR26–22 = 00010 ⇒ RB = R2 = ${r[2]}; sihtregister IR21–17 = 01111 = R15.</p><p>${{RB:'RB = R2', RA:'RA = R1', RY:'RY = RZ = R1 + R2', R15:'R15 = R1 + R2', R31:'R31 ei muutu'}[kind]} = <b>${val}</b></p>`}); },
addrbits(q) { const n = pick([16, 20, 24, 32, 36, 40]), v = 2 ** n;
  return base(q, {type:'text', q:`Mälu aadressid on ${n}-bitised. Kui suur on maksimaalne võimalik adresseeritavate mälupesade arv?`, a:String(v), acc:[String(v), '2^' + n], ex:`<p>2<sup>${n}</sup> = <b>${v}</b></p>`}); },
mdr(q) { const mar = R(100, 300) * 100, mdr = R(1000, 3000), m = R(1, 99), rw = R(0, 1);
  return base(q, {type:'text', q:`MAR = ${mar}, MDR = ${mdr}. Mälus aadressil ${mar} on kirjas ${m}. Juhtahelad saadavad signaali R/W̄ väärtusega ${rw}. ${rw ? 'Milline on MDR sisu' : `Mis on kirjas mälus aadressil ${mar}`} peale MFC signaali saabumist?`, a:String(rw ? m : mdr), acc:[String(rw ? m : mdr)], ex:`<p>R/W̄ = ${rw} ⇒ ${rw ? 'lugemine: mälust MDR-i' : 'kirjutamine: MDR mällu'} ⇒ <b>${rw ? m : mdr}</b></p>`}); },
refresh(q) { const rows = pick([4096, 8192, 16384, 32768, 65536]), c = R(2, 8), f = pick([100, 133, 166, 200, 266]), t = rows * c / f / 1000;
  return base(q, {type:'text', q:`Kui palju aega kulub dünaamilise mälu värskendamiseks, kui mälurakk koosneb ${rows} reast, ühe rea värskendamiseks kulub ${c} takti ja taktsagedus on ${f} MHz? Millisekundites, kahe komakoha täpsusega.`, a:fmt(t, 2), num:[t, 0.006], ex:`<p>${rows} · ${c} = ${rows * c} takti; / ${f}·10⁶ Hz = ${t.toFixed(5)} ms ≈ <b>${fmt(t, 2)} ms</b></p>`}); },
eat(q) { const h = R(300, 500), m = R(20, 80), tm = R(1000, 3000), tc = R(10, 60), e = (h * tc + m * tm) / (h + m);
  return base(q, {type:'text', q:`Mälust lugemisel leiti ${h} korral andmed vahemälust, ${m} korral pöörduti põhimälu poole. Põhimälust ${tm} ns, vahemälust ${tc} ns. Arvuta efektiivne pöördumisaeg ns ühe nanosekundi täpsusega.`, a:String(Math.round(e)), num:[e, 0.6], ex:`<p>EAT = (${h}·${tc} + ${m}·${tm}) / ${h + m} = ${h * tc + m * tm} / ${h + m} = ${e.toFixed(2)} ≈ <b>${Math.round(e)} ns</b></p>`}); },
direct(q) { const cb = pick([128, 256, 512, 1024]), mb = pick([16384, 32768, 65536]), b = R(cb, mb - 1);
  return base(q, {type:'text', q:`Põhimälus ${mb} plokki, vahemälus ${cb} plokki, plokis ${pick([4, 8, 16])} sõna. Mis numbriga vahemälu plokki läheb põhimälu plokk ${b} otsese paigutuse korral?`, a:String(b % cb), acc:[String(b % cb)], ex:`<p>${b} mod ${cb}: ${cb} · ${Math.floor(b / cb)} = ${cb * Math.floor(b / cb)}, ${b} − ${cb * Math.floor(b / cb)} = <b>${b % cb}</b></p>`}); },
speedup(q) { const h = R(300, 500), m = R(20, 90), tm = R(5, 10), tc = R(1, 3), s = (h + m) * tm / (h * tc + m * tm);
  return base(q, {type:'text', q:`Leiti ${h} korral vahemälust, ${m} korral põhimälust. Põhimälust ${tm} takti, vahemälust ${tc} takti. Mitu korda on see <b>kiirem vahemäluta</b> olukorrast? Kahe komakoha täpsusega.`, a:fmt(s, 2), num:[s, 0.006], ex:`<p>Vahemäluta: ${h + m}·${tm} = ${(h + m) * tm}. Vahemäluga: ${h}·${tc} + ${m}·${tm} = ${h * tc + m * tm}.</p><p>Jagatis = <b>${fmt(s, 2)}</b></p>`}); },
slowdown(q) { const h = R(300, 500), m = R(20, 90), tm = R(5, 10), tc = R(1, 3), s = (h * tc + m * tm) / ((h + m) * tc);
  return base(q, {type:'text', q:`Leiti ${h} korral vahemälust, ${m} korral põhimälust. Põhimälust ${tm} takti, vahemälust ${tc} takti. Mitu korda on see <b>aeglasem ideaalsest</b> mälust? Kahe komakoha täpsusega.`, a:fmt(s, 2), num:[s, 0.006], ex:`<p>Tegelik: ${h}·${tc} + ${m}·${tm} = ${h * tc + m * tm}. Ideaalne: ${h + m}·${tc} = ${(h + m) * tc}.</p><p>Jagatis = <b>${fmt(s, 2)}</b></p>`}); },
hitrate(q) { const h = R(300, 500), m = R(10, 80), p = h / (h + m) * 100;
  return base(q, {type:'text', q:`Mälust lugemisel leiti ${h} korral andmed vahemälust, ${m} korral pöörduti põhimälu poole. Arvuta tabamusprotsent (<i>Hit rate</i>) kahe komakoha täpsusega.`, a:fmt(p, 2), num:[p, 0.006], ex:`<p>${h} / ${h + m} · 100 = <b>${fmt(p, 2)}</b></p>`}); },
tag(q) { const A = pick([32, 48, 64]), w = R(2, 10), cb = pick([128, 256, 512, 1024]), mode = pick(['assoc', 'direct']), cbits = Math.log2(cb);
  const t = mode === 'assoc' ? A - w : A - w - cbits;
  return base(q, {type:'text', q:`Mälu aadressid on ${A}-bitised. Vahemälus ${cb} plokki, plokis 2<sup>${w}</sup> sõna (1-baidised). Mitu bitti on sildi väli (<i>tag</i>), kui kasutatakse <b>${mode === 'assoc' ? 'assotsiatiivset' : 'otsest'}</b> paigutust?`, a:String(t), acc:[String(t)], ex: mode === 'assoc' ? `<p>Assotsiatiivne: silt = aadress − sõna väli = ${A} − ${w} = <b>${t}</b></p>` : `<p>Otsene: aadress = silt | plokk | sõna. Ploki väli = log₂${cb} = ${cbits}. Silt = ${A} − ${cbits} − ${w} = <b>${t}</b></p>`}); },
daisy(q) { const hi = pick([1, 2]), lo = 3 - hi, items = [1, 2, 3].map(i => `Seade ${hi}${i}`).concat([1, 2, 3].map(i => `Seade ${lo}${i}`));
  return base(q, {type:'order', q:`Joonisel kujutatud katkestuste prioriteetide ahelas on <b>INTR${hi} kõrgema prioriteediga</b> kui INTR${lo}. Reasta seadmete katkestusesoovide täitmise järjekord alates esimesena teenindatavast.`, items, ex:`<p>Esmalt INTR${hi} liin, liini sees protsessorile lähim enne: ${items.join(' → ')}</p>`}); },
bus(q) { const eq = q.id === 'l4' || q.id === 'l6', a = R(2, 10), s = R(2, 8), d = R(3, 12), o = R(4, 12), h = R(3, 10);
  let T, ex; if (eq) { const hi = a + s + d, lo = o + s + h; T = 2 * Math.max(hi, lo); ex = `<p>Kõrge (aadress): ${a} + ${s} + ${d} = ${hi} ns. Madal (andmed): ${o} + ${s} + ${h} = ${lo} ns. Võrdsed faasid ⇒ T = 2 · ${Math.max(hi, lo)} = ${T} ns.</p>`; }
  else { T = a + s + d + o + s + h; ex = `<p>T = ${a} + ${s} + ${d} + ${o} + ${s} + ${h} = ${T} ns (viivis kaks korda).</p>`; }
  const f = 1000 / T;
  return base(q, {type:'text', q:`Sünkroonne andmeedastus. Aadress jõuab siinile ${a} ns möödumisel. Viivis protsessori ja I/O seadme vahel ${s} ns. Aadressi dekodeerimine ${d} ns. Seade edastab andmed siinile ${o} ns möödumisel. Setup+hold ${h} ns.<br><b>Maksimaalne kiirus MHz?</b> ${eq ? '* Kõrge/madal kestused <b>täpselt võrdsed</b>; aadress kõrge, andmed madala seisundi vältel.' : '* Kõrge/madal kestused ei pruugi olla võrdsed.'} Ühe komakoha täpsusega.`, a:f.toFixed(1), num:[f, 0.06], ex:ex + `<p>f = 1000 / ${T} = <b>${f.toFixed(1)} MHz</b></p>`}); },
arb(q) { const set = new Set(); while (set.size < 4) set.add(R(1, 15)); const ids = [...set], names = 'ABCD', w = Math.max(...ids), s = x => x.toString(2).padStart(4, '0');
  return base(q, {type:'text', q:`Jagatud arbitreerimise siin. Üheaegselt soovivad alustada andmevahetust ${ids.map((v, i) => `${names[i]} (${s(v)})`).join(', ')}. Milline signaal paistab seadme X aadressi dekoodrile peale arbitreerimise lõppu? Start-bitti ära kirjuta.`, a:s(w), acc:[s(w)], ex:`<p>Võidab suurim ID: ${ids.slice().sort((a, b) => b - a).map(s).join(' &gt; ')} ⇒ <b>${s(w)}</b></p>`}); },
serial(q) { const ch = pick(ASCIIP.split('')), v = ch.charCodeAt(0), data = b8(v).split('').reverse().join('');
  const sig = '1'.repeat(R(8, 18)) + '0' + data + '1'.repeat(R(10, 18));
  return base(q, {type:'text', q:`Asünkroonne jadaliides saadab välja sellise signaali:<pre>${sig}</pre>Kirjuta, milline arv, täht või sümbol niimoodi edastati.`, a:ch, acc:[ch.toLowerCase()], ex:`<p>Startbitt 0, siis 8 andmebitti LSB-st alates: <code>${data}</code> → ümberpööratult <code>${b8(v)}</code> = ${v} = '<b>${ch}</b>'.</p>`}); },
kbd(q) { const opts = ASCIIP.split('').map(c => [c.charCodeAt(0), c, [c.toLowerCase()]]).concat([[8, 'BS (Backspace)', ['bs', 'backspace']], [13, 'CR (Enter)', ['cr', 'enter']], [32, 'tühik (Space)', ['space', 'tühik']], [27, 'ESC', ['esc', 'escape']]]);
  const [v, n, acc] = pick(opts);
  return base(q, {type:'text', q:`Klaviatuuri-liidese registrid:<pre>KBD_DATA     ${b8(v).split('').join(' ')}\nKBD_STATUS   0 0 0 0 0 0 1 1\nKBD_CONT     0 0 0 0 0 0 1 0</pre>Mis täht, sümbol või number klaviatuurilt sisestati?`, a:n, acc, ex:`<p>KBD_DATA = ${b8(v)} = ${v} ⇒ <b>${n}</b></p>${asciiNote}`}); },
irq(q) { const ie = R(0, 1), en = [R(0, 1), R(0, 1), R(0, 1)], dev = R(0, 2), names = ['taimeri (TIM)', 'monitori (DISP)', 'klaviatuuri (KBD)'], bitn = [3, 2, 1];
  const ienable = `0 0 ${en[0]} ${en[1]} ${en[2]} 0`, ok = ie && en[dev];
  return base(q, {type:'single', q:`Protsessori juhtregistrite sisu:<pre>bitt     … 5 4 3 2 1 0\nPS       … 0 1 1 0 1 ${ie}\nIENABLE  … ${ienable}\nIPENDING … 0 0 0 0 0 0</pre>PS bitt 0 = IE; IENABLE bitt 3 = TIM, bitt 2 = DISP, bitt 1 = KBD.<br><b>Kas praegu on ${names[dev]} katkestused lubatud?</b>`, opts:['Jah', 'Ei'], ans:ok ? 0 : 1, ex:`<p>Vaja on PS.IE = 1 (on ${ie}) <b>ja</b> IENABLE bitt ${bitn[dev]} = 1 (on ${en[dev]}) ⇒ <b>${ok ? 'Jah' : 'Ei'}</b></p>`}); },
fwd(q) { const f = Math.random() < .5, r1 = R(1000, 9999), r3 = R(1000, 9999), k = R(1000, 9999), v = r3 + (f ? k : r1);
  return base(q, {type:'text', q:`Viieastmeline toru. Tehakse järjest (taktid 1–5 ja 2–6):<pre>Add R1,R0,#${k}\nAdd R15,R3,R1</pre>Argumentide edastamist (forwarding) ${f ? '<b>kasutatakse</b>' : '<b>ei kasutata</b>'}. R0 = 0, R1 = ${r1}, R3 = ${r3}, R15 = 3. Milline on R15 väärtus?`, a:String(v), acc:[String(v)], ex: f ? `<p>Forwarding annab 1. käsu ALU tulemuse (${k}) otse 2. käsule: R15 = ${r3} + ${k} = <b>${v}</b></p>` : `<p>Ilma forwardinguta loeb 2. käsk R1 3. taktis, uus väärtus kirjutatakse alles 5. taktis ⇒ vana R1: R15 = ${r3} + ${r1} = <b>${v}</b></p>`}); },
mips(q) { const g = R(100, 800) / 100;
  return base(q, {type:'text', q:`Arvuta käskude läbilaskevõime viieastmelise toruga arvutis, kui taktsagedus on ${g} GHz ja toru töötab ideaalselt (1 käsk takti kohta). Vastus MIPS.`, a:String(Math.round(g * 1000)), num:[g * 1000, 0.6], ex:`<p>${g} GHz = ${Math.round(g * 1000)} miljonit takti/s ⇒ <b>${Math.round(g * 1000)} MIPS</b></p>`}); },
mipsload(q) { const g = R(100, 800) / 100, l = R(5, 35), d = R(5, 40), cpi = 1 + l / 100 * d / 100, m = g * 1000 / cpi;
  return base(q, {type:'text', q:`Viieastmeline RISC toru, taktsagedus ${g} GHz. Programmis on ${l}% Load käske; andmeseoste korral (${d}% Load käskudest) tekib 1 takti seisak. Läbilaskevõime MIPS?`, a:m.toFixed(2), num:[m, 1], ex:`<p>CPI = 1 + ${l / 100} · ${d / 100} = ${cpi.toFixed(4)}. MIPS = ${g * 1000} / ${cpi.toFixed(4)} = <b>${m.toFixed(2)}</b></p>`}); },
branch(q) { const g = R(100, 500) / 100, b = R(10, 30), t = R(20, 80), cpi = 1 + b / 100 * t / 100, ns = cpi / g;
  return base(q, {type:'text', q:`RISC arvuti taktsagedus ${g} GHz, viieastmeline toru. ${b}% käskudest on hargnemiskäsud. Ennustus: „hargnemist ei toimu“. Otsus selgub dekodeerimise (2.) sammu lõpus. Tegelikult toimub hargnemine ${t}% juhtudel. Arvuta keskmine käsu täitmise aeg ns, kahe komakoha täpsusega.`, a:ns.toFixed(2), num:[ns, 0.006], ex:`<p>Trahv 1 takt valesti ennustatud hargnemisel. CPI = 1 + ${b / 100} · ${t / 100} = ${cpi.toFixed(4)}. Aeg = ${cpi.toFixed(4)} / ${g} = <b>${ns.toFixed(2)} ns</b></p>`}); }
};
return G;
})();
