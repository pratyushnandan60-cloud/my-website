/*
  script.js
  Small, beginner-friendly interactions:
  - Mobile nav toggle
  - Contact form handler (opens mail client via mailto)
  - Small reveal effect for cards using IntersectionObserver
*/

document.addEventListener('DOMContentLoaded', function(){
  // Fill footer year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile navigation toggle
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex'){
      nav.style.display = '';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
      nav.style.background = 'rgba(255,255,255,0.02)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '10px';
    }
  });

  // Contact form: open mail client with prefilled content
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      alert('Please complete all fields before sending.');
      return;
    }
    // Use mailto to open user's email client. Site email is the recipient.
    const recipient = 'pratyushnandan60@gmail.com';
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });

  // Reveal animation for cards (progressive enhancement)
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});

  document.querySelectorAll('.card').forEach(card=>{
    card.style.transition = 'all .6s cubic-bezier(.2,.9,.2,1)';
    card.style.transform = 'translateY(12px)';
    card.style.opacity = '0';
    observer.observe(card);
  });
});
