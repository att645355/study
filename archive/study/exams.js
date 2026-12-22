/* exams.js — امتحانات الانترو السابقة (لينكات درايف فرقة أولى) */
window.INTRO_EXAMS={
  final:[
    {y:'2017',id:'1ZTP2tG8anBLlzcSR0mpk-lec_NuZtKx7'},
    {y:'2018',id:'1roSSU2vEh7YFeUu6lQX9KrdmkrW5nuiq'},
    {y:'2019',id:'1wBLn9E17OYFEDqDmgLB2_vZZjhQZOL0s'},
    {y:'2020',id:'1on3HlIzOCUbj9Ai8RSEA997R6WlfCise'},
    {y:'2021',id:'1zf0m6MB_v7mU-tyZWWrgPUZfgVsAP2Ue'},
    {y:'2022',id:'161Tcs7OtUH4LPzam-LEgPUar58KTFN2m'},
    {y:'2024',id:'1VA8PquxQYyJOvCfzqQgPHyPDUVLfZzjq'},
    {y:'2026',id:'1aGJ28JcJi2QUoyqVQKfcYOCgS2DzLdMR'}
  ],
  mid:[
    {y:'2019',id:'1SLBkNml0LdYVVJWpGIb83OPHqjOOq8WN'},
    {y:'2020',id:'1FlxY_uiIVJDRvdJwyEWKjoL8vdzcXia_'},
    {y:'2021',id:'1aIuNFfAhQFrG487__PG-1i-Yv33Rv5jF'},
    {y:'2022',id:'13hRosAr17vrUKVEQtJ9DcVU5l_DibHmG'},
    {y:'2024',id:'1mW-Ix_oK_5cz3FCcmUGUUmn-1K2IBqir'}
  ],
  files:[
    {t:'ميدتيرم ٢٠٢٣ — بالإجابات',id:'1_1nIVfDikqFn5MoHxyw09Ze2IuJiuFs9'},
    {t:'حل ميدتيرم ٢٠٢٠',id:'1LNgM-OqeabLdGPbcDq6OE5wRH4_y8T3Y'}
  ]
};
function _ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function _esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function exLink(id){return 'https://drive.google.com/drive/folders/'+id}
function exCard(){
  var E=window.INTRO_EXAMS;if(!E)return '';
  function chip(x,kind){
    var inter=(kind==='final')&&!!(window.INTRO_PAST_EXAMS&&window.INTRO_PAST_EXAMS[x.y]);
    if(inter)return '<a class="exchip live" href="#/exam/'+x.y+'"><b>'+x.y+'</b><span>حل على الموقع</span></a>';
    return '<a class="exchip" href="'+exLink(x.id)+'" target="_blank" rel="noopener"><b>'+x.y+'</b><span>امتحان</span></a>';
  }
  var h='<div class="sec">الامتحانات السابقة</div>';
  h+='<div class="excard">'
    +'<button class="exbtn" type="button" data-ex="1">'+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:20px;height:20px;flex:none;color:var(--grn)"><path d="M6 2h9l4 4v16H6z"/><path d="M9 12h7M9 16h7M9 8h3"/></svg>'+'<b>حل الامتحانات السابقة</b><span>نهائي '+_ar(E.final.length)+' · ميدتيرم '+_ar(E.mid.length)+'</span></button>'
    +'<div class="expanel" id="expanel">'
      +'<div class="exrow"><div class="exlbl">نهائي</div><div class="exchips">'+E.final.map(function(x){return chip(x,'final')}).join('')+'</div></div>'
      +'<div class="exrow"><div class="exlbl">ميدتيرم</div><div class="exchips">'+E.mid.map(function(x){return chip(x,'mid')}).join('')+'</div></div>'
      +(E.files&&E.files.length?'<div class="exrow"><div class="exlbl">بالإجابات</div><div class="exchips">'+E.files.map(function(f){return '<a class="exchip wide" href="https://drive.google.com/file/d/'+f.id+'/view" target="_blank" rel="noopener"><b>'+_esc(f.t)+'</b></a>'}).join('')+'</div></div>':'')
      +'<div class="exnote">الامتحانات محفوظة في درايف فرقة أولى وبتفتح في تاب جديد.</div>'
    +'</div>'
    +'<a class="exbtn" href="#/bank"><b>بنك الأسئلة</b><span>'+_ar((window.INTRO_BANK||[]).length)+' سؤال على منهج الانترو · بيتحفظ تقدمك</span></a>'
  +'</div>';
  return h;
}
document.addEventListener('click',function(e){
  var b=e.target.closest?e.target.closest('[data-ex]'):null;
  if(!b)return;
  var p=document.getElementById('expanel');if(!p)return;
  p.classList.toggle('open');
});
