window.addEventListener("DOMContentLoaded",()=>{
const hdr=document.querySelector("header");
const btn=document.createElement("button");
btn.className="btn";btn.style.cssText="background:#0f766e;color:#fff;font-weight:bold;";
btn.innerText="📿 الأذكار";btn.onclick=openAzkar;hdr.appendChild(btn);
const v=document.createElement("div");v.id="azkar-view";v.style.cssText="display:none;max-width:800px;margin:20px auto;padding:0 15px;";
v.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;background:var(--c);padding:12px;border-radius:12px"><button class="btn" onclick="closeAzkar()">→ المصحف</button><b style="color:var(--s)">📿 أذكار الصباح والمساء</b></div><div style="display:flex;gap:8px;margin-bottom:15px"><button class="btn" id="btn-sabah" style="flex:1;background:var(--s);padding:12px" onclick="showAzkar('sabah')">☀️ أذكار الصباح</button><button class="btn" id="btn-masaa" style="flex:1;background:#4b5563;padding:12px" onclick="showAzkar('masaa')">🌙 أذكار المساء</button></div><div id="azkar-list"></div>`;
document.querySelector(".container").after(v);
showAzkar("sabah");
});
const azkarData={
sabah:[
{t:"آية الكرسي (مرة واحدة)",c:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",n:1},
{t:"المعوذات: الإخلاص والفلق والناس (3 مرات)",c:"قُلْ هُوَ اللَّهُ أَحَدٌ... / قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... / قُلْ أَعُوذُ بِرَبِّ النَّاسِ...",n:3},
{t:"ذكر الصباح (مرة واحدة)",c:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.",n:1},
{t:"سيد الاستغفار (مرة واحدة)",c:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",n:1},
{t:"التحصين من كل ضرر (3 مرات)",c:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",n:3},
{t:"الرضا بالله وبالإسلام (3 مرات)",c:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",n:3},
{t:"التسبيح والتحميد (100 مرة)",c:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",n:100}
],
masaa:[
{t:"آية الكرسي (مرة واحدة)",c:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.",n:1},
{t:"المعوذات: الإخلاص والفلق والناس (3 مرات)",c:"قُلْ هُوَ اللَّهُ أَحَدٌ... / قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... / قُلْ أَعُوذُ بِرَبِّ النَّاسِ...",n:3},
{t:"ذكر المساء (مرة واحدة)",c:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.",n:1},
{t:"سيد الاستغفار (مرة واحدة)",c:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",n:1},
{t:"التحصين من شر ما خلق (3 مرات)",c:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",n:3},
{t:"التحصين من كل ضرر (3 مرات)",c:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",n:3},
{t:"الاستغفار والتوبة (100 مرة)",c:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",n:100}
]
};
function showAzkar(type){
document.getElementById("btn-sabah").style.background=(type==="sabah")?"var(--s)":"#4b5563";
document.getElementById("btn-masaa").style.background=(type==="masaa")?"var(--s)":"#4b5563";
document.getElementById("azkar-list").innerHTML=azkarData[type].map((x,i)=>`<div onclick="decZ('${type}_${i}')" style="cursor:pointer;background:var(--c);padding:16px;border-radius:14px;margin-bottom:12px;border-right:4px solid var(--s)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="color:var(--s)">${x.t}</b><span class="btn" id="zc_${type}_${i}" data-left="${x.n}">المتبقي: ${x.n}</span></div><p style="font-size:1.3rem;line-height:2.1;color:var(--a)">${x.c}</p></div>`).join("");
}
function decZ(k){const el=document.getElementById("zc_"+k);let l=Number(el.dataset.left);if(l>0){l--;el.dataset.left=l;if(l===0){el.style.background="#15803d";el.innerText="✓ اكتمل"}else{el.innerText="المتبقي: "+l}}}
function openAzkar(){const r=document.getElementById("ruqyah-view");if(r)r.style.display="none";document.querySelector(".container").style.display="none";document.getElementById("azkar-view").style.display="block";window.scrollTo(0,0)}
function closeAzkar(){document.getElementById("azkar-view").style.display="none";document.querySelector(".container").style.display="block"}
