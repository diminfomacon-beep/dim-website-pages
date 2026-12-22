/* Dimmi Helper — repurposed from Beok-AI (Dec 22, 2026).
   Free on-page guide: no paid API, no key, no data leaves the page.
   Answers come from the dashboard knowledge below; edit KB to teach Dimmi more. */
(function(){
"use strict";
var KB=[
{k:"bundle gift set package discount corporate team bulk quote",t:"🎁 Bundle Builder",a:"Use Bundle Builder. Pick a blank/custom product from the dropdown, set quantity, tap + Add item for the next one. Grab & Go ready-made items are not in there on purpose. Discount matches the website Bundle & Save: 6-10 items = 10% off, 11+ items = 15% off, under 6 items no discount, and prices pull live from the Price List sheet. Tap Copy bundle list when you're done.",u:"../bundle/",b:"Open Bundle Builder"},
{k:"pos sell in person register scan scanner checkout paypal card reader cash sale market carport",t:"🧾 POS — sell in person",a:"Use POS. Scan the item's barcode on the master sheet (cover the barcode next to it so the right one scans) and it adds name + price; scan again for quantity +1. Check discount/tax/total, then enter that total in the PayPal app and let the customer tap the card reader — PayPal stays separate. Prices pull live from the Price List sheet.",u:"https://diminfomacon-beep.github.io/pos/",b:"Open POS"},
{k:"barcode barcodes sheet print sheets code codes label",t:"🏷️ Barcode sheets",a:"The master barcode sheets live under Barcodes — print them for the register. Monogram and Full Design barcodes sit side by side, so cover the one you're not scanning. Printed sheets can't update themselves: if prices change, regenerate and reprint.",u:"../resources/pos-barcode-sheets/",b:"Open barcode sheets"},
{k:"price prices change update cost how much sheet price list",t:"💲 Prices",a:"The Price List sheet is the source. Bundle Builder and POS read it live when they open, so a price change on the sheet shows up there automatically. Two exceptions: printed barcode sheets need a reprint, and the website catalog has its own prices — changing the sheet does not change the website.",u:"../catalog/",b:"Open Master Catalog"},
{k:"stock inventory on hand low out reorder quantity left",t:"📦 Stock / inventory",a:"The Inventory sheet is the source of truth — it goes down automatically on PayPal sales. Monogram and Full Design share one pile. Closeout items under 3 on hand come off the catalog. Check stock there before promising a customer an item.",u:"../resources/",b:"Open Resources (sheets)"},
{k:"order orders customer due ship pickup tracker status",t:"📦 Orders",a:"Orders is the one orders list now — the old Finance orders list is retired. Check there for what's due, what's waiting, and what needs to go out.",u:"../orders/",b:"Open Orders"},
{k:"note notes notepad reminder checklist list write down",t:"📝 Notes & Notepad",a:"Notes is for business notes on the dashboard. Notepad is your phone notepad with checklists — cursor on a line, tap ↳ Sub to make a child item, Enter keeps the child level. Heads up: dashboard notes don't sync between devices yet — that's part of the one-login plan.",u:"../notes/",b:"Open Notes"},
{k:"gift ideas idea customer occasion budget recommend what to sell suggest",t:"👀💡 Request Reader + Gift Ideas",a:"Gift Ideas now lives on the same page as the Request Reader, below it. It gives you 3–5 priced concepts with a 'What to say' line. Start from the occasion, budget, and who it's for, then pick the concept that fits — prices come from the catalog, so they're real.",u:"../reader/#gift-ideas",b:"Open Gift Ideas"},
{k:"catalog products master list everything sell items",t:"🛒 Master Catalog",a:"Master Catalog is the full product list behind the store. The customer store itself is dimbrightideas.com — catalog photos there must load from dimbrightideas.com/photos.",u:"../catalog/",b:"Open Master Catalog"},
{k:"store website shop online customer site homepage",t:"🌐 Store",a:"The customer store is dimbrightideas.com (catalog, Grab & Go, cart, Gift Planning, Design Studio, QR Gift Experience). The dashboard is internal only — customers never see it.",u:"https://dimbrightideas.com/",b:"Open Store"},
{k:"hours open close when time schedule business hours today",t:"🕘 Business hours",a:"Tue–Thu 9–3, Fri–Sat 11–3, Sun–Mon closed (EST). Friday's 11 start protects the 10–11 work call. Closed Dec 25 and Jan 1; regular hours Dec 24 and 31.",u:null,b:null},
{k:"social post facebook instagram tiktok youtube pinterest threads caption monday",t:"📣 Social",a:"Social Plan holds the plan — one post a week on Mondays, approved before it goes out. Social Captions holds ready wording. Video goes to 7 platforms, photo posts to 6.",u:"../social-plan/",b:"Open Social Plan"},
{k:"audit site check broken link problem website health",t:"🔍 Site Audit",a:"Site Audit is for checking the store pages. There's also a daily 6 AM check of the live pages that stays silent unless something is wrong.",u:"../audit/",b:"Open Site Audit"},
{k:"price calculator calculate materials labor markup margin profit quote custom",t:"🧮 Price Calculator",a:"Price Calculator (in Finance) works out a price from materials + labor minutes + markup + tax. Use it for a custom one-off; for regular products the Price List sheet rules.",u:"https://diminfomacon-beep.github.io/my-finance-app/#price-calc",b:"Open Price Calc"},
{k:"printing specs press specs temperature time pressure heat sublimation settings mug tumbler shirt",t:"🔥 Printing Specs",a:"Printing Specs (in Finance) holds temp / time / pressure per product style and size. Check there before pressing something you haven't made in a while.",u:"https://diminfomacon-beep.github.io/my-finance-app/#printing-specs",b:"Open Printing Specs"},
{k:"finance money accounting materials raw costs",t:"📊 Finance — Coming Soon",a:"Finance is coming soon. For now it keeps what's unique: Price Calculator, Raw Materials, and Printing Specs. Its old orders, price list, and inventory tabs are retired — Orders, the Price List sheet, and the Inventory sheet replaced them.",u:"https://diminfomacon-beep.github.io/my-finance-app/#finance",b:"Open Finance"},
{k:"payroll employee hire pay stub wages commission pto",t:"👥 Payroll",a:"Payroll is parked until hiring is real. The old build has good bones (paystubs, YTD, commission, PTO) but no login and rough tax math — don't use it as-is for a real employee. It gets rebuilt, or a payroll service handles filings, when the first hire comes.",u:"https://diminfomacon-beep.github.io/my-finance-app/payroll/",b:"Open Payroll (parked)"},
{k:"blueprint business plan plan roadmap goals divisions strategy",t:"🧭 Blueprint",a:"Blueprint is the editable business plan. It's being revised — adding Books/Reader/Dimmivu Kids, POS, the Dimmi chatbot, current hours, and the Jan 6, 2027 book launch. Edits currently save on this device only.",u:"https://diminfomacon-beep.github.io/my-finance-app/blueprint/index",b:"Open Blueprint"},
{k:"book books reader storybook brightwood publish ingram launch",t:"📖 Books & Storybook Reader",a:"The Storybook Reader lives at dimbrightideas.com/storybook-reader — Book 1s free, kids books $2.99, series $10.99, subscription $3.99/mo. Brightwood print launch is Jan 6, 2027; distribution stays off until the physical set is checked in hand.",u:"https://dimbrightideas.com/storybook-reader/",b:"Open Storybook Reader"},
{k:"template templates email request wording message reply customer",t:"✉️ Templates",a:"Email Templates and Request Templates hold ready wording so you don't have to write from scratch. Customer-facing wording uses we/us, never your name.",u:"../email-templates/",b:"Open Email Templates"},
{k:"checklist qr workflow workflow steps process how to procedure",t:"✅ Checklist & QR Workflow",a:"Checklist is for repeatable steps; QR Workflow maps how a QR Gift Experience order flows from start to finish. If a process keeps tripping you up, it belongs in one of these.",u:"../checklist/",b:"Open Checklist"},
{k:"resources sheets links drive files documents",t:"📚 Resources",a:"Resources links the Google Sheets (inventory, price list) and the POS barcode sheets. Sheets are the source of truth for stock and prices.",u:"../resources/",b:"Open Resources"},
{k:"request reader form submission design studio customer request",t:"👀💡 Request Reader + Gift Ideas",a:"Request Reader (top of the page, with the Firestore link) shows form/design submissions in plain readable form; Gift Ideas is on the same page below it. If submissions ever error, check the EmailJS Gmail reconnect first.",u:"../reader/",b:"Open Request Reader + Gift Ideas"},
{k:"login sign in google sync phone computer devices password account",t:"🔐 One-login plan",a:"Right now tools have separate logins and dashboard notes don't sync. The plan: one Google sign-in on the dashboard so everything syncs phone ↔ computer, data copied over with count-checks, old copies kept as backup until you say delete.",u:null,b:null},
{k:"bill bills personal mortgage affirm klarna",t:"🧾 Bill App",a:"The Bill App is personal, so it was taken off the Business Dashboard on purpose — a business partner shouldn't see personal bills. It still lives on its own; it's just not linked here.",u:null,b:null},
{k:"icon home screen install app phone shortcut add",t:"📱 Home-screen icon",a:"Open this dashboard in Chrome → ⋮ → Add to Home screen. Dimmi at his desk becomes the icon. If an old icon is still there, delete it first — installed icons don't update in place.",u:null,b:null},
{k:"qr gift experience vault letter code scan gift",t:"🎁 QR Gift Experience",a:"QR Gift Experience: Essential $25–$55, Signature $75–$85, Vault $95–$299, 20% off with a physical gift, renewals $12/yr manual. It lives on the customer store.",u:"https://dimbrightideas.com/",b:"Open Store"},
{k:"gift planning planner corporate deposit consultation",t:"🎁 Gift Planning",a:"Gift Planning is $20 individual (applied to purchase) / $50 corporate deposit. For building the actual bundle price, use Bundle Builder here on the dashboard.",u:"../bundle/",b:"Open Bundle Builder"},
{k:"chatbot dimmi chat website helper elfsight customer questions",t:"💬 Dimmi on the website",a:"Customers meet Dimmi as the Elfsight chat bubble on the store. Free plan is 200 views / 50 messages a month, so don't burn it on test messages — usage gets checked in the dashboard at month end.",u:null,b:null},
{k:"help what can you do who are you dimmi beok",t:"💡 I'm Dimmi, your dashboard helper",a:"Ask me things like 'make a bundle', 'sell in person', 'change a price', 'what are our hours', or 'where are orders'. I'll answer and point you to the right tool. I run right on this page — no paid AI, nothing you type leaves the dashboard.",u:null,b:null}
];
var STOP={the:1,a:1,an:1,to:1,do:1,i:1,how:1,what:1,where:1,can:1,me:1,my:1,is:1,of:1,for:1,on:1,in:1,and:1,or:1,please:1};
function score(q,e){
  var words=q.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(function(w){return w&&!STOP[w]});
  var keys=e.k.split(" "),s=0;
  words.forEach(function(w){
    keys.forEach(function(k){
      if(k===w)s+=3;
      else if(w.length>3&&k.indexOf(w)===0)s+=2;
      else if(k.length>3&&w.indexOf(k)===0)s+=2;
    });
    if(e.t.toLowerCase().indexOf(w)>-1)s+=2;
  });
  return s;
}
function answer(q){
  var ranked=KB.map(function(e){return{e:e,s:score(q,e)}}).filter(function(r){return r.s>0}).sort(function(x,y){return y.s-x.s});
  return ranked.slice(0,1); /* internal helper: answer only what was asked, no extra tips */
}
/* ---- UI ---- */
var css=document.createElement("style");
css.textContent=
"#dimmiBtn{position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;align-items:center;gap:9px;background:linear-gradient(135deg,#063b4d,#b45309);color:#fff;border:2px solid #ffd84d;border-radius:999px;padding:8px 16px 8px 8px;font:700 16px system-ui,Arial;box-shadow:0 8px 24px rgba(0,0,0,.45);cursor:pointer}"+
"#dimmiBtn .dimmiAvatar{width:44px;height:44px;flex:0 0 44px;border-radius:50%;overflow:hidden;display:block}"+
"#dimmiBtn .dimmiAvatar img{width:100%;height:100%;display:block;object-fit:cover;transform:scale(1.45);transform-origin:50% 42%}"+
"#dimmiPanel{position:fixed;right:12px;bottom:12px;z-index:9999;width:min(420px,calc(100vw - 24px));max-height:min(78vh,640px);display:none;flex-direction:column;background:#0b1738;color:#fff;border:2px solid #24506b;border-radius:20px;box-shadow:0 16px 44px rgba(0,0,0,.55);overflow:hidden;font-family:system-ui,Arial}"+
"#dimmiPanel.open{display:flex}"+
".dimmiHead{display:flex;align-items:center;gap:11px;padding:12px 14px;background:linear-gradient(135deg,#07122e,#063b4d 60%,#b45309)}"+
".dimmiHead .dimmiAvatar{width:48px;height:48px;flex:0 0 48px;border-radius:50%;overflow:hidden;display:block}"+
".dimmiHead .dimmiAvatar img{width:100%;height:100%;display:block;object-fit:cover;transform:scale(1.45);transform-origin:50% 42%}"+
".dimmiHead b{font-size:19px;display:block}.dimmiHead small{opacity:.9}"+
".dimmiX{margin-left:auto;background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:10px;width:38px;height:38px;font-size:19px;cursor:pointer}"+
"#dimmiLog{padding:13px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;font-size:16px;line-height:1.45}"+
".dimmiMsg{border-radius:15px;padding:11px 13px;max-width:92%}"+
".dimmiMe{align-self:flex-end;background:#164e63}"+
".dimmiHim{align-self:flex-start;background:#16255c;border:1px solid #24506b}"+
".dimmiHim b{color:#ffd84d}"+
".dimmiGo{display:inline-block;margin-top:9px;background:#f59e0b;color:#1a1200;font-weight:800;text-decoration:none;border-radius:999px;padding:9px 15px}"+
".dimmiShow{display:inline-block;margin:9px 0 0 8px;background:transparent;color:#7dd3fc;border:1px solid #24506b;font-weight:700;border-radius:999px;padding:8px 13px;cursor:pointer}"+
".dimmiChips{display:flex;flex-wrap:wrap;gap:7px;padding:0 13px 10px}"+
".dimmiChip{background:#101c42;color:#fff;border:1px solid #24506b;border-radius:999px;padding:8px 12px;font-size:14px;cursor:pointer}"+
".dimmiBar{display:flex;gap:8px;padding:11px;border-top:1px solid #24506b;background:#08122e}"+
"#dimmiInput{flex:1;margin:0;padding:13px;border-radius:12px;border:1px solid #24506b;background:#fff;color:#111;-webkit-text-fill-color:#111;caret-color:#111;font-size:16px;width:auto}"+
"#dimmiAsk{background:#f59e0b;color:#1a1200;border:0;border-radius:12px;padding:0 18px;font-weight:800;font-size:16px;cursor:pointer}"+
"#dimmiMic{background:#164e63;color:#fff;border:0;border-radius:12px;padding:0 13px;font-size:18px;cursor:pointer}"+
".tile.dimmiGlow{outline:4px solid #ffd84d;outline-offset:3px}";
document.head.appendChild(css);

var avatar=(document.querySelector("header img")||{}).src||"";
var btn=document.createElement("button");btn.id="dimmiBtn";btn.type="button";
btn.setAttribute("aria-label","Ask Dimmi, dashboard helper");
btn.innerHTML=(avatar?'<span class="dimmiAvatar"><img alt=""></span>':"💡")+"<span>Ask Dimmi</span>";
if(avatar)btn.querySelector("img").src=avatar;

var panel=document.createElement("section");panel.id="dimmiPanel";
panel.setAttribute("aria-label","Dimmi dashboard helper");
panel.innerHTML=
'<div class="dimmiHead">'+(avatar?'<span class="dimmiAvatar"><img alt="Dimmi"></span>':"")+
'<div><b>Dimmi Helper</b><small>Ask me — I\'ll point you to the right tool</small></div>'+
'<button class="dimmiX" type="button" aria-label="Close">✕</button></div>'+
'<div id="dimmiLog"></div><div class="dimmiChips"></div>'+
'<div class="dimmiBar"><input id="dimmiInput" placeholder="Ask Dimmi…" autocomplete="off">'+
'<button id="dimmiMic" type="button" aria-label="Speak your question" hidden>🎤</button>'+
'<button id="dimmiAsk" type="button">Ask</button></div>';
if(avatar)panel.querySelector(".dimmiHead img").src=avatar;
document.body.appendChild(btn);document.body.appendChild(panel);

var log=panel.querySelector("#dimmiLog"),input=panel.querySelector("#dimmiInput");
function add(cls,html){var d=document.createElement("div");d.className="dimmiMsg "+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function reply(q){
  var hits=answer(q);
  if(!hits.length||hits[0].s<3){
    add("dimmiHim","<b>💡 Hmm, that one's not in my dashboard notes yet.</b><br>Try asking about a tool — bundle, POS, prices, stock, orders, social, hours — or use the 🔎 Find a tool search at the top of the dashboard.");
    return;
  }
  hits.forEach(function(r,i){
    var e=r.e,html="<b>"+esc(e.t)+"</b><br>"+esc(e.a);
    if(e.u)html+='<br><a class="dimmiGo" href="'+e.u+'">'+esc(e.b||"Open")+" →</a>"+
      '<button class="dimmiShow" type="button" data-u="'+e.u+'">Show me the tile</button>';
    add("dimmiHim",html);
  });
  log.querySelectorAll(".dimmiShow").forEach(function(b){
    b.onclick=function(){
      panel.classList.remove("open");
      var tiles=document.querySelectorAll(".tile"),found=null;
      tiles.forEach(function(t){if(t.getAttribute("href")===b.dataset.u)found=t});
      if(found){found.scrollIntoView({behavior:"smooth",block:"center"});
        found.classList.add("dimmiGlow");
        setTimeout(function(){found.classList.remove("dimmiGlow")},2600);}
    };
  });
}
function ask(q){
  q=(q||input.value).trim();if(!q)return;
  add("dimmiMe",esc(q));input.value="";reply(q);
}
var greeted=false;
btn.onclick=function(){
  panel.classList.toggle("open");
  if(panel.classList.contains("open")){
    if(!greeted){greeted=true;
      add("dimmiHim","<b>💡 Hi, I'm Dimmi!</b><br>Ask me what you're trying to do and I'll answer or point you to the right dashboard tool. Tap a starter below, type, or use the mic.");}
    input.focus();
  }
};
panel.querySelector(".dimmiX").onclick=function(){panel.classList.remove("open")};
panel.querySelector("#dimmiAsk").onclick=function(){ask()};
input.addEventListener("keydown",function(ev){if(ev.key==="Enter")ask()});
["Make a bundle","Sell in person","Change a price","Check stock","What are our hours?","Where are orders?","Post on social"].forEach(function(c){
  var b=document.createElement("button");b.className="dimmiChip";b.type="button";b.textContent=c;
  b.onclick=function(){ask(c)};panel.querySelector(".dimmiChips").appendChild(b);
});
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){
  var mic=panel.querySelector("#dimmiMic");mic.hidden=false;
  mic.onclick=function(){
    var r=new SR();r.lang="en-US";mic.textContent="🔴";
    r.onresult=function(ev){input.value=ev.results[0][0].transcript;ask()};
    r.onend=function(){mic.textContent="🎤"};
    r.onerror=function(){mic.textContent="🎤"};
    r.start();
  };
}
})();
