/* ==================== GSAP SETUP ==================== */
gsap.registerPlugin(ScrollTrigger);
/* ==================== HERO ENTRANCE ==================== */
window.addEventListener('load', () => {
  // Hero animations
  gsap.from('#heroBadge', { y: 30, opacity: 0, duration: 1, delay: 0.2 });
  gsap.from('#heroTitle', { y: 50, opacity: 0, duration: 1, delay: 0.4 });
  gsap.from('#heroSub', { y: 50, opacity: 0, duration: 1, delay: 0.6 });
  gsap.from('#heroBtns', { y: 50, opacity: 0, duration: 1, delay: 0.8 });
  // Hero parallax
  gsap.to('#heroImg', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
  // Reveal on scroll
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
  });
  // Counters
  gsap.utils.toArray('[data-counter]').forEach(el => {
    const target = parseFloat(el.dataset.counter);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function() {
            const v = this.targets()[0].val;
            el.textContent = target % 1
              ? v.toFixed(1)
              : Math.floor(v).toLocaleString('fa-IR');
          }
        });
      }
    });
  });
});
/* ==================== RESERVE EVENT ==================== */
document.addEventListener('alpine:init', () => {
  window.addEventListener('reserve', (e) => {
    const { name, phone, date, people } = e.detail;
    console.log('📅 رزرو جدید:', { name, phone, date, people });
    alert(`رزرو شما ثبت شد ✅\n${name} عزیز، منتظرتون هستیم!`);
    // TODO: ارسال به سرور
  });
});