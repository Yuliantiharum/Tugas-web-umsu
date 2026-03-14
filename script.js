document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.stat-angka');

  // FUNGSI ANIMASI ANGKA
  const runCount = (el) => {
    const target = +el.getAttribute('data-target');
    const count = +el.innerText;
    const increment = target / 100; // Kecepatan gerak

    if (count < target) {
      el.innerText = Math.ceil(count + increment);
      setTimeout(() => runCount(el), 25);
    } else {
      el.innerText = target;
    }
  };

  // OBSERVER UNTUK DETEKSI SCROLL
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCount(entry.target);
          observer.unobserve(entry.target); // Hanya jalan sekali saat di-scroll
        }
      });
    },
    { threshold: 0.7 } // Angka mulai gerak saat 70% bagian terlihat
  );

  counters.forEach((c) => observer.observe(c));

  // LOGIKA DARK MODE
  const darkBtn = document.getElementById('dark-toggle');
  darkBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');

    // Ubah teks tombol
    if (document.body.classList.contains('dark-theme')) {
      darkBtn.innerText = 'Light Mode';
    } else {
      darkBtn.innerText = 'Dark Mode';
    }
  });
});
