/* Live product / price / stock data for the Business Dashboard.
   Sources (read on every page open, nothing stored):
   - Price List sheet, tab "Price List": Product | Category | Variation | Base | Extra | Total
   - Inventory sheet, first tab: Product | Category | Blank/Variation | Qty on hand | ...
   Both sheets are anyone-with-link view-only, so these public-but-unlinked
   dashboard pages can read them. If a sheet can't be reached, callers keep
   their saved prices and say so. */
(function(){
var PRICE_ID='1YW_RRBezlQGcFgj5z8t8HScQWXDcbdmHjbBSsfHOKwI';
var INV_ID='1cAjHNv320Cp8HNxHdZZlvK1DM2nUbolk2lAc4bqUKxA';
/* Dashboard/catalog display name -> sheet product name */
var ALIAS={
 '12oz Duo Tumbler - Toddler Handle':'Duo Tumbler - Toddler Handle',
 '20oz Skinny Ombre Tumbler':'20oz Skinny Tumbler - Ombre',
 '20oz Snow Globe Tumbler':'Snow Globe Tumbler',
 '30oz Holographic Grippy Tumbler':'Holographic Grippy Tumbler',
 '12oz Stemless Wine Tumbler':'Stemless Wine Tumbler',
 '30oz Trio Traveler Tumbler':'Trio Traveler Tumbler',
 '40oz Ombre Big Swig & Matching Keychain':'Big Swig Ombre with Matching Keychain',
 '40oz Holographic Traveler Tumbler':'Holographic Traveler Tumbler',
 '32oz Hydro Hound Tumbler':'Hydro Hound Tumbler',
 '15oz Ceramic Coffee Mug':'15oz Ceramic Mug',
 'Glass Mug with Lid':'Glass Mug',
 '8x10 Wood Photo Panel':'Wood Photo Panel',
 'Soap Dispenser':'18oz Soap Dispenser',
 'Adult Polyester Graphic T-Shirt':'Adult Polyester Short Sleeve T-Shirt - White',
 'Adult Cotton Short Sleeve T-Shirt':'Adult 100% Heavy Cotton Short Sleeve T-Shirt',
 'Baby Onesie':'White Baby Onesie'
};
function gviz(id,sheet){
 var url='https://docs.google.com/spreadsheets/d/'+id+'/gviz/tq?tqx=out:json'+(sheet?'&sheet='+encodeURIComponent(sheet):'');
 return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();})
 .then(function(text){
  var json=JSON.parse(text.substring(text.indexOf('{'),text.lastIndexOf('}')+1));
  return json.table.rows.map(function(row){
   return (row.c||[]).map(function(c){return c?(c.f!==undefined&&c.f!==null?c.f:c.v):'';});
  });
 });
}
function num(v){var n=parseFloat(String(v==null?'':v).replace(/[$,]/g,''));return isNaN(n)?null:n;}
var cache=null;
window.DIM_sheetData=function(){
 if(cache)return cache;
 cache=Promise.all([
  gviz(PRICE_ID,'Price List').catch(function(){return null;}),
  gviz(INV_ID,null).catch(function(){return null;})
 ]).then(function(res){
  var priceRows=res[0],invRows=res[1];
  if(!priceRows&&!invRows)throw new Error('sheets unreachable');
  var byProduct={},options=[];
  (priceRows||[]).forEach(function(r){
   var prod=String(r[0]||'').trim(),cat=String(r[1]||'').trim(),variation=String(r[2]||'').trim(),total=num(r[5]);
   if(!prod||prod==='Product'||total===null)return;
   var b=byProduct[prod]=byProduct[prod]||{name:prod,category:cat,lo:total,hi:total,stock:null,options:[]};
   b.lo=Math.min(b.lo,total);b.hi=Math.max(b.hi,total);
   var opt={name:variation?prod+' — '+variation:prod,product:prod,variation:variation,category:cat,price:total};
   b.options.push(opt);options.push(opt);
  });
  (invRows||[]).forEach(function(r){
   var prod=String(r[0]||'').trim(),qty=num(r[3]);
   if(!prod||prod==='Product')return;
   var b=byProduct[prod]=byProduct[prod]||{name:prod,category:String(r[1]||'').trim(),lo:null,hi:null,stock:null,options:[]};
   if(qty!==null)b.stock=(b.stock||0)+qty;
  });
  options.sort(function(a,b){return a.name.localeCompare(b.name);});
  return{byProduct:byProduct,options:options,priceOk:!!priceRows,invOk:!!invRows};
 });
 return cache;
};
window.DIM_sheetProduct=function(data,displayName){
 if(!data||!displayName)return null;
 var name=String(displayName).trim();
 return data.byProduct[ALIAS[name]||name]||null;
};
/* Update DIM_PRODUCTS (Gift Ideas engine) lo/hi from the live Price List. */
window.DIM_liveDimProducts=function(statusEl){
 return window.DIM_sheetData().then(function(data){
  var updated=0;
  if(window.DIM_PRODUCTS)DIM_PRODUCTS.forEach(function(p){
   var b=window.DIM_sheetProduct(data,p.n);
   if(b&&b.lo!==null){p.lo=b.lo;p.hi=b.hi;p.stock=b.stock;updated++;}
  });
  if(statusEl)statusEl.textContent='✓ Live prices from Price List sheet ('+updated+' products'+(data.invOk?', stock from Inventory sheet':'')+')';
  return data;
 }).catch(function(){
  if(statusEl)statusEl.textContent='Using saved prices — live Price List sheet not reachable.';
  return null;
 });
};
/* Fill a <datalist> with live "Product — Variation" options; returns options. */
window.DIM_fillProductDatalist=function(listEl,statusEl){
 return window.DIM_sheetData().then(function(data){
  if(listEl){
   listEl.innerHTML='';
   data.options.forEach(function(o){
    var el=document.createElement('option');
    el.value=o.name;
    var b=data.byProduct[o.product];
    el.label='$'+o.price.toFixed(2)+(b&&b.stock!==null?' · '+b.stock+' on hand':'');
    listEl.appendChild(el);
   });
  }
  if(statusEl)statusEl.textContent='✓ Live products & prices from Price List sheet'+(data.invOk?' · stock from Inventory sheet':'')+' — pick one and the price fills in.';
  return data;
 }).catch(function(){
  if(statusEl)statusEl.textContent='Live Price List sheet not reachable — type the product and price by hand.';
  return null;
 });
};
window.DIM_optionPrice=function(data,name){
 if(!data)return null;
 var hit=null;
 data.options.forEach(function(o){if(o.name===name)hit=o;});
 return hit?hit.price:null;
};
})();
