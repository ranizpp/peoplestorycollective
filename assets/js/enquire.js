// The curtain draws back with each part of the message that is filled in
const form=document.querySelector('.enquiry'),stage=document.querySelector('.stage'),told=form.querySelector('[role=status]');
const need={about:'Choose what you are looking for.',name:'Enter your name.',from:'Enter your email address.',message:'Write a short message.'};
const all=Object.keys(need).map(k=>form.elements[k]),ok=f=>f.value.trim()!==''&&f.validity.valid;
const curtain=()=>stage.dataset.done=all.filter(ok).length;
const check=f=>{const good=ok(f);f.setAttribute('aria-invalid',!good);
  document.getElementById(f.id+'-err').textContent=good?'':f.id==='from'&&f.value.trim()?'Check the email address. It should look like name@example.com.':need[f.id];return good};
// Not listed: ask for a short brief instead
const pick=form.elements.about,msg=form.elements.message,ask=document.querySelector('label[for=message]');
const brief=()=>{const o=pick.value==='It is not listed here';ask.textContent=o?'Briefly tell us what you are looking for':'Tell us more about it';need.message=o?'Tell us briefly what you are looking for.':'Write a short message.';if(msg.getAttribute('aria-invalid')==='true')check(msg)};
pick.addEventListener('change',brief);
all.forEach(f=>{f.addEventListener('input',()=>{curtain();if(f.getAttribute('aria-invalid')==='true')check(f)});f.addEventListener('blur',()=>f.value&&check(f))});
form.addEventListener('submit',e=>{e.preventDefault();const bad=all.filter(f=>!check(f));if(bad.length){bad[0].focus();return}
  const v=k=>form.elements[k].value.trim();told.textContent='Your email app should open with this message ready to send.';
  location.href='mailto:peoplestorycollective@gmail.com?subject='+encodeURIComponent('Enquiry: '+v('about'))+'&body='+encodeURIComponent(v('message')+'\n\n'+v('name')+'\n'+v('from'))});
// Buttons on other pages choose the service
const topic=new URLSearchParams(location.search).get('topic');if([...pick.options].some(o=>o.value&&o.value===topic))pick.value=topic;
brief();
curtain();
