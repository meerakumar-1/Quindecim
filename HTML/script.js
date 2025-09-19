(function(){
  const toggle = document.getElementById('mobile-toggle');
  const nav = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    nav.classList.toggle('mobile-open');
    toggle.classList.toggle('open');
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize(){
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function rand(min,max){ return Math.random()*(max-min)+min; }

  function createParticles(){
    particles = [];
    const count = Math.max(18, Math.floor((w*h)/10000)); 
    for(let i=0;i<count;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        r: rand(0.6,2.8),
        vx: rand(-0.12,0.12),
        vy: rand(-0.03,0.05),
        alpha: rand(0.02,0.18),
        drift: rand(0.2,2)
      });
    }
  }
  createParticles();
  window.addEventListener('resize', createParticles);

  function draw(){
    ctx.clearRect(0,0,w,h);
    for(const p of particles){
      p.x += p.vx;
      p.y += p.vy + Math.sin(Date.now()/10000 + p.drift)*0.12;
      if(p.x > w + 20) p.x = -20;
      if(p.x < -20) p.x = w + 20;
      if(p.y > h + 40) p.y = -40;

      ctx.beginPath();
      ctx.fillStyle = `rgba(150,150,170,${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  const heroBg = document.querySelector('.hero-bg');
  let lmX = 0, lmY = 0;
  window.addEventListener('mousemove', (e) => {
    const cx = e.clientX / window.innerWidth - 0.5;
    const cy = e.clientY / window.innerHeight - 0.5;
    lmX += (cx - lmX) * 0.06;
    lmY += (cy - lmY) * 0.06;
    heroBg.style.transform = `scale(1.06) translate(${lmX*18}px, ${-lmY*10}px)`;
  });

  document.addEventListener('click', (ev) => {
    if(!ev.target.closest('.nav-inner')) nav.classList.remove('mobile-open');
  });

})();
