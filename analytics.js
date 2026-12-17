// Troque apenas o valor entre aspas pelo ID de medição da sua propriedade GA4.
const measurementId = "G-16574460741";
if (/^G-[A-Z0-9]{5,20}$/.test(measurementId)) {
 const pref='metricas-'+measurementId;
 const panel=document.createElement('aside');
 panel.setAttribute('aria-label','Preferências de estatísticas');
 panel.innerHTML='<article><h2>Permitir estatísticas de uso?</h2><p>O Google Analytics usa cookies e identificadores para medir acessos, cliques em Instalar, instalações compatíveis e aberturas em modo aplicativo. Pode registrar dispositivo e localização aproximada. Os eventos não incluem seus lançamentos financeiros. Você pode recusar e usar o app normalmente.</p><p><a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noopener">Privacidade do Google</a></p><div class="row"><button>Recusar</button><button>Permitir</button></div></article>';
 const prefs=document.createElement('button');
 prefs.textContent='Privacidade';
 document.querySelector('footer').append(prefs);
 document.querySelector('main').before(panel);
 prefs.onclick=()=>{panel.hidden=false;panel.scrollIntoView()};
 let allowed=false,started=false;
 function event(name){if(allowed)window.dataLayer.push((function(){return arguments})('event',name))}
 function start(){
  allowed=true;window['ga-disable-'+measurementId]=false;
  if(started)return;
  started=true;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  gtag('js',new Date());
  gtag('config',measurementId,{page_location:location.origin+location.pathname,page_referrer:'',page_title:'Minhas Contas',allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'mcstats',cookie_domain:'none',cookie_path:new URL('./',location.href).pathname});
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;document.head.append(tag);
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)event('abertura_instalado');
 }
 function choose(yes){
  panel.hidden=true;
  try{localStorage.setItem(pref,yes?'sim':'nao')}catch{}
  if(yes)return start();
  allowed=false;window['ga-disable-'+measurementId]=true;
  document.cookie.split(';').map(s=>s.trim().split('=')[0]).filter(n=>n.startsWith('mcstats')).forEach(n=>{document.cookie=n+'=; Max-Age=0; Path='+new URL('./',location.href).pathname});
 }
 panel.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>choose(i===1));
 document.querySelector('header button').addEventListener('click',()=>event('clique_instalar'));
 window.addEventListener('appinstalled',()=>event('instalacao_confirmada'));
 try{const choice=localStorage.getItem(pref);panel.hidden=!!choice;if(choice==='sim')start()}catch{}
}
