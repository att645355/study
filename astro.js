/* حساب فلكي بسيط (شمس/قمر) — بدون أي API */
(function(){
var R=Math.PI/180;
function jd(d){return d.getTime()/86400000+2440587.5}
function norm(x){x=x%360;return x<0?x+360:x}
function sunEcl(j){
  var n=j-2451545;
  var L=norm(280.460+0.9856474*n);
  var g=norm(357.528+0.9856003*n)*R;
  var lam=L+1.915*Math.sin(g)+0.020*Math.sin(2*g);
  var eps=(23.439-0.0000004*n)*R;
  var l=lam*R;
  return {lam:norm(lam),
    ra:norm(Math.atan2(Math.cos(eps)*Math.sin(l),Math.cos(l))/R),
    dec:Math.asin(Math.sin(eps)*Math.sin(l))/R};
}
function moonEcl(j){
  var T=(j-2451545)/36525;
  var Lp=218.3164477+481267.88123421*T;
  var D=(297.8501921+445267.1114034*T)*R;
  var M=(357.5291092+35999.0502909*T)*R;
  var Mp=(134.9633964+477198.8675055*T)*R;
  var F=(93.2720950+483202.0175233*T)*R;
  var lam=Lp+6.289*Math.sin(Mp)+1.274*Math.sin(2*D-Mp)+0.658*Math.sin(2*D)
    +0.214*Math.sin(2*Mp)-0.186*Math.sin(M)-0.114*Math.sin(2*F);
  var bet=5.128*Math.sin(F)+0.281*Math.sin(Mp+F)-0.278*Math.sin(F-Mp)-0.173*Math.sin(F-2*D);
  var dist=385001-20905*Math.cos(Mp)-3699*Math.cos(2*D-Mp)-2956*Math.cos(2*D)-570*Math.cos(2*Mp);
  var eps=(23.439291-0.0130042*T)*R;
  var l=lam*R,b=bet*R;
  return {lam:norm(lam),bet:bet,dist:dist,
    ra:norm(Math.atan2(Math.sin(l)*Math.cos(eps)-Math.tan(b)*Math.sin(eps),Math.cos(l))/R),
    dec:Math.asin(Math.sin(b)*Math.cos(eps)+Math.cos(b)*Math.sin(eps)*Math.sin(l))/R};
}
function gmstH(j){
  var t=(18.697374558+24.06570982441908*(j-2451545))%24;
  return t<0?t+24:t;
}
function alt(o,j,lat,lon){
  var H=((gmstH(j)+lon/15)*15-o.ra)*R;
  var h=Math.sin(lat*R)*Math.sin(o.dec*R)+Math.cos(lat*R)*Math.cos(o.dec*R)*Math.cos(H);
  return Math.asin(Math.max(-1,Math.min(1,h)))/R;
}
function tzOff(date,tz){
  try{
    var p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(date);
    var o={};p.forEach(function(x){o[x.type]=x.value});
    var u=Date.UTC(+o.year,+o.month-1,+o.day,(+o.hour)%24,+o.minute,+o.second);
    return Math.round((u-date.getTime())/60000);
  }catch(e){return 120}
}
function localMidnight(now,tz){
  var s=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  var a=s.split('-');
  var g=Date.UTC(+a[0],+a[1]-1,+a[2],0,0,0);
  var o=tzOff(new Date(g),tz);
  return new Date(g-o*60000);
}
function crosses(fn,a,b,stepMin,target){
  var out=[],step=stepMin*60000,pt=a.getTime(),pv=fn(a)-target;
  for(var t=pt+step;t<=b.getTime();t+=step){
    var d=new Date(t),cv=fn(d)-target;
    if((pv<0&&cv>=0)||(pv>0&&cv<=0)){
      var lo=pt,hi=t,up=cv>pv;
      for(var k=0;k<26;k++){
        var mid=(lo+hi)/2,v=fn(new Date(mid))-target;
        if((pv<0&&v<0)||(pv>0&&v>0))lo=mid;else hi=mid;
      }
      out.push({t:new Date(Math.round((lo+hi)/2/60000)*60000),up:up});
    }
    pv=cv;pt=t;
  }
  return out;
}
var PH=[
 [0.020,'محاق'],[0.230,'هلال متزايد'],[0.270,'تربيع أول'],[0.480,'أحدب متزايد'],
 [0.520,'بدر'],[0.730,'أحدب متناقص'],[0.770,'تربيع أخير'],[0.980,'هلال متناقص']
];
function phaseName(p){
  if(p<0.02||p>0.98)return 'محاق';
  if(Math.abs(p-0.25)<0.02)return 'تربيع أول';
  if(Math.abs(p-0.5)<0.02)return 'بدر';
  if(Math.abs(p-0.75)<0.02)return 'تربيع أخير';
  if(p<0.25)return 'هلال متزايد';
  if(p<0.5)return 'أحدب متزايد';
  if(p<0.75)return 'أحدب متناقص';
  return 'هلال متناقص';
}
function elongOf(d){return norm(moonEcl(jd(d)).lam-sunEcl(jd(d)).lam)}
function moon(now,lat,lon,tz){
  tz=tz||'Africa/Cairo';
  var m0=moonEcl(jd(now)),s0=sunEcl(jd(now));
  var e=norm(m0.lam-s0.lam);
  var k=(1-Math.cos(e*R))/2;
  var start=localMidnight(now,tz),end=new Date(start.getTime()+86400000);
  var fh=function(d){return alt(moonEcl(jd(d)),jd(d),lat,lon)-0.125};
  var cs=crosses(fh,start,end,4,0),rise=null,set=null;
  for(var ci=0;ci<cs.length;ci++){if(cs[ci].up&&!rise)rise=cs[ci].t;if(!cs[ci].up&&!set)set=cs[ci].t}
  // next full moon
  var t=new Date(now.getTime()),nf=null;
  var e1=elongOf(t),prev=Math.cos(e1*R)-(-1); // not used
  var dPrev=((e1-180+540)%360)-180;
  for(var i=1;i<=240;i++){
    var dd=new Date(t.getTime()+i*3600000),e2=elongOf(dd);
    var dCur=((e2-180+540)%360)-180;
    if(dPrev<0&&dCur>=0){
      var lo=t.getTime()+(i-1)*3600000,hi=dd.getTime();
      for(var k2=0;k2<26;k2++){
        var mid=(lo+hi)/2,e3=elongOf(new Date(mid));
        var d3=((e3-180+540)%360)-180;
        if(d3<0)lo=mid;else hi=mid;
      }
      nf=new Date(Math.round((lo+hi)/2/60000)*60000);break;
    }
    dPrev=dCur;
  }
  return {phase:e/360,illum:k,name:phaseName(e/360),elong:e,
    rise:rise,set:set,nextFull:nf,dist:m0.dist};
}
function sun(now,lat,lon,tz){
  tz=tz||'Africa/Cairo';
  var start=localMidnight(now,tz),end=new Date(start.getTime()+86400000);
  var fh=function(d){return alt(sunEcl(jd(d)),jd(d),lat,lon)+0.833};
  var cs=crosses(fh,start,end,4,0),rise=null,set=null;
  for(var ci=0;ci<cs.length;ci++){if(cs[ci].up&&!rise)rise=cs[ci].t;if(!cs[ci].up&&!set)set=cs[ci].t}
  var noon=null;
  if(rise&&set)noon=new Date(Math.round((rise.getTime()+set.getTime())/2/60000)*60000);
  var len=(rise&&set)?(set.getTime()-rise.getTime())/60000:null;
  return {rise:rise,set:set,noon:noon,dayMin:len};
}
window.Astro={moon:moon,sun:sun,phaseName:phaseName};
})();
