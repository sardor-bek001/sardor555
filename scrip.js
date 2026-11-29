(function(){
var $=function(i){return document.getElementById(i)},KEY="kiyim-magazin-v1",tab="bosh",per="oy",rem="",wp=0,DAY=864e5;
var S={p:[],sales:[],buys:[],exp:[],debts:[]};
var cart=[],form={pay:"naqd",fn:"",ln:"",ph:"",du:"",sd:"",dc:""},lastRc=null,cf="";
var CATS=["Erkaklar","Ayollar","Bolalar","Poyabzal","Aksessuar"];
function lab(p){return p.n+(p.sz?" · "+p.sz:"")+(p.cl?" · "+p.cl:"")}
function pById(id){return S.p.filter(function(x){return x.id===id})[0]}
function tm(d){return d&&d!==dk(Date.now())?new Date(d+"T12:00:00").getTime():Date.now()}
function sync(){if(tab!=="savdo")return;["pay","fn","ln","ph","du","sd","dc"].forEach(function(k){var e=$(k);if(e)form[k]=e.value})}
try{var r0=localStorage.getItem(KEY);if(r0)S=JSON.parse(r0)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function f(n){return Math.round(n).toLocaleString("ru-RU")}
function p2(n){return("0"+n).slice(-2)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dk(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function g(i){var e=$(i);return e?e.value:""}
function toast(t){var e=$("ts");e.textContent=t;e.style.display="block";setTimeout(function(){e.style.display="none"},2200)}
function inP(t){var n=Date.now();return per==="bugun"?dk(t)===dk(n):per==="hafta"?t>=n-7*DAY:per==="oy"?t>=n-30*DAY:true}
function paid(d){return d.pays.reduce(function(s,x){return s+x.a},0)}
function left(d){return d.a-paid(d)}
function stat(d){if(left(d)<=0)return"ok";if(!d.due)return"open";var td=dk(Date.now());return d.due<td?"late":d.due===td?"today":"open"}
function dto(d){return Math.round((new Date(d.due+"T00:00:00")-new Date(dk(Date.now())+"T00:00:00"))/DAY)}
function pl(fn){var R=0,C=0,E=0;S.sales.forEach(function(s){if(fn(s.t)){R+=s.q*s.s;C+=s.q*s.c}});S.exp.forEach(function(x){if(fn(x.t))E+=x.a});return{R:R,C:C,G:R-C,E:E,N:R-C-E}}
function inp(id,ph,ty,v){return'<input id="'+id+'" placeholder="'+ph+'" type="'+(ty||"text")+'"'+(ty==="number"?' inputmode="decimal" min="0"':"")+(v!==undefined?' value="'+esc(v)+'"':"")+'>'}
function popts(){var o="",gs={};S.p.forEach(function(x,i){var k=x.cat||"Boshqa";(gs[k]=gs[k]||[]).push(i)});Object.keys(gs).forEach(function(k){o+='<optgroup label="'+esc(k)+'">'+gs[k].map(function(i){var x=S.p[i];return'<option value="'+i+'">'+esc(lab(x))+" ("+x.q+")</option>"}).join("")+"</optgroup>"});return o}
function dueTxt(d){if(!d.due)return"muddat yoʻq";var n=dto(d);return n<0?"<span class='bad'>"+(-n)+" kun oʻtdi</span>":n===0?"<span class='warn'>bugun</span>":n+" kun qoldi ("+d.due+")"}
var V={
bosh:function(){
  var td=dk(Date.now()),a=pl(function(t){return dk(t)===td}),m=pl(function(t){return t>=Date.now()-30*DAY});
  var tot=0,late=[];S.debts.forEach(function(d){var l=left(d);if(l>0){tot+=l;if(stat(d)==="late")late.push(d)}});
  var low=S.p.filter(function(x){return x.q<=x.m}),days=[],mx=1,top={};
  for(var i=6;i>=0;i--){var k=dk(Date.now()-i*DAY),r=0,gg=0;S.sales.forEach(function(s){if(dk(s.t)===k){r+=s.q*s.s;gg+=s.q*(s.s-s.c)}});days.push({k:k,r:r,g:gg});if(r>mx)mx=r}
  S.sales.forEach(function(s){top[s.n]=(top[s.n]||0)+s.q});
  var tp=Object.keys(top).sort(function(x,y){return top[y]-top[x]}).slice(0,5);
  var svg='<svg viewBox="0 0 320 110">'+days.map(function(d,i){var h=d.r/mx*80,gh=Math.max(0,d.g)/mx*80,x=i*45+8;return'<rect x="'+x+'" y="'+(90-h)+'" width="30" height="'+h+'" rx="4" fill="var(--acc)" opacity=".3"/><rect x="'+x+'" y="'+(90-gh)+'" width="30" height="'+gh+'" rx="4" fill="var(--acc)"/><text x="'+(x+15)+'" y="104" text-anchor="middle" font-size="11" fill="var(--mut)">'+d.k.slice(8)+'</text>'}).join("")+'</svg>';
  return'<div class="g"><div class="k"><b>'+f(a.R)+'</b><span>bugungi savdo (soʻm)</span></div><div class="k"><b class="'+(a.G>=0?"ok":"bad")+'">'+f(a.G)+'</b><span>bugungi yalpi foyda</span></div><div class="k"><b class="'+(m.N>=0?"ok":"bad")+'">'+f(m.N)+'</b><span>30 kunlik sof foyda</span></div><div class="k"><b class="'+(late.length?"bad":"")+'">'+f(tot)+'</b><span>jami qarz · muddati oʻtgan: '+late.length+'</span></div></div>'+
  '<div class="c"><h3>Soʻnggi 7 kun savdosi <span class="m">(toʻq: foyda)</span></h3>'+svg+'</div>'+
  (late.length?'<div class="c"><h3 class="bad">⚠️ Muddati oʻtgan qarzlar</h3>'+late.slice(0,5).map(function(d){return'<div class="row"><span>'+esc(d.fn+" "+d.ln)+' <span class="m">'+esc(d.ph)+'</span></span><b class="bad">'+f(left(d))+'</b></div>'}).join("")+'</div>':"")+
  (low.length?'<div class="c"><h3 class="warn">📦 Tugab borayotgan tovarlar</h3>'+low.map(function(x){return'<div class="row"><span>'+esc(lab(x))+'</span><b class="warn">'+x.q+' ta qoldi</b></div>'}).join("")+'</div>':"")+
  (tp.length?'<div class="c"><h3>🏆 Eng koʻp sotilgan</h3>'+tp.map(function(n){return'<div class="row"><span>'+esc(n)+'</span><b>'+top[n]+' ta</b></div>'}).join("")+'</div>':"")+
  (!S.p.length?'<div class="c">Boshlash uchun <b>Tovar</b> boʻlimida birinchi tovarni qoʻshing yoki <button class="p" data-a="demo">namuna maʼlumot bilan koʻring</button></div>':"")},
savdo:function(){
  var tot=cart.reduce(function(s,x){return s+x.q*x.s},0),pm={naqd:"💵 Naqd",karta:"💳 Karta",nasiya:"📒 Nasiya"};
  var dcp=Math.min(90,Math.max(0,+form.dc||0)),net=Math.round(tot*(1-dcp/100));
  var h='<div class="c"><h3>🛒 Yangi savdo</h3>';
  if(!S.p.length)return h+'<div class="m">Avval Tovar boʻlimida tovar qoʻshing.</div></div>';
  h+='<div class="r"><select id="sp">'+popts()+'</select>'+inp("sq","Soni","number","1")+inp("ss","Narxi (boʻsh = standart)","number")+'<button class="p" data-a="cadd">➕ Savatga</button></div>';
  h+=cart.length?cart.map(function(x,i){return'<div class="row"><span>'+esc(x.n)+' × '+x.q+' <span class="m">('+f(x.s)+')</span></span><span><b>'+f(x.q*x.s)+'</b> <button class="o" data-a="cdel" data-i="'+i+'">×</button></span></div>'}).join("")+'<div class="row"><b>Jami'+(dcp?' <span class="m">(−'+dcp+'%)</span>':'')+'</b><b class="ok">'+f(net)+' soʻm</b></div>':'<div class="m" style="margin-top:6px">Savat boʻsh. Tovar tanlab «Savatga» bosing.</div>';
  h+='<div class="r"><select id="pay">'+Object.keys(pm).map(function(k){return'<option value="'+k+'"'+(form.pay===k?" selected":"")+'>'+pm[k]+'</option>'}).join("")+'</select>'+inp("dc","Chegirma %","number",form.dc||"")+'<input id="sd" type="date" value="'+(form.sd||dk(Date.now()))+'"></div><div class="m">Sana: eski savdoni ham kiritish mumkin</div>';
  h+='<div id="nb" style="display:'+(form.pay==="nasiya"?"block":"none")+'"><div class="r">'+inp("fn","Ismi",0,form.fn)+inp("ln","Familyasi",0,form.ln)+'</div><div class="r">'+inp("ph","Telefon raqami","tel",form.ph)+'<input id="du" type="date" value="'+(form.du||dk(Date.now()+14*DAY))+'"></div><div class="m">Oxirgi maydon: qarzni qaytarish sanasi</div></div>';
  h+='<div class="r"><button class="p" data-a="sell">✅ Sotishni yakunlash</button></div></div>';
  if(lastRc)h+='<div class="c"><h3>🧾 Oxirgi chek</h3>'+lastRc+'</div>';
  var L=S.sales.map(function(s,i){return i}).sort(function(a,b){return S.sales[b].t-S.sales[a].t}).slice(0,30);
  return h+'<div class="c"><h3>Savdolar tarixi</h3><div style="max-height:360px;overflow:auto">'+(L.map(function(i){var s=S.sales[i];return'<div class="row"><span>'+esc(s.n)+' × '+s.q+'<br><span class="m">'+(pm[s.pay]||(s.nas?pm.nasiya:pm.naqd))+' · '+dk(s.t)+'</span></span><span style="text-align:right">'+f(s.q*s.s)+'<br><span class="ok m">+'+f(s.q*(s.s-s.c))+'</span> <button class="o" data-a="sundo" data-i="'+i+'">Bekor</button></span></div>'}).join("")||'<div class="m">Savdo yoʻq</div>')+'</div></div>'},
tovar:function(){
  var tb=0;S.buys.forEach(function(b){tb+=b.q*b.c});
  var L=S.buys.map(function(b,i){return i}).sort(function(a,b){return S.buys[b].t-S.buys[a].t});
  return'<div class="c"><h3>🚚 Yuk keldi</h3>'+(S.p.length?'<div class="r"><select id="bp">'+popts()+'</select>'+inp("bq","Soni","number")+inp("bc","Tannarx (1 dona)","number")+'</div><div class="r">'+inp("bs","Yetkazib beruvchi")+'<input id="bd" type="date" value="'+dk(Date.now())+'"><button class="p" data-a="buy">Qabul qilish</button></div><div class="m">Sana: eski yukni ham kiritish mumkin</div>':'<div class="m">Avval tovar qoʻshing</div>')+'</div>'+
  '<div class="c"><h3>➕ Yangi kiyim</h3><div class="r">'+inp("pn","Nomi (masalan: Jinsi shim)")+'<select id="pt">'+CATS.map(function(k){return"<option>"+k+"</option>"}).join("")+'</select></div><div class="r">'+inp("pz","Oʻlchamlar: S, M, L yoki 38, 40, 42")+inp("pk","Rangi")+'</div><div class="r">'+inp("pc","Tannarx","number")+inp("ps","Sotuv narxi","number")+'</div><div class="r">'+inp("pq","Har oʻlchamdan soni","number","0")+inp("pm","Minimal qoldiq","number","1")+'<button class="p" data-a="addp">Qoʻshish</button></div></div>'+
  '<div class="c"><h3>Ombor</h3><div class="r"><select id="cf"><option value="">Barcha toifalar</option>'+CATS.map(function(k){return"<option"+(cf===k?" selected":"")+">"+k+"</option>"}).join("")+'</select></div>'+(S.p.map(function(x,i){return{x:x,i:i}}).filter(function(o){return !cf||o.x.cat===cf}).sort(function(a,b){return lab(a.x).localeCompare(lab(b.x))}).map(function(o){var x=o.x,i=o.i,mg=x.s?Math.round((x.s-x.c)/x.s*100):0;return'<div class="row"><span><b>'+esc(lab(x))+'</b><br><span class="m">'+esc(x.cat||"")+" · "+f(x.c)+" → "+f(x.s)+" · marja "+mg+'%</span></span><span class="'+(x.q<=x.m?"warn":"")+'"><b>'+x.q+' ta</b><br><button class="o" data-a="delp" data-i="'+i+'">×</button></span></div>'}).join("")||'<div class="m">Tovar yoʻq</div>')+'</div>'+
  '<div class="c"><h3>📜 Yuk tarixi</h3><div class="m">Jami: '+S.buys.length+' ta yuk · '+f(tb)+' soʻm</div><div style="max-height:340px;overflow:auto">'+(L.map(function(i){var b=S.buys[i];return'<div class="row"><span>'+esc(b.n)+' × '+b.q+'<br><span class="m">'+dk(b.t)+' · '+esc(b.sup||"—")+'</span></span><span style="text-align:right"><b>'+f(b.q*b.c)+'</b><br><button class="o" data-a="bundo" data-i="'+i+'">Bekor</button></span></div>'}).join("")||'<div class="m">Hali yuk kelmagan</div>')+'</div></div>'},
qarz:function(){
  var L=S.debts.map(function(d,i){return{d:d,i:i}}).sort(function(a,b){var x=left(a.d)>0?0:1,y=left(b.d)>0?0:1;return x-y||(a.d.due||"9").localeCompare(b.d.due||"9")});
  return'<div class="c"><h3>➕ Qarz yozish</h3><div class="r">'+inp("fn","Ismi")+inp("ln","Familyasi")+'</div><div class="r">'+inp("ph","Telefon raqami","tel")+inp("am","Qarz summasi","number")+'</div><div class="r"><input id="du" type="date" value="'+dk(Date.now()+14*DAY)+'">'+inp("nt","Izoh")+'<button class="p" data-a="adddebt">Yozish</button></div><div class="m">Sana — qarz qaytarilishi kerak boʻlgan kun</div></div>'+
  (rem?'<div class="c"><h3>Eslatma matni</h3><textarea id="rt" readonly style="width:100%;height:80px">'+esc(rem)+'</textarea></div>':"")+
  (L.map(function(o){var d=o.d,l=left(d),s=stat(d),pc=Math.min(100,paid(d)/d.a*100);return'<div class="c" style="'+(s==="late"?"border-left:4px solid var(--bad)":s==="today"?"border-left:4px solid var(--warn)":"")+(l<=0?";opacity:.55":"")+'"><div class="row" style="border:0"><span><b>'+esc(d.fn+" "+d.ln)+'</b><br><span class="m">📞 '+esc(d.ph||"—")+'</span></span><span style="text-align:right"><b class="'+(l>0?"bad":"ok")+'">'+(l>0?f(l)+" soʻm":"Toʻlandi ✓")+'</b><br><span class="m">'+(l>0?dueTxt(d):"")+'</span></span></div>'+(d.note?'<div class="m">'+esc(d.note)+'</div>':"")+'<div class="bar"><i style="width:'+pc+'%"></i></div>'+(l>0?'<div class="r">'+inp("py"+o.i,"Toʻlov summasi","number")+'<button class="p" data-a="pay" data-i="'+o.i+'">Toʻlov</button><button class="o" data-a="rem" data-i="'+o.i+'">Eslatma</button><button class="o" data-a="deld" data-i="'+o.i+'">×</button></div>':'<div class="r"><button class="o" data-a="deld" data-i="'+o.i+'">Oʻchirish</button></div>')+'</div>'}).join("")||'<div class="c m">Qarz yoʻq 🎉</div>')},
foyda:function(){
  var a=pl(inP),inv=0,ex=0;S.p.forEach(function(x){inv+=x.q*x.c;ex+=x.q*x.s});
  var bc={};S.sales.forEach(function(s){if(inP(s.t)){var k=s.cat||"Boshqa";bc[k]=(bc[k]||0)+s.q*(s.s-s.c)}});var ck=Object.keys(bc).sort(function(x,y){return bc[y]-bc[x]});var by={};S.sales.forEach(function(s){if(inP(s.t))by[s.n]=(by[s.n]||0)+s.q*(s.s-s.c)});
  var tp=Object.keys(by).sort(function(x,y){return by[y]-by[x]}).slice(0,5);
  return'<div class="r" style="justify-content:center">'+[["bugun","Bugun"],["hafta","7 kun"],["oy","30 kun"],["hammasi","Hammasi"]].map(function(x){return'<button class="'+(per===x[0]?"p":"o")+'" data-a="per" data-v="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div>'+
  '<div class="ban" style="background:'+(a.N>=0?"var(--acc)":"var(--bad)")+'">'+(a.N>=0?"FOYDA ":"ZARAR ")+f(Math.abs(a.N))+' soʻm</div>'+
  '<div class="c"><div class="row"><span>Savdo tushumi</span><b>'+f(a.R)+'</b></div><div class="row"><span>Tovar tannarxi</span><b>− '+f(a.C)+'</b></div><div class="row"><span>Yalpi foyda</span><b class="'+(a.G>=0?"ok":"bad")+'">'+f(a.G)+'</b></div><div class="row"><span>Xarajatlar (ijara, maosh…)</span><b>− '+f(a.E)+'</b></div><div class="row"><span><b>Sof foyda</b></span><b class="'+(a.N>=0?"ok":"bad")+'">'+f(a.N)+'</b></div></div>'+
  '<div class="c"><h3>Ombor qiymati</h3><div class="row"><span>Tannarx boʻyicha</span><b>'+f(inv)+'</b></div><div class="row"><span>Sotilsa tushadigan</span><b>'+f(ex)+'</b></div></div>'+
  (ck.length?'<div class="c"><h3>Toifalar boʻyicha foyda</h3>'+ck.map(function(k){return'<div class="row"><span>'+esc(k)+'</span><b class="ok">+'+f(bc[k])+'</b></div>'}).join("")+'</div>':"")+(tp.length?'<div class="c"><h3>Eng foydali tovarlar</h3>'+tp.map(function(n){return'<div class="row"><span>'+esc(n)+'</span><b class="ok">+'+f(by[n])+'</b></div>'}).join("")+'</div>':"")+
  '<div class="m" style="margin-top:8px">Foyda savdo qilingan paytda hisoblanadi (nasiya ham shunga kiradi).</div>'},
yana:function(){
  return'<div class="c"><h3>💸 Xarajat qoʻshish</h3><div class="r">'+inp("en","Nomi (ijara, maosh, svet…)")+inp("ea","Summa","number")+'<button class="p" data-a="adde">Qoʻshish</button></div>'+(S.exp.slice(-8).reverse().map(function(x,i){var ix=S.exp.length-1-i;return'<div class="row"><span>'+esc(x.n)+' <span class="m">'+dk(x.t)+'</span></span><span><b>'+f(x.a)+'</b> <button class="o" data-a="dele" data-i="'+ix+'">×</button></span></div>'}).join(""))+'</div>'+
  '<div class="c"><h3>💾 Zaxira nusxa</h3><div class="m">Matnni nusxalab xavfsiz joyga saqlang. Tiklash uchun shu yerga qaytarib qoʻyib bosing.</div><textarea id="bk" style="width:100%;height:90px;margin-top:6px">'+esc(JSON.stringify(S))+'</textarea><div class="r"><button class="p" data-a="rest">Tiklash</button><button class="o" data-a="demo">Namuna maʼlumot</button><button class="o" data-a="wipe">'+(wp?"Aniq oʻchirilsinmi? Yana bosing":"Hammasini oʻchirish")+'</button></div></div>'}
};
var A={
per:function(i,v){per=v;R()},
cadd:function(){var p=S.p[+g("sp")],q=+g("sq"),s=+g("ss")||(p&&p.s);if(!p||!(q>0))return toast("Sonini kiriting");
  var inc=0;cart.forEach(function(x){if(x.pid===p.id)inc+=x.q});if(q+inc>p.q)return toast("Omborda faqat "+p.q+" ta bor");
  cart.push({pid:p.id,n:lab(p),q:q,s:s});R()},
cdel:function(i){cart.splice(i,1);R()},
sell:function(){
  if(!cart.length)return toast("Savat boʻsh");
  var nas=form.pay==="nasiya";if(nas&&!form.fn.trim())return toast("Qarzdor ismini kiriting");
  var need={};cart.forEach(function(x){need[x.pid]=(need[x.pid]||0)+x.q});
  for(var id in need){var p=pById(+id);if(!p)return toast("Tovar topilmadi");if(need[id]>p.q)return toast(lab(p)+": omborda "+p.q+" ta bor")}
  var dcp=Math.min(90,Math.max(0,+form.dc||0)),t=tm(form.sd),tot=0,did=nas?Date.now()+"":"",rc="",nt=[];
  cart.forEach(function(x){var p=pById(x.pid),sp=Math.round(x.s*(1-dcp/100));p.q-=x.q;tot+=x.q*sp;nt.push(x.n+" × "+x.q);
    S.sales.push({id:Date.now()+Math.random(),t:t,pid:x.pid,n:x.n,cat:p.cat||"",q:x.q,s:sp,c:p.c,pay:form.pay,nas:nas?1:0,did:did});
    rc+='<div class="row"><span>'+esc(x.n)+' × '+x.q+'</span><b>'+f(x.q*sp)+'</b></div>'});
  if(nas)S.debts.push({id:did,fn:form.fn.trim(),ln:form.ln.trim(),ph:form.ph.trim(),a:tot,due:form.du,note:nt.join(", "),pays:[]});
  lastRc=rc+(dcp?'<div class="row"><span class="m">Chegirma</span><b>−'+dcp+'%</b></div>':"")+'<div class="row"><b>Jami</b><b class="ok">'+f(tot)+' soʻm</b></div>';
  cart=[];form.pay="naqd";form.dc="";form.fn=form.ln=form.ph="";save();toast("Sotildi ✓");R()},
sundo:function(i){var s=S.sales[i];if(!s)return;
  if(s.did){var d=S.debts.filter(function(x){return x.id===s.did})[0];if(d){if(paid(d)>0)return toast("Bu qarzga toʻlov kiritilgan — avval qarzni oʻchiring");d.a-=s.q*s.s;if(d.a<1)S.debts.splice(S.debts.indexOf(d),1)}}
  var p=s.pid?pById(s.pid):S.p.filter(function(x){return lab(x)===s.n})[0];if(p)p.q+=s.q;
  S.sales.splice(i,1);save();toast("Savdo bekor qilindi");R()},
addp:function(){var n=g("pn").trim();if(!n)return toast("Nomini kiriting");
  var szs=g("pz").split(/[,;\/]+/).map(function(x){return x.trim()}).filter(Boolean);if(!szs.length)szs=[""];
  var base={n:n,cat:g("pt"),cl:g("pk").trim(),c:+g("pc")||0,s:+g("ps")||0,q:+g("pq")||0,m:+g("pm")||0};
  szs.forEach(function(z,i){var o=JSON.parse(JSON.stringify(base));o.sz=z;o.id=Date.now()+i;S.p.push(o)});
  save();toast(szs.length+" ta variant qoʻshildi");R()},
delp:function(i){S.p.splice(i,1);save();R()},
buy:function(){var p=S.p[+g("bp")],q=+g("bq"),c=+g("bc");if(!p||!(q>0)||!(c>=0))return toast("Soni va tannarxni kiriting");
  p.c=(p.q*p.c+q*c)/(p.q+q);p.q+=q;S.buys.push({t:tm(g("bd")),n:lab(p),q:q,c:c,sup:g("bs").trim()});save();toast("Yuk qabul qilindi ✓");R()},
bundo:function(i){var b=S.buys[i];if(!b)return;var p=S.p.filter(function(x){return lab(x)===b.n})[0];
  if(p){if(p.q<b.q)return toast("Ombordagi qoldiq yetmaydi (bu yukdan sotilgan)");p.q-=b.q}
  S.buys.splice(i,1);save();toast("Yuk bekor qilindi");R()},
demo:function(){if(S.p.length||S.sales.length)return toast("Namuna faqat boʻsh daftarda yuklanadi");
  var now=Date.now(),id=1;S.p=[];
  function mk(n,cat,cl,c,s,sz,q){sz.forEach(function(z,i){S.p.push({id:id++,n:n,cat:cat,sz:z,cl:cl,c:c,s:s,q:q[i],m:1})})}
  mk("Jinsi shim","Erkaklar","Koʻk",120000,220000,["30","32","34","36"],[4,6,5,2]);
  mk("Klassik koʻylak","Erkaklar","Oq",85000,160000,["M","L","XL"],[5,7,1]);
  mk("Qishki kurtka","Erkaklar","Qora",260000,480000,["L","XL"],[3,2]);
  mk("Gulli koʻylak","Ayollar","Qizil",95000,185000,["S","M","L"],[4,6,3]);
  mk("Palto","Ayollar","Bej",310000,590000,["S","M"],[2,1]);
  mk("Bolalar kombinezon","Bolalar","Kulrang",70000,135000,["98","110","122"],[5,4,3]);
  mk("Krossovka","Poyabzal","Oq",150000,290000,["39","40","41","42"],[3,5,4,2]);
  mk("Kamar","Aksessuar","Qora",30000,70000,["Standart"],[12]);
  S.buys=[{t:now-20*DAY,n:"Jinsi shim · 32 · Koʻk",q:10,c:120000,sup:"Toshkent Optom"},{t:now-12*DAY,n:"Qishki kurtka · L · Qora",q:5,c:260000,sup:"Gulistan Fabrika"},{t:now-5*DAY,n:"Krossovka · 41 · Oq",q:8,c:150000,sup:"Toshkent Optom"}];
  S.sales=[];for(var i=0;i<7;i++)for(var j=0;j<2;j++){var p=S.p[(i*3+j*7)%S.p.length];S.sales.push({id:i*10+j,t:now-i*DAY,pid:p.id,n:lab(p),cat:p.cat,q:1+(i+j)%2,s:p.s,c:p.c,pay:j?"karta":"naqd",nas:0,did:""})}
  S.debts=[{id:"d1",fn:"Dilnoza",ln:"Rustamova",ph:"901112233",a:590000,due:dk(now-6*DAY),note:"Palto · S × 1",pays:[{t:now-4*DAY,a:150000}]},{id:"d2",fn:"Sardor",ln:"Aliyev",ph:"935554466",a:220000,due:dk(now),note:"Jinsi shim · 32 × 1",pays:[]},{id:"d3",fn:"Madina",ln:"Qodirova",ph:"977778899",a:135000,due:dk(now+9*DAY),note:"Bolalar kombinezon · 110 × 1",pays:[]}];
  S.exp=[{t:now-10*DAY,n:"Ijara",a:2000000},{t:now-3*DAY,n:"Reklama",a:300000}];
  save();toast("Namuna yuklandi ✓");R()},
adddebt:function(){var fn=g("fn").trim(),a=+g("am");if(!fn||!(a>0))return toast("Ism va summani kiriting");S.debts.push({id:Date.now()+"",fn:fn,ln:g("ln").trim(),ph:g("ph").trim(),a:a,due:g("du"),note:g("nt").trim(),pays:[]});save();toast("Qarz yozildi");R()},
pay:function(i){var a=+g("py"+i);if(!(a>0))return toast("Summani kiriting");S.debts[i].pays.push({t:Date.now(),a:Math.min(a,left(S.debts[i]))});save();toast("Toʻlov qabul qilindi ✓");R()},
rem:function(i){var d=S.debts[i];rem="Assalomu alaykum, "+d.fn+" "+d.ln+"! Doʻkonimizdan "+f(left(d))+" soʻm qarzingiz bor"+(d.due?", qaytarish muddati: "+d.due:"")+". Iltimos, oʻz vaqtida toʻlab qoʻying. Rahmat!";R();var t=$("rt");if(t){t.scrollIntoView({block:"center"});t.select();var ok=0;try{ok=document.execCommand("copy")}catch(e){}toast(ok?"Eslatma nusxalandi ✓":"Matn tayyor — belgilab nusxa oling")}},
deld:function(i){S.debts.splice(i,1);rem="";save();R()},
adde:function(){var a=+g("ea");if(!g("en").trim()||!(a>0))return toast("Nomi va summani kiriting");S.exp.push({t:Date.now(),n:g("en").trim(),a:a});save();R()},
dele:function(i){S.exp.splice(i,1);save();R()},
rest:function(){try{var o=JSON.parse(g("bk"));if(o&&o.p&&o.sales){S=o;save();toast("Tiklandi ✓");R()}else toast("Matn notoʻgʻri")}catch(e){toast("Matn notoʻgʻri")}},
wipe:function(){if(!wp){wp=1;R();return}S={p:[],sales:[],buys:[],exp:[],debts:[]};wp=0;cf="";save();R()}
};
function R(){$("v").innerHTML=V[tab]();[].forEach.call($("nv").children,function(b){b.classList.toggle("on",b.dataset.t===tab)})}
$("v").onclick=function(e){var b=e.target.closest("[data-a]");if(b){sync();A[b.dataset.a](+b.dataset.i,b.dataset.v)}};
$("v").onchange=function(e){if(e.target.id==="cf"){cf=e.target.value;R();return}if(e.target.id==="pay"){form.pay=e.target.value;$("nb").style.display=form.pay==="nasiya"?"block":"none"}};
$("nv").onclick=function(e){var b=e.target.closest("button");if(b){tab=b.dataset.t;rem="";wp=0;lastRc=null;R();window.scrollTo(0,0)}};
R();
})();

/* ===== QOʻSHIMCHA: Hisobot boʻlimi (yuqoridagi kodga tegilmagan) ===== */
(function(){
var KEY="kiyim-magazin-v1",TK="kiyim-magazin-mavzu";
var nv=document.getElementById("nv"),v=document.getElementById("v"),box=document.getElementById("x-view"),pr=document.getElementById("x-print");
var btn=nv&&nv.querySelector('[data-t="x-hisobot"]');
if(!nv||!v||!box||!pr||!btn)return;
var D=null,MN=["Yan","Fev","Mar","Apr","May","Iyun","Iyul","Avg","Sen","Okt","Noy","Dek"];
function load(){var d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}d=d||{};return{p:d.p||[],sales:d.sales||[],buys:d.buys||[],exp:d.exp||[],debts:d.debts||[]}}
function f(n){return Math.round(n).toLocaleString("ru-RU")}
function p2(n){return("0"+n).slice(-2)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dk(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function lab(p){return p.n+(p.sz?" · "+p.sz:"")+(p.cl?" · "+p.cl:"")}
function theme(m){var r=document.documentElement;if(m==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",m);try{localStorage.setItem(TK,m)}catch(e){}}
try{var t0=localStorage.getItem(TK);if(t0&&t0!=="auto")theme(t0)}catch(e){}
function top(map,n){return Object.keys(map).sort(function(a,b){return map[b]-map[a]}).slice(0,n)}
function render(){
  D=load();var now=Date.now(),td=dk(now),h="";
  var t={n:0,k:0,s:0,q:0,g:0,r:0};
  D.sales.forEach(function(s){if(dk(s.t)===td){var a=s.q*s.s;t.r+=a;t.g+=s.q*(s.s-s.c);t.q+=s.q;t[s.pay==="karta"?"k":(s.pay==="nasiya"||s.nas)?"s":"n"]+=a}});
  h+='<div class="g"><div class="k"><b>'+f(t.r)+'</b><span>bugungi savdo (soʻm)</span></div><div class="k"><b class="ok">'+f(t.g)+'</b><span>bugungi foyda</span></div><div class="k"><b>'+t.q+'</b><span>sotilgan dona</span></div><div class="k"><b>'+f(t.n)+'</b><span>naqd · karta '+f(t.k)+' · nasiya '+f(t.s)+'</span></div></div>';
  var mo={};for(var i=5;i>=0;i--){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);mo[d.getFullYear()+"-"+p2(d.getMonth()+1)]={n:MN[d.getMonth()],r:0,g:0,e:0}}
  D.sales.forEach(function(s){var m=mo[dk(s.t).slice(0,7)];if(m){m.r+=s.q*s.s;m.g+=s.q*(s.s-s.c)}});
  D.exp.forEach(function(x){var m=mo[dk(x.t).slice(0,7)];if(m)m.e+=x.a});
  h+='<div class="c"><h3>📅 Oylik hisobot (6 oy)</h3>'+Object.keys(mo).map(function(k){var m=mo[k],n=m.g-m.e;return'<div class="row"><span><b>'+m.n+'</b> <span class="m">savdo '+f(m.r)+'</span></span><b class="'+(n>=0?"ok":"bad")+'">'+(n>=0?"+":"")+f(n)+'</b></div>'}).join("")+'<div class="m">Sof foyda = yalpi foyda − xarajatlar</div></div>';
  var py={n:0,k:0,s:0},tot=0;
  D.sales.forEach(function(s){if(s.t>=now-30*864e5){var a=s.q*s.s;py[s.pay==="karta"?"k":(s.pay==="nasiya"||s.nas)?"s":"n"]+=a;tot+=a}});
  var pc=function(x){return tot?x/tot*100:0};
  h+='<div class="c"><h3>💳 Toʻlov turlari (30 kun)</h3><div class="x-bar"><i class="x-n" style="width:'+pc(py.n)+'%"></i><i class="x-k" style="width:'+pc(py.k)+'%"></i><i class="x-s" style="width:'+pc(py.s)+'%"></i></div><div class="row"><span>💵 Naqd</span><b>'+f(py.n)+' ('+Math.round(pc(py.n))+'%)</b></div><div class="row"><span>💳 Karta</span><b>'+f(py.k)+' ('+Math.round(pc(py.k))+'%)</b></div><div class="row"><span>📒 Nasiya</span><b>'+f(py.s)+' ('+Math.round(pc(py.s))+'%)</b></div></div>';
  var sz={},cl={};
  D.sales.forEach(function(s){var p=D.p.filter(function(x){return x.id===s.pid})[0],parts=String(s.n).split(" · "),z=p?p.sz:parts[1],c=p?p.cl:parts[2];if(z)sz[z]=(sz[z]||0)+s.q;if(c)cl[c]=(cl[c]||0)+s.q});
  h+='<div class="c"><h3>📏 Eng koʻp sotilgan oʻlcham va rang</h3><div class="m">Oʻlchamlar</div>'+(top(sz,6).map(function(k){return'<span class="x-chip">'+esc(k)+' · '+sz[k]+' ta</span>'}).join("")||'<div class="m">Maʼlumot yoʻq</div>')+'<div class="m" style="margin-top:8px">Ranglar</div>'+(top(cl,6).map(function(k){return'<span class="x-chip">'+esc(k)+' · '+cl[k]+' ta</span>'}).join("")||'<div class="m">Maʼlumot yoʻq</div>')+'</div>';
  var low=D.p.filter(function(p){return p.q<=(p.m||0)}),txt="Buyurtma roʻyxati ("+td+")\n"+low.map(function(p){return"- "+lab(p)+" — "+Math.max(1,(p.m||1)*3-p.q)+" ta"}).join("\n");
  h+='<div class="c"><h3>🛍 Buyurtma roʻyxati</h3>'+(low.length?'<textarea id="x-t" readonly style="height:110px">'+esc(txt)+'</textarea><div class="r"><button class="p" data-x="copy">Nusxa olish</button></div><div class="m">Minimal qoldiqqa yetgan tovarlar. Yetkazib beruvchiga yuboring.</div>':'<div class="m">Hamma tovar yetarli ✓</div>')+'</div>';
  var cats={};D.p.forEach(function(p){if(p.cat)cats[p.cat]=1});
  h+='<div class="c"><h3>🔍 Tezkor qidiruv</h3><input id="x-q" type="search" placeholder="Nomi, oʻlchami, rangi…"><div id="x-r" style="margin-top:6px"><div class="m">Yozishni boshlang</div></div></div>';
  h+='<div class="c"><h3>🏷 Narx yorligʻi chop etish</h3><div class="r"><select id="x-c"><option value="">Barcha toifalar</option>'+Object.keys(cats).map(function(k){return'<option>'+esc(k)+'</option>'}).join("")+'</select><select id="x-m"><option value="1">Har variantga 1 ta</option><option value="q">Qoldiq soniga qarab</option></select></div><div class="r"><button class="p" data-x="tags">Yorliqlarni koʻrish</button></div></div>';
  h+='<div class="c"><h3>📤 Eksport (Excel uchun CSV)</h3><div class="r"><button class="o" data-x="csvs">Savdolar</button><button class="o" data-x="csvp">Tovarlar</button></div><div class="m">Fayl yuklab olinadi va Excel yoki Google Sheets da ochiladi.</div></div>';
  var th="auto";try{th=localStorage.getItem(TK)||"auto"}catch(e){}
  h+='<div class="c"><h3>🎨 Mavzu</h3><div class="r">'+[["auto","Avto"],["light","Yorugʻ"],["dark","Qorongʻi"]].map(function(x){return'<button class="'+(th===x[0]?"p":"o")+'" data-x="th" data-v="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div></div>';
  box.innerHTML=h;
}
function rs(q){
  q=q.trim().toLowerCase();var o=document.getElementById("x-r");if(!o)return;
  if(!q){o.innerHTML='<div class="m">Yozishni boshlang</div>';return}
  var w=q.split(/\s+/),L=D.p.filter(function(p){var s=(lab(p)+" "+(p.cat||"")).toLowerCase();return w.every(function(x){return s.indexOf(x)>-1})}).slice(0,25);
  o.innerHTML=L.map(function(p){return'<div class="row"><span><b>'+esc(lab(p))+'</b><br><span class="m">'+esc(p.cat||"")+' · '+f(p.s)+' soʻm</span></span><b class="'+(p.q<=(p.m||0)?"warn":"")+'">'+p.q+' ta</b></div>'}).join("")||'<div class="m">Topilmadi</div>';
}
function csv(name,rows){
  var s="\ufeff"+rows.map(function(r){return r.map(function(c){c=String(c==null?"":c);return/[",;\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(",")}).join("\n");
  try{var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([s],{type:"text/csv;charset=utf-8"}));a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(e){}
}
function tags(){
  var c=document.getElementById("x-c").value,m=document.getElementById("x-m").value,o="";
  D.p.filter(function(p){return!c||p.cat===c}).forEach(function(p){var n=m==="q"?Math.min(50,Math.max(0,p.q)):1;for(var i=0;i<n;i++)o+='<div class="x-tag"><b>'+esc(p.n)+'</b><em>'+esc(p.sz||"—")+'</em><span>'+esc(p.cl||"")+'</span><strong>'+f(p.s)+' soʻm</strong></div>'});
  pr.innerHTML='<div class="x-bar2"><button class="p" data-x="doprint">🖨 Chop etish</button><button class="o" data-x="back">← Orqaga</button></div>'+(o||'<div class="m" style="color:#000">Yorliq uchun tovar yoʻq</div>');
  document.body.classList.add("x-printing");window.scrollTo(0,0);
}
function show(){
  [].forEach.call(nv.children,function(b){b.classList.toggle("on",b===btn)});
  v.style.display="none";box.hidden=false;render();window.scrollTo(0,0);
}
function hide(){box.hidden=true;v.style.display="";btn.classList.remove("on")}
nv.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b===btn){e.stopPropagation();show()}else hide()},true);
box.addEventListener("input",function(e){if(e.target.id==="x-q")rs(e.target.value)});
box.addEventListener("click",function(e){
  var b=e.target.closest("[data-x]");if(!b)return;var a=b.dataset.x;
  if(a==="copy"){var t=document.getElementById("x-t");t.select();var ok=0;try{ok=document.execCommand("copy")}catch(er){}b.textContent=ok?"Nusxalandi ✓":"Matnni belgilab nusxa oling"}
  else if(a==="tags")tags();
  else if(a==="csvs")csv("savdolar.csv",[["Sana","Tovar","Toifa","Soni","Narxi","Tannarx","Foyda","Toʻlov"]].concat(D.sales.map(function(s){return[dk(s.t),s.n,s.cat||"",s.q,s.s,s.c,s.q*(s.s-s.c),s.pay||(s.nas?"nasiya":"naqd")]})));
  else if(a==="csvp")csv("tovarlar.csv",[["Tovar","Toifa","Oʻlcham","Rang","Tannarx","Sotuv narxi","Qoldiq"]].concat(D.p.map(function(p){return[p.n,p.cat||"",p.sz||"",p.cl||"",p.c,p.s,p.q]})));
  else if(a==="th"){theme(b.dataset.v);render()}
});
pr.addEventListener("click",function(e){var b=e.target.closest("[data-x]");if(!b)return;if(b.dataset.x==="doprint")window.print();else if(b.dataset.x==="back"){document.body.classList.remove("x-printing");pr.innerHTML=""}});
})();
