/* ============================================================
   PENAK KEMPING BWI — PROFILE UI CONCEPT V2
   Interactions: Preloader, Trip Planner, Medan, Katalog,
   Cart Drawer, WhatsApp Checkout, Theme, Scroll Reveal
   ============================================================ */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmtRp = n => 'Rp ' + Number(n).toLocaleString('id-ID');
  const WA_NUMBER = '6281333758178';

  /* ---------- PRELOADER ---------- */
  const preloader = $('#preloader');
  const preNum = $('#preloaderNum');
  const skipPre = location.search.includes('nopre');
  let p = 0;
  const preTimer = skipPre ? null : setInterval(() => {
    p = Math.min(100, p + Math.ceil(Math.random() * 18));
    if (preNum) preNum.textContent = p;
    if (p >= 100) {
      clearInterval(preTimer);
      setTimeout(() => preloader && preloader.classList.add('done'), 220);
    }
  }, 80);
  if (skipPre && preloader) preloader.style.display = 'none';
  window.addEventListener('load', () => setTimeout(() => preloader && preloader.classList.add('done'), 600));

  /* ---------- TOAST ---------- */
  let toastTimer;
  const showToast = msg => {
    const t = $('#toast');
    if (!t) return;
    $('#toastMsg').textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2300);
  };

  /* ---------- THEME TOGGLE ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('pkb_ui_theme_v2');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  $('#themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pkb_ui_theme_v2', next);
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
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('locked');
  }));

  /* ---------- SCROLL PROGRESS + NAV STATE + BACK TO TOP ---------- */
  const progress = $('#scrollProgress');
  const navWrap = $('#navWrap');
  const heroBg = $('#heroBg');
  const toTop = $('#toTop');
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
      if (heroBg && y < innerHeight * 1.2) heroBg.style.transform = `translateY(${y * 0.2}px)`;
      if (navWrap) navWrap.style.top = y > 40 ? '10px' : '16px';
      if (toTop) toTop.classList.toggle('show', y > 600);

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
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- REVEAL ON SCROLL ---------- */
  const revealEls = $$('.sec-head, .medan-switch, .medan-stage, .dest-card, .kat-tabs, .kat-grid, .bento-card, .cara-left, .step, .testi-card, .faq-item, .cta-card');
  revealEls.forEach(el => el.setAttribute('data-reveal', ''));
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => io.observe(el));
  // Ensure elements already in viewport or on hash jump are revealed
  const revealInView = () => {
    revealEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 1.15 && r.bottom > -80) el.classList.add('in');
    });
  };
  setTimeout(revealInView, 120);
  setTimeout(revealInView, 600);
  window.addEventListener('hashchange', () => setTimeout(revealInView, 120));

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

  /* ---------- LIVE CLOCK ---------- */
  const liveTime = $('#liveTime');
  const updateClock = () => {
    if (!liveTime) return;
    const now = new Date();
    const wib = new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
    liveTime.textContent = `${String(wib.getHours()).padStart(2, '0')}:${String(wib.getMinutes()).padStart(2, '0')} WIB`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  /* ---------- HERO WORD ROTATOR ---------- */
  const rotator = $('#heroRotator');
  const WORDS = ['petualangan', 'kemah seru', 'sunrise', 'petualangan'];
  let wordIdx = 0;
  setInterval(() => {
    if (!rotator) return;
    wordIdx = (wordIdx + 1) % WORDS.length;
    rotator.classList.remove('swap');
    void rotator.offsetWidth;
    rotator.textContent = WORDS[wordIdx];
    rotator.classList.add('swap');
  }, 2800);

  /* ---------- LIVE WEATHER (Open-Meteo, tanpa API key) ---------- */
  const WEATHER_TTL = 10 * 60 * 1000;
  const weatherCache = new Map();
  const WMO = {
    0: 'Cerah', 1: 'Cerah berawan', 2: 'Berawan sebagian', 3: 'Mendung',
    45: 'Berkabut', 48: 'Kabut beku',
    51: 'Gerimis ringan', 53: 'Gerimis', 55: 'Gerimis lebat',
    56: 'Gerimis beku ringan', 57: 'Gerimis beku',
    61: 'Hujan ringan', 63: 'Hujan sedang', 65: 'Hujan lebat',
    66: 'Hujan beku ringan', 67: 'Hujan beku',
    71: 'Salju ringan', 73: 'Salju sedang', 75: 'Salju lebat', 77: 'Butiran salju',
    80: 'Hujan lokal ringan', 81: 'Hujan lokal', 82: 'Hujan lokal lebat',
    85: 'Hujan salju ringan', 86: 'Hujan salju lebat',
    95: 'Badai petir', 96: 'Badai petir + hujan es', 99: 'Badai petir lebat'
  };
  const wmoDesc = code => WMO[code] || 'Cuaca terkini';
  const hhmm = iso => (iso || '').slice(11, 16) || '--:--';
  const fmtNum = (n, d = 0) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  const fetchWeather = async (lat, lon) => {
    if (lat == null || lon == null) return null;
    const key = `${Number(lat).toFixed(4)},${Number(lon).toFixed(4)}`;
    const cached = weatherCache.get(key);
    if (cached && Date.now() - cached.at < WEATHER_TTL) return cached.data;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
        '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
        '&timezone=Asia%2FJakarta&forecast_days=1';
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const c = j.current || {}, d = j.daily || {};
      if (typeof c.temperature_2m !== 'number') throw new Error('Payload tidak valid');
      const data = {
        temp: c.temperature_2m, feels: c.apparent_temperature, hum: c.relative_humidity_2m,
        wind: c.wind_speed_10m, code: c.weather_code, desc: wmoDesc(c.weather_code),
        max: d.temperature_2m_max?.[0], min: d.temperature_2m_min?.[0],
        rain: d.precipitation_probability_max?.[0],
        sunrise: hhmm(d.sunrise?.[0]), sunset: hhmm(d.sunset?.[0]),
        updated: hhmm(c.time || new Date().toISOString())
      };
      weatherCache.set(key, { at: Date.now(), data });
      return data;
    } catch (err) {
      return cached ? cached.data : null;
    }
  };
  const BWI_CITY = { lat: -8.2325, lon: 114.35755 };
  const updateHeroLive = async () => {
    const tempEl = $('#liveTemp'), descEl = $('#liveDesc'), subEl = $('#liveSub');
    if (!tempEl) return;
    const data = await fetchWeather(BWI_CITY.lat, BWI_CITY.lon);
    if (!data) {
      tempEl.textContent = '--°';
      if (descEl) descEl.textContent = 'Data live tidak tersedia — cek koneksi';
      return;
    }
    tempEl.textContent = `${Math.round(data.temp)}°`;
    const rainTxt = typeof data.rain === 'number' ? ` · Hujan ${Math.round(data.rain)}%` : '';
    if (descEl) descEl.textContent = `${data.desc} · Angin ${fmtNum(data.wind)} km/j · Lembap ${Math.round(data.hum)}%`;
    if (subEl) subEl.textContent = `H ${Math.round(data.max)}° / L ${Math.round(data.min)}°${rainTxt} · Terbit ${data.sunrise} · Terbenam ${data.sunset}`;
  };
  updateHeroLive();
  setInterval(updateHeroLive, WEATHER_TTL);

  /* ---------- HERO TRIP PLANNER ---------- */
  const TRIPS = {
    ijen: {
      img: 'assets/dest-ijen-lake.jpg', alt: 'Kawah Ijen', height: '2.386 MDPL',
      temp: '12°C', time: '01.00–05.00', vibe: 'Tektok',
      lat: -8.058, lon: 114.242,
      pack: 'Paket Ijen Komplit · Rp 60rb', addName: 'Paket Ijen Komplit', price: 60000,
      medanMode: 'ijen'
    },
    rante: {
      img: 'assets/dest-rante.jpg', alt: 'Gunung Ranti', height: '2.601 MDPL',
      temp: '10°C', time: '04.00–07.00', vibe: 'Kemah',
      lat: -8.0995, lon: 114.2141,
      pack: 'Paket Ranti Ber-2 · Rp 115rb', addName: 'Paket Ranti Ber-2', price: 115000,
      medanMode: 'camp'
    },
    baluran: {
      img: 'assets/dest-baluran-2.jpg', alt: 'Baluran Savana', height: 'SAVANA · 1.247 MDPL',
      temp: '29°C', time: '06.00–10.00', vibe: 'Road trip',
      lat: -7.833, lon: 114.367,
      pack: 'Grill Komplit · Rp 35rb', addName: 'Grill Komplit', price: 35000,
      medanMode: 'piknik'
    },
    asmoro: {
      img: 'assets/dest-bukit-asah.jpg', alt: 'Puncak Asmoro Gombengsari', height: '650 MDPL',
      temp: '22°C', time: '16.00–18.30', vibe: 'Piknik',
      lat: -8.135981, lon: 114.327915,
      pack: 'Paket Bersantai · Rp 40rb', addName: 'Paket Bersantai', price: 40000,
      medanMode: 'piknik'
    },
    djawatan: {
      img: 'assets/dest-djawatan.jpg', alt: 'De Djawatan', height: 'HUTAN TREM BESI',
      temp: '25°C', time: '08.00–16.30', vibe: 'Piknik',
      lat: -8.4314, lon: 114.2264,
      pack: 'Paket Bersantai · Rp 40rb', addName: 'Paket Bersantai', price: 40000,
      medanMode: 'piknik'
    },
    merah: {
      img: 'assets/dest-pulau-merah.jpg', alt: 'Pulau Merah', height: 'PANTAI SELATAN',
      temp: '29°C', time: '15.00–18.00', vibe: 'Sunset',
      lat: -8.5987, lon: 113.9961,
      pack: 'Grill Komplit · Rp 35rb', addName: 'Grill Komplit', price: 35000,
      medanMode: 'piknik'
    }
  };
  let currentTrip = 'ijen';
  const tripVisual = $('#tripImg')?.parentElement;
  const setTrip = key => {
    const t = TRIPS[key];
    if (!t) return;
    currentTrip = key;
    $$('.trip-chip').forEach(c => c.classList.toggle('active', c.dataset.trip === key));
    tripVisual?.classList.add('switching');
    setTimeout(() => {
      if (currentTrip !== key) return;
      $('#tripImg').src = t.img;
      $('#tripImg').alt = t.alt;
      $('#tripAlt').textContent = t.height;
      $('#tripTemp').textContent = t.temp;
      $('#tripTime').textContent = t.time;
      $('#tripVibe').textContent = t.vibe;
      $('#tripPack').textContent = t.pack;
      tripVisual?.classList.remove('switching');
    }, 160);
    // Live suhu untuk destinasi terpilih (fallback ke estimasi statis)
    fetchWeather(t.lat, t.lon).then(data => {
      if (!data || currentTrip !== key) return;
      const el = $('#tripTemp');
      if (el) el.textContent = `${fmtNum(data.temp, 1)}°C`;
    });
    // sync medan stage too
    setMedan(t.medanMode);
  };
  $$('.trip-chip').forEach(c => c.addEventListener('click', () => setTrip(c.dataset.trip)));
  $('#tripGo')?.addEventListener('click', () => {
    const t = TRIPS[currentTrip];
    addToCart(t.addName, t.price, '📦');
    openCart();
  });

  /* ---------- PILIH MEDAN INTERACTIVE ---------- */
  const MEDAN = {
    ijen: {
      tag: 'MODE 01 · BLUE FIRE',
      title: 'Paket Ijen Komplit',
      desc: 'Berangkat jam 1 pagi dari Pos Paltuding, jalur menanjak 3 km dengan udara dingin menusuk. Semua yang kamu butuhkan sudah kami siapkan biar fokus lihat api biru dan matahari terbit di bibir kawah.',
      img: 'assets/dest-ijen-lake.jpg',
      alt: '2.386 MDPL',
      chip: 'Best time: 01.00 – 05.00 WIB',
      price: 'Rp 60.000', priceNum: 60000,
      list: ['Trekking pole', 'Masker gas', 'Sepatu gunung', 'Sarung tangan', 'Headlamp', 'Jaket gorpcore', 'Celana gunung'],
      cta: '#paket'
    },
    camp: {
      tag: 'MODE 02 · KEMPING SANTAI',
      title: 'Kemping Ceria 1',
      desc: 'Tidak perlu mahir pasang tenda. Paket ini sudah lengkap untuk 4–5 orang: tenda 2 layer, kompor + gas + nesting, matras, sleeping bag, dan headlamp. Tinggal datang, bakar api, dan nikmati malam.',
      img: 'assets/camp-kumbolo.jpg',
      alt: '500–2.600 MDPL',
      chip: 'Best time: 15.00 – 06.00 WIB',
      price: 'Rp 90.000', priceNum: 90000,
      list: ['Tenda 2 layer 4–5P', 'Kompor + gas + nesting', 'Matras tidur 2 pcs', 'Sleeping bag 2 pcs', 'Headlamp 2 pcs'],
      cta: '#paket'
    },
    piknik: {
      tag: 'MODE 03 · PIKNIK ESTETIK',
      title: 'Paket Kencan & Ngeteh',
      desc: 'Suasana sore di hutan pinus atau tepi pantai, ditemani teh hangat dan panggangan kecil. Kami siapkan set piknik estetik lengkap dengan kursi, meja, dan perlengkapan makan kayu.',
      img: 'assets/dest-pulau-merah.jpg',
      alt: 'PANTAI SELATAN · 0 MDPL',
      chip: 'Best time: 15.30 – 18.30 WIB',
      price: 'Rp 25.000', priceNum: 25000,
      list: ['Kursi lipat glamping 2 pcs', 'Meja box 1 pcs', 'Tea set picnic', 'Teko kemping', 'Alat makan kayu', 'Bunga & alas kanvas'],
      cta: '#paket'
    }
  };
  const stage = $('#medanStage');
  let currentMedan = 'ijen';
  function setMedan(key, btn) {
    const d = MEDAN[key];
    if (!d || !stage) return;
    currentMedan = key;
    $$('.medan-btn').forEach(b => {
      const active = btn ? b === btn : b.dataset.mode === key;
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
  }
  $$('.medan-btn').forEach(btn => btn.addEventListener('click', () => setMedan(btn.dataset.mode, btn)));
  setMedan('ijen', $('.medan-btn[data-mode="ijen"]'));
  setTrip('ijen');
  $('#medanAdd')?.addEventListener('click', () => {
    const d = MEDAN[currentMedan];
    addToCart(d.title, d.priceNum, '⛺');
    openCart();
  });

  /* ---------- DESTINASI BANYUWANGI & SEKITAR (13 DESTINASI) ---------- */
  const DEST_CATS = {
    gunung: 'Gunung & Kawah',
    pantai: 'Pantai & Pulau',
    hutan: 'Hutan & Air Terjun',
    budaya: 'Budaya & Desa'
  };

  const DESTINASI = [
    {
      id: 'ijen', name: 'Kawah Ijen', cat: 'gunung', size: 'tall',
      img: 'assets/hero-ijen.jpg', alt: 'Kawah Ijen saat matahari terbit',
      tag: '01 · 2.386 MDPL', short: 'Api biru & sunrise di atas awan. Paket Ijen mulai Rp 60rb.',
      desc: 'Kawah Ijen terkenal dengan fenomena api biru (blue fire) dan danau asam terbesar di dunia. Jalur pendakian dari Pos Paltuding (1.850 mdpl) sepanjang ±3 km dengan udara dingin menusuk — paling ramai dini hari menjelang sunrise. Tiket WNI Rp20rb (hari kerja) / Rp30rb (akhir pekan), WNA Rp150rb via AyoKeTamanNasional.',
      history: 'Kawah Ijen terbentuk dari letusan besar Gunung Ijen purba. Sejak era kolonial Belanda, kawahnya dikenal karena belerang dan fenomena api biru; penambang belerang tradisional masih bekerja di sini hingga kini.',
      altText: '2.386 MDPL', time: '01.00 – 05.00 WIB', temp: '10–14°C', access: '±1,5 jam dari kota BWI (35–40 km)',
      hours: '02.00 – 12.00 WIB', ticket: 'Rp20–30rb WNI · Rp150rb WNA', lat: -8.058, lon: 114.242,
      tags: ['Blue Fire', 'Sunrise', 'Tektok', 'Guide lokal'],
      packName: 'Paket Ijen Komplit', packPrice: 60000, emoji: '⛺'
    },
    {
      id: 'baluran', name: 'TN Baluran', cat: 'gunung', size: '',
      img: 'assets/dest-baluran-2.jpg', alt: 'Jalan savana Baluran',
      tag: '02 · SAVANA · 1.247 MDPL', short: 'Afrika van Java, ±1 jam dari Banyuwangi.',
      desc: 'Taman Nasional Baluran dijuluki Afrika van Java karena hamparan Savana Bekol seluas ±300 ha dengan latar Gunung Baluran (1.247 mdpl). Spot favorit untuk road trip, foto sunrise di savana, dan melihat rusa serta banteng liar dari dekat. Dari gerbang Wonorejo masih ±12 km masuk ke Bekol.',
      history: 'Kawasan ini ditetapkan sebagai hutan lindung sejak 1937 oleh pemerintah Hindia Belanda, lalu resmi menjadi Taman Nasional Baluran pada 6 Maret 1980 — salah satu taman nasional tertua di Indonesia dengan luas ±25.000 ha.',
      altText: 'SAVANA · 1.247 MDPL', time: '06.00 – 10.00 WIB', temp: '26–32°C', access: '±1 jam dari kota BWI (35–45 km)',
      hours: '07.00 – 17.00 WIB', ticket: 'Rp10–20rb WNI (cek resmi)', lat: -7.833, lon: 114.367,
      tags: ['Savana Bekol', 'Satwa liar', 'Road trip', 'Sunrise'],
      packName: 'Grill Komplit', packPrice: 35000, emoji: '🍳'
    },
    {
      id: 'asmoro', name: 'Puncak Asmoro', cat: 'gunung', size: '',
      img: 'assets/dest-bukit-asah.jpg', alt: 'Pemandangan sunset dari puncak bukit Banyuwangi',
      tag: '03 · 650 MDPL', short: 'Sunset Selat Bali dari Gombengsari, ±40 menit dari kota.',
      desc: 'Puncak Asmoro di Desa Gombengsari, Kecamatan Kalipuro, adalah bukit ±650 mdpl yang jadi favorit berburu sunset dan sunrise. Dari puncak terlihat Selat Bali, Gunung Raung, Gunung Merapi, hingga Gunung Ranti. Bisa untuk piknik sore atau kemah; tiket sekitar Rp5.000–10.000.',
      history: 'Kawasan Gombengsari dikenal sebagai Kampung Kopi Banyuwangi. Puncak Asmoro dikelola warga dan pemuda desa setempat sebagai area camping ground serta spot sunset yang makin populer sejak 2010-an.',
      altText: '650 MDPL', time: '16.00 – 18.30 WIB', temp: '20–24°C', access: '±40 mnt dari kota BWI (13–15 km)',
      hours: '06.00 – 18.00 WIB (bisa 24 jam utk kemah)', ticket: '±Rp5.000 – Rp10.000', lat: -8.135981, lon: 114.327915,
      tags: ['Sunset', 'Selat Bali', 'Camping', 'Kampung kopi'],
      packName: 'Paket Bersantai', packPrice: 40000, emoji: '🪑'
    },
    {
      id: 'rante', name: 'Gunung Ranti (Puncak Rante)', cat: 'gunung', size: 'wide',
      img: 'assets/dest-rante.jpg', alt: 'Pemandangan dari Gunung Ranti',
      tag: '04 · 2.601 MDPL', short: 'Negeri di atas awan & city light Selat Bali. Paket Ranti Ber-2 mulai Rp 115rb.',
      desc: 'Gunung Ranti (2.601 mdpl) berdiri di Pegunungan Ijen, dengan basecamp di Dusun Kebundadap, Desa Tamansari, Kecamatan Licin. Dari puncaknya kamu bisa melihat kabut pagi, negeri di atas awan, kilau lampu kota Banyuwangi, Selat Bali, sampai kawah Ijen saat cuaca cerah.',
      history: 'Gunung Ranti adalah salah satu puncak tertinggi di kawasan Pegunungan Ijen selain Gunung Merapi dan Raung. Jalur pendakiannya dikelola warga sekitar Paltuding dan menjadi favorit pendaki lokal untuk sunrise serta camping di punggungan.',
      altText: '2.601 MDPL', time: '04.00 – 07.00 WIB', temp: '8–12°C', access: '±1 jam dari kota BWI (via Licin)',
      hours: 'Basecamp Paltuding 02.00–12.00 WIB', ticket: 'Simaksi TN (cek resmi)', lat: -8.0995, lon: 114.2141,
      tags: ['Camping', 'City light', 'Selat Bali', 'Sunrise'],
      packName: 'Paket Ranti Ber-2', packPrice: 115000, emoji: '🏕️'
    },
    {
      id: 'sewusambang', name: 'Bukit Sewu Sambang', cat: 'gunung', size: '',
      img: 'assets/dest-rante.jpg', alt: 'Panorama perbukitan dan laut dari Bukit Sewu Sambang',
      tag: '05 · 200 MDPL', short: 'Bukit tepi Selat Bali di Papring, Kalipuro. Camping & sunrise murah.',
      desc: 'Bukit Sewu Sambang di Desa Papring, Kecamatan Kalipuro, berada di ketinggian ±200 mdpl dan dikelola KPH Banyuwangi Utara. Dari sini terlihat luas Selat Bali, cocok untuk sunrise, sunset, dan kemah santai bersama rombongan. Tiket masuk sekitar Rp10.000.',
      history: 'Bukit Sewu Sambang dibuka sebagai destinasi wisata alam oleh KPH Perhutani Banyuwangi Utara bersama masyarakat Desa Papring, memanfaatkan lahan hutan yang menghadap Selat Bali.',
      altText: '200 MDPL', time: '05.00 – 07.00 / 16.30 – 18.00 WIB', temp: '24–28°C', access: '±35 mnt dari kota BWI (15 km)',
      hours: '24 jam (area kemah)', ticket: '±Rp10.000', lat: -8.1253, lon: 114.3699,
      tags: ['Camping', 'Selat Bali', 'Sunrise', 'Sunset'],
      packName: 'Kemping Ceria 1', packPrice: 90000, emoji: '⛺'
    },
    {
      id: 'kumbolo', name: 'Ranu Kumbolo', cat: 'hutan', size: '',
      img: 'assets/camp-kumbolo.jpg', alt: 'Kemah di tepi Danau Ranu Kumbolo',
      tag: '06 · DANAU · 2.400 MDPL', short: 'Deretan tenda warna di tepi danau saat matahari terbit (jalur Semeru).',
      desc: 'Ranu Kumbolo (2.400 mdpl) adalah danau vulkanik di jalur pendakian Gunung Semeru, kawasan TN Bromo Tengger Semeru (Malang/Lumajang) — bukan di Banyuwangi. Suasananya ikonik: barisan tenda warna-warni di tepi danau dengan kabut tipis pagi hari. Wajib Simaksi TNBTS.',
      history: 'Danau Kumbolo terbentuk di kawasan Gunung Semeru dan sudah lama menjadi jalur pendakian legendaris, dikenal sebagai tempat istirahat favorit pendaki dengan kabut paginya sebelum menuju Ranu Pane atau puncak Mahameru.',
      altText: 'DANAU · 2.400 MDPL', time: '05.00 – 09.00 WIB', temp: '6–12°C', access: 'Via Malang/Lumajang (bukan Banyuwangi)',
      hours: 'Sesuai izin TN Bromo Tengger Semeru', ticket: 'Simaksi TNBTS', lat: -8.1119, lon: 112.9222,
      tags: ['Camping', 'Danau', 'Sunrise', 'Kabut pagi'],
      packName: 'Kemping Ceria 1', packPrice: 90000, emoji: '⛺'
    },
    {
      id: 'djawatan', name: 'De Djawatan', cat: 'hutan', size: '',
      img: 'assets/dest-djawatan.jpg', alt: 'Hutan trembesi De Djawatan',
      tag: '07 · HUTAN TREM BESI', short: 'Hutan trembesi raksasa seperti dunia fantasi, ±30 menit dari kota.',
      desc: 'De Djawatan di Desa Purwosari/Benculuk, Kecamatan Cluring, adalah hutan pohon trembesi berusia 100–150 tahun dengan akar besar menjulang. Sinar matahari yang menembus dedaunan menciptakan suasana seperti negeri dongeng — cocok untuk foto dan piknik santai. Tiket Rp7.500, buka 08.00–17.00 WIB.',
      history: 'Kawasan hutan trembesi ini dikelola Perhutani (TPK Cluring) dan viral di media sosial pada 2017; baru diresmikan sebagai destinasi wisata pada Juni 2018 oleh KPH Banyuwangi Utara bersama Dinas Pariwisata.',
      altText: 'HUTAN TREM BESI', time: '08.00 – 16.30 WIB', temp: '22–28°C', access: '±30 mnt dari kota BWI',
      hours: '08.00 – 17.00 WIB', ticket: 'Rp7.500', lat: -8.4314, lon: 114.2264,
      tags: ['Hutan wisata', 'Fotografi', 'Piknik', 'Keluarga'],
      packName: 'Paket Bersantai', packPrice: 40000, emoji: '🪑'
    },
    {
      id: 'merah', name: 'Pulau Merah', cat: 'pantai', size: '',
      img: 'assets/dest-pulau-merah.jpg', alt: 'Pantai Pulau Merah saat sore',
      tag: '08 · PANTAI SELATAN', short: 'Bukit kecil berpasir merah di tengah pantai, sunset paling ikonik.',
      desc: 'Pantai Pulau Merah di Desa Sumberagung, Pesanggaran, punya bukit hijau kecil setinggi ±200 m dengan tebing kemerahan di tepi laut. Saat surut, pengunjung bisa berjalan mendekati pulau. Ombaknya juga jadi favorit peselancar lokal dan mancanegara. Tiket sekitar Rp10.000.',
      history: 'Nama Pulau Merah berasal dari bukit kecil berpasir kemerahan di tengah pantai. Pantai ini mulai ramai dikenal peselancar dan wisatawan sejak 2000-an karena ombaknya yang menantang.',
      altText: 'PANTAI SELATAN', time: '15.00 – 18.00 WIB', temp: '27–31°C', access: '±2 jam dari kota BWI (60–80 km)',
      hours: '07.00 – 17.00 WIB (lokal; sunset)', ticket: 'Rp10.000', lat: -8.5987, lon: 113.9961,
      tags: ['Sunset', 'Surfing', 'Pantai', 'Bukit merah'],
      packName: 'Grill Komplit', packPrice: 35000, emoji: '🍳'
    },
    {
      id: 'telukhijau', name: 'Teluk Hijau', cat: 'pantai', size: '',
      img: 'assets/dest-teluk-hijau.jpg', alt: 'Teluk Hijau dengan air toska jernih',
      tag: '09 · GREEN BAY', short: 'Teluk tersembunyi dengan air toska jernih & tebing hutan hijau.',
      desc: 'Teluk Hijau (Green Bay) adalah pantai tersembunyi di dalam kawasan Taman Nasional Meru Betiri, Desa Sarongan. Airnya bening kehijauan dengan pasir putih dan dikelilingi tebing hutan lebat. Parkir di Pantai Rajegwesi lalu lanjut perahu ±15 menit atau trekking.',
      history: 'Teluk Hijau merupakan bagian Taman Nasional Meru Betiri yang ditetapkan pada 1982. Nama "Green Bay" datang dari warna air lautnya yang kehijauan karena pantulan hutan di sekelilingnya.',
      altText: 'TELUK TERSEMBUNYI', time: '07.00 – 15.00 WIB', temp: '26–30°C', access: '±2,5 jam dari kota BWI + perahu/trek',
      hours: '07.00 – 16.00 WIB', ticket: 'TN Meru Betiri (cek resmi)', lat: -8.5714, lon: 113.9317,
      tags: ['Hidden gem', 'Snorkeling', 'Tebing hijau', 'Pasir putih'],
      packName: 'Paket Bersantai', packPrice: 40000, emoji: '🪑'
    },
    {
      id: 'jagir', name: 'Air Terjun Jagir', cat: 'hutan', size: '',
      img: 'assets/dest-jagir.jpg', alt: 'Air Terjun Jagir di tengah hutan tropis',
      tag: '10 · AIR TERJUN 20 M', short: 'Air terjun kembar ±20 m di hutan tropis, suara alam yang menenangkan.',
      desc: 'Air Terjun Jagir di Dusun Kampung Anyar, Desa Taman Suruh, Kecamatan Glagah, mengalir dari tiga mata air (Sumber Jagir, Pawon, Buyut Ijah). Air terjun utamanya kembar setinggi ±20 m, dengan jembatan gantung dan kolam alami. Tiket Rp5.000 lokal / Rp15.000 asing.',
      history: 'Air Terjun Jagir sudah dikenal warga sejak lama dan mulai dikelola LMDH setempat sebagai objek wisata sejak sekitar 2016. Kawasan hutan di sekitarnya dikelola sebagai hutan lindung dan wisata.',
      altText: 'AIR TERJUN 20 M', time: '08.00 – 15.00 WIB', temp: '20–26°C', access: '±40 mnt dari kota BWI',
      hours: '07.30 – 16.30 WIB', ticket: 'Rp5.000 lokal / Rp15.000 asing', lat: -8.1759, lon: 114.2823,
      tags: ['Air terjun', 'Trekking ringan', 'Jembatan gantung', 'Alam'],
      packName: 'Paket Bersantai', packPrice: 40000, emoji: '⛺'
    },
    {
      id: 'osing', name: 'Kampung Osing', cat: 'budaya', size: '',
      img: 'assets/dest-osing.jpg', alt: 'Rumah adat Osing di Kemiren',
      tag: '11 · DESA ADAT', short: 'Rumah adat Osing, batik & kuliner khas di Kemiren.',
      desc: 'Desa Kemiren di Kecamatan Glagah adalah pusat kebudayaan suku Osing — suku asli Banyuwangi. Kamu bisa melihat rumah adat kayu berukir, belajar membatik, menonton kesenian tradisional, dan mencicipi kuliner khas seperti pecel pitik dan rujak soto.',
      history: 'Kemiren ditetapkan sebagai Desa Adat Osing pada 1992 sebagai pusat pelestarian budaya suku Osing — suku asli Banyuwangi yang masih menjaga bahasa, rumah adat, dan tradisi seperti Barong Ider Bumi.',
      altText: 'DESA KEMIREN', time: '08.00 – 15.00 WIB', temp: '25–30°C', access: '±20 mnt dari kota BWI',
      hours: '08.00 – 16.00 WIB', ticket: 'Gratis / donasi', lat: -8.2054, lon: 114.3223,
      tags: ['Budaya', 'Rumah adat', 'Batik', 'Kuliner'],
      packName: 'Paket Bersantai', packPrice: 40000, emoji: '🪑'
    },
    {
      id: 'sukamade', name: 'Pantai Sukamade', cat: 'pantai', size: '',
      img: 'assets/dest-sukamade.jpg', alt: 'Pantai Sukamade saat fajar',
      tag: '12 · PENYU RAKSASA', short: 'Pantai peneluran penyu di jantung Taman Nasional Meru Betiri.',
      desc: 'Pantai Sukamade adalah salah satu tempat peneluran penyu hijau terbaik di Asia Tenggara. Kamu bisa menyaksikan penyu naik bertelur di malam hari dan pelepasan tukik pagi hari, setelah perjalanan 4WD menembus hutan hujan Meru Betiri dari Sarongan.',
      history: 'Pantai Sukamade di TN Meru Betiri dikelola sebagai kawasan konservasi penyu sejak 1980-an; hingga kini menjadi salah satu pantai peneluran penyu hijau terpenting di Asia Tenggara.',
      altText: 'MERU BETIRI', time: '05.00 – 08.00 WIB (pelepasan tukik)', temp: '24–28°C', access: '±4–5 jam dari kota BWI (90–100 km, 4WD)',
      hours: 'Konservasi 24 jam (landing malam)', ticket: 'TN Meru Betiri + jasa jeep', lat: -8.5315, lon: 113.8794,
      tags: ['Konservasi penyu', 'Jungle trekking', 'Sunrise', 'Eksotis'],
      packName: 'Kemping Ceria 1', packPrice: 90000, emoji: '⛺'
    },
    {
      id: 'mbaduk', name: 'Muara Mbaduk', cat: 'pantai', size: '',
      img: 'assets/dest-muara-mbaduk.jpg', alt: 'Pantai Muara Mbaduk Banyuwangi',
      tag: '13 · MUARA & KEMAH', short: 'Muara sungai bertemu laut, camping & sunset di Sarongan.',
      desc: 'Muara Mbaduk di Desa Sarongan, Pesanggaran, adalah pantai tempat muara sungai bertemu Samudra Hindia. Cocok untuk kemah, bakar ikan, sunrise, dan sunset. Dikelola Pokdarwis Mumba dan sering jadi titik singgah sebelum ke Teluk Hijau atau Sukamade.',
      history: 'Muara Mbaduk dikembangkan menjadi destinasi wisata sejak 2018–2019 oleh Pokdarwis Mumba bersama warga Desa Sarongan, memanfaatkan kawasan pesisir yang sebelumnya dikenal sebagai lahan pendaratan pesawat era kolonial.',
      altText: 'MUARA MBADUK · 0 MDPL', time: '05.00 – 07.00 / 16.30 – 18.00 WIB', temp: '25–30°C', access: '±2 jam dari kota BWI (80 km)',
      hours: '24 jam (area kemah)', ticket: '±Rp10.000–15.000 (cek lokal)', lat: -8.565272, lon: 113.958957,
      tags: ['Camping', 'Muara', 'Sunrise', 'Sunset'],
      packName: 'Kemping Ceria 1', packPrice: 90000, emoji: '⛺'
    }
  ];

  const destGrid = $('#destGrid');
  const destSlider = destGrid ? destGrid.parentElement : null;
  let canTilt = false;
  const destPrev = $('#destPrev');
  const destNext = $('#destNext');
  const destProgress = $('#destProgress');
  const destCounter = $('#destCounter');
  let activeDestCat = 'semua';
  let destModalId = null;
  let destDragged = false;
  let destIndex = 0;

  const getDestCards = () => destGrid ? [...destGrid.querySelectorAll('.dest-card')] : [];
  const destStep = () => {
    const card = getDestCards()[0];
    return card ? card.getBoundingClientRect().width + 16 : 400;
  };
  const destMax = () => destSlider ? Math.max(0, destSlider.scrollWidth - destSlider.clientWidth) : 0;
  const destTargetFor = i => {
    const cards = getDestCards();
    if (!cards.length || !destSlider) return 0;
    const idx = Math.max(0, Math.min(cards.length - 1, i));
    return Math.max(0, Math.min(destMax(), idx * destStep()));
  };
  const destActiveIndex = () => {
    const cards = getDestCards();
    if (!cards.length || !destSlider) return 0;
    const step = destStep();
    if (step <= 0) return 0;
    return Math.max(0, Math.min(cards.length - 1, Math.round(destSlider.scrollLeft / step)));
  };
  const goDestIndex = i => {
    if (!destSlider) return;
    const cards = getDestCards();
    if (!cards.length) return;
    destIndex = Math.max(0, Math.min(cards.length - 1, i));
    destSlider.scrollTo({ left: destTargetFor(destIndex), behavior: 'smooth' });
    updateDestArrows();
  };

  const renderDestinasi = () => {
    if (!destGrid) return;
    const list = DESTINASI.filter(d => activeDestCat === 'semua' || d.cat === activeDestCat);
    destGrid.innerHTML = list.map((d, i) => `
      <a class="dest-card" href="destinasi.html?id=${encodeURIComponent(d.id)}" data-dest-id="${d.id}" style="animation-delay:${Math.min(i, 6) * 45}ms" aria-label="Lihat detail ${d.name}" draggable="false">
        <img src="${d.img}" alt="${d.alt}" loading="lazy" draggable="false">
        <div class="dest-shade"></div>
        <div class="dest-meta">
          <span class="mono">${d.tag}</span>
          <h3>${d.name}</h3>
          <p>${d.short}</p>
        </div>
        <div class="dest-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M8 7h9v9"/></svg></div>
      </a>`).join('');
    destIndex = 0;
    if (destSlider) destSlider.scrollLeft = 0;
    requestAnimationFrame(updateDestArrows);
  };

  const updateDestArrows = () => {
    if (!destSlider) return;
    const cards = getDestCards();
    const max = destMax();
    const x = Math.max(0, Math.min(destSlider.scrollLeft, max));
    const atStart = x <= 4;
    const atEnd = x >= max - 4;
    destIndex = destActiveIndex();
    if (destPrev) destPrev.disabled = atStart;
    if (destNext) destNext.disabled = atEnd;
    if (destCounter && cards.length) {
      const pad = n => String(n).padStart(2, '0');
      destCounter.innerHTML = `<b>${pad(destIndex + 1)}</b> / ${pad(cards.length)}`;
    }
    if (destProgress) {
      const ratio = destSlider.scrollWidth > 0 ? destSlider.clientWidth / destSlider.scrollWidth : 1;
      const pct = Math.max(0.08, Math.min(1, ratio));
      const travel = 1 - pct;
      destProgress.style.width = `${(pct * 100).toFixed(1)}%`;
      const tx = travel > 0 && max > 0 ? (x / max) * (travel / pct) * 100 : 0;
      destProgress.style.transform = `translateX(${tx.toFixed(1)}%)`;
    }
  };

  const scrollDestBy = dir => {
    if (!destSlider) return;
    const cards = getDestCards();
    if (!cards.length) return;
    const cur = destActiveIndex();
    const next = Math.max(0, Math.min(cards.length - 1, cur + dir));
    destIndex = next;
    destSlider.scrollTo({ left: destTargetFor(next), behavior: 'smooth' });
    updateDestArrows();
  };
  destPrev?.addEventListener('click', () => scrollDestBy(-1));
  destNext?.addEventListener('click', () => scrollDestBy(1));
  destSlider?.addEventListener('scroll', updateDestArrows, { passive: true });
  window.addEventListener('resize', updateDestArrows);

  // Drag-to-scroll (mouse) — touch uses native scroll
  if (destSlider) {
    let down = false, startX = 0, startLeft = 0, moved = 0;
    const snapToCard = () => {
      const cards = getDestCards();
      if (!cards.length) return;
      const idx = destActiveIndex();
      destSlider.classList.remove('dragging');
      destSlider.scrollTo({ left: destTargetFor(idx), behavior: 'smooth' });
      updateDestArrows();
    };
    destSlider.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      down = true; moved = 0;
      startX = e.clientX; startLeft = destSlider.scrollLeft;
    });
    window.addEventListener('mousemove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 8) {
        destSlider.classList.add('dragging');
        destSlider.scrollLeft = startLeft - dx;
      }
    });
    window.addEventListener('mouseup', () => {
      if (!down) return;
      down = false;
      destDragged = moved > 10;
      if (destSlider.classList.contains('dragging')) snapToCard();
      if (destDragged) setTimeout(() => { destDragged = false; }, 100);
    });
  }

  // Keyboard arrows when slider focused
  destSlider?.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollDestBy(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollDestBy(-1); }
  });

  /* ---------- DESTINASI MODAL (COMPACT TABBED POP-UP) ---------- */
  const destModalOv = $('#destModalOv');
  const RICH_DESTS = window.PKB_DESTINATIONS || [];
  const REAL_CAT = window.PKB_CATALOG || {};
  const GEAR_PROFS = window.PKB_GEAR_PROFILES || {};
  let modalReqId = 0;

  const setDmTab = name => {
    $$('.dm-tab').forEach(t => {
      const on = t.dataset.dmtab === name;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on);
    });
    $$('.dm-pane').forEach(p => p.classList.toggle('active', p.dataset.dmpane === name));
  };
  $$('.dm-tab').forEach(t => t.addEventListener('click', () => setDmTab(t.dataset.dmtab)));

  const openDestModal = id => {
    const d = DESTINASI.find(x => x.id === id);
    const r = RICH_DESTS.find(x => x.id === id) || {};
    if (!d || !destModalOv) return;
    destModalId = id;
    const reqId = ++modalReqId;
    setDmTab('ringkasan');

    $('#dmImg').src = d.img;
    $('#dmImg').alt = d.alt;
    $('#dmCat').textContent = DEST_CATS[d.cat] || d.cat;
    $('#dmTitle').textContent = d.name;
    $('#dmAlt').textContent = d.altText;
    $('#dmDesc').textContent = r.desc || d.desc;
    $('#dmHistory').textContent = r.history || d.history || d.desc;
    $('#dmTime').textContent = r.time || d.time;
    $('#dmTemp').textContent = `${d.temp} (estimasi)`;
    $('#dmAccess').textContent = r.distance ? `${r.distance} · ${r.access || d.access}` : d.access;
    $('#dmTicket').textContent = r.ticket || d.ticket || 'Belum tersedia';
    $('#dmHours').textContent = r.hours || d.hours || 'Belum tersedia';
    $('#dmAddress').textContent = r.address || 'Belum tersedia';
    $('#dmMapLink').href = `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lon}`;
    $('#dmFullLink').href = `destinasi.html?id=${encodeURIComponent(id)}`;
    $('#dmLiveText').textContent = 'Memuat cuaca terkini dari Open-Meteo…';
    $('#dmTags').innerHTML = (d.tags || []).map(t => `<span class="dm-tag">${t}</span>`).join('');
    $('#dmPackName').textContent = d.packName;
    $('#dmPackPrice').innerHTML = `${fmtRp(d.packPrice)}<small>/hari</small>`;

    // Tab 2: Sewa & Alat (real catalog items)
    const recIds = (r.recommendedGear || []).slice(0, 6);
    const gearItems = recIds.map(gid => REAL_CAT[gid]).filter(Boolean);
    $('#dmGearList').innerHTML = gearItems.length ? gearItems.map(it => `
      <div class="dm-gear-item">
        <div class="dm-gear-thumb">${it.img ? `<img src="${it.img}" alt="${it.name}">` : (it.emoji || '📦')}</div>
        <div class="dm-gear-info">
          <strong>${it.name}</strong>
          <small>${fmtRp(it.price)} / ${it.duration}</small>
        </div>
        <button type="button" class="dm-gear-add" data-dm-rent="${it.id}">+ Sewa</button>
      </div>`).join('') : '<p class="dm-desc">Rekomendasi belum tersedia.</p>';

    const prof = GEAR_PROFS[r.gearProfile];
    $('#dmAutoList').innerHTML = prof ? prof.items.map(g =>
      `<span class="dm-auto-chip"><b>${g.label}</b> — ${g.note || g.reason}</span>`
    ).join('') : '';

    // Tab 3: Tips & Info
    const tipsMerged = [...(r.activities || []).slice(0, 3), ...(r.tips || []).slice(0, 3)];
    $('#dmTipsList').innerHTML = tipsMerged.length
      ? tipsMerged.map(t => `<li>${t}</li>`).join('')
      : '<li>Belum tersedia</li>';
    $('#dmRoad').textContent = r.roadCondition || 'Belum tersedia';
    $('#dmWarnList').innerHTML = (r.warnings || []).length
      ? r.warnings.map(w => `<li>${w}</li>`).join('')
      : '<li>Belum tersedia</li>';

    destModalOv.classList.add('open');
    document.body.classList.add('locked');

    fetchWeather(d.lat, d.lon).then(w => {
      if (reqId !== modalReqId || destModalId !== id) return;
      const tempEl = $('#dmTemp'), liveEl = $('#dmLiveText');
      if (!w) {
        if (liveEl) liveEl.textContent = 'Data live tidak tersedia — angka di atas estimasi iklim';
        return;
      }
      if (tempEl) tempEl.textContent = `${fmtNum(w.temp, 1)}°C (live)`;
      if (liveEl) {
        const rainTxt = typeof w.rain === 'number' ? ` · Peluang hujan ${Math.round(w.rain)}%` : '';
        liveEl.textContent = `${w.desc} · Terasa ${Math.round(w.feels)}°C · Lembap ${Math.round(w.hum)}% · Angin ${fmtNum(w.wind)} km/j${rainTxt} · ${Math.round(w.max)}°/${Math.round(w.min)}° · ${w.updated} WIB`;
      }
    });
  };
  const closeDestModal = () => {
    destModalOv?.classList.remove('open');
    document.body.classList.remove('locked');
  };
  destModalOv?.addEventListener('click', e => { if (e.target === destModalOv) closeDestModal(); });
  $('#dmClose')?.addEventListener('click', closeDestModal);
  $('#dmAdd')?.addEventListener('click', () => {
    const d = DESTINASI.find(x => x.id === destModalId);
    if (!d) return;
    addToCart(d.packName, d.packPrice, d.emoji || '📦');
    closeDestModal();
    openCart();
  });
  $('#dmWa')?.addEventListener('click', () => {
    const d = DESTINASI.find(x => x.id === destModalId);
    if (!d) return;
    const msg = encodeURIComponent(`Halo Penak Kemping BWI! Saya berencana ke ${d.name}. Rekomendasi paket ${d.packName} (${fmtRp(d.packPrice)}/hari) masih tersedia?`);
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank', 'noopener');
  });

  document.addEventListener('click', e => {
    const dmRent = e.target.closest('[data-dm-rent]');
    if (dmRent) {
      const it = REAL_CAT[dmRent.dataset.dmRent];
      if (it) {
        addToCart(it.name, it.price, it.emoji || '📦');
        closeDestModal();
        openCart();
      }
      return;
    }
    const card = e.target.closest('[data-dest-id]');
    if (!card) return;
    e.preventDefault();
    if (!destDragged) openDestModal(card.dataset.destId);
  });

  $$('.dest-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.dest-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeDestCat = tab.dataset.destcat;
    renderDestinasi();
  }));

  canTilt = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  renderDestinasi();

  /* ---------- KATALOG PREVIEW DATA ---------- */
  const KATALOG = [
    { name: 'Tenda 2 Layer 4-5P Tendaki Borneo', price: 45000, cat: 'Tenda', desc: 'Kapasitas 4–5 orang, double layer', emoji: '⛺', img: '../Foto Item/01_Tenda_Flysheet/Tenda 2 Layer (4-5P) Tendaki Borneo Black 4-5 Orang.jpg' },
    { name: 'Tenda 2 Layer 2P Quechua MH100', price: 30000, cat: 'Tenda', desc: 'Kapasitas 2 orang, ringan & cepat pasang', emoji: '⛺', img: '../Foto Item/01_Tenda_Flysheet/Tenda 2 Layer 2P Quechua MH100 - Tendaki 2P.jpg' },
    { name: 'Carrier Toba 60L', price: 25000, cat: 'Carrier', desc: 'Keril Arei Toba 60L, nyaman untuk 3H2M', emoji: '🎒', img: '../Foto Item/02_Carrier/Carrier Toba 60L Keril Arei Toba 60L.jpg' },
    { name: 'Carrier Toba 40L', price: 20000, cat: 'Carrier', desc: 'Keril Arei Toba 35+5L, pas untuk 2H1M', emoji: '🎒', img: '../Foto Item/02_Carrier/Carrier Toba 60L Keril Arei Toba 60L.jpg' },
    { name: 'Carrier Horus 40L', price: 20000, cat: 'Carrier', desc: 'Zarventure Horus 40L untuk tektok', emoji: '🎒', img: '../Foto Item/02_Carrier/Carrier Horus 40L Keril Zarventure Horus 40L.jpg' },
    { name: 'Sleeping Bag', price: 10000, cat: 'Camping', desc: 'Hangat untuk suhu gunung 5–10°C', emoji: '🛏️', img: '../Foto Item/12_Tidur_Cahaya_Safety/Sleeping Bag Polar Kantong Tidur Bahan Polar.jpg' },
    { name: 'Kursi Lipat Glamping', price: 20000, cat: 'Camping', desc: 'Nyaman, kokoh, cocok untuk ngecamp santai', emoji: '🪑', img: '../Foto Item/14_Furnitur_Alat_Masak/Kursi Lipat Glamping Speeds Mancing - Piknik.jpg' },
    { name: 'Grill Komplit', price: 35000, cat: 'Masak', desc: 'Grill pan 34cm + kompor + gas + alat makan', emoji: '🍳', img: 'assets/paket-grill-komplit.jpeg' },
    { name: 'Kompor Koper', price: 15000, cat: 'Masak', desc: 'Kompor portable koper untuk masak di tenda', emoji: '🔥', img: '../Foto Item/14_Furnitur_Alat_Masak/Kompor Koper Kompor Gas Koper.jpg' },
    { name: 'Keranjang Besar', price: 15000, cat: 'Piknik', desc: 'Keranjang piknik rotan estetik', emoji: '🧺', img: '../Foto Item/16_Properti_Piknik/Keranjang Besar Keranjang Kotak Besar.jpg' },
    { name: 'Alas Kanvas Polos', price: 15000, cat: 'Piknik', desc: 'Alas piknik kanvas tebal', emoji: '🧺', img: '../Foto Item/16_Properti_Piknik/Alas Kanvas Polos Alas Kain Kanvas Polos.jpg' },
    { name: 'Aerostreet High 43', price: 15000, cat: 'Sepatu', desc: 'Sepatu gunung high-cut ukuran 43', emoji: '🥾', img: 'assets/aerostreet-high.jpeg' },
    { name: 'Broadstone Low 37', price: 15000, cat: 'Sepatu', desc: 'Sepatu gunung low-cut ukuran 37', emoji: '🥾', img: 'assets/broadstone-low-37.jpeg' }
  ];

  const grid = $('#katGrid');
  const katCount = $('#katCount');
  let activeCat = 'Semua';
  let query = '';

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
            <button class="kat-add" aria-label="Tambah ${it.name}" data-add-demo="${it.name}" data-price="${it.price}" data-emoji="${it.emoji}">+</button>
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

  /* ---------- CART STATE & DRAWER ---------- */
  const CART_KEY = 'pkb_cart_v2';
  const DATE_KEY = 'pkb_cart_date_v2';
  const DUR_KEY = 'pkb_cart_dur_v2';
  const cart = [];
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(savedCart)) {
      savedCart.forEach(it => {
        if (it && it.name && Number(it.price) > 0 && Number(it.qty) > 0) {
          cart.push({ name: String(it.name), price: Number(it.price), emoji: String(it.emoji || '📦'), qty: Math.min(99, Number(it.qty)) });
        }
      });
    }
  } catch {}
  const saveCart = () => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  };
  const demoCart = $('#demoCart');
  const dcCount = $('#dcCount');
  const cartDrawer = $('#cartDrawer');
  const cartOv = $('#cartOv');
  const cartItemsEl = $('#cartItems');
  const cartEmptyEl = $('#cartEmpty');
  const navCartCount = $('#navCartCount');
  const navCartBtn = $('#navCartBtn');

  function openCart() {
    cartDrawer?.classList.add('open');
    cartOv?.classList.add('open');
    document.body.classList.add('locked');
  }
  function closeCart() {
    cartDrawer?.classList.remove('open');
    cartOv?.classList.remove('open');
    document.body.classList.remove('locked');
  }
  navCartBtn?.addEventListener('click', openCart);
  $('#dcBtn')?.addEventListener('click', openCart);
  $('#cartClose')?.addEventListener('click', closeCart);
  cartOv?.addEventListener('click', closeCart);

  function addToCart(name, price, emoji = '📦') {
    const existing = cart.find(c => c.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, emoji, qty: 1 });
    updateCartUI();
    showToast(`✓ ${name} masuk keranjang`);
  }

  function getDuration() {
    const el = $('#cartDur');
    const v = Math.max(1, Math.min(30, parseInt(el?.value || '1', 10) || 1));
    if (el && el.value !== String(v)) el.value = v;
    return v;
  }

  function updateCartUI() {
    saveCart();
    const qty = cart.reduce((s, c) => s + c.qty, 0);
    const daily = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const dur = getDuration();
    const total = daily * dur;

    if (dcCount) dcCount.textContent = `${qty} item · ${fmtRp(daily)}/hari`;
    demoCart?.classList.toggle('show', qty > 0);
    if (navCartCount) {
      navCartCount.textContent = qty;
      navCartCount.classList.toggle('show', qty > 0);
    }
    if ($('#cdTotal')) $('#cdTotal').textContent = fmtRp(total);
    if ($('#cdDurLabel')) $('#cdDurLabel').textContent = dur;

    if (cartEmptyEl) cartEmptyEl.classList.toggle('hidden', qty > 0);
    if (cartItemsEl) {
      cartItemsEl.innerHTML = cart.map((c, idx) => `
        <div class="cart-item">
          <div class="ci-emoji">${c.emoji}</div>
          <div class="ci-info">
            <div class="ci-name">${c.name}</div>
            <div class="ci-price">${fmtRp(c.price)}/hari · ${fmtRp(c.price * c.qty)}</div>
          </div>
          <div class="ci-qty">
            <button type="button" data-qty="-1" data-idx="${idx}" aria-label="Kurangi">−</button>
            <span>${c.qty}</span>
            <button type="button" data-qty="1" data-idx="${idx}" aria-label="Tambah">+</button>
          </div>
          <button type="button" class="ci-remove" data-remove="${idx}" aria-label="Hapus item">✕</button>
        </div>`).join('');
    }
  }

  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-demo]');
    if (addBtn) {
      addToCart(addBtn.dataset.addDemo, Number(addBtn.dataset.price) || 35000, addBtn.dataset.emoji || '📦');
      return;
    }
    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.idx);
      const delta = Number(qtyBtn.dataset.qty);
      if (cart[idx]) {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        updateCartUI();
      }
      return;
    }
    const rmBtn = e.target.closest('[data-remove]');
    if (rmBtn) {
      cart.splice(Number(rmBtn.dataset.remove), 1);
      updateCartUI();
    }
  });

  // Date + duration controls
  const cartDate = $('#cartDate');
  if (cartDate) {
    const todayStr = new Date().toISOString().slice(0, 10);
    cartDate.min = todayStr;
    const savedDate = localStorage.getItem(DATE_KEY);
    cartDate.value = savedDate && savedDate >= todayStr ? savedDate : todayStr;
    cartDate.addEventListener('change', () => {
      try { localStorage.setItem(DATE_KEY, cartDate.value); } catch {}
    });
  }
  const cartDurEl = $('#cartDur');
  if (cartDurEl) {
    const savedDur = parseInt(localStorage.getItem(DUR_KEY) || '', 10);
    if (savedDur >= 1 && savedDur <= 30) cartDurEl.value = savedDur;
  }
  const saveDur = () => {
    try { localStorage.setItem(DUR_KEY, String(getDuration())); } catch {}
  };
  $('#durMinus')?.addEventListener('click', () => {
    const el = $('#cartDur');
    el.value = Math.max(1, getDuration() - 1);
    saveDur();
    updateCartUI();
  });
  $('#durPlus')?.addEventListener('click', () => {
    const el = $('#cartDur');
    el.value = Math.min(30, getDuration() + 1);
    saveDur();
    updateCartUI();
  });
  $('#cartDur')?.addEventListener('input', () => { saveDur(); updateCartUI(); });
  updateCartUI();

  // Checkout to WhatsApp
  $('#cdCheckout')?.addEventListener('click', () => {
    if (!cart.length) {
      showToast('Keranjang masih kosong — pilih item dulu ya');
      return;
    }
    const dur = getDuration();
    const daily = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const total = daily * dur;
    const lines = cart.map((c, i) => `${i + 1}. ${c.name} ×${c.qty} — ${fmtRp(c.price * c.qty)}/hari`).join('\n');
    const dateVal = cartDate?.value || '-';
    const msg = encodeURIComponent(
      `Halo Penak Kemping BWI! Saya mau sewa:\n\n${lines}\n\nTanggal ambil: ${dateVal}\nDurasi: ${dur} hari\nTotal estimasi: ${fmtRp(total)}\n\nTerima kasih!`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank', 'noopener');
    closeCart();
    showToast('Membuka WhatsApp — kirim pesan untuk konfirmasi 🚀');
  });

  /* ---------- HERO PARALLAX & CARD TILT ---------- */
  if (canTilt) {
    const hero = $('#hero');
    hero?.addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - 0.5) * 14;
      const y = (e.clientY / innerHeight - 0.5) * 10;
      const img = $('#heroImg');
      if (img) img.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
    });
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translateY(-3px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- KEYBOARD NAVIGATION (ESC / ARROWS IN MODAL) ---------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeCart();
      closeDestModal();
      if (mobileMenu?.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        menuBtn?.classList.remove('open');
        document.body.classList.remove('locked');
      }
      return;
    }
    if (destModalOv?.classList.contains('open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const list = DESTINASI.filter(d => activeDestCat === 'semua' || d.cat === activeDestCat);
      const idx = list.findIndex(d => d.id === destModalId);
      if (idx === -1 || !list.length) return;
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length;
      openDestModal(list[nextIdx].id);
    }
  });
})();
