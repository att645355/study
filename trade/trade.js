/* trade.js — قسم التداول: شارت بأسعار حقيقية + محاكاة بفلوس وهمية */
(function(){
"use strict";

/* ---------------- coins ---------------- */
var SYMS=[
  {s:"BTCUSDT", ar:"بيتكوين",   cb:"BTC-USD", bs:"btcusd"},
  {s:"ETHUSDT", ar:"إيثريوم",   cb:"ETH-USD", bs:"ethusd"},
  {s:"SOLUSDT", ar:"سولانا",    cb:"SOL-USD", bs:"solusd"},
  {s:"BNBUSDT", ar:"بينانس",    cb:"BNB-USD", bs:"bnbusd"},
  {s:"XRPUSDT", ar:"ريبل",      cb:"XRP-USD", bs:"xrpusd"},
  {s:"DOGEUSDT",ar:"دوجكوين",   cb:"DOGE-USD",bs:"dogeusd"},
  {s:"ADAUSDT", ar:"كاردانو",   cb:"ADA-USD", bs:"adausd"},
  {s:"LINKUSDT",ar:"تشين لينك", cb:"LINK-USD",bs:"linkusd"},
  {s:"AVAXUSDT",ar:"أفالانش",   cb:"AVAX-USD",bs:"avaxusd"},
  {s:"TONUSDT", ar:"تون",       cb:"TON-USD", bs:"tonusd"},
  {s:"TRXUSDT", ar:"ترون",      cb:"TRX-USD", bs:"trxusd"},
  {s:"LTCUSDT", ar:"لايتكوين",  cb:"LTC-USD", bs:"ltcusd"},
  {s:"DOTUSDT", ar:"بولكادوت",  cb:"DOT-USD", bs:"dotusd"},
  {s:"NEARUSDT",ar:"نير",       cb:"NEAR-USD",bs:"nearusd"},
  {s:"SUIUSDT", ar:"سوي",       cb:"SUI-USD", bs:"suiusd"},
  {s:"APTUSDT", ar:"أبتوس",     cb:"APT-USD", bs:"aptusd"},
  {s:"ARBUSDT", ar:"أربيتروم",  cb:"ARB-USD", bs:"arbusd"},
  {s:"OPUSDT",  ar:"أوبتيميزم", cb:"OP-USD",  bs:"opusd"},
  {s:"PEPEUSDT",ar:"بيبي",      cb:"PEPE-USD",bs:"pepeusd"},
  {s:"SHIBUSDT",ar:"شيبا",      cb:"SHIB-USD",bs:"shibusd"}
];
var TF={"1m":{b:"1m",cb:60,bs:60},"5m":{b:"5m",cb:300,bs:300},"15m":{b:"15m",cb:900,bs:900},"1h":{b:"1h",cb:3600,bs:3600},"1d":{b:"1d",cb:86400,bs:86400}};

var BN=["https://data-api.binance.vision","https://api.binance.com"];

/* ---------------- state ---------------- */
var ST={cash:10000, pos:{}, trades:[], watch:["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT"]};
var KEY="paper.v1";
function load(){
  try{var j=JSON.parse(localStorage.getItem(KEY)||"null");
    if(j&&typeof j==="object"){
      ST.cash=+j.cash||10000; ST.pos=j.pos||{}; ST.trades=Array.isArray(j.trades)?j.trades:[];
      if(Array.isArray(j.watch)&&j.watch.length) ST.watch=j.watch;
    }}catch(e){}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}}

var sym="BTCUSDT", tf="1h", ctype="candles";
var bars=[], price=0, stat={chg:0,high:0,low:0,vol:0}, srcK="", srcT="", busy=false;

/* ---------------- helpers ---------------- */
var $=function(id){return document.getElementById(id)};
var nf=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
var nf0=new Intl.NumberFormat("en-US",{maximumFractionDigits:0});
function px(v){
  v=+v;
  if(!isFinite(v))return "—";
  var d=v>=1000?2:(v>=1?2:(v>=0.01?4:8));
  return v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
}
function shortPx(v){v=+v;if(!isFinite(v))return "—";if(Math.abs(v)>=1e9)return (v/1e9).toFixed(2)+"B";if(Math.abs(v)>=1e6)return (v/1e6).toFixed(2)+"M";if(Math.abs(v)>=1e3)return (v/1e3).toFixed(1)+"K";return v.toFixed(2)}
function rangeTxt(lo,hi){
  if(lo>=1e6&&hi>=1e6)return (lo/1e6).toFixed(2)+"–"+(hi/1e6).toFixed(2)+"M";
  if(lo>=1000&&hi>=1000)return (lo/1000).toFixed(1)+"–"+(hi/1000).toFixed(1)+"K";
  return shortPx(lo)+"–"+shortPx(hi);
}
function vol(v){v=+v||0;if(v>=1e9)return (v/1e9).toFixed(2)+"B";if(v>=1e6)return (v/1e6).toFixed(2)+"M";if(v>=1e3)return (v/1e3).toFixed(1)+"K";return v.toFixed(0)}
function money(v){return (v<0?"-":"")+"$"+Math.abs(+v).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function coin(s){for(var i=0;i<SYMS.length;i++)if(SYMS[i].s===s)return SYMS[i];return {s:s,ar:s.replace(/USDT$/,""),cb:s.replace(/USDT$/,"-USD"),bs:s.replace(/USDT$/,"usd").toLowerCase()}}

/* ---------------- data ---------------- */
function getJSON(url,ms){
  var ctl=typeof AbortController!=="undefined"?new AbortController():null;
  var to=setTimeout(function(){if(ctl)ctl.abort()},ms||12000);
  return fetch(url,{cache:"no-store",signal:ctl?ctl.signal:undefined}).then(function(r){
    clearTimeout(to);
    if(!r.ok)throw new Error("HTTP "+r.status);
    return r.json();
  },function(e){clearTimeout(to);throw e});
}
function klinesBinance(s,t,n){
  var list=BN.slice(), out=Promise.reject(new Error("no host"));
  list.forEach(function(base){
    out=out.catch(function(){
      return getJSON(base+"/api/v3/klines?symbol="+s+"&interval="+TF[t].b+"&limit="+n).then(function(j){
        if(!Array.isArray(j)||!j.length)throw new Error("empty");
        srcK="Binance";
        return j.map(function(k){return {time:Math.floor(k[0]/1000),open:+k[1],high:+k[2],low:+k[3],close:+k[4],volume:+k[5]}});
      });
    });
  });
  return out;
}
function klinesCoinbase(s,t,n){
  var c=coin(s);
  return getJSON("https://api.exchange.coinbase.com/products/"+c.cb+"/candles?granularity="+TF[t].cb).then(function(j){
    if(!Array.isArray(j)||!j.length)throw new Error("empty");
    srcK="Coinbase";
    return j.slice(0,n).map(function(k){return {time:k[0],open:+k[3],high:+k[2],low:+k[1],close:+k[4],volume:+k[5]}}).sort(function(a,b){return a.time-b.time});
  });
}
function klinesBitstamp(s,t,n){
  var c=coin(s);
  return getJSON("https://www.bitstamp.net/api/v2/ohlc/"+c.bs+"/?step="+TF[t].bs+"&limit="+n).then(function(j){
    var o=(j&&j.data&&j.data.ohlc)||[];
    if(!o.length)throw new Error("empty");
    srcK="Bitstamp";
    return o.map(function(k){return {time:+k.timestamp,open:+k.open,high:+k.high,low:+k.low,close:+k.close,volume:+k.volume}});
  });
}
function loadKlines(){
  var n=300;
  return klinesBinance(sym,tf,n).catch(function(){return klinesCoinbase(sym,tf,n)}).catch(function(){return klinesBitstamp(sym,tf,n)});
}
function loadTicker(){
  var c=coin(sym);
  function fromBars(){
    if(!bars.length)return;
    var first=bars[0].open, last=bars[bars.length-1].close;
    price=last;
    stat.chg=first?((last-first)/first*100):0;
    var hi=-Infinity,lo=Infinity,vol24=0;
    bars.forEach(function(b){if(b.high>hi)hi=b.high;if(b.low<lo)lo=b.low;vol24+=b.volume});
    stat.high=hi; stat.low=lo; stat.vol=vol24;
  }
  var p=Promise.reject(new Error("x"));
  BN.forEach(function(base){
    p=p.catch(function(){
      return getJSON(base+"/api/v3/ticker/24hr?symbol="+sym).then(function(j){
        if(!j||j.lastPrice===undefined)throw new Error("bad");
        price=+j.lastPrice; stat.chg=+j.priceChangePercent; stat.high=+j.highPrice; stat.low=+j.lowPrice; stat.vol=+j.volume; srcT="Binance";
      });
    });
  });
  return p.catch(function(){
    return getJSON("https://api.exchange.coinbase.com/products/"+c.cb+"/ticker").then(function(j){
      price=+j.price; srcT="Coinbase";
      var l=+j.low_24h,h=+j.high_24h,o=+j.open;
      stat.high=h||stat.high; stat.low=l||stat.low;
      stat.chg=o?((price-o)/o*100):stat.chg;
    });
  }).catch(fromBars);
}

/* ---------------- charts ---------------- */
var LW=window.LightweightCharts;
var chart,rsiChart,candleSeries,lineSeries,maSeries,rsiSeries,sync=false,painting=false;
function css(v){return getComputedStyle(document.body).getPropertyValue(v).trim()}
function buildCharts(){
  var opt={
    layout:{background:{color:"#12150f"},textColor:"#93a084",fontSize:11,attributionLogo:false},
    autoSize:true,
    grid:{vertLines:{color:"#1b1f16"},horzLines:{color:"#1b1f16"}},
    rightPriceScale:{borderColor:"#232a1c",scaleMargins:{top:.12,bottom:.12}},
    timeScale:{borderColor:"#232a1c",timeVisible:true,secondsVisible:false,rightOffset:4},
    crosshair:{mode:0,vertLine:{color:"#3d4a2f",labelBackgroundColor:"#2a3320"},horzLine:{color:"#3d4a2f",labelBackgroundColor:"#2a3320"}},
    handleScroll:true,handleScale:true
  };
  chart=LW.createChart($("chart"),opt);
  candleSeries=chart.addCandlestickSeries({upColor:"#b6e23a",downColor:"#f0616d",borderUpColor:"#b6e23a",borderDownColor:"#f0616d",wickUpColor:"#b6e23a",wickDownColor:"#f0616d"});
  lineSeries=chart.addAreaSeries({lineColor:"#b6e23a",topColor:"rgba(182,226,58,.28)",bottomColor:"rgba(182,226,58,0)",lineWidth:2,visible:false,priceLineVisible:true,lastValueVisible:true});
  maSeries=chart.addLineSeries({color:"#7cc4ff",lineWidth:1.5,priceLineVisible:false,lastValueVisible:false,crosshairMarkerVisible:false});

  var ropt=Object.assign({},opt,{rightPriceScale:{borderColor:"#232a1c",scaleMargins:{top:.15,bottom:.1}},timeScale:{borderColor:"#232a1c",timeVisible:true,secondsVisible:false,rightOffset:4,visible:false},crosshair:{mode:0,vertLine:{visible:false,labelVisible:false},horzLine:{color:"#3d4a2f",labelBackgroundColor:"#2a3320"}}});
  rsiChart=LW.createChart($("rsi"),ropt);
  rsiSeries=rsiChart.addLineSeries({color:"#c79bff",lineWidth:1.5,priceLineVisible:false,lastValueVisible:true,priceFormat:{type:"price",precision:1,minMove:0.1}});
  rsiSeries.createPriceLine({price:70,color:"#4a3a55",lineWidth:1,lineStyle:2,axisLabelVisible:false});
  rsiSeries.createPriceLine({price:30,color:"#4a3a55",lineWidth:1,lineStyle:2,axisLabelVisible:false});

  chart.timeScale().subscribeVisibleLogicalRangeChange(function(r){
    if(sync||painting||!r)return;sync=true;try{rsiChart.timeScale().setVisibleLogicalRange(r)}catch(e){}sync=false;
  });
  rsiChart.timeScale().subscribeVisibleLogicalRangeChange(function(r){
    if(sync||painting||!r)return;sync=true;try{chart.timeScale().setVisibleLogicalRange(r)}catch(e){}sync=false;
  });
  chart.subscribeCrosshairMove(function(p){
    var lg=$("legend");
    if(!p||!p.time||!p.seriesData){lg.innerHTML="";return}
    var d=p.seriesData.get(candleSeries);
    if(!d||d.open===undefined)return;
    var ma=MA_MAP[p.time];
    lg.innerHTML='<span>O <b>'+px(d.open)+'</b></span><span>H <b>'+px(d.high)+'</b></span><span>L <b>'+px(d.low)+'</b></span><span>C <b>'+px(d.close)+'</b></span>'+(ma?'<span>MA20 <b>'+px(ma)+'</b></span>':'');
  });

}
var MA_MAP={};
function maSeriesData(){
  var out=[],sum=0;MA_MAP={};
  for(var i=0;i<bars.length;i++){
    sum+=bars[i].close;
    if(i>=20)sum-=bars[i-20].close;
    if(i>=19){var v=sum/20;out.push({time:bars[i].time,value:v});MA_MAP[bars[i].time]=v}
  }
  return out;
}
function rsiData(len){
  len=len||14;
  var out=[],g=0,l=0;
  for(var i=1;i<bars.length;i++){
    var ch=bars[i].close-bars[i-1].close, up=ch>0?ch:0, dn=ch<0?-ch:0;
    if(i<=len){g+=up;l+=dn;if(i===len){g/=len;l/=len;out.push({time:bars[i].time,value:l===0?100:100-100/(1+g/l)})}continue}
    g=(g*(len-1)+up)/len; l=(l*(len-1)+dn)/len;
    out.push({time:bars[i].time,value:l===0?100:100-100/(1+g/l)});
  }
  return out;
}
var PAINTED=null;
function paint(){
  if(!bars.length)return;
  painting=true;
  PAINTED={t:bars[bars.length-1].time,c:bars[bars.length-1].close};
  candleSeries.setData(bars.map(function(b){return {time:b.time,open:b.open,high:b.high,low:b.low,close:b.close}}));
  lineSeries.setData(bars.map(function(b){return {time:b.time,value:b.close}}));
  maSeries.setData(maSeriesData());
  var rd=rsiData(14);
  rsiSeries.setData(rd);
  if(rd.length)$("rsiVal").textContent=rd[rd.length-1].value.toFixed(1);
  candleSeries.applyOptions({visible:ctype==="candles"});
  lineSeries.applyOptions({visible:ctype==="line"});
  chart.timeScale().fitContent();
  try{rsiChart.timeScale().setVisibleLogicalRange(chart.timeScale().getVisibleLogicalRange())}catch(e){}
  painting=false;
}

/* ---------------- ui paint ---------------- */
function paintQuote(){
  $("px").textContent=price?px(price):"—";
  var c=$("chg");
  if(isFinite(stat.chg)){c.textContent=(stat.chg>=0?"+":"")+stat.chg.toFixed(2)+"%";c.className="chg "+(stat.chg>=0?"up":"dn")}else{c.textContent="—";c.className="chg"}
  $("stHigh").textContent=stat.high?shortPx(stat.high):"—";
  $("stHigh").title=stat.high?px(stat.high):"";
  $("stLow").textContent=stat.low?shortPx(stat.low):"—";
  $("stLow").title=stat.low?px(stat.low):"";
  $("stVol").textContent=stat.vol?vol(stat.vol):"—";
  if(bars.length){
    var hi=-Infinity,lo=Infinity;
    bars.forEach(function(b){if(b.high>hi)hi=b.high;if(b.low<lo)lo=b.low});
    $("stRange").textContent=rangeTxt(lo,hi);
    $("stRange").title=px(lo)+" – "+px(hi);
  }else{$("stRange").textContent="—";$("stRange").title=""}
  $("srcTag").textContent=(srcK||"—")+(srcT&&srcT!==srcK?" · "+srcT:"");
  var co=coin(sym);
  $("symName").textContent=co.ar; $("symCode").textContent=sym;
  document.title=co.ar+" · التداول";
}
function paintWatch(){
  var h="";
  ST.watch.forEach(function(s){
    var c=coin(s);
    h+='<button class="chip'+(s===sym?" on":"")+'" data-sym="'+s+'">'+c.ar+'<i>'+s.replace("USDT","")+'</i>'+(ST.watch.length>1?'<span class="x" data-del="'+s+'">✕</span>':'')+'</button>';
  });
  h+='<button class="chip add" id="addWl">+ متابعة</button>';
  $("wl").innerHTML=h;
}
function paintAccount(){
  $("cash").textContent=money(ST.cash);
  var p=ST.pos[sym];
  if(p){
    $("posWrap").hidden=false;
    var mark=price||p.entry;
    var val=p.qty*mark, pnl=val-p.qty*p.entry, pct=p.entry?(mark-p.entry)/p.entry*100:0;
    $("posQty").textContent=(+p.qty).toLocaleString("en-US",{maximumFractionDigits:6});
    $("posEntry").textContent="$"+px(p.entry);
    $("posMark").textContent="$"+px(mark);
    $("posVal").textContent=money(val);
    $("posPnl").textContent=(pnl>=0?"+":"")+money(pnl);
    $("posPnl").className=pnl>=0?"up":"dn";
    $("posPct").textContent=(pct>=0?"+":"")+pct.toFixed(2)+"%";
    $("posPct").className=pct>=0?"up":"dn";
    $("posSide").textContent="شراء · "+coin(sym).ar;
  }else{
    $("posWrap").hidden=true;
  }
  var hist="";
  if(!ST.trades.length)hist='<div class="empty">مفيش صفقات مقفولة لسه. اشتري واقفل وابعت أول صفقة.</div>';
  else ST.trades.slice(0,40).forEach(function(t){
    var d=new Date(t.at), ds=d.toLocaleDateString("ar-EG",{day:"2-digit",month:"2-digit"})+" "+d.toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"});
    hist+='<div class="hrow"><span class="sd '+(t.pnl>=0?"b":"s")+'">بيع</span>'
      +'<div class="mid"><b>'+coin(t.sym).ar+' · '+t.sym+'</b><span>'+t.qty.toLocaleString("en-US",{maximumFractionDigits:6})+' @ $'+px(t.exit)+' · '+ds+'</span></div>'
      +'<span class="pl '+(t.pnl>=0?"up":"dn")+'">'+(t.pnl>=0?"+":"")+money(t.pnl)+'</span></div>';
  });
  $("hist").innerHTML=hist;
  $("histCount").textContent=ST.trades.length?ST.trades.length+" صفقة":"";
  $("sellBtn").disabled=!ST.pos[sym];
  $("buyBtn").disabled=!(price>0);
}
function hint(t){$("hint").textContent=t||""}

/* ---------------- trading ---------------- */
function amountUSD(){
  var v=parseFloat($("amt").value||"0");
  if(!isFinite(v)||v<=0)return 0;
  if(mode==="qty")return v*(price||0);
  return v;
}
function doBuy(){
  if(!price)return hint("السعر لسه ما وصلش، استنى لحظة.");
  var usd=amountUSD();
  if(usd<1)return hint("أقل مبلغ للشراء ١ دولار.");
  if(usd>ST.cash+1e-9)return hint("الرصيد مش كفاية. المتاح "+money(ST.cash)+".");
  var qty=usd/price, p=ST.pos[sym];
  if(p){var tq=p.qty+qty;p.entry=(p.qty*p.entry+qty*price)/tq;p.qty=tq}
  else ST.pos[sym]={qty:qty,entry:price,at:Date.now()};
  ST.cash-=usd;
  save();paintAccount();
  hint("اتنفذ شراء "+qty.toLocaleString("en-US",{maximumFractionDigits:6})+" "+sym.replace("USDT","")+" بسعر $"+px(price));
}
function doSell(){
  var p=ST.pos[sym];
  if(!p)return hint("مفيش مركز مفتوح على "+coin(sym).ar+" تقفله.");
  if(!price)return hint("السعر لسه ما وصلش.");
  var proceeds=p.qty*price, pnl=proceeds-p.qty*p.entry;
  ST.cash+=proceeds;
  ST.trades.unshift({sym:sym,qty:p.qty,entry:p.entry,exit:price,pnl:pnl,at:Date.now()});
  delete ST.pos[sym];
  save();paintAccount();
  hint("اتقفل المركز بـ"+(pnl>=0?"ربح ":"خسارة ")+money(pnl)+".");
}

/* ---------------- refresh ---------------- */
function refreshAll(msg){
  var m=$("cmsg");
  if(msg){m.hidden=false;m.textContent=msg}
  return loadKlines().then(function(k){
    bars=k;m.hidden=true;
    return loadTicker();
  }).then(function(){
    paint();paintQuote();paintAccount();
    $("liveDot").className="dot on";
  }).catch(function(){
    m.hidden=false;m.textContent="مش قادر أوصل لمصدر الأسعار دلوقتي. جرّب زرار التحديث تحت.";
    $("liveDot").className="dot off";
  });
}
function softUpdate(){
  if(!bars.length)return;
  loadTicker().then(function(){
    if(price&&bars.length){
      var last=bars[bars.length-1];
      var t=last.time;
      var nowS=Math.floor(Date.now()/1000), span=TF[tf].cb;
      if(nowS-t>=span){bars.push({time:t+span,open:price,high:price,low:price,close:price,volume:0})}
      else{last.close=price;last.high=Math.max(last.high,price);last.low=Math.min(last.low,price)}
      candleSeries.update({time:bars[bars.length-1].time,open:bars[bars.length-1].open,high:bars[bars.length-1].high,low:bars[bars.length-1].low,close:bars[bars.length-1].close});
      lineSeries.update({time:bars[bars.length-1].time,value:price});
      var md=maSeriesData();if(md.length)maSeries.update(md[md.length-1]);
      var rd=rsiData(14);if(rd.length){rsiSeries.update(rd[rd.length-1]);$("rsiVal").textContent=rd[rd.length-1].value.toFixed(1)}
      paintQuote();paintAccount();
      $("liveDot").className="dot on";
    }
  }).catch(function(){$("liveDot").className="dot off"});
}

/* ---------------- wiring ---------------- */
var mode="usd";
function wire(){
  $("tfs").addEventListener("click",function(e){
    var b=e.target.closest("button[data-tf]");if(!b)return;
    tf=b.getAttribute("data-tf");
    Array.prototype.forEach.call(this.querySelectorAll("button"),function(x){x.classList.toggle("on",x===b)});
    $("cmsg").hidden=false;$("cmsg").textContent="بيحمّل…";
    refreshAll();
  });
  $("ctype").addEventListener("click",function(e){
    var b=e.target.closest("button[data-ct]");if(!b)return;
    ctype=b.getAttribute("data-ct");
    Array.prototype.forEach.call(this.querySelectorAll("button"),function(x){x.classList.toggle("on",x===b)});
    candleSeries.applyOptions({visible:ctype==="candles"});
    lineSeries.applyOptions({visible:ctype==="line"});
  });
  document.querySelector(".moderow").addEventListener("click",function(e){
    var b=e.target.closest("button[data-mode]");if(!b)return;
    mode=b.getAttribute("data-mode");
    Array.prototype.forEach.call(this.querySelectorAll("button"),function(x){x.classList.toggle("on",x===b)});
    $("unit").textContent=mode==="usd"?"$":coin(sym).s.replace("USDT","");
    $("amt").value=mode==="usd"?"100":"";
    $("amt").placeholder=mode==="usd"?"المبلغ بالدولار":"الكمية";
  });
  $("quick").addEventListener("click",function(e){
    var b=e.target.closest("button[data-q]");if(!b)return;
    var q=parseFloat(b.getAttribute("data-q"));
    if(mode==="usd")$("amt").value=(ST.cash*q).toFixed(2);
    else $("amt").value=price?((ST.cash*q)/price).toFixed(6):"";
  });
  $("buyBtn").addEventListener("click",doBuy);
  $("sellBtn").addEventListener("click",doSell);
  $("closeBtn").addEventListener("click",doSell);
  $("wl").addEventListener("click",function(e){
    var del=e.target.closest("[data-del]");
    if(del){e.stopPropagation();var s=del.getAttribute("data-del");
      ST.watch=ST.watch.filter(function(x){return x!==s});if(!ST.watch.length)ST.watch=["BTCUSDT"];save();paintWatch();return}
    var add=e.target.closest("#addWl");
    if(add){openSheet();return}
    var b=e.target.closest("[data-sym]");
    if(b){setSym(b.getAttribute("data-sym"))}
  });
  $("symBtn").addEventListener("click",openSheet);
  $("sheetX").addEventListener("click",closeSheet);
  $("sheet").addEventListener("click",function(e){if(e.target===this)closeSheet()});
  $("symSearch").addEventListener("input",function(){paintList(this.value)});
  $("symList").addEventListener("click",function(e){
    var r=e.target.closest("[data-pick]");if(!r)return;
    var s=r.getAttribute("data-pick");
    if(!ST.watch.length||ST.watch.indexOf(s)<0){ST.watch.unshift(s);if(ST.watch.length>8)ST.watch.pop();save();paintWatch()}
    closeSheet();setSym(s);
  });
}
function openSheet(){$("sheet").hidden=false;$("symSearch").value="";paintList("");setTimeout(function(){$("symSearch").focus()},60)}
function closeSheet(){$("sheet").hidden=true}
function paintList(q){
  q=(q||"").trim().toLowerCase();
  var list=SYMS.filter(function(c){
    if(!q)return true;
    return c.s.toLowerCase().indexOf(q)>=0||c.ar.indexOf(q)>=0||c.s.replace("USDT","").toLowerCase()===q;
  });
  var h=list.map(function(c){
    return '<div class="srow'+(c.s===sym?" on":"")+'" data-pick="'+c.s+'"><b>'+c.ar+'</b><span>'+c.s+'</span></div>';
  }).join("");
  if(!h)h='<div class="empty">مفيش عملة بالاسم ده في اللستة. جرّب رمز تاني.</div>';
  $("symList").innerHTML=h;
}
function setSym(s){
  sym=s;paintWatch();paintQuote();paintAccount();
  $("unit").textContent=mode==="usd"?"$":coin(sym).s.replace("USDT","");
  $("cmsg").hidden=false;$("cmsg").textContent="بيحمّل…";
  refreshAll();
}


/* ---------------- شرح المصطلحات ---------------- */
var TERMS={
  candle:{t:"الشمعة",d:"الشمعة بتمثل فترة زمنية واحدة (دقيقة، ساعة، يوم). ليها جسم بيوضح سعر الفتح والإغلاق، وفتيل فوق وتحت بيوضح أعلى وأدنى سعر في الفترة. شمعة خضرا = الإغلاق أعلى من الفتح، وحمرا = العكس."},
  wick:{t:"الفتيل",d:"الخط الرفيع اللي طالع أو نازل من جسم الشمعة. بيوضح أقصى وأدنى سعر وصل له السوق في الفترة، حتى لو رجع تاني بسرعة."},
  timeframe:{t:"الفريم",d:"الفريم هو مدة الشمعة الواحدة: ١د يعني كل شمعة دقيقة، ١س كل شمعة ساعة، ١ي كل شمعة يوم. نفس السوق بيتشاف بشكل مختلف حسب الفريم اللي تختاره."},
  spread:{t:"السبريد",d:"الفرق بين سعر الشراء وسعر البيع في نفس اللحظة. ده تكلفة بتدفعها للوسيط كل ما تدخل وتخرج من صفقة."},
  leverage:{t:"الرافعة",d:"إنك تفتح مركز أكبر من فلوسك بمبلغ صغير محجوز. بترفع الربح بنفس نسبة الخسارة — ولو السعر اتحرك ضدك كفاية ممكن تخسر كل المبلغ المحجوز."},
  margin:{t:"الهامش",d:"المبلغ اللي بيتحجز من رصيدك عشان تفتح مركز برافعة. لو المركز خسر والهامش خلص، الوسيط بيقفل الصفقة (Margin Call)."},
  limit:{t:"أمر محدد",d:"أمر بتنفذه بسعر انت بتحدده، مش بسعر السوق دلوقتي. بيستنى لحد ما السعر يوصله، وممكن ما يتنفذش خالص."},
  stoploss:{t:"إيقاف الخسارة",d:"سعر بتحدده قبل ما تدخل، لو السوق وصله المركز بيتقفل تلقائي. بيحميك من إن الخسارة تكبر وانت مش واخد بالك."},
  avg:{t:"متوسط الدخول",d:"لو اشتريت نفس العملة على أكتر من دفعة، ده متوسط سعر الشراء لكل الكمية. هو الرقم اللي بتقيس عليه الربح والخسارة."},
  pnl:{t:"الربح والخسارة",d:"الفرق بين سعر الدخول والسعر الحالي مضروب في الكمية. بيتحسب لحظيًا وانت لسه فاتح المركز، وبيتحقق فعليًا لما تقفل."},
  position:{t:"المركز",d:"الصفقة المفتوحة عندك دلوقتي: الكمية، سعر الدخول، والسعر الحالي. المركز بيقفل لما تبيع."},
  balance:{t:"الرصيد المتاح",d:"الفلوس الوهمية الفاضلة اللي مش محجوزة في مراكز. هنا بتبدأ بـ ١٠,٠٠٠ دولار وهمي."},
  history:{t:"سجل الصفقات",d:"كل صفقة قفلتها: دخلت بكام، خرجت بكام، وكسبت أو خسرت قد إيه. السجل بيفضل محفوظ في المتصفح."},
  rsi:{t:"RSI",d:"مؤشر من ٠ لـ ١٠٠ بيقيس قوة الحركة الأخيرة. فوق ٧٠ السوق غالبًا متشبع شراء، وتحت ٣٠ متشبع بيع — بس ده مش أمر شراء أو بيع، ممكن يفضل متشبع فترة طويلة."},
  ma:{t:"المتوسط المتحرك",d:"متوسط آخر ٢٠ سعر على الشارت (الخط الأزرق). بيمدّد التذبذب ويوضح اتجاه السعر: لو السعر فوقه غالبًا الاتجاه صاعد."},
  high24:{t:"أعلى ٢٤ ساعة",d:"أعلى سعر اتعمل في آخر ٢٤ ساعة. لو السعر قريب منه يعني السوق في قمته اليومية."},
  low24:{t:"أدنى ٢٤ ساعة",d:"أقل سعر اتعمل في آخر ٢٤ ساعة. المسافة بينه وبين الأعلى بتوريك مدى تقلب السوق النهاردة."},
  vol24:{t:"حجم ٢٤ ساعة",d:"كمية العملة اللي اتداولت في آخر ٢٤ ساعة. الحجم الكبير معناه سوق فيه حركة وسيولة، والحجم الصغير معناه سوق هادي."},
  range:{t:"المدى",d:"أعلى وأدنى سعر في الفترة المعروضة على الشارت دلوقتي (حسب الفريم اللي مختاره)."},
  volume:{t:"حجم التداول",d:"كمية التداول في شمعة واحدة. بيوريك هل الحركة دي وراها فلوس ولا مجرد تذبذب."}
};

/* ---------------- دروس اتعلم ---------------- */
var LEARN=[
  {t:"إيه السوق؟",course:1,ps:[
    "السوق مكان بتتقابل فيه أوامر البيع والشراء. مفيش سعر «رسمي» بيحدده حد — السعر هو آخر رقم اتفق عليه بائع ومشتري، وبيتغير كل ثانية حسب مين مستعد يدفع أكتر أو يبيع أرخص.",
    "القسم ده بيتعامل مع الكريبتو، وسوقه شغال ٢٤ ساعة ٧ أيام في السنة، مفيش إغلاق ولا عطلة. يعني السعر بيتحرك وانت نايم، وده اللي بيخلي إدارة المخاطر أهم من أي مؤشر."
  ]},
  {t:"مين بيحرك السعر؟",course:1,ps:[
    "الحركة بتيجي من عدم التوازن: لو الشراء أكتر من البيع السعر يطلع، ولو البيع أكتر السعر ينزل. الأوامر الكبيرة (مؤسسات، صناديق) بتحرك السعر أكتر من أوامر الأفراد.",
    "في ناس بتشتغل «صناع سوق» بيوفروا سيولة على الجانبين وياخدوا فرق السبريد. عشان كده الشارت أحيانًا بيتحرك بسرعة وينزل تاني — دي سيولة بتتسحب، مش مؤامرة."
  ]},
  {t:"العوامل اللي بتأثر على السعر",course:1,ps:[
    "أخبار وأحداث: قرارات فايدة، تنظيمات، اختراق منصة، أو تصريح من شركة كبيرة. الأخبار بتضرب السعر في ثواني، ووقتها الشارت بيبقى خطر.",
    "البيتكوين غالبًا بيقود السوق كله: لو نزل بقوة، أغلب العملات بتنزل معاه. كمان وقت اليوم مهم — السيولة أعلى في توقيت أوروبا وأمريكا، وبتقل جدًا آخر الأسبوع."
  ]},
  {t:"إزاي تقرا شمعة",course:2,ps:[
    "كل شمعة فيها ٤ أرقام: سعر الفتح، أعلى سعر، أدنى سعر، سعر الإغلاق. الجسم بيوضح المسافة بين الفتح والإغلاق، والفتيل بيوضح أعلى وأدنى سعر.",
    "شمعة خضرا معناها الإغلاق أعلى من الفتح (المشترين كسبوا الجولة)، وحمرا العكس. الفتيل الطويل فوق معناه السعر طلع وارتجع — يعني البيع ظهر عند المستوى ده."
  ]},
  {t:"الفريمات: نفس السوق بشكل مختلف",course:2,ps:[
    "الفريم هو مدة الشمعة. فريم ١د بيوريك حركة الدقايق وبيبقى فيه ضوضاء كتير، وفريم ١ي بيوريك الصورة الكبيرة في سنين.",
    "القاعدة العملية: شوف الاتجاه على فريم كبير (١س أو ١ي)، وادخل على فريم أصغر للتنفيذ. لو الفريمين متعارضين، الأكبر هو الأقوى."
  ]},
  {t:"السبريد والرافعة والهامش",course:3,ps:[
    "السبريد فرق سعر بين الشراء والبيع، وده تكلفة خفية بتدفعها كل صفقة. كل ما تتداول أكتر كل ما تدفع أكتر.",
    "الرافعة بتخليك تفتح مركز أكبر من فلوسك. هي مش هدية: نفس المضاعفة بتحصل في الخسارة. في القسم ده بنتدرب من غير رافعة عشان تحس بالحجم الحقيقي للخسارة."
  ]},
  {t:"إدارة المخاطر: حدد خسارتك قبل الدخول",course:4,ps:[
    "قبل أي صفقة اسأل نفسك: لو غلطت، هخسر كام؟ القاعدة الشائعة إنك ما تخاطرش أكتر من ١–٢٪ من رصيدك في صفقة واحدة.",
    "حجم المركز هو الفرق بين متداول بيعيش ومتداول بيخسر كل حاجة في يوم. سعر إيقاف الخسارة لازم يتحدد قبل الدخول، مش بعد ما السعر يمشي ضدك."
  ]},
  {t:"الدعم والمقاومة والاتجاه",course:5,ps:[
    "الدعم مستوى السعر بيرتد منه لفوق كذا مرة، والمقاومة مستوى بيرتد منه لتحت. لما السعر يخترق مستوى بقوة، المستوى بيلعب دور عكسي في المرة الجاية.",
    "الاتجاه صاعد لو القمم والقيعان بتعلى، وهابط لو بتنزل. أحسن صفقة بتاخد مع الاتجاه، مش ضده."
  ]},
  {t:"المؤشرات: RSI والمتوسط المتحرك",course:5,ps:[
    "المتوسط المتحرك (الخط الأزرق على الشارت) بيحسب متوسط آخر ٢٠ سعر. لو السعر فوقه الاتجاه غالبًا صاعد، ولو تحته هابط.",
    "RSI بيقيس قوة آخر ١٤ شمعة من ٠ لـ ١٠٠. فوق ٧٠ متشبع شراء وتحت ٣٠ متشبع بيع — بس المؤشر بيفضل متشبع فترة طويلة في الترند القوي، فمتبنِش قرار لوحده.",
    "ملاحظة: المؤشرات مش مشروحة بالتفصيل في كورس المستوى الأول — أقرب درس ليهم هو الدعم والمقاومة والاتجاه."
  ]},
  {t:"النفسية: الخوف والطمع",course:6,ps:[
    "أغلب الخسارة مش من التحليل، من النفسية: تدخل بدري عشان خايف يفوتك، أو تسيب الخسارة تكبر عشان «السوق هيرجع».",
    "الحل مش إنك تبقى بارد — الحل خطة مكتوبة: مبلغ ثابت لكل صفقة، إيقاف خسارة محدد، وسجل تكتب فيه سبب كل صفقة. السجل هو اللي بيوريك أخطاءك الحقيقية."
  ]},
  {t:"جرّب من غير فلوس",course:7,ps:[
    "كل اللي في القسم ده وهمي: رصيد ١٠,٠٠٠ دولار، شراء وبيع، مركز مفتوح، وسجل صفقات. الأسعار حقيقية، الفلوس لأ.",
    "الهدف إنك تتعود على الحساب والحجم والخسارة من غير ما تخسر جنيه. خلّي عندك قاعدة: مفيش صفقة حقيقية قبل ما تعمل ٢٠ صفقة وهمية وتشوف سجلّك."
  ]}
];

function courseLink(n){
  return '<a class="gotocourse" href="../courses/#/tr/'+n+'">افتح درس المستوى الأول في الكورس<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></a>';
}
function paintLearn(){
  var h='';
  LEARN.forEach(function(l,i){
    h+='<article class="lesson"><h3><span class="n">'+arNum(i+1)+'</span>'+esc(l.t)+'</h3>';
    l.ps.forEach(function(p){h+='<p>'+esc(p)+'</p>'});
    h+=courseLink(l.course)+'</article>';
  });
  $("learnList").innerHTML=h;
}
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]})}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function paintGloss(q){
  q=(q||"").trim();
  var h="",n=0;
  Object.keys(TERMS).forEach(function(k){
    var t=TERMS[k];
    if(q&&(t.t.indexOf(q)<0&&t.d.indexOf(q)<0))return;
    n++;
    h+='<div class="grow" data-term="'+k+'"><b>'+esc(t.t)+'</b><span>'+esc(t.d)+'</span></div>';
  });
  $("glossList").innerHTML=h||'<div class="empty">مفيش مصطلح بالاسم ده.</div>';
}
function openTerm(k){
  var t=TERMS[k];if(!t)return;
  $("termTitle").textContent=t.t;
  $("termBody").innerHTML='<span class="k">شرح سريع</span>'+esc(t.d);
  $("termSheet").hidden=false;
}
function closeTerm(){$("termSheet").hidden=true}

function showView(v){
  ["chart","learn","gloss"].forEach(function(k){$("view-"+k).hidden=(k!==v)});
  Array.prototype.forEach.call($("mtabs").querySelectorAll("button"),function(b){b.classList.toggle("on",b.getAttribute("data-view")===v)});
  if(v==="chart"){setTimeout(function(){try{chart.timeScale().fitContent();rsiChart.timeScale().fitContent()}catch(e){}},80)}
  window.scrollTo(0,0);
}

/* ---------------- boot ---------------- */
load();
buildCharts();
wire();
paintWatch();
paintAccount();
paintQuote();
refreshAll("بيحمّل الأسعار…");
setInterval(softUpdate,8000);
setInterval(function(){if(document.visibilityState==="visible")refreshAll()},45000);

/* tabs + terms + learn */
paintLearn();paintGloss("");
$("mtabs").addEventListener("click",function(e){
  var b=e.target.closest("button[data-view]");if(!b)return;
  showView(b.getAttribute("data-view"));
});
$("glossSearch").addEventListener("input",function(){paintGloss(this.value)});
document.addEventListener("click",function(e){
  var el=e.target.closest("[data-term]");
  if(el&&!e.target.closest("#termSheet")){openTerm(el.getAttribute("data-term"))}
});
$("termX").addEventListener("click",closeTerm);
$("termSheet").addEventListener("click",function(e){if(e.target===this)closeTerm()});

window.__trade={state:ST,cs:function(){return candleSeries},ls:function(){return lineSeries},chart:function(){return chart},get bars(){return bars},get price(){return price},get src(){return srcK+' / '+srcT},get painted(){return PAINTED},get lastTime(){return bars.length?bars[bars.length-1].time:0}};
})();
