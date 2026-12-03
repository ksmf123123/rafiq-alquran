window.addEventListener("DOMContentLoaded",()=>{
const hdr=document.querySelector("header");
const btn=document.createElement("button");
btn.className="btn";btn.style.cssText="background:#d4a373;color:#111827;font-weight:bold;";
btn.innerText="🤲 الرقية الشرعية";btn.onclick=openRuqyah;hdr.appendChild(btn);
const v=document.createElement("div");v.id="ruqyah-view";v.style.cssText="display:none;max-width:800px;margin:20px auto;padding:0 15px;";
v.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;background:var(--c);padding:12px;border-radius:12px"><button class="btn" onclick="closeRuqyah()">→ المصحف</button><b style="color:var(--s)">🤲 الرقية الشرعية الشاملة</b></div><div style="background:var(--c);padding:14px;border-radius:12px;margin-bottom:15px"><div style="font-weight:bold;margin-bottom:8px;color:var(--s)">🎧 الاستماع للرقية الشرعية:</div><select style="width:100%;padding:8px;margin-bottom:8px;border-radius:8px;background:var(--bg);color:var(--t)" onchange="document.getElementById('raud').src=this.value"><option value="https://mp3quran.net">الشيخ مشاري العفاسي</option><option value="https://mp3quran.net">الشيخ عبدالرحمن السديس</option><option value="https://mp3quran.net">الشيخ ماهر المعيقلي</option></select><audio id="raud" controls preload="none" src="https://mp3quran.net" style="width:100%;height:38px"></audio></div><div id="ritems"></div>`;
document.querySelector(".container").after(v);
const items=[
{t:"1. سورة الفاتحة (7 مرات)",c:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",n:7},
{t:"2. آية الكرسي (3 مرات)",c:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",n:3},
{t:"3. المعوذات (3 مرات)",c:"قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾ — قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... — قُلْ أَعُوذُ بِرَبِّ النَّاسِ...",n:3},
{t:"4. دعاء الشفاء النبوي (3 مرات)",c:"اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ البَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا.",n:3},
{t:"5. التحصين النبوي (3 مرات)",c:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ. — بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",n:3},
{t:"6. رقية جبريل عليه السلام (3 مرات)",c:"بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ.",n:3}
];
document.getElementById("ritems").innerHTML=items.map((x,i)=>`<div style="background:var(--c);padding:16px;border-radius:14px;margin-bottom:12px;border-right:4px solid var(--g)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="color:var(--s)">${x.t}</b><button class="btn" id="rc_${i}" onclick="cntR(${i},${x.n})">العدد: 0 / ${x.n}</button></div><p style="font-size:1.35rem;line-height:2.2;color:var(--a)">${x.c}</p></div>`).join("");
});
const rc={};function cntR(i,m){rc[i]=(rc[i]||0)+1;const b=document.getElementById("rc_"+i);if(rc[i]>=m){b.style.background="#15803d";b.innerText="✓ تم ("+m+")"}else{b.innerText="العدد: "+rc[i]+" / "+m}}
function openRuqyah(){document.querySelector(".container").style.display="none";document.getElementById("ruqyah-view").style.display="block";window.scrollTo(0,0)}
function closeRuqyah(){document.getElementById("raud").pause();document.getElementById("ruqyah-view").style.display="none";document.querySelector(".container").style.display="block"}
