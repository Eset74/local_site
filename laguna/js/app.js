/* LAGUNA — app.js */
(function(){
'use strict';

/* ---------- preloader ---------- */
var pre=document.getElementById('preloader');
if(pre){
  var el=document.getElementById('counter'),v=0;
  var t=setInterval(function(){
    v+=Math.floor(Math.random()*14)+4;
    if(v>=100){v=100;clearInterval(t);finish();}
    el.textContent=v+'%';
  },90);
  function finish(){setTimeout(function(){
    pre.classList.add('done');
    var h=document.querySelector('.hero');if(h)h.classList.add('loaded');
  },350);}
}

/* ---------- cursor ---------- */
var dot=document.getElementById('cdot'),ring=document.getElementById('cring');
if(dot&&matchMedia('(hover:hover)').matches){
  var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
  addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;
    dot.style.transform='translate('+mx+'px,'+my+'px) translate(-50%,-50%)';});
  (function loop(){rx+=(mx-rx)*.14;ry+=(my-ry)*.14;
    ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
  document.querySelectorAll('a,button,.service,input,textarea,summary').forEach(function(x){
    x.addEventListener('mouseenter',function(){ring.classList.add('is-hover');});
    x.addEventListener('mouseleave',function(){ring.classList.remove('is-hover');});});
  document.querySelectorAll('.case-visual').forEach(function(x){
    x.addEventListener('mouseenter',function(){ring.classList.add('is-view');});
    x.addEventListener('mouseleave',function(){ring.classList.remove('is-view');});});
}

/* ---------- scroll: progress, velocity skew, kinetic weight ---------- */
var bar=document.getElementById('progress');
var track=document.getElementById('mtrack');
var title=document.getElementById('heroTitle');
var last=scrollY,lastT=performance.now(),vel=0;
addEventListener('scroll',function(){
  var h=document.documentElement;
  if(bar)bar.style.width=(scrollY/(h.scrollHeight-h.clientHeight)*100)+'%';
  var now=performance.now(),dt=now-lastT||1;
  var dv=(scrollY-last)/dt;last=scrollY;lastT=now;
  vel+=(dv-vel)*.1;
  if(track)track.style.setProperty('--skew',Math.max(-4,Math.min(4,vel*14)).toFixed(2)+'deg');
  if(title){var w=800-Math.min(300,Math.abs(vel)*900);
    title.style.fontVariationSettings="'wght' "+Math.round(w);}
},{passive:true});

/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(x){io.observe(x);});

/* ---------- scramble ---------- */
var chars='АБВГДЕЖЗИКЛМНОПРСТУФХЦ#/<>*+';
document.querySelectorAll('[data-scramble]').forEach(function(el){
  var original=el.textContent,timer;
  el.addEventListener('mouseenter',function(){
    var frame=0;clearInterval(timer);
    timer=setInterval(function(){
      el.textContent=original.split('').map(function(c,i){
        if(c===' '||c==='.')return c;
        if(i<frame/2)return original[i];
        return chars[Math.floor(Math.random()*chars.length)];}).join('');
      frame++;
      if(frame/2>=original.length){clearInterval(timer);el.textContent=original;}
    },30);
  });
  el.addEventListener('mouseleave',function(){clearInterval(timer);el.textContent=original;});
});

/* ---------- magnetic ---------- */
document.querySelectorAll('.magnetic,.btn').forEach(function(btn){
  btn.addEventListener('mousemove',function(e){
    var r=btn.getBoundingClientRect();
    var x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
    btn.style.transform='translate('+(x*.25)+'px,'+(y*.3)+'px)';});
  btn.addEventListener('mouseleave',function(){btn.style.transform='translate(0,0)';
    btn.style.transition='transform .6s cubic-bezier(.16,1,.3,1)';
    setTimeout(function(){btn.style.transition='';},600);});
});

/* ---------- marquee seamless ---------- */
var mt=document.getElementById('mtrack');
if(mt)mt.innerHTML+=mt.innerHTML;

/* ---------- burger ---------- */
var burger=document.querySelector('.burger');
if(burger)burger.addEventListener('click',function(){document.body.classList.toggle('menu-open');});
document.querySelectorAll('.mobile-menu a').forEach(function(a){
  a.addEventListener('click',function(){document.body.classList.remove('menu-open');});});

/* ---------- theme switcher (3 варианта) ---------- */
var THEMES=['noir','ivory','ultra'];
var current=localStorage.getItem('laguna-theme')||'noir';
function applyTheme(name){
  current=name;localStorage.setItem('laguna-theme',name);
  document.querySelectorAll('link[data-theme]').forEach(function(l){
    l.disabled=(l.getAttribute('data-theme')!==name);});
  var btn=document.getElementById('themeName');if(btn)btn.textContent=name;
}
document.querySelectorAll('link[data-theme]').forEach(function(l){l.disabled=true;});
applyTheme(THEMES.indexOf(current)>-1?current:'noir');
var themeBtn=document.getElementById('themeBtn');
if(themeBtn)themeBtn.addEventListener('click',function(){
  applyTheme(THEMES[(THEMES.indexOf(current)+1)%THEMES.length]);});

/* ---------- form ---------- */
var form=document.getElementById('requestForm');
if(form){
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    var name=form.querySelector('#f-name'),phone=form.querySelector('#f-phone'),msg=form.querySelector('#f-msg');
    [name,phone,msg].forEach(function(f){f.closest('.field').classList.remove('invalid');});
    if(name.value.trim().length<2){name.closest('.field').classList.add('invalid');ok=false;}
    if(!/^[\d+\s()\-]{10,}$/.test(phone.value.trim())){phone.closest('.field').classList.add('invalid');ok=false;}
    if(msg.value.trim().length<10){msg.closest('.field').classList.add('invalid');ok=false;}
    var note=document.getElementById('formNote');
    if(!ok){note.textContent='Проверьте выделенные поля';note.classList.remove('ok');return;}
    var body='Имя: '+name.value.trim()+'%0D%0AТелефон: '+encodeURIComponent(phone.value.trim())+
      '%0D%0AБюджет: '+encodeURIComponent(form.querySelector('#f-budget').value)+
      '%0D%0A%0D%0A'+encodeURIComponent(msg.value.trim());
    location.href='mailto:hello@laguna.studio?subject='+encodeURIComponent('Заявка с сайта Laguna')+'&body='+body;
    note.textContent='Открываем почту… Если письмо не создалось — напишите нам в Telegram: @laguna_studio';
    note.classList.add('ok');
    form.reset();
  });
}

/* ---------- WebGL aurora (Three.js) ---------- */
(function(){
  var canvas=document.getElementById('webgl');
  if(!canvas||!window.THREE)return;
  var renderer;
  try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false,alpha:true});}
  catch(e){return;}
  var hero=canvas.parentElement;
  var scene=new THREE.Scene();
  var cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  var uni={uTime:{value:0},uRes:{value:new THREE.Vector2(1,1)},
           uMouse:{value:new THREE.Vector2(.5,.5)},
           uC1:{value:new THREE.Color(0xd6f74f)},
           uC2:{value:new THREE.Color(0x8b7bff)},
           uC3:{value:new THREE.Color(0x6ee7f0)}};
  var mat=new THREE.ShaderMaterial({
    uniforms:uni,transparent:true,
    vertexShader:'void main(){gl_Position=vec4(position,1.0);}',
    fragmentShader:[
      'precision highp float;',
      'uniform float uTime;uniform vec2 uRes,uMouse;uniform vec3 uC1,uC2,uC3;',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      ' return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.05;a*=.5;}return v;}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/uRes.xy;uv.x*=uRes.x/uRes.y;',
      ' float t=uTime*.06;',
      ' vec2 q=vec2(fbm(uv*1.6+t),fbm(uv*1.6-t*.7));',
      ' vec2 r=vec2(fbm(uv*1.6+q*1.8+vec2(1.7,9.2)+t*.4),fbm(uv*1.6+q*1.8+vec2(8.3,2.8)-t*.3));',
      ' float f=fbm(uv*1.6+r*1.6);',
      ' vec2 m=uMouse;m.x*=uRes.x/uRes.y;',
      ' float md=exp(-distance(uv,m)*2.2);',
      ' vec3 col=mix(uC2,uC1,clamp(f*f*1.6+md*.5,0.,1.));',
      ' col=mix(col,uC3,clamp(length(q)*.7,0.,1.)*.6);',
      ' float a=clamp(pow(f,2.4)*1.1+md*.22,0.,.85);',
      ' gl_FragColor=vec4(col*.9,a);}'
    ].join('\n')
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
  function resize(){
    var w=hero.clientWidth,h=hero.clientHeight,dpr=Math.min(devicePixelRatio,1.5);
    renderer.setSize(w,h,false);renderer.setPixelRatio(dpr);
    uni.uRes.value.set(w*dpr,h*dpr);
  }
  resize();addEventListener('resize',resize);
  var tx=.5,ty=.5;
  hero.addEventListener('mousemove',function(e){
    var r=hero.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height;});
  (function anim(t){
    uni.uTime.value=t*.001;
    uni.uMouse.value.x+=(tx-uni.uMouse.value.x)*.05;
    uni.uMouse.value.y+=(ty-uni.uMouse.value.y)*.05;
    renderer.render(scene,cam);requestAnimationFrame(anim);
  })(0);
})();
})();
