
// Basic interactivity for nav toggle, slideshow and contact form
document.addEventListener('DOMContentLoaded', function(){
  // Nav toggle for mobile
  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const nav = document.querySelector('.navlinks');
      if(nav.style.display === 'flex') nav.style.display = '';
      else nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
    });
  });

  // Slideshow logic
  const slides = Array.from(document.querySelectorAll('.slide'));
  let idx = 0;
  const show = (i)=>{
    slides.forEach((s,si)=> s.classList.toggle('active', si===i));
  };
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  if(prev) prev.addEventListener('click', ()=>{ idx = (idx-1+slides.length)%slides.length; show(idx); });
  if(next) next.addEventListener('click', ()=>{ idx = (idx+1)%slides.length; show(idx); });

  // Auto-rotate
  setInterval(()=>{ idx = (idx+1)%slides.length; show(idx); }, 6000);

  // Footer year
  const years = ['year','year2','year3','year4','year5'];
  years.forEach(id=>{ document.querySelectorAll('#'+id).forEach(el=>el.textContent = new Date().getFullYear()); });

  // Contact form demo handler
  window.submitContact = function(e){
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
    if(!name || !email || !message){ status.textContent = 'Please complete all fields.'; return false; }
    status.textContent = 'Thanks — your message has been received (demo).';
    form.reset();
    return false;
  };
});
