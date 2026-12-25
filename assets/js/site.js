// Mobile menu
const btn=document.querySelector('.menu'),nav=document.getElementById('nav');
const setMenu=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
btn.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);btn.focus()}});
matchMedia('(min-width:1061px)').addEventListener('change',e=>e.matches&&setMenu(false));

// Rasakam menu: opens on hover, or with its button for touch and keyboard
const sub=document.querySelector('.has-sub'),tog=document.querySelector('.more-nav');
const setSub=o=>{sub.classList.toggle('open',o);tog.setAttribute('aria-expanded',o)};
tog.addEventListener('click',()=>setSub(!sub.classList.contains('open')));
sub.addEventListener('focusout',e=>{if(!sub.contains(e.relatedTarget))setSub(false)});
document.addEventListener('click',e=>{if(!sub.contains(e.target))setSub(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sub.classList.contains('open')){setSub(false);tog.focus()}});
nav.addEventListener('click',e=>{if(e.target.closest('a')&&nav.classList.contains('open'))setMenu(false)});

// "Be the first to know" form (Rasakam and Space)
// TODO: post the address to the mailing list. Until then, it opens the visitor's own email app
document.querySelectorAll('.notify').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
  f.nextElementSibling.textContent='Your email app should open with this request ready to send.';
  location.href='mailto:peoplestorycollective@gmail.com?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent('Please add me to the list: '+f.elements.email.value)}));
