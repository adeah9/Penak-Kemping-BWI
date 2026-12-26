/* ============================================================
   PENAK KEMPING BWI — UI CONCEPT INTERACTIONS
   ============================================================ */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- PRELOADER ---------- */
  const preloader = $('#preloader');
  const preNum = $('#preloaderNum');
  let p = 0;
  const preTimer = setInterval(() => {
    p = Math.min(100, p + Math.ceil(Math.random() * 18));
    if (preNum) preNum.textContent = p;
    if (p >= 100) {
      clearInterval(preTimer);
      setTimeout(() => preloader && preloader.classList.add('done'), 220);
    }
  }, 80);
  window.addEventListener('load', () => setTimeout(() => preloader && preloader.classList.add('done'), 500));

  /* ---------- THEME TOGGLE ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('pkb_ui_theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  $('#soundToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pkb_ui_theme', next);
    showToast(next === 'dark' ? 'Mode gelap aktif 🌙' : 'Mode terang aktif ☀️');
  });

  /* ---------- MOBILE MENU ---------- */
  const menuBtn = $('#menuBtn');
  const mobileMenu = $('#mobileMenu');
  menuBtn?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('locked', open);
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuBtn.classList.remove('open');
    document.body.classList.remove('locked');
  }));

  /* ---------- SCROLL PROGRESS + NAV STATE ---------- */
  const progress = $('#scrollProgress');
  const navWrap = $('#navWrap');
  const heroBg = $('#heroBg');
  const navLinks = $$('.nav-link');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = `${Math.min(100, (y / Math.max(1, h)) * 100)}%`;
      if (heroBg && y < innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.22}px)`;
      if (navWrap) navWrap.style.top = y > 40 ? '10px' : '16px';

      let current = '';
      sections.forEach(sec => {
        if (y >= sec.offsetTop - 220) current = '#' + sec.id;
      });
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === current));
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = $$('.sec-head, .medan-switch, .medan-stage, .dest-card, .kat-tabs, .kat-grid, .bento-card, .cara-left, .step, .testi-card, .cta-card');
  revealEls.forEach(el => el.setAttribute('data-reveal', ''));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = $$('.count');
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const start = performance.now();
      const dur = 1300;
      const tick = now => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterIO.observe(c));

  /* ---------- LIVE CLOCK & RANDOM CONDITION ---------- */
  const liveTime = $('#liveTime');
  const updateClock = () => {
    if (!liveTime) return;
    const now = new Date();
    const wib = new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
    liveTime.textContent = `${String(wib.getHours()).padStart(2, '0')}:${String(wib.getMinutes()).padStart(2, '0')} WIB`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  /* ---------- PILIH MEDAN INTERACTIVE ---------- */
  const MEDAN = {
    ijen: {
      tag: 'MODE 01 · BLUE FIRE',
      title: 'Paket Ijen Komplit',
      desc: 'Berangkat jam 1 pagi dari Pos Paltuding, jalur menanjak 3 km dengan udara dingin menusuk. Semua yang kamu butuhkan sudah kami siapkan biar fokus lihat api biru dan matahari terbit di bibir kawah.',
      img: 'assets/dest-ijen-lake.jpg',
      alt: '2.386 MDPL',
      chip: 'Best time: 01.00 – 05.00 WIB',
      price: 'Rp 60.000',
      list: ['Trekking pole', 'Masker gas', 'Sepatu gunung', 'Sarung tangan', 'Headlamp', 'Jaket gorpcore', 'Celana gunung'],
      cta: '#paket'
    },
    camp: {
      tag: 'MODE 02 · KEMPING SANTAI',
      title: 'Kemping Ceria 1',
      desc: 'Tidak perlu mahir pasang tenda. Paket ini sudah lengkap untuk 4–5 orang: tenda 2 layer, kompor + gas + nesting, matras, sleeping bag, dan headlamp. Tinggal datang, bakar api, dan nikmati malam.',
      img: 'assets/camp-kumbolo.jpg',
      alt: '1.200 MDPL',
      chip: 'Best time: 15.00 – 06.00 WIB',
      price: 'Rp 90.000',
      list: ['Tenda 2 layer 4–5P', 'Kompor + gas + nesting', 'Matras tidur 2 pcs', 'Sleeping bag 2 pcs', 'Headlamp 2 pcs'],
      cta: '#paket'
    },
    piknik: {
      tag: 'MODE 03 · PIKNIK ESTETIK',
      title: 'Paket Kencan & Ngeteh',
      desc: 'Suasana sore di hutan pinus atau tepi pantai, ditemani teh hangat dan panggangan kecil. Kami siapkan set piknik estetik lengkap dengan kursi, meja, dan perlengkapan makan kayu.',
      img: 'assets/dest-bukit-asah.jpg',
      alt: 'SEA LEVEL',
      chip: 'Best time: 15.30 – 18.30 WIB',
      price: 'Rp 25.000',
      list: ['Kursi lipat glamping 2 pcs', 'Meja box 1 pcs', 'Tea set picnic', 'Teko kemping', 'Alat makan kayu', 'Bunga & alas kanvas'],
      cta: '#paket'
    }
  };

  const stage = $('#medanStage');
  const setMedan = (key, btn) => {
    const d = MEDAN[key];
    if (!d || !stage) return;
    $$('.medan-btn').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active);
    });
    stage.classList.add('switching');
    setTimeout(() => {
      $('#medanImg').src = d.img;
      $('#medanImg').alt = d.title;
      $('#medanTag').textContent = d.tag;
      $('#medanTitle').textContent = d.title;
      $('#medanDesc').textContent = d.desc;
      $('#medanAltitude').textContent = d.alt;
      $('#medanChip').textContent = d.chip;
      $('#medanPrice').innerHTML = `${d.price}<small>/hari</small>`;
      $('#medanList').innerHTML = d.list.map(item => `<li>${item}</li>`).join('');
      $('#medanCta').setAttribute('href', d.cta);
      stage.classList.remove('switching');
    }, 180);
  };
  $$('.medan-btn').forEach(btn => btn.addEventListener('click', () => setMedan(btn.dataset.mode, btn)));
  setMedan('ijen', $('.medan-btn[data-mode="ijen"]'));

  /* ---------- KATALOG PREVIEW DATA ---------- */
  const KATALOG = [
    { name: 'Tenda 2 Layer 4-5P Tendaki Borneo', price: 45000, cat: 'Tenda', desc: 'Kapasitas 4–5 orang, double layer', emoji: '⛺', img: 'assets/camp-danau.jpg' },
    { name: 'Tenda 2 Layer 2P Quechua MH100', price: 30000, cat: 'Tenda', desc: 'Kapasitas 2 orang, ringan & cepat pasang', emoji: '⛺', img: 'assets/hero-ijen.jpg' },
    { name: 'Carrier Toba 60L', price: 25000, cat: 'Carrier', desc: 'Keril Arei Toba 60L, nyaman untuk 3H2M', emoji: '🎒' },
    { name: 'Carrier Horus 40L', price: 20000, cat: 'Carrier', desc: 'Zarventure Horus 40L untuk tektok', emoji: '🎒' },
    { name: 'Sleeping Bag', price: 10000, cat: 'Camping', desc: 'Hangat untuk suhu gunung 5–10°C', emoji: '🛏️' },
    { name: 'Kursi Lipat Glamping', price: 20000, cat: 'Camping', desc: 'Nyaman, kokoh, cocok untuk ngecamp santai', emoji: '🪑' },
    { name: 'Grill Komplit', price: 35000, cat: 'Masak', desc: 'Grill pan 34cm + kompor + gas + alat makan', emoji: '🍳', img: 'assets/paket-grill-komplit.jpeg' },
    { name: 'Kompor Koper', price: 15000, cat: 'Masak', desc: 'Kompor portable koper untuk masak di tenda', emoji: '🔥' },
    { name: 'Keranjang Besar', price: 15000, cat: 'Piknik', desc: 'Keranjang piknik rotan estetik', emoji: '🧺' },
    { name: 'Alas Kanvas Polos', price: 15000, cat: 'Piknik', desc: 'Alas piknik kanvas tebal', emoji: '🧺' },
    { name: 'Aerostreet High 43', price: 15000, cat: 'Sepatu', desc: 'Sepatu gunung high-cut ukuran 43', emoji: '🥾', img: 'assets/aerostreet-high.jpeg' },
    { name: 'Broadstone Low 37', price: 15000, cat: 'Sepatu', desc: 'Sepatu gunung low-cut ukuran 37', emoji: '🥾', img: 'assets/broadstone-low-37.jpeg' }
  ];

  const grid = $('#katGrid');
  const katCount = $('#katCount');
  let activeCat = 'Semua';
  let query = '';

  const fmtRp = n => 'Rp ' + n.toLocaleString('id-ID');

  const renderKatalog = () => {
    if (!grid) return;
    const q = query.trim().toLowerCase();
    const list = KATALOG.filter(it => {
      const matchCat = activeCat === 'Semua' || it.cat === activeCat;
      const matchQ = !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (katCount) katCount.textContent = `Menampilkan ${list.length} item preview`;
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 0;color:var(--ink-3)">Belum ada item yang cocok. Coba kata kunci lain 🔍</div>`;
      return;
    }
    grid.innerHTML = list.map((it, i) => `
      <article class="kat-card" style="animation-delay:${i * 45}ms">
        <div class="kat-thumb">
          ${it.img ? `<img src="${it.img}" alt="${it.name}" loading="lazy">` : `<span class="kat-emoji">${it.emoji}</span>`}
          <span class="kat-cat">${it.cat}</span>
        </div>
        <div class="kat-body">
          <div class="kat-name">${it.name}</div>
          <div class="kat-desc">${it.desc}</div>
          <div class="kat-foot">
            <div class="kat-price">${fmtRp(it.price)}<small>/hari</small></div>
            <button class="kat-add" aria-label="Tambah ${it.name}" data-add-demo="${it.name}" data-price="${it.price}">+</button>
          </div>
        </div>
      </article>`).join('');
  };
  renderKatalog();

  $$('.kat-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.kat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCat = tab.dataset.cat;
    renderKatalog();
  }));
  $('#katSearch')?.addEventListener('input', e => { query = e.target.value; renderKatalog(); });

  /* ---------- DEMO CART ---------- */
  const demoCart = $('#demoCart');
  const dcCount = $('#dcCount');
  const cart = [];
  let toastTimer;
  const showToast = msg => {
    const t = $('#toast');
    if (!t) return;
    $('#toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };
  window.showToast = showToast;

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-add-demo]');
    if (!btn) return;
    const name = btn.dataset.addDemo;
    const price = Number(btn.dataset.price) || 35000;
    const existing = cart.find(c => c.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    updateDemoCart();
    showToast(`✓ ${name} masuk keranjang preview`);
  });

  const updateDemoCart = () => {
    const qty = cart.reduce((s, c) => s + c.qty, 0);
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    if (dcCount) dcCount.textContent = `${qty} item · ${fmtRp(total)}/hari`;
    if (demoCart) demoCart.classList.toggle('show', qty > 0);
  };
  $('#dcBtn')?.addEventListener('click', () => {
    if (!cart.length) return;
    const summary = cart.map(c => `${c.name} x${c.qty}`).join(', ');
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const msg = encodeURIComponent(`Halo Penak Kemping BWI! Saya mau sewa:\n${summary}\nTotal estimasi: ${fmtRp(total)}/hari`);
    window.open(`https://wa.me/6281333758178?text=${msg}`, '_blank', 'noopener');
  });

  /* ---------- SUBTLE 3D TILT ---------- */
  const canTilt = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (canTilt) {
    $$('[data-tilt]').forEach(card => {
      card.style.transformStyle = 'preserve-3d';
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- HERO PARALLAX ON POINTER ---------- */
  if (canTilt) {
    const hero = $('#hero');
    hero?.addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - 0.5) * 14;
      const y = (e.clientY / innerHeight - 0.5) * 10;
      const img = $('#heroImg');
      if (img) img.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
    });
  }
})();
