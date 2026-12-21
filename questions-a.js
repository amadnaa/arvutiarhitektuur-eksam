// Küsimused, 1. osa. Iga küsimus: id, t (teema), src (pilt kogumikus), type, q, vastus, ex (lahenduskäik), gen (uute numbrite generaator)
window.Q = window.Q || [];
Q.push(
// ---------- ARVUSÜSTEEMID ----------
{id:'a1',t:'Arvusüsteemid',src:'Pilt 1',type:'text',
q:`Leia arvu <code>10010111</code> kahe-täiend (<i>2's complement</i>).`,
a:'01101001',acc:['01101001'],gen:'twos',
ex:`<p><b>Reegel:</b> kahe-täiend = pööra kõik bitid ümber (0↔1) ja liida 1.</p>
<ol><li>Pööra bitid: <code>10010111</code> → <code>01101000</code></li>
<li>Liida 1: <code>01101000 + 1 = 01101001</code></li></ol>
<p><b>Kiirtrikk:</b> loe paremalt vasakule, jäta kõik bitid kuni esimese 1-ni (kaasa arvatud) samaks, ülejäänud pööra ümber. <code>1001011<u>1</u></code> → viimane 1 jääb, ülejäänud <code>1001011</code> → <code>0110100</code> ⇒ <code>01101001</code>.</p>`},

{id:'a2',t:'Arvusüsteemid',src:'Pilt 2',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>0.3125</code> kahendkoodis.`,
a:'0.0101',acc:['0.0101','.0101'],gen:'frac2',
ex:`<p><b>Murdosa teisendamine:</b> korruta murdosa järjest alusega (2). Täisosa (0 või 1) on järgmine bitt, murdosaga jätka, kuni murdosa = 0.</p>
<table><tr><td>0.3125 × 2 = 0.625</td><td>→ 0</td></tr><tr><td>0.625 × 2 = 1.25</td><td>→ 1</td></tr><tr><td>0.25 × 2 = 0.5</td><td>→ 0</td></tr><tr><td>0.5 × 2 = 1.0</td><td>→ 1 (stop)</td></tr></table>
<p>Bitid ülevalt alla: <b>0.0101</b>. Kontroll: 1/4 + 1/16 = 0.25 + 0.0625 = 0.3125 ✓</p>
<p class="warn">Kogumikus oli sisestatud 0.010 – see on vale, viimane bitt jäi puudu.</p>`},

{id:'a3',t:'Arvusüsteemid',src:'Pilt 3',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>0.033203125</code> kaheksandkoodis.`,
a:'0.021',acc:['0.021','.021'],gen:'frac8',
ex:`<p>Sama meetod nagu kahendkoodis, aga korruta <b>8-ga</b>. Täisosa (0–7) on järgmine number.</p>
<table><tr><td>0.033203125 × 8 = 0.265625</td><td>→ 0</td></tr><tr><td>0.265625 × 8 = 2.125</td><td>→ 2</td></tr><tr><td>0.125 × 8 = 1.0</td><td>→ 1 (stop)</td></tr></table>
<p>Vastus: <b>0.021</b>₈. Kontroll: 2/64 + 1/512 = 0.03125 + 0.001953 = 0.033203 ✓</p>`},

{id:'a4',t:'Arvusüsteemid',src:'Pilt 4',type:'text',
q:`Heksakoodis arv <code>C3B1</code> on kümnendkoodis…`,
a:'50097',acc:['50097'],gen:'hex2dec',
ex:`<p>Iga heksanumber korruta 16 astmega vastavalt positsioonile (paremalt 16⁰, 16¹, 16², 16³). A=10, B=11, C=12, D=13, E=14, F=15.</p>
<p>C·4096 + 3·256 + B·16 + 1 = 12·4096 + 3·256 + 11·16 + 1 = 49152 + 768 + 176 + 1 = <b>50097</b></p>
<p class="warn">Kogumikus oli vale vastus 54193; Moodle näitas õigeks 50097.</p>`},

{id:'a5',t:'Arvusüsteemid',src:'Pilt 5',type:'text',
q:`Kirjuta kahendkoodis esitatud arv <code>1100 1101 0011 , 0101</code> heksakoodis.`,
a:'CD3.5',acc:['cd3.5'],gen:'bin2hex',
ex:`<p>Kahend → heksa: jaga bitid <b>4-kaupa</b> komast lähtudes (täisosa paremalt vasakule, murdosa vasakult paremale) ja asenda iga nelik heksanumbriga.</p>
<p><code>1100</code>=C, <code>1101</code>=D, <code>0011</code>=3, koma järel <code>0101</code>=5 ⇒ <b>CD3.5</b></p>
<p>Abiks: 8-4-2-1 kaalud. Nt 1101 = 8+4+0+1 = 13 = D.</p>`},

{id:'a6',t:'Arvusüsteemid',src:'Pilt 6',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>123,5</code> heksakoodis.`,
a:'7B.8',acc:['7b.8'],gen:'dec2hex',
ex:`<p><b>Täisosa:</b> jaga 16-ga, jäägid annavad numbrid (lugeda alt üles).</p>
<p>123 / 16 = 7 jääk 11 (B) → 7 / 16 = 0 jääk 7 ⇒ <b>7B</b></p>
<p><b>Murdosa:</b> 0.5 × 16 = 8.0 → <b>8</b></p>
<p>Vastus: <b>7B.8</b></p>`},

{id:'a7',t:'Arvusüsteemid',src:'Pilt 7',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>0.029296875</code> kaheksandkoodis.`,
a:'0.017',acc:['0.017','.017'],gen:'frac8',
ex:`<table><tr><td>0.029296875 × 8 = 0.234375</td><td>→ 0</td></tr><tr><td>0.234375 × 8 = 1.875</td><td>→ 1</td></tr><tr><td>0.875 × 8 = 7.0</td><td>→ 7 (stop)</td></tr></table><p>Vastus: <b>0.017</b>₈</p>`},

{id:'a8',t:'Arvusüsteemid',src:'Pilt 104',type:'text',
q:`Kahendkoodi arv <code>10111011</code> on kümnendkoodis…`,
a:'187',acc:['187'],gen:'bin2dec',
ex:`<p>Bittide kaalud vasakult: 128, 64, 32, 16, 8, 4, 2, 1. Liida need, kus bitt on 1:</p>
<p>1·128 + 0·64 + 1·32 + 1·16 + 1·8 + 0·4 + 1·2 + 1·1 = 128+32+16+8+2+1 = <b>187</b></p>`},

{id:'a9',t:'Arvusüsteemid',src:'Pilt 105',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>0.4375</code> kahendkoodis.`,
a:'0.0111',acc:['0.0111','.0111'],gen:'frac2',
ex:`<table><tr><td>0.4375 × 2 = 0.875</td><td>→ 0</td></tr><tr><td>0.875 × 2 = 1.75</td><td>→ 1</td></tr><tr><td>0.75 × 2 = 1.5</td><td>→ 1</td></tr><tr><td>0.5 × 2 = 1.0</td><td>→ 1</td></tr></table><p>Vastus: <b>0.0111</b> (= 1/4 + 1/8 + 1/16)</p>`},

{id:'a10',t:'Arvusüsteemid',src:'Pilt 106',type:'text',
q:`Kirjuta kahendkoodis esitatud arv <code>1100 1111 0011 , 0101</code> heksakoodis.`,
a:'CF3.5',acc:['cf3.5'],gen:'bin2hex',
ex:`<p>Nelikud: <code>1100</code>=C, <code>1111</code>=F, <code>0011</code>=3, koma järel <code>0101</code>=5 ⇒ <b>CF3.5</b></p>`},

{id:'a11',t:'Arvusüsteemid',src:'Pilt 107',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>156,5</code> heksakoodis.`,
a:'9C.8',acc:['9c.8'],gen:'dec2hex',
ex:`<p>156 / 16 = 9 jääk 12 (C) ⇒ <b>9C</b>; murdosa 0.5 × 16 = 8 ⇒ <b>.8</b></p><p>Vastus: <b>9C.8</b> (kontroll: 9·16 + 12 = 156)</p>`},

{id:'a12',t:'Arvusüsteemid',src:'Pilt 108',type:'text',
q:`Kirjuta kümnendkoodis esitatud arv <code>0.037109375</code> kaheksandkoodis.`,
a:'0.023',acc:['0.023','.023'],gen:'frac8',
ex:`<table><tr><td>0.037109375 × 8 = 0.296875</td><td>→ 0</td></tr><tr><td>0.296875 × 8 = 2.375</td><td>→ 2</td></tr><tr><td>0.375 × 8 = 3.0</td><td>→ 3</td></tr></table><p>Vastus: <b>0.023</b>₈</p>`},

// ---------- ANDMEMAHUD JA ADRESSEERIMINE ----------
{id:'b1',t:'Andmemahud ja adresseerimine',src:'Pilt 8',type:'text',
q:`Mitu baiti on <b>2 GiB</b>?`,a:'2147483648',acc:['2147483648'],gen:'bytes',
ex:`<p><b>Kahendprefiksid</b> (i-ga): KiB = 2¹⁰, MiB = 2²⁰, GiB = 2³⁰, TiB = 2⁴⁰ baiti.<br><b>Kümnendprefiksid</b> (ilma i-ta): KB = 10³, MB = 10⁶, GB = 10⁹.</p>
<p>2 GiB = 2 · 2³⁰ = 2 · 1 073 741 824 = <b>2147483648</b> baiti</p>`},
{id:'b2',t:'Andmemahud ja adresseerimine',src:'Pilt 8',type:'text',
q:`Mitu baiti on <b>9 GB</b>?`,a:'9000000000',acc:['9000000000'],gen:'bytes',
ex:`<p>GB (ilma i-ta) on kümnendprefiks: 1 GB = 10⁹ baiti.</p><p>9 GB = 9 · 10⁹ = <b>9000000000</b> baiti</p>`},
{id:'b3',t:'Andmemahud ja adresseerimine',src:'Pilt 8',type:'text',
q:`Mitu baiti on <b>5 MiB</b>?`,a:'5242880',acc:['5242880'],gen:'bytes',
ex:`<p>1 MiB = 2²⁰ = 1 048 576 baiti. 5 MiB = 5 · 1048576 = <b>5242880</b> baiti</p>`},

{id:'b4',t:'Andmemahud ja adresseerimine',src:'Pilt 8',type:'text',
q:`Registrite R1 ja R2 sisu on vastavalt 1600 ja 4200. Milline on teise operandi efektiivne (mälu)aadress käsus <code>Load R5,28(R2)</code>?`,
a:'4228',acc:['4228'],gen:'eaIndex',
ex:`<p><code>X(Ri)</code> on <b>indeksadresseerimine</b>: EA = X + [Ri].</p><p>EA = 28 + [R2] = 28 + 4200 = <b>4228</b></p><p>Pane tähele: küsitakse aadressi, mitte seal olevat väärtust.</p>`},

{id:'b5',t:'Andmemahud ja adresseerimine',src:'Pilt 9',type:'text',
q:`Registrite R1, R2 ja R5 sisu on vastavalt 2000, 3800 ja 2032. Milline on registri <b>R5</b> sisu peale kõigi alljärgnevate käskude täitmist?<pre>Add  R5,R5,R1
Move R5,#5020
Add  R1,R1,R5</pre>`,
a:'5020',acc:['5020'],gen:'regseq',
ex:`<p>Sihtkoht on esimene argument. Käi käsud ükshaaval läbi:</p>
<ol><li><code>Add R5,R5,R1</code>: R5 = 2032 + 2000 = 4032</li>
<li><code>Move R5,#5020</code>: R5 = 5020 (<code>#</code> = otsene väärtus, vana sisu kirjutatakse üle)</li>
<li><code>Add R1,R1,R5</code>: muudab R1 (= 7020), R5 jääb samaks</li></ol>
<p>R5 = <b>5020</b></p><p class="warn">Kogumikus sisestatud 5220 oli vale.</p>`},

{id:'b6',t:'Andmemahud ja adresseerimine',src:'Pilt 9',type:'text',
q:`Registrite R1 ja R2 sisu on vastavalt 1800 ja 4000. Milline on esimese operandi efektiivne (mälu)aadress käsus <code>Add (R1,R2),R5</code>?`,
a:'5800',acc:['5800'],gen:'eaBase',
ex:`<p><code>(Ri,Rj)</code> on <b>baasi + indeksi</b> adresseerimine: EA = [Ri] + [Rj].</p><p>EA = 1800 + 4000 = <b>5800</b></p>`},

{id:'b7',t:'Andmemahud ja adresseerimine',src:'Pilt 9–10',type:'text',
q:`Protsessor kasutab CISC-arhitektuurile vastavat käsustikku, milles sihtkoha aadress käsus on <b>esimesel positsioonil</b>. Registrite R1, R2 ja R5 sisu on vastavalt 1232, 3212 ja 2032. Milline on registri <b>R5</b> sisu peale kõigi alljärgnevate käskude täitmist?
<pre>1000 Move R5,#128
1004 Add  R5,(R1)
1008 Add  R5,(1232)
1012 Add  R1,R5
...
1232 sisaldab numbri 3212
3212 sisaldab numbri 536</pre>`,
a:'3876',acc:['3876'],
ex:`<ol><li><code>Move R5,#128</code> → R5 = 128</li>
<li><code>Add R5,(R1)</code>: (R1) = kaudne registri kaudu → operandi aadress = [R1] = 1232, väärtus mälus aadressil 1232 = 3212. R5 = 128 + 3212 = 3340</li>
<li><code>Add R5,(1232)</code>: sulgudes mäluaadress = <b>kaudne mälu kaudu</b>: aadressil 1232 on 3212 → see on operandi aadress, sealt väärtus 536. R5 = 3340 + 536 = 3876</li>
<li><code>Add R1,R5</code> muudab ainult R1.</li></ol>
<p>R5 = <b>3876</b></p>
<p class="note">Hamacheri tähistuses: <code>LOC</code> ilma sulgudeta = absoluutne (väärtus aadressilt LOC), <code>(LOC)</code> = kaudne. Kuna ülesandes on antud ka „3212 sisaldab 536“, on see kaudse adresseerimise vihje. Kogumikus oli sisestatud 6552, mis vastab absoluutsele tõlgendusele (128+3212+3212) – Moodle'i tulemust pildilt ei näe.</p>`},

{id:'b8',t:'Andmemahud ja adresseerimine',src:'Pilt 10',type:'text',
q:`Registri R7 sisu on praegu 8014. Mis on registri R7 sisu peale järgmise tehte tegemist: <code>Addi R7,R7,0x5B</code>? Vastus esita kümnendkoodis.`,
a:'8105',acc:['8105'],gen:'addi',
ex:`<p><code>0x</code> tähendab heksaarvu. 0x5B = 5·16 + 11 = 91.</p><p>R7 = 8014 + 91 = <b>8105</b></p>`},
{id:'b9',t:'Andmemahud ja adresseerimine',src:'Pilt 11',type:'text',
q:`Registri R7 sisu on praegu 1546. Mis on registri R7 sisu peale järgmise tehte tegemist: <code>Addi R7,R7,$7B</code>? Vastus esita kümnendkoodis.`,
a:'1669',acc:['1669'],gen:'addi',
ex:`<p><code>$</code> tähendab samuti heksaarvu. $7B = 7·16 + 11 = 123.</p><p>R7 = 1546 + 123 = <b>1669</b></p>`},

{id:'b10',t:'Andmemahud ja adresseerimine',src:'Pilt 14',type:'text',
q:`Registrite R1, R2 ja R5 sisu on vastavalt 1600, 4200 ja 28. Milline on teise operandi efektiivne (mälu)aadress käsus <code>Add R5,-(R2)</code>? Sõna pikkuseks on 4 baiti ja tegemist on bait-adresseeritava mäluga.`,
a:'4196',acc:['4196'],gen:'eaAuto',
ex:`<p><code>-(Ri)</code> = <b>autodekrement</b>: ENNE kasutamist vähendatakse registrit operandi suuruse võrra (siin 4 baiti), siis kasutatakse uut väärtust aadressina.</p><p>EA = 4200 − 4 = <b>4196</b></p>`},
{id:'b11',t:'Andmemahud ja adresseerimine',src:'Pilt 14',type:'text',
q:`Registrite R1, R2 ja R5 sisu on vastavalt 2000, 3800 ja 20. Milline on teise operandi efektiivne (mälu)aadress käsus <code>Add R5,(R1)+</code>?`,
a:'2000',acc:['2000'],gen:'eaAuto',
ex:`<p><code>(Ri)+</code> = <b>autoinkrement</b>: aadressina kasutatakse registri PRAEGUST väärtust, alles PÄRAST seda suurendatakse registrit.</p><p>EA = [R1] = <b>2000</b> (pärast käsku on R1 = 2004)</p>`},

{id:'b12',t:'Andmemahud ja adresseerimine',src:'Pilt 15',type:'text',
q:`RISC-protsessoris lastakse käima järgmine ASM-programm:<pre>1000 Load     R1,LOC1
1004 Add      R1,R1,R2
1008 Store    R1,LOC1
1012 Subtract R5,R2,#10</pre>Milline on selle programmi käivitamise järel <b>registri R1 sisu</b>, kui algselt oli R1 = 1539, R2 = 1941, R3 = 1598, R4 = 1924, R5 = 1993 ja mälupesas LOC1 oli arv 1147?<br><small>Sihtkoht on esimene argument, v.a Store, kus sihtkoht on viimane.</small>`,
a:'3088',acc:['3088'],gen:'riscprog',
ex:`<ol><li><code>Load R1,LOC1</code>: R1 = mem[LOC1] = 1147</li>
<li><code>Add R1,R1,R2</code>: R1 = 1147 + 1941 = 3088</li>
<li><code>Store R1,LOC1</code>: mem[LOC1] = 3088 (R1 ei muutu)</li>
<li><code>Subtract R5,R2,#10</code>: muudab R5, mitte R1</li></ol><p>R1 = <b>3088</b></p>`},

{id:'b13',t:'Andmemahud ja adresseerimine',src:'Pilt 16',type:'text',
q:`CISC-protsessoris lastakse käima järgmine ASM-programm:<pre>1000 Move     R1,LOC1
1004 Add      R1,R1,R2
1008 Move     LOC1,R1
1012 Subtract R5,(R1)+,#10</pre>Milline on selle programmi käivitamise järel <b>registri R1 sisu</b>, kui algselt oli R1 = 1312, R2 = 1941, R3 = 1621, R4 = 1752, R5 = 1829 ja mälupesas LOC1 oli arv 1589? Sihtkoht on esimene argument.`,
a:'3534',acc:['3534'],gen:'ciscprog',
ex:`<ol><li><code>Move R1,LOC1</code>: R1 = 1589</li>
<li><code>Add R1,R1,R2</code>: R1 = 1589 + 1941 = 3530</li>
<li><code>Move LOC1,R1</code>: mem[LOC1] = 3530</li>
<li><code>Subtract R5,(R1)+,#10</code>: <b>(R1)+ suurendab pärast kasutamist R1-te sõna pikkuse võrra</b> (32-bitine sõna = 4 baiti): R1 = 3534</li></ol>
<p>R1 = <b>3534</b></p><p class="note">Lõks: kogumikus oli sisestatud 3530, mis unustab autoinkremendi. Kui ülesandes on öeldud teistsugune sõna pikkus (nt 2 baiti), liida see.</p>`},

// ---------- PINU, NIHKED, PÖÖRAMISED ----------
{id:'c1',t:'Pinu, nihked ja pööramised',src:'Pilt 12',type:'text',
q:`<i>Stack pointer</i> viitab mälupesale 1940. Programm lisab pinusse alamprogrammi jaoks 3 parameetrit, kutsub välja alamprogrammi. Alamprogramm salvestab pinus tagasipöördumise aadressi, <i>Frame pointeri</i> sisu, 3 lokaalmuutujat ja 3 registri sisu. Milline on <i>Stack pointeri</i> väärtus peale nimetet operatsioonide sooritamist, kui sõna pikkuseks on 2 baiti ja tegemist on bait-adresseeritava mäluga?`,
a:'1918',acc:['1918'],gen:'stack',
ex:`<p>Pinu kasvab <b>väiksemate aadresside suunas</b>: iga pinusse lisatud sõna vähendab SP-d sõna pikkuse (baitides) võrra.</p>
<p>Sõnu pinusse: 3 parameetrit + 1 tagasipöördumise aadress + 1 Frame pointer + 3 lokaalmuutujat + 3 registrit = <b>11 sõna</b></p>
<p>11 · 2 baiti = 22 baiti ⇒ SP = 1940 − 22 = <b>1918</b></p>`},
{id:'c2',t:'Pinu, nihked ja pööramised',src:'Pilt 17',type:'text',
q:`<i>Stack pointer</i> viitab mälupesale 1800. Programm lisab pinusse alamprogrammi jaoks 4 parameetrit, kutsub välja alamprogrammi. Alamprogramm salvestab pinus tagasipöördumise aadressi, <i>Frame pointeri</i> sisu, 4 lokaalmuutujat ja 5 registri sisu. Milline on <i>Stack pointeri</i> väärtus peale nimetet operatsioonide sooritamist, kui sõna pikkuseks on <b>8 bitti</b> ja tegemist on bait-adresseeritava mäluga?`,
a:'1785',acc:['1785'],gen:'stack',
ex:`<p>Sõnu: 4 + 1 + 1 + 4 + 5 = <b>15</b>. Sõna = 8 bitti = 1 bait ⇒ 15 baiti.</p><p>SP = 1800 − 15 = <b>1785</b></p><p class="warn">Kogumikus sisestatud 1815 on vale: pinu kasvab allapoole, SP väheneb.</p>`},

{id:'c3',t:'Pinu, nihked ja pööramised',src:'Pilt 12',type:'text',
q:`Protsessor kasutab CISC-arhitektuurile vastavat käsustikku, milles sihtkoha aadress käsus on esimesel positsioonil. Mis on tehte <code>LShiftL R1,3</code> vastuseks, kui registris R1 on arv <code>00010011</code>?`,
a:'10011000',acc:['10011000'],gen:'shift',
ex:`<p><b>LShiftL</b> (loogiline nihe vasakule): kõik bitid liiguvad 3 kohta vasakule, paremalt tulevad nullid, vasakult väljuvad bitid kaovad (viimane neist läheb Carry'sse).</p><p><code>000<u>10011</u></code> → <code><u>10011</u>000</code></p>`},
{id:'c4',t:'Pinu, nihked ja pööramised',src:'Pilt 12',type:'text',
q:`Protsessor kasutab RISC-arhitektuurile vastavat käsustikku. Mis on tehte <code>LShiftR R1,R1,3</code> vastuseks, kui registris R1 on arv <code>11010101</code>?`,
a:'00011010',acc:['00011010'],gen:'shift',
ex:`<p><b>LShiftR</b> (loogiline nihe paremale): bitid liiguvad 3 kohta paremale, <b>vasakult tulevad nullid</b>.</p><p><code><u>11010</u>101</code> → <code>000<u>11010</u></code></p>`},
{id:'c5',t:'Pinu, nihked ja pööramised',src:'Pilt 12',type:'text',
q:`Protsessor kasutab CISC-arhitektuurile vastavat käsustikku. Mis on tehte <code>AShiftR R1,3</code> vastuseks, kui registris R1 on arv <code>11111001</code>?`,
a:'11111111',acc:['11111111'],gen:'shift',
ex:`<p><b>AShiftR</b> (aritmeetiline nihe paremale): nagu LShiftR, aga vasakult täidetakse <b>märgibitiga</b> (vanima biti koopiaga), et negatiivne arv jääks negatiivseks.</p><p>Märgibitt = 1. <code><u>11111</u>001</code> → <code>111<u>11111</u></code> = <b>11111111</b></p>`},
{id:'c6',t:'Pinu, nihked ja pööramised',src:'Pilt 13',type:'text',
q:`Protsessor kasutab CISC-arhitektuurile vastavat käsustikku. Mis on tehte <code>RotateR R1,3</code> vastuseks, kui registris R1 on arv <code>11011100</code> ja Carry välja väärtus on 0?`,
a:'10011011',acc:['10011011'],gen:'shift',
ex:`<p><b>RotateR</b> (pööramine paremale ilma Carry'ta): paremalt väljuvad bitid sisenevad vasakult tagasi. Carry saab viimase väljunud biti koopia, kuid ringi ta ei osale.</p>
<p>3 parempoolset bitti <code>100</code> liiguvad algusesse: <code>11011<u>100</u></code> → <code><u>100</u>11011</code> = <b>10011011</b></p>`},
{id:'c7',t:'Pinu, nihked ja pööramised',src:'Pilt 13',type:'text',
q:`Protsessor kasutab CISC-arhitektuurile vastavat käsustikku. Mis on tehte <code>RotateL R1,3</code> vastuseks, kui registris R1 on arv <code>11010001</code> ja Carry välja väärtus on 0?`,
a:'10001110',acc:['10001110'],gen:'shift',
ex:`<p><b>RotateL</b>: 3 vasakpoolset bitti liiguvad lõppu. <code><u>110</u>10001</code> → <code>10001<u>110</u></code> = <b>10001110</b></p>`},
{id:'c8',t:'Pinu, nihked ja pööramised',src:'Pilt 13',type:'text',
q:`Protsessor kasutab RISC-arhitektuurile vastavat käsustikku, milles sihtkoha aadress käsus on esimesel positsioonil ja lähteandmete argumendid esimesel ja teisel positsioonil. Mis on tehte <code>RotateLC R1,#3</code> vastuseks, kui registris R1 on arv <code>01110010</code> ja Carry välja väärtus on 1?`,
a:'10010101',acc:['10010101'],gen:'shift',
ex:`<p><b>RotateLC</b> (pööramine vasakule läbi Carry): Carry on ringi osa – 9-bitine ring <code>C | b7…b0</code>. Igal sammul: vanim bitt → C, vana C → noorimaks bitiks.</p>
<table><tr><th>samm</th><th>C</th><th>R1</th></tr><tr><td>algus</td><td>1</td><td>01110010</td></tr><tr><td>1</td><td>0</td><td>11100101</td></tr><tr><td>2</td><td>1</td><td>11001010</td></tr><tr><td>3</td><td>1</td><td>10010101</td></tr></table>
<p>R1 = <b>10010101</b> (C = 1)</p>`},
{id:'c9',t:'Pinu, nihked ja pööramised',src:'Pilt 13',type:'text',
q:`Protsessor kasutab RISC-arhitektuurile vastavat käsustikku. Mis on tehte <code>RotateRC R1,R1,3</code> vastuseks, kui registris R1 on arv <code>00110110</code> ja Carry välja väärtus on 1?`,
a:'10100110',acc:['10100110'],gen:'shift',
ex:`<p><b>RotateRC</b> (paremale läbi Carry): igal sammul noorim bitt → C, vana C → vanimaks bitiks.</p>
<table><tr><th>samm</th><th>R1</th><th>C</th></tr><tr><td>algus</td><td>00110110</td><td>1</td></tr><tr><td>1</td><td>10011011</td><td>0</td></tr><tr><td>2</td><td>01001101</td><td>1</td></tr><tr><td>3</td><td>10100110</td><td>1</td></tr></table><p>R1 = <b>10100110</b></p>`},
{id:'c10',t:'Pinu, nihked ja pööramised',src:'Pilt 18',type:'text',
q:`RISC-käsustik (sihtkoht 1. positsioonil). Mis on tehte <code>RotateLC R1,#3</code> vastuseks, kui registris R1 on arv <code>01110000</code> ja Carry välja väärtus on 0?`,
a:'10000001',acc:['10000001'],gen:'shift',
ex:`<table><tr><th>samm</th><th>C</th><th>R1</th></tr><tr><td>algus</td><td>0</td><td>01110000</td></tr><tr><td>1</td><td>0</td><td>11100000</td></tr><tr><td>2</td><td>1</td><td>11000000</td></tr><tr><td>3</td><td>1</td><td>10000001</td></tr></table>
<p>R1 = <b>10000001</b>. Kolmandal sammul siseneb paremalt eelmisel sammul Carry'sse läinud 1.</p><p class="warn">Kogumikus sisestatud 10000000 unustab, et Carry bitt liigub ringiga registrisse tagasi.</p>`},
{id:'c11',t:'Pinu, nihked ja pööramised',src:'Pilt 19',type:'text',
q:`RISC-käsustik. Mis on tehte <code>RotateL R1,#3</code> vastuseks, kui registris R1 on arv <code>01110010</code> ja Carry välja väärtus on 1?`,
a:'10010011',acc:['10010011'],gen:'shift',
ex:`<p>RotateL ei kasuta Carry't ringis, nii et C = 1 ei mõjuta tulemust.</p><p><code><u>011</u>10010</code> → <code>10010<u>011</u></code> = <b>10010011</b></p>`},
{id:'c12',t:'Pinu, nihked ja pööramised',src:'Pilt 20',type:'text',
q:`RISC-käsustik. Mis on tehte <code>RotateRC R1,#3</code> vastuseks, kui registris R1 on arv <code>01111000</code> ja Carry välja väärtus on 1?`,
a:'00101111',acc:['00101111'],gen:'shift',
ex:`<table><tr><th>samm</th><th>R1</th><th>C</th></tr><tr><td>algus</td><td>01111000</td><td>1</td></tr><tr><td>1</td><td>10111100</td><td>0</td></tr><tr><td>2</td><td>01011110</td><td>0</td></tr><tr><td>3</td><td>00101111</td><td>0</td></tr></table><p>R1 = <b>00101111</b></p><p class="warn">Kogumikus sisestatud 11000001 on vale.</p>`},
{id:'c13',t:'Pinu, nihked ja pööramised',src:'Pilt 21',type:'text',
q:`RISC-käsustik. Mis on tehte <code>AShiftR R1,#3</code> vastuseks, kui registris R1 on arv <code>01111000</code> ja Carry välja väärtus on 1?`,
a:'00001111',acc:['00001111'],gen:'shift',
ex:`<p>Märgibitt on 0, seega vasakult tulevad nullid: <code><u>01111</u>000</code> → <code>000<u>01111</u></code> = <b>00001111</b></p>`},
{id:'c14',t:'Pinu, nihked ja pööramised',src:'Pilt 22',type:'text',
q:`RISC-käsustik. Mis on tehte <code>LShiftR R1,#1</code> vastuseks, kui registris R1 on arv <code>01110000</code> ja Carry välja väärtus on 0?`,
a:'00111000',acc:['00111000'],gen:'shift',
ex:`<p>Nihe <b>paremale</b> 1 koha võrra, vasakult tuleb 0: <code>01110000</code> → <b>00111000</b></p><p class="warn">Kogumikus sisestatud 11100000 nihutas vales suunas (vasakule).</p>`},

{id:'c15',t:'Pinu, nihked ja pööramised',src:'Pilt 14',type:'multi',
q:`Millised alljärgnevad lipud omavad väärtust 0 peale tehet, mis andis vastuseks +3? <b>NB! Valed vastused annavad miinuspunkte!</b>`,
opts:['N','Z','V','C'],ans:[0,1],
ex:`<ul><li><b>N</b> (negative) = 1 ainult siis, kui tulemus on negatiivne. +3 ⇒ N = 0 ✓</li>
<li><b>Z</b> (zero) = 1 ainult siis, kui tulemus on 0. +3 ⇒ Z = 0 ✓</li>
<li><b>V</b> (overflow) ja <b>C</b> (carry) sõltuvad sellest, millised arvud liideti – ainult tulemuse põhjal ei saa öelda, et need on 0. Seepärast neid ei märgi.</li></ul>`},

// ---------- ASCII JA IEEE ----------
{id:'d1',t:'ASCII ja IEEE 754',src:'Pilt 23',type:'text',
q:`Kirjuta 7-bitises ASCII koodis täht <code>'n'</code>.`,a:'1101110',acc:['1101110'],gen:'ascii',
ex:`<p>ASCII meelespea: <code>'A'</code> = 65 = 1000001, <code>'a'</code> = 97 = 1100001, <code>'0'</code> = 48 = 0110000. Väiketähed = suurtähed + 32.</p>
<p>'n' on 14. täht ⇒ 97 + 13 = 110 = 64 + 32 + 8 + 4 + 2 ⇒ <b>1101110</b></p>`},
{id:'d2',t:'ASCII ja IEEE 754',src:'Pilt 24',type:'text',
q:`Kirjuta ingliskeelne lühend, mis vastab ASCII koodis esitatud arvule <code>0011011</code>.`,a:'ESC',acc:['esc','escape'],gen:'asciictl',
ex:`<p>0011011 = 16 + 8 + 2 + 1 = 27. ASCII juhtmärgid (0–31), mida tasub teada:</p>
<table><tr><td>0 NUL</td><td>7 BEL</td><td>8 BS</td><td>9 HT (Tab)</td></tr><tr><td>10 LF</td><td>13 CR</td><td>27 <b>ESC</b></td><td>32 tühik</td></tr></table><p>Vastus: <b>ESC</b> (Escape)</p>`},
{id:'d3',t:'ASCII ja IEEE 754',src:'Pilt 25',type:'text',
q:`Kirjuta IEEE standardile vastavas 32-bitises kahendkoodis arv <code>−1,25 × 2<sup>10</sup></code>`,
a:'1 10001001 01000000000000000000000',acc:['11000100101000000000000000000000'],gen:'ieee',
ex:`<p>IEEE 754 üksiktäpsus: <b>1 märgibitt | 8 eksponendibitti | 23 mantissibitti</b>. Väärtus = (−1)<sup>S</sup> · 1.M · 2<sup>E−127</sup></p>
<ol><li>Märk: negatiivne ⇒ S = <b>1</b></li>
<li>Eksponent: E = 10 + 127 = 137 = <b>10001001</b></li>
<li>Mantiss: 1,25 = 1.01₂ ⇒ peidetud „1.“ jääb ära, M = <b>01</b> + 21 nulli</li></ol>
<p><b>1 10001001 01000000000000000000000</b></p>`},

{id:'d4',t:'Vahemälu',src:'Pilt 26',type:'text',
q:`Arvuta, kui mitu korda läheb arvuti töö kiiremaks vahemälu lisamisel, kui<br>– programmis on 1734 käsku, sellest 66 käsku kirjeldab tsüklit, mida käivitatakse 8130 korda;<br>– põhimälust info saamine võtab 16 ajaühikut, vahemälust 1,0 ajaühikut;<br>– programmi tööaeg on võrdeline käskude mälust kättesaamise ajaga;<br>– vahemälu on programmi käivitumisel tühi ja mahutab kõik tsükli käsud;<br>– põhimälust lugemise aeg sisaldab ka vahemällu kirjutamise aega.<br><b>Vastus esita kahe komakoha täpsusega.</b>`,
a:'15.26',num:[15.26,0.006],gen:'loop',
ex:`<p>Tsüklivälised käsud: 1734 − 66 = 1668 (loetakse 1 kord).</p>
<p><b>Ilma vahemäluta:</b> kõik lugemised põhimälust<br>T₁ = (1668 + 66·8130) · 16 = (1668 + 536580) · 16 = 8 611 968</p>
<p><b>Vahemäluga:</b> tsüklivälised käsud ja tsükli 1. läbimine tulevad põhimälust (16), ülejäänud 8129 läbimist vahemälust (1)<br>T₂ = 1668·16 + 66·16 + 66·8129·1 = 26688 + 1056 + 536514 = 564 258</p>
<p>Kiirendus = T₁ / T₂ = 8611968 / 564258 ≈ <b>15.26</b></p>`},

// ---------- LOOGIKALÜLITUSED ----------
{id:'e1',t:'Loogikalülitused',src:'Pilt 27',type:'text',img:'xor',
q:`Joonisel kujutatud loogikaahela (XOR) sisenditesse antakse järgmine signaal:<br>sisend 1 (ajaline käik): <code>01010111</code><br>sisend 2 (ajaline käik): <code>11001011</code><br>Kirjuta, milline on signaal loogikaahela väljundis.`,
a:'10011100',acc:['10011100'],gen:'gate',
ex:`<p><b>XOR</b> annab 1 siis, kui sisendid on <b>erinevad</b>.</p><pre>  01010111
⊕ 11001011
= 10011100</pre>`},
{id:'e2',t:'Loogikalülitused',src:'Pilt 28',type:'text',img:'and',
q:`Joonisel kujutatud loogikaahela (AND) sisenditesse antakse:<br>sisend 1: <code>00100011</code><br>sisend 2: <code>00111111</code><br>Kirjuta signaal väljundis.`,
a:'00100011',acc:['00100011'],gen:'gate',
ex:`<p><b>AND</b> annab 1 ainult siis, kui <b>mõlemad</b> sisendid on 1.</p><pre>  00100011
· 00111111
= 00100011</pre>`},
{id:'e3',t:'Loogikalülitused',src:'Pilt 29',type:'text',img:'mux',
q:`Joonisel kujutatud multiplekseri sisendis S₁ on väärtus 1 ja sisendis S₂ on väärtus 0.<br>x₁ = <code>10101010</code>, x₂ = <code>11111111</code>, x₃ = <code>11011101</code>, x₄ = <code>10111011</code><br>Milline on bitijada multiplekseri väljundis?`,
a:'11111111',acc:['11111111'],gen:'mux',
ex:`<p>Multiplekser laseb väljundisse läbi <b>ühe</b> sisendi – selle, mille AND-värav on avatud. Jälgi jooniselt, mis juhtsignaalid igasse AND-väravasse lähevad (ring inverteri järel = eitus):</p>
<table><tr><th>värav</th><th>tingimus</th></tr><tr><td>x₁</td><td>S₂' · S₁'</td></tr><tr><td>x₂</td><td>S₂' · S₁</td></tr><tr><td>x₃</td><td>S₂ · S₁'</td></tr><tr><td>x₄</td><td>S₂ · S₁</td></tr></table>
<p>S₁ = 1, S₂ = 0 ⇒ avatud on x₂ värav ⇒ väljund = x₂ = <b>11111111</b></p>`},
{id:'e4',t:'Loogikalülitused',src:'Pilt 30',type:'single',img:'decoder',
q:`Milline joonisel kujutatud dekoodri väljunditest on aktiivne (1), kui sisendis x₁ on väärtus 1 ja sisendis x₂ on väärtus 1?`,
opts:['a)','b)','c)','d)'],ans:0,gen:'decoder',
ex:`<p>Dekooder: täpselt üks väljund on 1 – see, mille AND-värava kõik sisendid on 1. Joonise järgi:</p>
<table><tr><td>a = x₂ · x₁</td><td>b = x₂ · x₁'</td></tr><tr><td>c = x₂' · x₁</td><td>d = x₂' · x₁'</td></tr></table>
<p>x₁ = 1, x₂ = 1 ⇒ aktiivne on <b>a)</b></p>`},
{id:'e5',t:'Loogikalülitused',src:'Pilt 31',type:'text',img:'prio',
q:`Joonisel kujutatud prioriteedikoodri sisendisse antakse signaal x₁x₂x₃x₄ = <code>1000</code>. Milline on signaal (f₁f₂) koodri väljundis?`,
a:'11',acc:['11'],gen:'prio',
ex:`<p>Joonise järgi: f₁ = x₄'x₃'x₂ + x₄'x₃'x₁ ja f₂ = x₄'x₂'x₁ + x₄'x₃. Prioriteet on kõrgeim x₄-l:</p>
<table><tr><th>kõrgeim aktiivne sisend</th><th>f₁f₂</th></tr><tr><td>x₄</td><td>00</td></tr><tr><td>x₃</td><td>01</td></tr><tr><td>x₂</td><td>10</td></tr><tr><td>x₁</td><td>11</td></tr></table>
<p>Ainult x₁ = 1 ⇒ f₁ = 1·1·1 = 1, f₂ = 1·1·1 = 1 ⇒ <b>11</b></p>`},
{id:'e6',t:'Loogikalülitused',src:'Pilt 32',type:'text',img:'tff',
q:`Joonisel kujutatud trigeri (T-triger) sisenditesse antakse alljärgnevad signaalid.<br>a₀ (T) = <code>00001100</code><br>a₁ (takt) = <code>01010101</code><br>Milline on signaal trigeri väljundis f₀ kogu vaadeldava tsükli jooksul, kui selle väljundi seniseks väärtuseks oli 1? Vastuseks kirjuta <b>kaheksa numbrit</b>.`,
a:'11111000',acc:['11111000'],gen:'tff',
ex:`<p>Triger muudab olekut ainult <b>takti tõusval frondil</b> (0→1). T-triger: kui T = 1, siis väljund pööratakse ümber; kui T = 0, jääb samaks.</p>
<table><tr><th>t</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>takt</th><td>0</td><td>1↑</td><td>0</td><td>1↑</td><td>0</td><td>1↑</td><td>0</td><td>1↑</td></tr>
<tr><th>T</th><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><th>Q</th><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td>0</td></tr></table>
<p>Ainult t=5 frondil on T = 1 ⇒ Q pöördub 0-ks. Vastus <b>11111000</b></p>`},
{id:'e7',t:'Loogikalülitused',src:'Pilt 33',type:'text',img:'dff',
q:`Joonisel kujutatud trigeri (D-triger) sisenditesse antakse:<br>a₀ (D) = <code>11110011</code><br>a₁ (takt) = <code>01010101</code><br>Milline on signaal väljundis f₀ kogu tsükli jooksul, kui väljundi seniseks väärtuseks oli 1? Kirjuta kaheksa numbrit.`,
a:'11111001',acc:['11111001'],gen:'dff',
ex:`<p>D-triger: takti tõusval frondil kopeeritakse D väljundisse Q, muul ajal Q ei muutu.</p>
<table><tr><th>t</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>takt</th><td>0</td><td>1↑</td><td>0</td><td>1↑</td><td>0</td><td>1↑</td><td>0</td><td>1↑</td></tr>
<tr><th>D</th><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><th>Q</th><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td><b>0</b></td><td>0</td><td><b>1</b></td></tr></table><p>Vastus <b>11111001</b></p>`},
{id:'e8',t:'Loogikalülitused',src:'Pilt 34, 37',type:'text',img:'shiftreg',
q:`Joonisel kujutatud nihkeregistri sisenditesse antakse alljärgnevad signaalid:<br>a₀ = <code>11110011</code>, a₁ = <code>11111111</code>, a₂ = <code>11001111</code>, a₃ = <code>00110011</code>, a₄ = <code>11001100</code>, a₅ = <code>11111111</code>, a₆ = <code>01010101</code><br>Milline on signaal nihkeregistri väljundites f₀f₁f₂f₃ kujutatud tsükli lõpuks? Kirjuta neli numbrit.`,
a:'1101',acc:['1101'],gen:'shiftreg',
ex:`<p>Joonise lugemine: <b>a₆</b> on takt (läheb kõigi trigerite taktisisendisse), <b>a₁</b> on juhtsignaal (Load/Shift'): a₁ = 1 ⇒ trigeritesse laetakse paralleelsisendid <b>a₂…a₅</b>; a₁ = 0 ⇒ nihe: f₀ ← a₀, f₁ ← f₀, f₂ ← f₁, f₃ ← f₂.</p>
<p>a₁ on kogu aeg 1 ⇒ igal takti tõusval frondil laetakse a₂a₃a₄a₅. Viimane tõusev front on t = 7.</p>
<p>t = 7: a₂ = 1, a₃ = 1, a₄ = 0, a₅ = 1 ⇒ f₀f₁f₂f₃ = <b>1101</b></p>`},
{id:'e9',t:'Loogikalülitused',src:'Pilt 35–36',type:'single',img:'counter',
q:`Milline allpool joonistatud signaalidest on joonisel kujutatud loogikaahela väljundis f₁, kui taktsignaal esimese trigeri sisendis on kujutatud real Clk? Signaali f₀ algväärtus olgu 1.`,
opts:['a)','b)','c)','d)','e)','f)'],ans:5,
ex:`<p>Kõik T-sisendid on 1 ⇒ iga triger <b>pöörab olekut</b> oma taktisisendi aktiivsel frondil.</p>
<ol><li>Esimese trigeri taktisisendil on <b>ring</b> ⇒ reageerib Clk <b>langevale</b> frondile. f₀ (algus 1) muutub igal Clk langeval frondil: 1→0→1→0…</li>
<li>Teise trigeri takt tuleb esimese trigeri <b>Q̄</b>-st. Q̄₀ tõuseb (0→1) siis, kui f₀ langeb 1→0, st Clk iga <b>teise</b> langeva frondi ajal.</li>
<li>Seega f₁ muudab olekut 2× harvemini kui f₀ ja just neil hetkedel, kui f₀ langeb.</li></ol>
<p>Ainult variandil <b>f)</b> on muutused täpselt Clk 1., 3., 5., … langeval frondil (periood = 4 Clk perioodi).</p>`}
);
