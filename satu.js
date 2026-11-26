'use strict';
const $=(q,e=document)=>e.querySelector(q),A=$('#app'),nav=$('#nav');
const C={cy:'#22D3EE',pk:'#FF5CA8',ye:'#FFD93D',gr:'#4ADE80',w:'#fff',mu:'#C9C5F5',dk:'#4A4390',card:'#2A2468',card2:'#4F42DF',bg:'#16123A'};
let gen=0;
const at=(ms,f)=>{const g=gen;setTimeout(()=>g==gen&&f(),ms)};
const lp=(ms,f)=>{const g=gen,w=()=>{if(g==gen){f();setTimeout(w,ms)}};setTimeout(w,ms)};
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const md=t=>{let h='',ul=0;const cl=()=>{if(ul){h+='</ul>';ul=0}};
 t.trim().split('\n').forEach(l=>{
  if(l.startsWith('- ')){if(!ul){h+='<ul>';ul=1}h+='<li>'+l.slice(2)+'</li>';return}
  cl();
  if(l.startsWith('## '))h+='<h3>'+l.slice(3)+'</h3>';
  else if(l.startsWith('# '))h+='<h2>'+l.slice(2)+'</h2>';
  else if(l.startsWith('!! '))h+='<p class="k">'+l.slice(3)+'</p>';
  else if(l.startsWith('++ '))h+='<p class="g">'+l.slice(3)+'</p>';
  else h+='<p>'+l+'</p>'});
 cl();return h};
const btn=(t,f,cls='')=>{const b=document.createElement('button');b.className='btn '+cls;b.textContent=t;b.onclick=f;return b};
function tabs(bar,names,cb){const bs=names.map((n,i)=>{const b=btn(n,()=>{gen++;bs.forEach((x,j)=>x.classList.toggle('on',j==i));cb(i)},'alt');bar.append(b);return b});bs[0].click()}
function page(t,sub,txt){A.innerHTML=`<h1>${t}</h1><p class="sub">${sub}</p><div class="split"><div class="teks">${md(txt)}</div><div class="demo"></div></div>`;return $('.demo')}
const bars=(d,...b)=>{const e=document.createElement('div');e.className='bar';b.forEach(x=>e.append(x));d.append(e)};

/* ===== DATA MATERI ===== */
const INTRO=`# Apa itu Berpikir Komputasional?
Cara menyelesaikan masalah dengan langkah yang rapi dan terstruktur, sehingga dapat dikerjakan oleh manusia maupun komputer.
## Bukan berarti...
- harus pintar coding atau selalu memegang komputer
## Tetapi...
- melatih cara berpikir yang teliti, runtut, dan kreatif
- dapat dipakai di PR, organisasi, bahkan saat memasak
## Mengapa penting?
- masalah rumit menjadi mudah dikerjakan
- hasilnya bisa dicek dan diulang orang lain
- dasar pembuatan aplikasi, game, dan kecerdasan buatan (AI)
# Contoh: Google Maps
Saat mencari rute ke sekolah, aplikasi memecah perjalanan menjadi ruas jalan, mengenali pola jam macet, mengambil data penting saja (jalan dan jarak), lalu menyusun langkah: lurus, belok kiri, belok kanan.
!! Catatan: urutan pilar dapat berubah sesuai masalahnya.
# Tujuan Pembelajaran
- Mengenal dan menyelesaikan masalah yang memakai Tree dan Graf
- Memahami logika (AND, OR, NOT, XOR) dan menemukan pola
- Menyelesaikan soal algoritma, menyajikannya dalam kalimat dan flowchart`;
const PIL=[`# Dekomposisi
Memecah masalah besar menjadi bagian-bagian kecil yang lebih mudah dikerjakan.
## Contoh: Pensi sekolah
- Acara: urutan penampil dan pembawa acara
- Dana: sponsor dan penjualan tiket
- Publikasi: poster dan media sosial
- Perlengkapan: panggung dan sound system
## Manfaat
- pekerjaan bisa dibagi ke teman
- bagian yang salah mudah ditemukan dan diperbaiki
++ Di komputer: program besar dibagi menjadi fungsi atau modul kecil.`,
`# Abstraksi
Menyaring informasi: mengambil yang penting dan mengabaikan detail yang tidak dibutuhkan.
## Contoh: Kartu pelajar
- Dipakai: nama, NIS, kelas, foto
- Diabaikan: warna sepatu, hobi, tinggi badan
## Contoh lain
- Peta MRT hanya menampilkan stasiun dan jalur, bukan gedung
- Ikon baterai mewakili sisa daya tanpa menampilkan isi rangkaiannya
++ Di komputer: variabel dan fungsi menyembunyikan detail yang rumit.`,
`# Pengenalan Pola
Mencari kesamaan atau hal yang berulang agar masalah baru dapat diselesaikan dengan cara lama.
## Contoh
- Deret 2, 4, 6, 8 selalu bertambah 2, maka berikutnya 10 dan 12
- Jadwal piket berulang tiap minggu
- Soal pecahan memakai cara yang sama, hanya angkanya berbeda
## Manfaat
- tidak perlu memikirkan ulang dari nol
- aturan umum (rumus) menghemat banyak langkah
++ Di komputer: pola yang berulang ditulis sebagai perulangan.`,
`# Algoritma
Urutan langkah yang jelas dan berurutan untuk menyelesaikan masalah.
## Contoh: Cuci tangan
- Basahi tangan, sabuni 20 detik, bilas, lalu keringkan
## Perhatikan
- Jika urutan terbalik, hasilnya tidak benar
- Setiap langkah harus jelas dan bisa dikerjakan
!! Algoritma yang baik: ada input, proses, output, dan ada akhirnya.
++ Di komputer: algoritma ditulis menjadi program.`];
const TREE_TXT=`# Apa itu Tree (Pohon)?
Struktur data bertingkat, seperti pohon keluarga atau folder di laptop.
## Istilah penting
!! Root: node paling atas, hanya satu
- Node: kotak berisi data
- Edge: garis penghubung antar node
- Parent: node tepat di atas suatu node
- Child: node tepat di bawah suatu node
- Sibling: node bersaudara (satu parent)
++ Leaf: node paling bawah, tidak punya child
- Level: tingkat node; root berada di level 0
- Subtree: satu cabang beserta seluruh turunannya
## Ciri Tree
- hanya ada satu root dan tidak ada lingkaran
- jika ada n node maka ada n - 1 edge
## Contoh nyata
- struktur folder, silsilah keluarga, struktur organisasi sekolah, menu bertingkat
## Menelusuri Tree (Preorder)
Kunjungi root dulu, lalu cabang paling kiri sampai habis, kemudian cabang berikutnya. Tekan tombol Telusuri!
## Coba sendiri
Klik tiap node di gambar. Ada berapa leaf? Siapa parent Guru IPA? Di level berapa Asisten Lab?`;
const GRAF_TXT=`# Apa itu Graf?
Kumpulan simpul (node) yang dihubungkan oleh sisi (edge). Susunannya bebas, tidak harus bertingkat.
## Istilah penting
- Simpul: titik, misalnya tempat atau orang
- Sisi: garis hubungan antar simpul
!! Derajat: jumlah sisi pada satu simpul
- Bobot: angka pada sisi (jarak, waktu, biaya)
- Jalur: urutan simpul yang dilalui
++ Jumlah semua derajat = 2 x jumlah sisi
## Beda Tree dan Graf
- Tree punya root dan tanpa lingkaran
- Graf boleh membentuk lingkaran dan tidak punya root
- Tree sebenarnya adalah graf khusus
## Contoh nyata
- pertemanan media sosial, peta jalan dan rute bus, jaringan internet
## Mencari rute terpendek
Algoritma Dijkstra selalu mengambil simpul dengan jarak sementara terkecil, lalu memperbarui jarak tetangganya. Tekan Cari Rute!
## Coba sendiri
Ada berapa sisi? Berapa derajat Warung? Adakah rute lain yang lebih pendek dari 5 km?`;
const LOG_TXT=`# Logika Boolean
Hanya ada dua nilai: Benar (1) atau Salah (0).
## Operator dasar
!! AND: hasil 1 hanya jika dua-duanya 1
Contoh: boleh main HP jika PR selesai DAN sudah makan.
!! OR: hasil 0 hanya jika dua-duanya 0
Contoh: ke sekolah naik motor ATAU jalan kaki.
!! NOT: membalik nilai
Contoh: NOT hujan = tidak hujan.
!! XOR: hasil 1 jika kedua nilai BERBEDA
Contoh: ketua kelas hanya satu, Ani ATAU Budi, bukan keduanya.
## Tabel kebenaran
Daftar semua kemungkinan masukan beserta hasilnya. Dua masukan (A dan B) menghasilkan 4 baris.
## Urutan pengerjaan
Tanda kurung, lalu NOT, lalu AND, lalu XOR, terakhir OR.
## Contoh: A = 1 dan B = 0
- A AND NOT B = 1 AND 1 = 1
- NOT (A OR B) = NOT 1 = 0
## Pola yang bisa ditemukan
++ AND bernilai 1 hanya pada baris (1,1)
++ OR bernilai 0 hanya pada baris (0,0)
++ XOR bernilai 1 jika A dan B berbeda
## Coba sendiri
Ubah A dan B dengan tombol, lalu ketik ekspresimu dan buat tabel kebenarannya.`;
const ALGO_TXT=`# Apa itu Algoritma?
Langkah-langkah yang jelas, berurutan, dan berhingga untuk menyelesaikan masalah.
## Ciri algoritma yang baik
- ada input, proses, dan output
- setiap langkah jelas dan dapat dikerjakan
- urutannya benar dan ada akhirnya
## Cara menyajikan
- Kalimat, Flowchart, atau Pseudocode
## Simbol flowchart
- Oval: mulai atau selesai
- Jajar genjang: input atau output
- Persegi: proses
- Belah ketupat: keputusan (ya atau tidak)
## 3 struktur algoritma
!! Urutan: langkah dikerjakan satu per satu
!! Percabangan: JIKA hujan MAKA bawa payung, JIKA TIDAK pakai topi
!! Perulangan: ULANGI 5 kali: lompat
## Contoh: Mencari nilai terbesar
- terbesar = data pertama
- ulangi untuk setiap data berikutnya: jika data > terbesar maka terbesar = data
- tampilkan terbesar
## Tips
- pahami input dan output, pecah dengan dekomposisi, uji dengan contoh sederhana`;
const END_TXT=`# Rangkuman
!! 4 Pilar: dekomposisi, abstraksi, pengenalan pola, dan algoritma
!! Tree: bertingkat (root, parent, child, leaf), n node punya n - 1 edge
!! Graf: simpul dan sisi, boleh berbobot; jumlah derajat = 2 x jumlah sisi
!! Logika: AND, OR, NOT, XOR dengan 1 = benar dan 0 = salah
!! Algoritma: input, proses, output; urutan, percabangan, perulangan
# Refleksi
- Bagian mana yang paling mudah bagimu?
- Bagian mana yang masih membingungkan?
- Di mana kamu bisa memakai berpikir komputasional minggu ini?
# Tantangan
Pilih satu masalah (jadwal belajar atau rute berangkat sekolah), pecah dengan dekomposisi, tentukan data pentingnya, lalu tulis algoritma dan flowchart-nya.`;
const QUIZ=[
["Cara menyelesaikan masalah dengan langkah rapi dan terstruktur seperti komputer disebut...","Berpikir komputasional",["Berpikir kritis","Mengetik cepat","Mengunduh data"],"Berpikir komputasional memecahkan masalah secara terstruktur."],
["Membagi masalah besar menjadi bagian-bagian kecil disebut...","Dekomposisi",["Abstraksi","Algoritma","Pengenalan pola"],"Dekomposisi = memecah masalah, seperti pensi dibagi menjadi acara, dana, publikasi."],
["Pada kartu pelajar, data yang diabaikan menurut abstraksi adalah...","Warna sepatu",["Nama","NIS","Foto"],"Abstraksi mengambil yang penting dan membuang detail yang tidak perlu."],
["Deret 2, 4, 6, 8 dilanjutkan dengan 10 karena menemukan...","Pola tambah 2",["Pola kali 2","Pola acak","Pola kurang 2"],"Setiap angka bertambah 2."],
["Langkah jelas dan berurutan untuk menyelesaikan masalah disebut...","Algoritma",["Graf","Tree","XOR"],"Algoritma = langkah jelas dan berurutan."],
["Node paling atas pada Tree disebut...","Root",["Leaf","Edge","Child"],"Root adalah akar, hanya ada satu."],
["Node paling bawah yang tidak punya child disebut...","Leaf",["Root","Parent","Edge"],"Leaf = daun."],
["Jika Tree memiliki 8 node, jumlah edge-nya adalah...","7",["8","9","6"],"Tree dengan n node memiliki n - 1 edge."],
["Jumlah sisi pada satu simpul graf disebut...","Derajat",["Bobot","Level","Root"],"Derajat = banyaknya sisi pada simpul."],
["Sebuah graf punya 7 sisi. Jumlah seluruh derajatnya adalah...","14",["7","21","49"],"Jumlah derajat = 2 x jumlah sisi = 14."],
["Rumah-Warung 2, Warung-Pasar 2, Pasar-Sekolah 1, Warung-Sekolah 4 (km). Rute terpendek Rumah ke Sekolah adalah...","5 km",["6 km","7 km","4 km"],"Rumah-Warung-Pasar-Sekolah = 2 + 2 + 1 = 5 km."],
["Hasil dari 1 AND 0 adalah...","0",["1","Bisa 1 atau 0","Tidak ada"],"AND hanya 1 jika dua-duanya 1."],
["Hasil dari 1 XOR 1 adalah...","0",["1","Bisa 1 atau 0","Tidak ada"],"XOR bernilai 1 hanya jika nilainya berbeda."],
["Jika A = 1 dan B = 0, hasil NOT (A OR B) adalah...","0",["1","Bisa 1 atau 0","Tidak ada"],"A OR B = 1, lalu NOT 1 = 0."],
["Pada flowchart, simbol belah ketupat dipakai untuk...","Keputusan",["Mulai/selesai","Input/output","Proses"],"Belah ketupat = keputusan (ya/tidak)."],
["Kalimat 'JIKA hujan MAKA bawa payung' adalah struktur...","Percabangan",["Urutan","Perulangan","Root"],"JIKA...MAKA = percabangan."],
["Dari data 5, 9, 3, 7, nilai terbesar yang ditemukan algoritma adalah...","9",["5","3","7"],"Algoritma membandingkan satu per satu hingga data terakhir."]];
const TREE={kep:['Kepala Sekolah',270,50,null],kur:['Waka Kurikulum',140,150,'kep'],sis:['Waka Kesiswaan',400,150,'kep'],tik:['Guru TIK',70,260,'kur'],ipa:['Guru IPA',210,260,'kur'],osis:['Pembina OSIS',340,260,'sis'],pram:['Pembina Pramuka',470,260,'sis'],lab:['Asisten Lab',210,365,'ipa']};
const GN={Rumah:[80,240],Warung:[240,130],Pasar:[240,340],Sekolah:[455,240],Taman:[430,55]};
const GE=[['Rumah','Warung',2],['Rumah','Pasar',5],['Warung','Pasar',2],['Warung','Sekolah',4],['Pasar','Sekolah',1],['Warung','Taman',3],['Taman','Sekolah',6]];
const GRAF={};Object.keys(GN).forEach(n=>GRAF[n]=[]);GE.forEach(([a,b,w])=>{GRAF[a].push([b,w]);GRAF[b].push([a,w])});
const kids=k=>Object.keys(TREE).filter(x=>TREE[x][3]==k),level=k=>TREE[k][3]?1+level(TREE[k][3]):0,pre=k=>[k,...kids(k).flatMap(pre)];

/* ===== LOGIKA MURNI ===== */
function hitung(e,a,b){
 e=e.trim().toLowerCase();if(!e)throw'Ekspresi masih kosong.';
 if(e.replace(/xor|and|or|not|[ab01()]|\s/g,''))throw'Pakai: A, B, 0, 1, AND, OR, XOR, NOT, dan tanda kurung.';
 const T=e.match(/xor|and|or|not|[ab01()]/g)||[],ERR='Susunan ekspresi belum benar.';let i=0;const pk=()=>T[i];
 const or=()=>{let v=xr();while(pk()=='or'){i++;v|=xr()}return v},
 xr=()=>{let v=an();while(pk()=='xor'){i++;v^=an()}return v},
 an=()=>{let v=nt();while(pk()=='and'){i++;v&=nt()}return v},
 nt=()=>{if(pk()=='not'){i++;return 1-nt()}return atom()},
 atom=()=>{const t=T[i++];if(t=='('){const v=or();if(T[i++]!=')')throw ERR;return v}
  if(t=='a')return a;if(t=='b')return b;if(t=='0'||t=='1')return+t;throw ERR};
 const v=or();if(i<T.length)throw ERR;return v}
function dijkstra(g,src,dst){
 const dist={},prev={},ev=[],done=new Set();Object.keys(g).forEach(n=>dist[n]=Infinity);dist[src]=0;let pq=[[0,src]];
 while(pq.length){pq.sort((x,y)=>x[0]-y[0]);const[d,u]=pq.shift();if(done.has(u))continue;done.add(u);const rel=[];
  g[u].forEach(([v,w])=>{if(!done.has(v)&&d+w<dist[v]){dist[v]=d+w;prev[v]=u;rel.push([v,dist[v]]);pq.push([dist[v],v])}});
  ev.push([u,d,rel]);if(u==dst)break}
 const path=[dst];while(path[0]!=src)path.unshift(prev[path[0]]);return{ev,path,tot:dist[dst]}}

/* ===== NAVIGASI ===== */
const P=[['Beranda',home],['Pengantar',intro],['4 Pilar',pilar],['Tree (Pohon)',tree],['Graf',graf],['Logika',logika],['Algoritma',algo],['Kuis',kuis],['Rangkuman',akhir]];
P.forEach(([n],i)=>{const b=document.createElement('button');b.textContent=(i?i+'.  ':'▶  ')+n;b.onclick=()=>show(i);nav.append(b)});
function show(i){gen++;[...nav.children].forEach((b,j)=>b.classList.toggle('on',j==i));A.scrollTop=0;window.scrollTo(0,0);P[i][1]()}

/* ===== 0 BERANDA ===== */
function home(){
 A.innerHTML=`<div class="home"><div id="bg"></div><p class="eyebrow">INFORMATIKA • KELAS IX • BAB 1</p><h1 id="ti"></h1><p class="lead">Yuk, belajar mikir kayak komputer!</p><p class="sub">Pilih menu di samping, atau tekan tombol di bawah</p></div>`;
 const bg=$('#bg'),col=['#0E7490','#9D2460','#9A8310','#2A8A52'];
 for(let i=0;i<16;i++){const e=document.createElement('i'),s=rnd(30,90);e.style.cssText=`width:${s}px;height:${s}px;left:${rnd(0,95)}%;top:${rnd(0,90)}%;background:${col[rnd(0,3)]};animation-duration:${rnd(5,12)}s;animation-delay:-${rnd(0,8)}s`;bg.append(e)}
 const j='Berpikir Komputasional';for(let k=0;k<=j.length;k++)at(70*k,()=>$('#ti').textContent=j.slice(0,k));
 const b=btn('Mulai Belajar ▶',()=>show(1),'big');$('.home').append(b)}

/* ===== 1 PENGANTAR ===== */
function intro(){
 const d=page('Pengantar Berpikir Komputasional','Apa, mengapa, dan bagaimana alurnya',INTRO);
 const st=[['Masalah','Cari rute ke sekolah'],['Dekomposisi','Pecah menjadi ruas jalan'],['Pola','Jam sibuk = macet berulang'],['Abstraksi','Ambil jalan dan jarak saja'],['Algoritma','Lurus, belok kiri, belok kanan'],['Evaluasi','Uji dan perbaiki rute']];
 d.innerHTML='<div class="cv"><h4>Alur Berpikir Komputasional</h4>'+st.map(([a,b])=>`<div class="step"><b>${a}</b><span>${b}</span></div>`).join('')+'</div>';
 let k=0;const el=[...d.querySelectorAll('.step')],t=()=>{el.forEach((e,j)=>e.classList.toggle('on',j==k%6));k++};t();lp(1100,t)}

/* ===== 2 PILAR ===== */
function pilar(){
 const d=page('4 Pilar Berpikir Komputasional','Klik tiap pilar untuk melihat penjelasan dan animasinya','');
 const bar=document.createElement('div');bar.className='bar';const c=document.createElement('div');c.className='cv';d.append(bar,c);
 tabs(bar,['Dekomposisi','Abstraksi','Pola','Algoritma'],i=>{$('.teks').innerHTML=md(PIL[i]);c.innerHTML='';[dekom,abs,pola,cuci][i](c)})}
function dekom(c){
 const p=[['Acara','urutan penampil','#FF5CA8'],['Dana','sponsor dan tiket','#FFD93D'],['Publikasi','poster dan medsos','#4ADE80'],['Perlengkapan','panggung dan sound','#22D3EE']];
 c.innerHTML='<h4>Masalah besar: Pensi Sekolah</h4><div class="dk"><div class="bg1">PENSI SEKOLAH</div>'+p.map(([a,b,x])=>`<div class="part" style="background:${x}"><b>${a}</b>${b}</div>`).join('')+'</div><p class="note"></p>';
 at(900,()=>{$('.dk',c).classList.add('on');at(1100,()=>$('.note',c).textContent='Dipecah menjadi bagian kecil, lebih mudah dikerjakan bersama')})}
function abs(c){
 const it=[['Nama',1],['NIS',1],['Kelas',1],['Foto',1],['Warna sepatu',0],['Hobi',0],['Tinggi badan',0],['Makanan favorit',0]];
 c.innerHTML='<h4>Kartu Pelajar: data apa yang penting?</h4>'+it.map(([n])=>`<div class="row">${n}<i></i></div>`).join('')+'<p class="note"></p>';
 const r=[...c.querySelectorAll('.row')];
 it.forEach(([n,ok],i)=>at(600+i*600,()=>{r[i].classList.add(ok?'ok':'no');r[i].lastChild.textContent=ok?'✔ dipakai':'✘ diabaikan'}));
 at(600+8*600,()=>$('.note',c).textContent='Ambil yang penting, abaikan detail lainnya')}
function pola(c){
 const v=[2,4,6,8,10,12];
 c.innerHTML='<h4>Temukan polanya!</h4><div class="boxes">'+v.map((x,i)=>`<div class="bx">${i<4?x:'?'}</div>`).join('')+'</div><p class="note" id="n1"></p><h4 style="margin-top:14px">Pola berulang: jadwal piket</h4><div class="boxes">'+['Sen','Sel','Rab','Kam','Jum','Sab'].map(h=>`<div class="bx s day">${h}</div>`).join('')+'</div><p class="log">Setiap minggu urutannya sama, jadi cukup dibuat satu kali.</p>';
 const b=[...c.querySelectorAll('.bx')];v.forEach((_,i)=>at(500+i*450,()=>b[i].classList.add('s')));
 at(3600,()=>{[4,5].forEach(i=>{b[i].classList.add('r');b[i].textContent=v[i]});$('#n1').textContent='Pola: setiap angka ditambah 2'});
 let k=0;lp(600,()=>{b.slice(6).forEach((e,j)=>e.classList.toggle('on',j==k%6));k++})}
function cuci(c){
 const s=['Basahi tangan','Sabuni 20 detik','Bilas dengan air','Keringkan'];
 c.innerHTML='<h4>Algoritma: Cuci Tangan</h4>'+s.map((n,i)=>`<div class="step"><b>${i+1}.  ${n}</b></div>`).join('')+'<p class="note"></p>';
 const e=[...c.querySelectorAll('.step')];
 const run=()=>{e.forEach(x=>x.className='step');$('.note',c).textContent='';
  s.forEach((_,i)=>at(700+i*1000,()=>{e.forEach((x,j)=>{x.classList.toggle('on',j==i);if(j<i)x.classList.add('done')})}));
  at(4700,()=>{e.forEach(x=>x.className='step done');$('.note',c).textContent='Urutan benar → hasil benar!'});at(8000,run)};run()}

/* ===== 3 TREE ===== */
function tree(){
 const d=page('Tree (Pohon)','Data bertingkat: root, parent, child, leaf',TREE_TXT);
 d.innerHTML='<svg viewBox="0 0 540 425"></svg><p class="log" id="lg">Klik salah satu node untuk melihat perannya.</p>';
 const sv=$('svg',d),lg=$('#lg');let lv=false;
 const draw=(vis=[],cur=null)=>{let h='';
  for(const k in TREE){const[l,x,y,p]=TREE[k];if(p)h+=`<line x1="${TREE[p][1]}" y1="${TREE[p][2]+17}" x2="${x}" y2="${y-17}" stroke="${C.mu}" stroke-width="2"/>`}
  for(const k in TREE){const[l,x,y,p]=TREE[k];let col=!p?C.pk:kids(k).length?C.cy:C.gr;if(vis.includes(k))col=C.ye;
   h+=`<g data-k="${k}" style="cursor:pointer"><rect x="${x-62}" y="${y-17}" width="124" height="34" rx="9" fill="${col}" stroke="${k==cur?'#fff':'none'}" stroke-width="3"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" fill="${C.bg}">${l}</text></g>`;
   if(lv)h+=`<text x="${x}" y="${y+31}" text-anchor="middle" font-size="11" fill="${C.ye}">level ${level(k)}</text>`}
  [['root',C.pk],['parent',C.cy],['leaf',C.gr],['dikunjungi',C.ye]].forEach(([n,c],i)=>h+=`<rect x="${20+i*120}" y="405" width="14" height="12" fill="${c}"/><text x="${40+i*120}" y="415" font-size="11" fill="${C.mu}">${n}</text>`);
  sv.innerHTML=h};
 sv.onclick=e=>{const g=e.target.closest('[data-k]');if(!g)return;const k=g.dataset.k,[l,,,p]=TREE[k],ch=kids(k);
  lg.className='log w';lg.textContent=`${l}  |  Peran: ${!p?'ROOT':ch.length?'PARENT sekaligus CHILD':'LEAF'}  |  Level: ${level(k)}\nParent: ${p?TREE[p][0]:'-'}\nChild: ${ch.map(x=>TREE[x][0]).join(', ')||'-'}`;draw([],k)};
 bars(d,btn('▶ Telusuri (Preorder)',()=>{gen++;const o=pre('kep');draw();o.forEach((k,i)=>at(700*(i+1),()=>{draw(o.slice(0,i+1),k);lg.className='log ok';lg.textContent='Urutan kunjungan (preorder):\n'+o.slice(0,i+1).map(x=>TREE[x][0]).join(' → ')}))}),
  btn('Tampilkan Level',()=>{lv=!lv;draw()},'alt'),btn('Reset',()=>{gen++;draw();lg.className='log';lg.textContent='Klik salah satu node untuk melihat perannya.'},'alt'));
 draw()}

/* ===== 4 GRAF ===== */
function graf(){
 const d=page('Graf','Simpul, sisi, derajat, dan rute terpendek',GRAF_TXT);
 const T0='Tekan "Cari Rute" untuk melihat Rumah menuju Sekolah.';
 d.innerHTML=`<svg viewBox="0 0 540 410"></svg><p class="log" id="lg">${T0}</p>`;
 const sv=$('svg',d),lg=$('#lg'),say=(t,c='w')=>{lg.className='log '+c;lg.textContent=t};
 const draw=(dist,vis=[],cur,hot=[],path=[],deg)=>{let h='';const pe=path.slice(1).map((x,i)=>path[i]+x);
  GE.forEach(([a,b,w])=>{const[x1,y1]=GN[a],[x2,y2]=GN[b],on=pe.includes(a+b)||pe.includes(b+a),ht=hot.includes(a+b)||hot.includes(b+a);
   h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?C.gr:ht?C.ye:C.dk}" stroke-width="${on?6:3}"/><ellipse cx="${(x1+x2)/2}" cy="${(y1+y2)/2}" rx="14" ry="11" fill="#1E1950"/><text x="${(x1+x2)/2}" y="${(y1+y2)/2+4}" text-anchor="middle" font-size="12" fill="${C.ye}">${w}</text>`});
  for(const n in GN){const[x,y]=GN[n],col=path.includes(n)?C.gr:n==cur?C.cy:vis.includes(n)?C.card2:C.card;
   h+=`<circle cx="${x}" cy="${y}" r="32" fill="${col}" stroke="${vis.includes(n)?C.cy:C.mu}" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" fill="${[C.gr,C.cy].includes(col)?C.bg:C.w}">${n}</text>`;
   if(dist)h+=`<text x="${x}" y="${y+50}" text-anchor="middle" font-size="11" fill="${C.ye}">jarak: ${dist[n]}</text>`;
   if(deg)h+=`<circle cx="${x+31}" cy="${y-33}" r="11" fill="${C.pk}"/><text x="${x+31}" y="${y-29}" text-anchor="middle" font-size="12" fill="#fff">${GRAF[n].length}</text>`}
  sv.innerHTML=h};
 bars(d,btn('▶ Cari Rute',()=>{gen++;const{ev,path,tot}=dijkstra(GRAF,'Rumah','Sekolah'),dist={};for(const n in GN)dist[n]='∞';dist.Rumah=0;const vis=[];draw(dist,[],'Rumah');
   ev.forEach(([u,dd,rel],i)=>at(1500*(i+1),()=>{vis.push(u);rel.forEach(([v,nd])=>dist[v]=nd);draw(dist,vis,u,rel.map(([v])=>u+v));say(`Ambil ${u} (jarak ${dd} km).\n`+(rel.length?'Perbarui: '+rel.map(([v,nd])=>`${v} = ${nd}`).join(', '):'Tidak ada jarak yang diperbarui.'))}));
   at(1500*(ev.length+1),()=>{draw(dist,vis,null,[],path);say('Rute terpendek: '+path.join(' → ')+`  =  ${tot} km`,'ok')})}),
  btn('Tampilkan Derajat',()=>{gen++;draw(null,[],null,[],[],true);say('Derajat: '+Object.keys(GN).map(n=>`${n} ${GRAF[n].length}`).join(', ')+`\nJumlah derajat = ${Object.values(GRAF).reduce((s,v)=>s+v.length,0)} = 2 x ${GE.length} sisi`)},'alt'),
  btn('Reset',()=>{gen++;draw();say(T0,'')},'alt'));
 draw()}

/* ===== 5 LOGIKA ===== */
function logika(){
 const d=page('Logika Boolean','Ubah nilai A dan B, lalu amati lampunya',LOG_TXT),st={A:1,B:0};
 d.innerHTML=`<div class="bar" id="tg"></div><div class="cv"><div class="lamps">${['A AND B','A OR B','A XOR B','NOT A'].map(n=>`<div><div class="lamp"></div>${n}</div>`).join('')}</div></div>
 <div class="bar" style="align-items:center;margin-top:10px"><b style="color:${C.ye}">Ekspresi:</b><input id="en" value="A AND NOT B" aria-label="Ekspresi logika"></div><p class="log" id="rs"></p><div id="tb"></div>`;
 const ba=btn('',()=>{st.A^=1;upd()}),bb=btn('',()=>{st.B^=1;upd()},'alt'),L=[...d.querySelectorAll('.lamp')],fn=[(a,b)=>a&b,(a,b)=>a|b,(a,b)=>a^b,a=>1-a];
 $('#tg',d).append(ba,bb);
 const upd=()=>{ba.textContent=`A = ${st.A}  (klik)`;bb.textContent=`B = ${st.B}  (klik)`;L.forEach((l,i)=>{const v=fn[i](st.A,st.B);l.classList.toggle('on',!!v);l.textContent=v})};
 const rs=$('#rs'),en=$('#en'),msg=(t,c)=>{rs.className='log '+c;rs.textContent=t};
 const hit=()=>{try{const v=hitung(en.value,st.A,st.B);msg(`Dengan A = ${st.A}, B = ${st.B}  →  hasil = ${v}`,v?'ok':'no')}catch(e){msg(e,'no')}};
 const tabel=()=>{try{const r=[];for(const a of[0,1])for(const b of[0,1])r.push([a,b,hitung(en.value,a,b)]);
   msg('Tabel kebenaran: '+en.value.toUpperCase(),'w');$('#tb').innerHTML='<table><tr><th>A</th><th>B</th><th>hasil</th></tr>'+r.map(([a,b,v])=>`<tr><td>${a}</td><td>${b}</td><td class="t${v}">${v}</td></tr>`).join('')+'</table>'}catch(e){msg(e,'no')}};
 $('.bar:nth-of-type(2)',d).append(btn('Hitung',hit,'gr'),btn('Tabel',tabel));
 en.onkeydown=e=>{if(e.key=='Enter'){hit();tabel()}};
 upd();tabel();hit()}

/* ===== 6 ALGORITMA ===== */
function algo(){
 const d=page('Algoritma','Flowchart, mencari nilai terbesar, dan 3 struktur',ALGO_TXT);
 const bar=document.createElement('div');bar.className='bar';const c=document.createElement('div');d.append(bar,c);
 tabs(bar,['Flowchart','Nilai Terbesar','Struktur'],i=>{c.innerHTML='';[aFlow,aMax,aStruk][i](c)})}
function aFlow(c){
 const N={mulai:['o',270,34,'Mulai'],input:['p',270,100,'Input N'],dec:['d',270,200,'N habis dibagi 2?'],genap:['r',125,320,'Cetak: GENAP'],ganjil:['r',415,320,'Cetak: GANJIL'],selesai:['o',270,400,'Selesai']};
 let h='<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="#C9C5F5"/></marker></defs>';
 [[270,52,270,82],[270,118,270,154],[165,200,125,200,125,298],[375,200,415,200,415,298],[125,342,125,400,210,400],[415,342,415,400,330,400]].forEach(a=>h+=`<polyline points="${a.join(' ')}" fill="none" stroke="${C.mu}" stroke-width="2" marker-end="url(#ar)"/>`);
 h+=`<text x="143" y="188" font-size="12" fill="${C.gr}">Ya</text><text x="385" y="188" font-size="12" fill="${C.pk}">Tidak</text>`;
 for(const k in N){const[s,x,y,t]=N[k];
  h+=s=='o'?`<ellipse id="f_${k}" cx="${x}" cy="${y}" rx="60" ry="18" fill="${C.card}" stroke="${C.pk}" stroke-width="3"/>`:s=='p'?`<polygon id="f_${k}" points="${x-46},${y-18} ${x+74},${y-18} ${x+46},${y+18} ${x-74},${y+18}" fill="${C.card}" stroke="${C.cy}" stroke-width="3"/>`:s=='d'?`<polygon id="f_${k}" points="${x},${y-46} ${x+105},${y} ${x},${y+46} ${x-105},${y}" fill="${C.card}" stroke="${C.ye}" stroke-width="3"/>`:`<rect id="f_${k}" x="${x-72}" y="${y-22}" width="144" height="44" fill="${C.card}" stroke="${C.gr}" stroke-width="3"/>`;
  h+=`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" fill="#fff">${t}</text>`}
 c.innerHTML=`<svg viewBox="0 0 540 430">${h}</svg><p class="log" id="lg"></p><div class="bar" style="align-items:center"><b style="color:${C.ye}">N =</b><input id="n" value="7" style="width:80px;text-align:center" inputmode="numeric" aria-label="Nilai N"></div>`;
 const lg=$('#lg',c),reset=()=>{for(const k in N)$('#f_'+k,c).setAttribute('fill',C.card)};
 $('.bar',c).append(btn('▶ Jalankan',()=>{gen++;reset();const t=$('#n',c).value.trim();
   if(!/^-?\d+$/.test(t)){lg.className='log no';lg.textContent='Masukkan bilangan bulat, misalnya 7 atau 12.';return}
   const n=+t,g=n%2==0,sq=['mulai','input','dec',g?'genap':'ganjil','selesai'];lg.className='log w';lg.textContent=`Menjalankan algoritma dengan N = ${n} ...`;
   sq.forEach((k,i)=>at(700*(i+1),()=>$('#f_'+k,c).setAttribute('fill','#6B5E00')));
   at(700*6,()=>{lg.className='log ok';lg.textContent=`${n} % 2 = ${Math.abs(n%2)}  →  ${n} adalah bilangan ${g?'GENAP':'GANJIL'}.`})},'gr'),
  btn('Reset',()=>{gen++;reset();lg.textContent=''},'alt'))}
function aMax(c){
 const setup=()=>{gen++;const v=Array.from({length:7},()=>rnd(10,99));
  c.innerHTML=`<div class="cv"><h4>Cari nilai terbesar</h4><div class="bars">${v.map(x=>`<div class="br" style="height:${x*2.5}px"><em>${x}</em></div>`).join('')}</div><p class="note" id="mx"></p></div><p class="log" id="lg">Tekan Jalankan untuk mencari nilai terbesar.</p><div class="bar"></div>`;
  const b=[...c.querySelectorAll('.br')],lg=$('#lg',c),mx=$('#mx',c),col=(m,i)=>b.forEach((e,j)=>e.className='br'+(j==m?' m':j==i?' c':''));
  $('.bar',c).append(btn('▶ Jalankan',()=>{gen++;let m=0;col(0);mx.textContent='terbesar sementara = '+v[0];
    for(let i=1;i<v.length;i++){const cur=m,nm=v[i]>v[m]?i:m;m=nm;
     at(1300*i,()=>{col(cur,i);lg.className='log w';lg.textContent=`Bandingkan data[${i}] = ${v[i]} dengan ${v[cur]}.\n`+(nm!=cur?'Lebih besar, jadi terbesar diganti.':'Tidak lebih besar, terbesar tetap.');
      at(650,()=>{col(nm);mx.textContent='terbesar sementara = '+v[nm]})})}
    at(1300*v.length,()=>{b.forEach(e=>e.className='br');b[m].className='br f';mx.textContent='HASIL: nilai terbesar = '+v[m];lg.className='log ok';lg.textContent=`Selesai! Nilai terbesar = ${v[m]} (data[${m}]).`})},'gr'),btn('Acak Data',setup,'alt'))};
 setup()}
function aStruk(c){
 c.innerHTML=`<div class="cv"><h4>Percabangan (JIKA ... MAKA ... JIKA TIDAK)</h4><div class="cab"><div class="q">Hujan?</div><div class="y">Bawa payung</div><div class="n">Pakai topi</div></div>
 <h4 style="margin-top:14px">Perulangan (ULANGI 5 kali: lompat)</h4><div class="loop">${[1,2,3,4,5].map(i=>`<i>${i}</i>`).join('')}</div><p class="note" id="ct"></p></div><p class="log" id="lg">Pilih kondisi hujan untuk melihat cabang yang dijalankan.</p><div class="bar"></div>`;
 const y=$('.y',c),n=$('.n',c),lg=$('#lg',c),cab=ya=>{y.classList.toggle('on',ya);n.classList.toggle('on',!ya);lg.className='log '+(ya?'ok':'no');lg.textContent=`Hujan = ${ya?'YA':'TIDAK'} → ${ya?'bawa payung':'pakai topi'}.`};
 $('.bar',c).append(btn('Hujan: YA',()=>cab(true),'gr'),btn('Hujan: TIDAK',()=>cab(false)));
 const o=[...c.querySelectorAll('.loop i')];let k=0;lp(800,()=>{const i=k%6;o.forEach((e,j)=>e.classList.toggle('on',j==i-1));$('#ct',c).textContent=i?'Lompat ke-'+i:'Mulai ulang...';k++})}

/* ===== 7 KUIS ===== */
function kuis(){
 const data=shuf(QUIZ).map(([q,ok,wr,ex])=>{const o=shuf([ok,...wr]);return[q,o,o.indexOf(ok),ex]}),st={i:0,sc:0,wrong:[]};
 A.innerHTML='<div class="kuis"><h1>Kuis Kilat</h1><div class="prog"><div id="pb"></div></div><div id="bx"></div></div>';
 const bx=$('#bx'),pb=$('#pb');
 const load=()=>{if(st.i>=data.length)return fin();const[q,o,ans,ex]=data[st.i];
  bx.innerHTML=`<p style="color:${C.cy};font-weight:700">Soal ${st.i+1} dari ${data.length}</p><div class="soal">${q}</div>`;
  const bt=o.map((t,j)=>{const b=document.createElement('button');b.className='opt';b.textContent='ABCD'[j]+'.  '+t;b.onclick=()=>pick(j);bx.append(b);return b});
  const fb=document.createElement('p');fb.className='log';bx.append(fb);
  const pick=j=>{bt.forEach(b=>b.disabled=true);const ok=j==ans;bt[ans].classList.add('ok');if(!ok)bt[j].classList.add('no');
   if(ok)st.sc++;else st.wrong.push([q,o[ans],ex]);fb.className='log '+(ok?'ok':'no');fb.textContent=(ok?'Benar! ':'Belum tepat. ')+ex;pb.style.width=(st.i+1)/data.length*100+'%';
   const nx=btn(st.i+1<data.length?'Lanjut ▶':'Lihat Skor ▶',()=>{st.i++;load()},'gr');bx.append(nx)}};
 const fin=()=>{const n=data.length,p=st.sc/n;
  bx.innerHTML=`<h1 style="text-align:center">Kuis Selesai!</h1><div class="skor" id="sk">Skor: 0 / ${n}</div><p style="text-align:center;font-size:18px;font-weight:700;margin:8px">${p>=.85?'Luar biasa, kamu hebat!':p>=.6?'Bagus! Ulangi sedikit lagi.':'Ayo baca materinya lagi, lalu coba lagi.'}</p>`+
  (st.wrong.length?`<h3 style="color:${C.cy}">Soal yang perlu dipelajari lagi:</h3>`+st.wrong.map(([q,a,e])=>`<div class="salah">• ${q}<br><span style="color:${C.gr}">Jawaban: ${a}.</span> ${e}</div>`).join(''):'');
  let t=0;const iv=setInterval(()=>{t++;$('#sk')?$('#sk').textContent=`Skor: ${Math.round(st.sc*Math.min(1,t/30))} / ${n}`:0;if(t>=30)clearInterval(iv)},40);
  const r=document.createElement('div');r.className='bar';r.style.justifyContent='center';r.append(btn('Ulangi Kuis',()=>show(7)),btn('Ke Rangkuman ▶',()=>show(8),'gr'));bx.append(r)};
 load()}

/* ===== 8 RANGKUMAN ===== */
function akhir(){
 const d=page('Rangkuman dan Refleksi','Selamat, kamu telah menyelesaikan materi!',END_TXT);
 d.innerHTML=`<div class="cv akhir" style="text-align:center;padding:60px 10px"><div style="font-size:44px;font-weight:700;color:${C.ye}">SELAMAT!</div><p style="font-size:19px;margin:10px 0 20px">Kamu sudah bisa berpikir<br>seperti komputer</p></div>`;
 const cl=[C.cy,C.pk,C.ye,C.gr];for(let i=0;i<60;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${rnd(0,100)}%;background:${cl[rnd(0,3)]};animation-duration:${rnd(30,70)/10}s;animation-delay:-${rnd(0,50)/10}s;width:${rnd(6,12)}px;height:${rnd(6,12)}px`;d.append(e)}
 $('.akhir').append(btn('↺ Kembali ke Beranda',()=>show(0)))}

show(0);
