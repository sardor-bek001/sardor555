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
/* ===== QOʻSHIMCHA 2: Plus boʻlimi (yuqoridagi kodga tegilmagan) ===== */
(function(){
var KEY="kiyim-magazin-v1",PK="kiyim-magazin-pin",GK="kiyim-magazin-maqsad",BK="kiyim-magazin-zaxira",DAY=864e5;
function ls(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function ss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function hp(s){var h=5381;s="kiyim"+s;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return String(h)}
(function(){
  if(!ls(PK))return;
  var o=document.createElement("div");o.id="x-lock";
  o.innerHTML='<div class="x-lk"><div style="font-size:2.2rem">🔒</div><b>Kiyim Magazin</b><input id="x-pi" type="password" inputmode="numeric" maxlength="8" placeholder="Parol"><div id="x-pe" class="m"></div><button class="p" id="x-po">Ochish</button></div>';
  document.body.appendChild(o);
  var pi=document.getElementById("x-pi"),pe=document.getElementById("x-pe");
  function go(){if(hp(pi.value)===ls(PK))o.remove();else{pe.textContent="Parol notoʻgʻri";pi.value=""}}
  document.getElementById("x-po").onclick=go;pi.onkeydown=function(e){if(e.key==="Enter")go()};pi.focus();
})();
var nv=document.getElementById("nv"),v=document.getElementById("v"),box=document.getElementById("x-plus");
var btn=nv&&nv.querySelector('[data-t="x-plus"]');
if(!nv||!v||!box||!btn)return;
var D=null;
function load(){var d=null;try{d=JSON.parse(ls(KEY))}catch(e){}d=d||{};return{p:d.p||[],sales:d.sales||[],buys:d.buys||[],exp:d.exp||[],debts:d.debts||[]}}
function f(n){return Math.round(n).toLocaleString("ru-RU")}
function p2(n){return("0"+n).slice(-2)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dk(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function left(d){return d.a-d.pays.reduce(function(s,x){return s+x.a},0)}
function dueN(d){return Math.round((new Date(d.due+"T00:00:00")-new Date(dk(Date.now())+"T00:00:00"))/DAY)}
function tel(p){var d=String(p||"").replace(/\D/g,"");if(d.length===9)d="998"+d;return d?"+"+d:""}
function num(id){var e=document.getElementById(id);return e?+e.value||0:0}
function badge(){
  var n=load().debts.filter(function(d){return left(d)>0&&d.due&&dueN(d)<=0}).length,b=btn.querySelector(".x-bd");
  if(b)b.remove();if(n){b=document.createElement("span");b.className="x-bd";b.textContent=n;btn.appendChild(b)}
}
function render(){
  D=load();var now=Date.now(),td=dk(now),h="";
  var goal=+ls(GK)||0,today=0;D.sales.forEach(function(s){if(dk(s.t)===td)today+=s.q*s.s});
  var pc=goal?Math.min(100,today/goal*100):0;
  h+='<div class="c"><h3>🎯 Kunlik savdo maqsadi</h3>'+(goal?'<div class="row"><span>Bugun</span><b>'+f(today)+' / '+f(goal)+'</b></div><div class="bar"><i style="width:'+pc+'%"></i></div><div class="m">'+(today>=goal?"Maqsad bajarildi! 🎉":"Yana "+f(goal-today)+" soʻm qoldi ("+Math.round(pc)+"%)")+'</div>':'<div class="m">Maqsad belgilanmagan</div>')+'<div class="r"><input id="y-g" type="number" inputmode="decimal" placeholder="Kunlik maqsad (soʻm)" value="'+(goal||"")+'"><button class="p" data-y="goal">Saqlash</button></div></div>';
  var w0=0,w1=0,g0=0,g1=0;
  D.sales.forEach(function(s){var a=s.q*s.s,g=s.q*(s.s-s.c);if(s.t>=now-7*DAY){w0+=a;g0+=g}else if(s.t>=now-14*DAY){w1+=a;g1+=g}});
  var ch=function(a,b){return b?Math.round((a-b)/b*100):(a?100:0)};
  h+='<div class="c"><h3>📊 Hafta taqqoslash</h3><div class="row"><span>Shu hafta (7 kun)</span><b>'+f(w0)+'</b></div><div class="row"><span>Oʻtgan hafta</span><b>'+f(w1)+'</b></div><div class="row"><span>Savdo</span><b class="'+(w0>=w1?"ok":"bad")+'">'+(w0>=w1?"▲ +":"▼ ")+ch(w0,w1)+'%</b></div><div class="row"><span>Foyda: '+f(g0)+' / '+f(g1)+'</span><b class="'+(g0>=g1?"ok":"bad")+'">'+(g0>=g1?"▲ +":"▼ ")+ch(g0,g1)+'%</b></div></div>';
  var soon=D.debts.filter(function(d){return left(d)>0&&d.due&&d.due<=dk(now+3*DAY)}).sort(function(a,b){return a.due<b.due?-1:1});
  h+='<div class="c"><h3>🔔 Qarz muddati yaqin (3 kun)</h3>'+(soon.map(function(d){var n=dueN(d);return'<div class="row"><span><b>'+esc(d.fn+" "+d.ln)+'</b><br><span class="m">'+esc(d.ph||"")+'</span></span><span style="text-align:right"><b class="bad">'+f(left(d))+'</b><br><span class="m">'+(n<0?'<span class="bad">'+(-n)+' kun oʻtdi</span>':n===0?'<span class="warn">bugun</span>':n+" kundan keyin")+'</span></span></div>'}).join("")||'<div class="m">Yaqin muddatli qarz yoʻq ✓</div>')+'</div>';
  var gp={};D.debts.forEach(function(d){var l=left(d);if(l<=0)return;var k=(d.ph||"").replace(/\D/g,"")||(d.fn+" "+d.ln).toLowerCase();var o=gp[k]||(gp[k]={n:(d.fn+" "+d.ln).trim(),ph:d.ph||"",l:0,late:0});o.l+=l;if(d.due&&d.due<td)o.late=1});
  var gk=Object.keys(gp).sort(function(a,b){return gp[b].l-gp[a].l});
  h+='<div class="c"><h3>👥 Qarzdor mijozlar</h3>'+(gk.map(function(k){var o=gp[k],t=tel(o.ph),msg="Assalomu alaykum, "+o.n+"! Doʻkonimizdan "+f(o.l)+" soʻm qarzingiz bor. Iltimos, toʻlab qoʻying. Rahmat!";return'<div class="row"><span><b>'+esc(o.n)+'</b>'+(o.late?' <span class="bad m">muddati oʻtgan</span>':'')+'<br><span class="m">'+esc(o.ph||"telefon yoʻq")+'</span></span><span style="text-align:right"><b class="bad">'+f(o.l)+'</b><br>'+(t?'<a class="x-a" href="tel:'+t+'">📞</a> <a class="x-a" href="sms:'+t+'?&body='+encodeURIComponent(msg)+'">💬</a>':'')+'</span></div>'}).join("")||'<div class="m">Qarzdor yoʻq 🎉</div>')+'</div>';
  var last={};D.sales.forEach(function(s){if(s.pid!=null&&(!last[s.pid]||s.t>last[s.pid]))last[s.pid]=s.t});
  var dead=D.p.filter(function(p){return p.q>0&&(!last[p.id]||last[p.id]<now-30*DAY)}).sort(function(a,b){return b.q*b.c-a.q*a.c}),dv=0;
  dead.forEach(function(p){dv+=p.q*p.c});
  h+='<div class="c"><h3>🧊 Sotilmayotgan tovarlar (30 kun)</h3><div class="row"><span>Qotib qolgan kapital</span><b class="'+(dv?"warn":"ok")+'">'+f(dv)+' soʻm</b></div>'+(dead.slice(0,8).map(function(p){return'<div class="row"><span>'+esc(p.n+(p.sz?" · "+p.sz:"")+(p.cl?" · "+p.cl:""))+'</span><span class="m">'+p.q+' ta · '+f(p.q*p.c)+'</span></div>'}).join("")||'<div class="m">Hamma tovar aylanmoqda ✓</div>')+'<div class="m">Bularga chegirma qilishni oʻylab koʻring.</div></div>';
  h+='<div class="c"><h3>🧮 Qaytim kalkulyatori</h3><div class="r"><input id="y-b" type="number" inputmode="decimal" placeholder="Jami summa"><input id="y-q" type="number" inputmode="decimal" placeholder="Mijoz bergan"></div><div id="y-o0" class="row" style="margin-top:8px"><span>Qaytim</span><b>0</b></div></div>';
  h+='<div class="c"><h3>💲 Narx kalkulyatori</h3><div class="r"><input id="y-c" type="number" inputmode="decimal" placeholder="Tannarx"><input id="y-m" type="number" inputmode="decimal" placeholder="Marja % (masalan 60)"></div><div id="y-o1" class="row" style="margin-top:8px"><span>Sotuv narxi</span><b>0</b></div><div class="r"><input id="y-p" type="number" inputmode="decimal" placeholder="Hozirgi narx"><input id="y-d" type="number" inputmode="decimal" placeholder="Chegirma %"></div><div id="y-o2" class="row" style="margin-top:8px"><span>Chegirmadan keyin</span><b>0</b></div></div>';
  var bk=+ls(BK),days=bk?Math.floor((now-bk)/DAY):-1;
  h+='<div class="c"><h3>💾 Zaxira nusxa (fayl)</h3><div class="m">'+(bk?"Oxirgi zaxira: "+(days<=0?"bugun":days+" kun oldin"):"Hali zaxira olinmagan")+(days>=7?' — <span class="bad">eskirgan, yangilang</span>':"")+'</div><div class="r"><button class="p" data-y="bk">Yuklab olish (.json)</button></div><div class="m" style="margin-top:8px">Tiklash uchun zaxira faylini tanlang:</div><input id="y-f" type="file" accept=".json,application/json"><div id="y-fm" class="m"></div></div>';
  h+='<div class="c"><h3>🔒 Parol (PIN)</h3><div class="m">Holati: '+(ls(PK)?"yoqilgan ✓":"oʻchiq")+'. Sahifa ochilganda parol soʻraydi.</div><div class="r"><input id="y-np" type="password" inputmode="numeric" maxlength="8" placeholder="Yangi parol (4–8 raqam)"><button class="p" data-y="pinset">Oʻrnatish</button>'+(ls(PK)?'<button class="o" data-y="pinoff">Oʻchirish</button>':"")+'</div><div id="y-pm" class="m">Parol faqat ekranni yashiradi, maʼlumot brauzerda saqlanadi.</div></div>';
  box.innerHTML=h;badge();
}
function c0(){var b=num("y-b"),g=num("y-q"),d=g-b;document.getElementById("y-o0").innerHTML=!g?"<span>Qaytim</span><b>0</b>":d>=0?'<span>Qaytim</span><b class="ok">'+f(d)+" soʻm</b>":'<span>Yetmaydi</span><b class="bad">'+f(-d)+" soʻm</b>"}
function c1(){var p=num("y-c")*(1+num("y-m")/100);document.getElementById("y-o1").innerHTML="<span>Sotuv narxi</span><b>"+f(p)+' <span class="m">(≈ '+f(Math.ceil(p/1000)*1000)+")</span></b>"}
function c2(){var c=num("y-c"),a=num("y-p")*(1-num("y-d")/100),r=a-c;document.getElementById("y-o2").innerHTML="<span>Chegirmadan keyin</span><b>"+f(a)+(c?' <span class="'+(r>=0?"ok":"bad")+'">('+(r>=0?"foyda ":"zarar ")+f(Math.abs(r))+")</span>":"")+"</b>"}
function show(){[].forEach.call(nv.children,function(b){b.classList.toggle("on",b===btn)});v.style.display="none";box.hidden=false;render();window.scrollTo(0,0)}
function hide(){box.hidden=true;v.style.display="";btn.classList.remove("on");badge()}
nv.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b===btn){e.stopPropagation();show()}else hide()},true);
box.addEventListener("input",function(e){var i=e.target.id;if(i==="y-b"||i==="y-q")c0();else if(i==="y-c"){c1();c2()}else if(i==="y-m")c1();else if(i==="y-p"||i==="y-d")c2()});
box.addEventListener("change",function(e){
  if(e.target.id!=="y-f"||!e.target.files[0])return;
  var m=document.getElementById("y-fm"),r=new FileReader();
  r.onload=function(){try{var o=JSON.parse(r.result);if(o&&o.p&&o.sales){ss(KEY,JSON.stringify(o));m.textContent="Tiklandi ✓ Sahifa yangilanmoqda…";setTimeout(function(){location.reload()},600)}else m.textContent="Fayl notoʻgʻri"}catch(er){m.textContent="Fayl notoʻgʻri"}};
  r.readAsText(e.target.files[0]);
});
box.addEventListener("click",function(e){
  var b=e.target.closest("[data-y]");if(!b)return;var a=b.dataset.y;
  if(a==="goal"){ss(GK,String(num("y-g")));render()}
  else if(a==="bk"){try{var l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(load())],{type:"application/json"}));l.download="kiyim-magazin-zaxira-"+dk(Date.now())+".json";document.body.appendChild(l);l.click();l.remove()}catch(er){}ss(BK,String(Date.now()));render()}
  else if(a==="pinset"){var p=document.getElementById("y-np").value;if(!/^\d{4,8}$/.test(p)){document.getElementById("y-pm").textContent="4–8 ta raqam kiriting";return}ss(PK,hp(p));render()}
  else if(a==="pinoff"){try{localStorage.removeItem(PK)}catch(er){}render()}
});
document.addEventListener("click",function(){setTimeout(badge,60)});
badge();
})();
/* ===== QOʻSHIMCHA 4: Kassa va roʻyxatlar (yuqoridagi kodga tegilmagan) ===== */
(function(){
var KEY="kiyim-magazin-v1",KS="kiyim-magazin-kassa",DAY=864e5;
var MN=["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentyabr","Oktyabr","Noyabr","Dekabr"];
var D=null,msel="";
function ls(k){try{return localStorage.getItem(k)||""}catch(e){return""}}
function load(){var d=null;try{d=JSON.parse(ls(KEY))}catch(e){}d=d||{};return{p:d.p||[],sales:d.sales||[],buys:d.buys||[],exp:d.exp||[],debts:d.debts||[]}}
function kl(){var a=[];try{a=JSON.parse(ls(KS))||[]}catch(e){}return a}
function f(n){return Math.round(n).toLocaleString("ru-RU")}
function p2(n){return("0"+n).slice(-2)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dk(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function left(d){return d.a-(d.pays||[]).reduce(function(s,x){return s+x.a},0)}
function num(id){var e=document.getElementById(id);return e&&e.value!==""?+e.value:NaN}
var fab=document.createElement("button");fab.id="z4-fab";fab.type="button";fab.textContent="🧰";fab.setAttribute("aria-label","Kassa va roʻyxatlar");
var ov=document.createElement("div");ov.id="z4-ov";
var pn=document.createElement("div");pn.id="z4-pn";ov.appendChild(pn);
document.body.appendChild(fab);document.body.appendChild(ov);
function exp0(){
  var td=dk(Date.now()),c=0,k=0,n=0,pay=0,ex=0;
  D.sales.forEach(function(s){if(dk(s.t)!==td)return;var a=s.q*s.s;if(s.pay==="karta")k+=a;else if(s.pay==="nasiya"||s.nas)n+=a;else c+=a});
  D.debts.forEach(function(d){(d.pays||[]).forEach(function(p){if(dk(p.t)===td)pay+=p.a})});
  D.exp.forEach(function(x){if(dk(x.t)===td)ex+=x.a});
  return{c:c,k:k,n:n,pay:pay,ex:ex,e:c+pay-ex};
}
function debtTxt(){
  var L=D.debts.filter(function(d){return left(d)>0}).sort(function(a,b){return(a.due||"9").localeCompare(b.due||"9")}),t=0;
  var s="Qarzdorlar roʻyxati ("+dk(Date.now())+")\n"+L.map(function(d,i){t+=left(d);return(i+1)+". "+(d.fn+" "+d.ln).trim()+(d.ph?" — "+d.ph:"")+" — "+f(left(d))+" soʻm"+(d.due?" (muddat: "+d.due+")":"")}).join("\n");
  return L.length?s+"\nJami: "+f(t)+" soʻm":"Qarzdor yoʻq";
}
function xs(){
  var o=document.getElementById("z4-xl");if(!o)return;
  var L=D.exp.filter(function(x){return dk(x.t).slice(0,7)===msel}).sort(function(a,b){return b.t-a.t}),t=0;
  L.forEach(function(x){t+=x.a});
  o.innerHTML='<div class="row"><span><b>Jami</b></span><b>'+f(t)+'</b></div>'+(L.map(function(x){return'<div class="row"><span>'+esc(x.n)+' <span class="m">'+dk(x.t)+'</span></span><b>'+f(x.a)+'</b></div>'}).join("")||'<div class="m">Bu oyda xarajat yoʻq</div>');
}
function df(){
  var e=exp0().e,a=num("z4-c"),o=document.getElementById("z4-df");if(!o)return;
  o.innerHTML=isNaN(a)?'<span>Farq</span><b>—</b>':a===e?'<span>Farq</span><b class="ok">0 ✓</b>':a>e?'<span>Ortiqcha</span><b class="warn">+'+f(a-e)+'</b>':'<span>Kam (yetmayapti)</span><b class="bad">−'+f(e-a)+'</b>';
}
function render(){
  D=load();var now=Date.now(),td=dk(now),x=exp0(),h="",K=kl(),tk=K.filter(function(r){return r.d===td})[0];
  if(!msel)msel=td.slice(0,7);
  h+='<div class="z4-h"><h2>🧰 Qoʻshimcha vositalar</h2><button class="o" data-z="x">✕</button></div>';
  h+='<div class="c"><h3>🧾 Kassani yopish</h3><div class="row"><span>💵 Naqd savdo</span><b>'+f(x.c)+'</b></div><div class="row"><span>📒 Olingan qarz toʻlovlari</span><b>+ '+f(x.pay)+'</b></div><div class="row"><span>💸 Bugungi xarajatlar</span><b>− '+f(x.ex)+'</b></div><div class="row"><span><b>Kassada boʻlishi kerak</b></span><b class="ok">'+f(x.e)+'</b></div><div class="m">Karta: '+f(x.k)+' · Nasiya: '+f(x.n)+' (kassaga kirmaydi)</div><div class="r"><input id="z4-c" type="number" inputmode="decimal" min="0" placeholder="Kassadagi haqiqiy pul" value="'+(tk?tk.a:"")+'"><button class="p" data-z="kassa">Yopish</button></div><div id="z4-df" class="row" style="margin-top:6px"></div><div id="z4-km" class="m">'+(tk?"Bugun yopilgan ✓ (qayta yopsangiz yangilanadi)":"")+'</div>';
  h+=(K.length?K.slice(-7).reverse().map(function(r){return'<div class="row"><span class="m">'+r.d+'</span><span>'+f(r.a)+' <b class="'+(r.a===r.e?"ok":r.a>r.e?"warn":"bad")+'">('+(r.a===r.e?"0":(r.a>r.e?"+":"−")+f(Math.abs(r.a-r.e)))+')</b></span></div>'}).join(""):"")+'</div>';
  var tx=debtTxt();
  h+='<div class="c"><h3>📋 Qarzdorlar roʻyxati</h3><textarea id="z4-t" readonly style="height:120px">'+esc(tx)+'</textarea><div class="r"><button class="p" data-z="copy">Nusxa olish</button><a class="z4-a" target="_blank" rel="noopener" href="https://t.me/share/url?url=%20&text='+encodeURIComponent(tx)+'">✈️ Telegram</a></div></div>';
  var opts="";for(var i=0;i<12;i++){var d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);var k=d.getFullYear()+"-"+p2(d.getMonth()+1);opts+='<option value="'+k+'"'+(k===msel?" selected":"")+'>'+MN[d.getMonth()]+" "+d.getFullYear()+'</option>'}
  h+='<div class="c"><h3>💸 Xarajatlar tarixi</h3><div class="r"><select id="z4-m">'+opts+'</select></div><div id="z4-xl" style="max-height:260px;overflow:auto;margin-top:6px"></div></div>';
  pn.innerHTML=h;df();xs();
}
function open(){render();ov.classList.add("on")}
function close(){ov.classList.remove("on")}
fab.addEventListener("click",open);
ov.addEventListener("click",function(e){if(e.target===ov)close()});
pn.addEventListener("input",function(e){if(e.target.id==="z4-c")df()});
pn.addEventListener("change",function(e){if(e.target.id==="z4-m"){msel=e.target.value;xs()}});
pn.addEventListener("click",function(e){
  var b=e.target.closest("[data-z]");if(!b)return;var a=b.dataset.z;
  if(a==="x")close();
  else if(a==="copy"){var t=document.getElementById("z4-t");t.select();var ok=0;try{ok=document.execCommand("copy")}catch(er){}b.textContent=ok?"Nusxalandi ✓":"Matnni belgilab nusxa oling"}
  else if(a==="kassa"){
    var v=num("z4-c"),m=document.getElementById("z4-km");
    if(isNaN(v)||v<0){m.textContent="Kassadagi pulni kiriting";return}
    var td=dk(Date.now()),K=kl().filter(function(r){return r.d!==td});
    K.push({d:td,e:Math.round(exp0().e),a:Math.round(v)});
    try{localStorage.setItem(KS,JSON.stringify(K.slice(-60)))}catch(er){}
    render();document.getElementById("z4-km").textContent="Kassa yopildi ✓";
  }
});
})();
/* ===== QOʻSHIMCHA 5: Tahlil studiyasi (yuqoridagi kodga tegilmagan) ===== */
(function(){
var KEY="kiyim-magazin-v1",DAY=864e5;
var D=null,tab="cal",inv={},sq="",mt=40,bR=0;
function $(i){return document.getElementById(i)}
function load(){var d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}d=d||{};return{p:d.p||[],sales:d.sales||[],buys:d.buys||[],exp:d.exp||[],debts:d.debts||[]}}
function f(n){return Math.round(n).toLocaleString("ru-RU")}
function p2(n){return("0"+n).slice(-2)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dk(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function lab(p){return p.n+(p.sz?" · "+p.sz:"")+(p.cl?" · "+p.cl:"")}
function base(n){return String(n).split(" · ")[0]}
function short(n){n=Math.round(n);return n>=1e6?(n/1e6).toFixed(1).replace(".0","")+"M":n>=1e3?Math.round(n/1e3)+"k":String(n)}
function num(id){var e=$(id);return e&&e.value!==""?+e.value:NaN}
var fab=document.createElement("button");fab.id="z5-fab";fab.type="button";fab.textContent="📈";fab.setAttribute("aria-label","Tahlil studiyasi");
var ov=document.createElement("div");ov.id="z5-ov";
var pn=document.createElement("div");pn.id="z5-pn";ov.appendChild(pn);
document.body.appendChild(fab);document.body.appendChild(ov);

function vCal(){
  var now=Date.now(),days=[],m={},mx=0,tot=0,cnt=0,best=null,i;
  D.sales.forEach(function(s){var k=dk(s.t);m[k]=(m[k]||0)+s.q*s.s});
  for(i=34;i>=0;i--){var k=dk(now-i*DAY),v=m[k]||0,o={k:k,v:v,w:new Date(now-i*DAY).getDay()};days.push(o);if(v>mx)mx=v;tot+=v;if(v>0)cnt++;if(!best||v>best.v)best=o}
  var pad=(days[0].w+6)%7,h='<h3>📅 Savdo kalendari (35 kun)</h3><div class="z5-cal">'+["Du","Se","Ch","Pa","Ju","Sh","Ya"].map(function(x){return'<div class="z5-hd">'+x+'</div>'}).join("");
  for(i=0;i<pad;i++)h+="<div></div>";
  days.forEach(function(d){var bg=d.v?"color-mix(in srgb,var(--acc) "+Math.round(18+d.v/mx*72)+"%,transparent)":"#8882";h+='<div class="z5-d'+(d.k===dk(now)?" z5-td":"")+'" style="background:'+bg+'" title="'+d.k+': '+f(d.v)+'"><span>'+d.k.slice(8)+'</span><b>'+(d.v?short(d.v):"·")+'</b></div>'});
  h+='</div><div style="margin-top:8px"><div class="row"><span>Jami (35 kun)</span><b>'+f(tot)+'</b></div><div class="row"><span>Savdo boʻlgan kunlar</span><b>'+cnt+' / 35</b></div><div class="row"><span>Oʻrtacha savdo kuni</span><b>'+f(cnt?tot/cnt:0)+'</b></div><div class="row"><span>Eng yaxshi kun</span><b class="ok">'+(best&&best.v?best.k+" · "+f(best.v):"—")+'</b></div></div>';
  return h;
}
function vAbc(){
  var now=Date.now(),pr={},tot=0;
  D.sales.forEach(function(s){if(s.t>=now-90*DAY){var g=s.q*(s.s-s.c),k=base(s.n);pr[k]=(pr[k]||0)+g}});
  var ks=Object.keys(pr).filter(function(k){return pr[k]>0}).sort(function(a,b){return pr[b]-pr[a]});
  ks.forEach(function(k){tot+=pr[k]});
  if(!tot)return'<h3>🏅 ABC tahlil</h3><div class="m">Oxirgi 90 kunda foyda beradigan savdo yoʻq.</div>';
  var cum=0,cls={},na=0;
  ks.forEach(function(k){var before=cum/tot;cum+=pr[k];var c=before<0.8?"A":before<0.95?"B":"C";cls[k]=c;if(c==="A")na++});
  return'<h3>🏅 ABC tahlil (90 kun)</h3><div class="m"><b>'+na+' ta</b> tovar jami foydaning taxminan 80% ini beryapti. Shularni hech qachon tugatib qoʻymang.</div><div style="margin-top:6px">'+ks.slice(0,20).map(function(k){return'<div class="row"><span><span class="z5-ch z5-'+cls[k]+'">'+cls[k]+'</span> '+esc(k)+'</span><b class="ok">+'+f(pr[k])+' <span class="m">('+Math.round(pr[k]/tot*100)+'%)</span></b></div>'}).join("")+'</div>'+(ks.length>20?'<div class="m">…va yana '+(ks.length-20)+' ta tovar</div>':"");
}
function vBe(){
  var now=Date.now(),R=0,G=0,E=0;
  D.sales.forEach(function(s){if(s.t>=now-30*DAY){R+=s.q*s.s;G+=s.q*(s.s-s.c)}});
  D.exp.forEach(function(x){if(x.t>=now-30*DAY)E+=x.a});
  bR=R;var mg=R?G/R*100:0;
  return'<h3>⚖️ Zarar chegarasi (30 kun)</h3><div class="m">Xarajatlarni yopish uchun oyiga qancha savdo kerak?</div><div class="r"><input id="z5-e" type="number" inputmode="decimal" min="0" placeholder="Oylik xarajat" value="'+Math.round(E)+'"><input id="z5-m" type="number" inputmode="decimal" min="0" placeholder="Marja %" value="'+mg.toFixed(1)+'"></div><div id="z5-bo" style="margin-top:8px"></div><div class="m">Oxirgi 30 kundagi haqiqiy savdo: <b>'+f(R)+'</b>. Qiymatlarni oʻzgartirib koʻrishingiz mumkin.</div>';
}
function bk(){
  var o=$("z5-bo");if(!o)return;var e=num("z5-e"),m=num("z5-m");
  if(!(e>=0)||!(m>0)){o.innerHTML='<div class="m">Xarajat va marjani kiriting</div>';return}
  var need=e/(m/100),pc=need?Math.min(100,bR/need*100):100,ok=bR>=need;
  o.innerHTML='<div class="row"><span>Oyiga kerakli savdo</span><b>'+f(need)+'</b></div><div class="row"><span>Kuniga kerak</span><b>'+f(need/30)+'</b></div><div class="bar"><i style="width:'+pc+'%"></i></div><div class="row"><span>'+(ok?"Chegaradan oshdi 🎉":"Yetmayapti")+'</span><b class="'+(ok?"ok":"bad")+'">'+(ok?"+":"−")+f(Math.abs(bR-need))+'</b></div>';
}
function vInv(){
  return'<h3>📦 Sanoq (inventarizatsiya)</h3><div class="m">Javondagi haqiqiy sonni kiriting. Ombor qoldigʻi oʻzgarmaydi, faqat farq koʻrsatiladi.</div><div class="r"><input id="z5-s" type="search" placeholder="Qidirish…" value="'+esc(sq)+'"></div><div id="z5-is" style="margin-top:6px"></div><div class="r"><button class="p" data-z5="copy">Farqlarni nusxalash</button><button class="o" data-z5="reset">Tozalash</button></div><div id="z5-il" style="margin-top:6px"></div>';
}
function fd(i){
  var v=inv[i];if(v===undefined||v==="")return"";var d=+v-D.p[i].q;
  return d===0?'<span class="ok">✓ toʻgʻri</span>':d<0?'<span class="bad">kam '+(-d)+'</span>':'<span class="warn">ortiq +'+d+'</span>';
}
function il(){
  var o=$("z5-il");if(!o)return;var w=sq.toLowerCase().split(/\s+/).filter(Boolean);
  var L=D.p.map(function(p,i){return{p:p,i:i}}).filter(function(r){var s=(lab(r.p)+" "+(r.p.cat||"")).toLowerCase();return w.every(function(x){return s.indexOf(x)>-1})}).slice(0,80);
  o.innerHTML=L.map(function(r){return'<div class="row"><span><b>'+esc(lab(r.p))+'</b><br><span class="m">tizimda: '+r.p.q+' ta</span></span><span style="text-align:right"><input class="z5-in" data-i="'+r.i+'" type="number" inputmode="numeric" min="0" placeholder="sanoq" value="'+(inv[r.i]===undefined?"":esc(inv[r.i]))+'"><div id="z5-f'+r.i+'" class="m">'+fd(r.i)+'</div></span></div>'}).join("")||'<div class="m">Tovar topilmadi</div>';
}
function is(){
  var o=$("z5-is");if(!o)return;var n=0,k=0,u=0,val=0;
  Object.keys(inv).forEach(function(i){var v=inv[i];if(v===""||v==null||!D.p[i])return;n++;var d=+v-D.p[i].q;if(d<0){k-=d;val+=-d*D.p[i].c}else if(d>0)u+=d});
  o.innerHTML='<div class="row"><span>Sanalgan variant</span><b>'+n+' / '+D.p.length+'</b></div><div class="row"><span>Kam (dona)</span><b class="bad">'+k+' ta · '+f(val)+' soʻm</b></div><div class="row"><span>Ortiqcha (dona)</span><b class="warn">'+u+' ta</b></div>';
}
function vMj(){
  return'<h3>🏷 Marja nazorati</h3><div class="m">Maqsaddan past marjali tovarlar va tavsiya etilgan narx</div><div class="r"><input id="z5-t" type="number" inputmode="decimal" min="1" max="94" placeholder="Maqsad marja %" value="'+mt+'"></div><div id="z5-ml" style="margin-top:6px"></div>';
}
function mj(){
  var o=$("z5-ml");if(!o)return;var t=num("z5-t");
  if(!(t>0&&t<95)){o.innerHTML='<div class="m">1–94 oraligʻida kiriting</div>';return}
  mt=t;
  var L=D.p.filter(function(p){return p.s>0&&p.c>0&&(p.s-p.c)/p.s*100<t}).sort(function(a,b){return(a.s-a.c)/a.s-(b.s-b.c)/b.s}).slice(0,30);
  o.innerHTML=L.map(function(p){var mg=Math.round((p.s-p.c)/p.s*100),np=Math.ceil(p.c/(1-t/100)/1000)*1000;return'<div class="row"><span><b>'+esc(lab(p))+'</b><br><span class="m">marja '+mg+'% · hozirgi narx '+f(p.s)+'</span></span><span style="text-align:right"><b class="ok">'+f(np)+'</b><br><span class="m">tavsiya narx</span></span></div>'}).join("")||'<div class="m">Hamma tovar maqsad marjadan yuqori ✓</div>';
}
function body(){
  var b=$("z5-b");if(!b)return;
  b.innerHTML=({cal:vCal,abc:vAbc,be:vBe,inv:vInv,mj:vMj})[tab]();
  if(tab==="be")bk();else if(tab==="inv"){il();is()}else if(tab==="mj")mj();
}
function render(){
  D=load();
  var T=[["cal","📅 Kalendar"],["abc","🏅 ABC"],["be","⚖️ Chegara"],["inv","📦 Sanoq"],["mj","🏷 Marja"]];
  pn.innerHTML='<div class="z5-h"><h2>📈 Tahlil studiyasi</h2><button class="o" data-z5="x">✕</button></div><div class="r">'+T.map(function(x){return'<button class="'+(tab===x[0]?"p":"o")+'" data-z5="tab" data-v="'+x[0]+'">'+x[1]+'</button>'}).join("")+'</div><div class="c" id="z5-b"></div>';
  body();
}
function open(){render();ov.classList.add("on")}
function close(){ov.classList.remove("on")}
fab.addEventListener("click",open);
ov.addEventListener("click",function(e){if(e.target===ov)close()});
pn.addEventListener("input",function(e){
  var t=e.target,id=t.id;
  if(id==="z5-e"||id==="z5-m")bk();
  else if(id==="z5-t")mj();
  else if(id==="z5-s"){sq=t.value;il()}
  else if(t.classList.contains("z5-in")){var i=t.dataset.i;inv[i]=t.value;var o=$("z5-f"+i);if(o)o.innerHTML=fd(i);is()}
});
pn.addEventListener("click",function(e){
  var b=e.target.closest("[data-z5]");if(!b)return;var a=b.dataset.z5;
  if(a==="x")close();
  else if(a==="tab"){tab=b.dataset.v;render()}
  else if(a==="reset"){inv={};sq="";render()}
  else if(a==="copy"){
    var lines=[];Object.keys(inv).forEach(function(i){var v=inv[i],p=D.p[i];if(v===""||!p)return;var d=+v-p.q;if(d)lines.push("- "+lab(p)+": tizimda "+p.q+", sanoqda "+(+v)+" ("+(d>0?"+":"")+d+")")});
    var s="Sanoq farqlari ("+dk(Date.now())+")\n"+(lines.join("\n")||"Farq yoʻq"),ta=document.createElement("textarea"),ok=0;
    ta.value=s;ta.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(ta);ta.select();
    try{ok=document.execCommand("copy")}catch(er){}ta.remove();
    b.textContent=ok?"Nusxalandi ✓":"Nusxalab boʻlmadi";
  }
});
})();