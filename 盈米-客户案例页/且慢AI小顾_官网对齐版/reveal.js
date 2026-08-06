const revealItems = document.querySelectorAll('.reveal-up, .reveal-right');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.14,
    rootMargin: '0px 0px -6% 0px'
  });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// 安全兜底：若观察器异常导致元素未显示，2.5s 后强制显示，避免整页空白
setTimeout(function () {
  document.querySelectorAll('.reveal-up, .reveal-right').forEach(function (e) {
    e.classList.add('is-visible');
  });
}, 2500);
