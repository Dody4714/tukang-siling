{
const G=[
 {n:'Siling L-box',c:'lbox',d:'Kotak siling di tepi ruang yang menjadi tempat downlight dan menyorok lampu LED. Gaya paling popular untuk ruang tamu rumah teres dan kondominium.',k:[['siling-lbox-lampu-led.jpg','Siling L-box dengan lampu LED'],['siling-lbox-led-chandelier.jpg','L-box, LED & chandelier'],['ukur-garis-siling-lbox.jpg','Ukur garis L-box'],['pasang-siling-lbox.jpg','L-box sedang dipasang']]},
 {n:'Siling bertingkat segi empat',c:'bertingkat',d:'Siling dua atau tiga lapis berbentuk segi empat. Bahagian tengah lebih tinggi supaya ruang nampak luas dan mewah.',k:[['siling-bertingkat-rumah-teres.jpg','Siling bertingkat, rumah teres'],['siling-lbox-led-dua-warna.jpg','Siling bertingkat, LED dua warna']]},
 {n:'Siling lengkung',c:'lengkung',d:'Tepi siling dibuat melengkung dengan lampu LED mengikut lengkungan. Rupanya lembut dan moden.',k:[['siling-lbox-lengkung-led.jpg','L-box lengkung dengan LED'],['siling-lbox-lengkung-siap-cat.jpg','Siling lengkung siap dicat'],['tampal-sambungan-board-siling.jpg','Tampal sambungan siling lengkung']]},
 {n:'Siling bulat',c:'bulat',d:'Bahagian tengah siling berbentuk bulat dengan lampu tersembunyi, sesuai di atas meja makan atau tempat chandelier.',k:[]},
 {n:'Siling gelombang',c:'gelombang',d:'Siling berlapis yang beralun seperti ombak, dengan lampu LED di celah lapisan. Untuk ruang yang mahu nampak lain daripada biasa.',k:[]},
 {n:'Cove & lampu tersembunyi',c:'cove',d:'Lekuk di tepi siling yang menyorok jalur lampu LED, memberi cahaya lembut ke siling. Sesuai untuk bilik tidur dan ruang rehat.',k:[['siling-lbox-led-dua-warna.jpg','Lampu LED tersembunyi dua warna'],['siling-lbox-lampu-led.jpg','Lampu LED tersembunyi dalam L-box']]},
 {n:'Kotak langsir',c:'kotak-langsir',d:'Ruang kosong di atas tingkap (curtain box atau pelmet) untuk menyorok rel langsir, supaya langsir nampak jatuh terus dari siling. Boleh diletak lampu LED di dalamnya.',k:[]},
 {n:'Cornice',c:'cornice',d:'Bingkai hiasan di sambungan siling dan dinding, menutup garis sambungan dan memberi rupa siap.',k:[]},
 {n:'Siling corak geometri',c:'geometri',d:'Gabungan segi empat, garis dan lapisan dengan jalur lampu LED, ikut reka bentuk pilihan anda.',k:[]}
];
const box=document.getElementById('gaya-list');
if(box){
 box.innerHTML=G.map((g,i)=>`<button class="gaya" type="button" data-i="${i}"><span class="gimg"><img src="gambar/contoh/contoh-siling-${g.c}.jpg" alt="Gambar contoh gaya ${g.n}" loading="lazy"><span class="tag">Gambar contoh gaya</span></span><span class="gtx"><b>${g.n}</b><span>${g.d}</span><span class="more">${g.k.length?'Tekan untuk tengok kerja sebenar kami →':'Tanya kami untuk gaya ini →'}</span></span></button>`).join('');
 const m=document.createElement('div');m.id='gaya-modal';m.innerHTML='<div class="gm-in" role="dialog" aria-modal="true"><button type="button" class="gm-x" aria-label="Tutup">×</button><div class="gm-body"></div></div>';document.body.appendChild(m);
 const body=m.querySelector('.gm-body');
 const wa='https://wa.me/601140770647?text=';
 function open(i){const g=G[i];
  body.innerHTML=`<h3>${g.n}</h3>`+(g.k.length?`<p class="gm-lab">Kerja sebenar kami</p><div class="gm-grid">${g.k.map(([f,c])=>`<figure><img src="gambar/${f}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div>`:`<p>Gambar kerja sebenar untuk gaya ini akan ditambah tidak lama lagi. Hantar gambar ruang anda di WhatsApp dan kami terangkan cara buat gaya ini di rumah anda.</p>`)+`<a class="btn btn-wa" href="${wa}${encodeURIComponent('Salam, saya berminat dengan '+g.n)}">Tanya tentang ${g.n}</a>`;
  m.classList.add('on');document.body.style.overflow='hidden';}
 function close(){m.classList.remove('on');document.body.style.overflow='';}
 box.addEventListener('click',e=>{const b=e.target.closest('.gaya');if(b)open(+b.dataset.i);});
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.gm-x'))close();});
 addEventListener('keydown',e=>{if(e.key==='Escape')close();});
}
}
