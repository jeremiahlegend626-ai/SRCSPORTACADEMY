document.querySelector('.hamburger').onclick=()=>document.querySelector('.nav-links').classList.toggle('show');
document.querySelectorAll('.accordion').forEach(a=>a.onclick=()=>a.nextElementSibling.classList.toggle('show'));
let v=+localStorage.getItem('visits')||0;localStorage.setItem('visits',++v); if(visitor) visitor.textContent='Visitor #'+v;
regForm?.addEventListener('submit',e=>{e.preventDefault();msg.textContent=(p1.value===p2.value&&cap.value=='7')?'Registration Successful! Confirmation email sent.':'Check passwords/CAPTCHA';});
bookForm?.addEventListener('submit',e=>{e.preventDefault();bookMsg.textContent='Booking submitted. Confirmation email simulated.';});
