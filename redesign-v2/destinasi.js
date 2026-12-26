/* ============================================================
   PENAK KEMPING BWI — DESTINATION DETAIL CONTROLLER
   Integrates: structured destination data, live Open-Meteo
   current + hourly weather, Google Maps, real catalog rental
   recommendations, automatic gear checklist, gallery lightbox,
   and shared localStorage cart + WhatsApp checkout.
   ============================================================ */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fmtRp = n => 'Rp ' + Number(n).toLocaleString('id-ID');
  const fmtNum = (n, d = 0) => Number(n).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
  const WA_NUMBER = '6281333758178';

  const DESTS = window.PKB_DESTINATIONS || [];
  const CATS = window.PKB_DEST_CATS || {};
  const CATALOG = window.PKB_CATALOG || {};
  const PROFILES = window.PKB_GEAR_PROFILES || {};

  const params = new URLSearchParams(location.search);
  const reqId = params.get('id') || 'sukamade';
  const dest = DESTS.find(d => d.id === reqId) || DESTS[0];
  if (!dest) return;

  /* ---------- THEME ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('pkb_ui_theme_v2');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  $('#themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('pkb_ui_theme_v2', next);
  });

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

  /* ---------- PAGE META & HERO ---------- */
  document.title = `${dest.name} — Penak Kemping BWI`;
  $('#ddHeroImg').src = dest.img;
  $('#ddHeroImg').alt = dest.alt || dest.name;
  $('#ddCat').textContent = (CATS[dest.cat] || dest.cat).toUpperCase();
  $('#ddAlt').textContent = dest.altText || 'Belum tersedia';
  $('#ddTitle').textContent = dest.name;
  $('#ddTitleEm').textContent = dest.name;
  $('#ddShort').textContent = dest.short;
  $('#ddQuickAccess').textContent = `${dest.distance} · ${dest.access}`;
  $('#ddQuickTicket').textContent = dest.ticket || 'Belum tersedia';

  /* ---------- 1. INFO & GOOGLE MAPS ---------- */
  $('#ddDesc').textContent = dest.desc;
  $('#ddHighlights').innerHTML = (dest.highlights || []).map(h => `<span class="dd-chip">${h}</span>`).join('');
  $('#ddHistory').textContent = dest.history || 'Belum tersedia';
  $('#ddActivities').innerHTML = (dest.activities || []).map(a => `<li>${a}</li>`).join('');
  $('#ddAddress').textContent = dest.address || 'Belum tersedia';
  $('#ddDistance').textContent = dest.distance || 'Belum tersedia';
  $('#ddAccess').textContent = dest.access || 'Belum tersedia';
  $('#ddCoords').textContent = `${dest.lat.toFixed(4)}, ${dest.lon.toFixed(4)}`;
  $('#ddMapIframe').src = `https://maps.google.com/maps?q=${dest.lat},${dest.lon}&z=13&output=embed`;
  $('#ddMapLink').href = `https://www.google.com/maps/search/?api=1&query=${dest.lat},${dest.lon}`;

  /* ---------- 2. TICKETS & COSTS ---------- */
  const tk = dest.tickets || {};
  const ticketCards = [
    { lbl: 'TIKET WNI (HARI KERJA)', val: tk.wniWeekday || 'Belum tersedia' },
    { lbl: 'TIKET WNI (AKHIR PEKAN)', val: tk.wniWeekend || 'Belum tersedia' },
    { lbl: 'TIKET WNA (HARI KERJA)', val: tk.wnaWeekday || 'Belum tersedia' },
    { lbl: 'TIKET WNA (AKHIR PEKAN)', val: tk.wnaWeekend || 'Belum tersedia' },
    { lbl: 'PARKIR MOTOR', val: tk.parkingMotor || 'Belum tersedia' },
    { lbl: 'PARKIR MOBIL / JEEP', val: tk.parkingCar || 'Belum tersedia' },
    { lbl: 'BIAYA TAMBAHAN & CATATAN', val: tk.extra || 'Belum tersedia', wide: true }
  ];
  $('#ddTicketGrid').innerHTML = ticketCards.map(c => {
    const isNa = /^belum tersedia$/i.test(String(c.val).trim());
    return `<div class="dd-t-card${c.wide ? ' wide' : ''}${isNa ? ' na' : ''}">
      <span class="mono">${c.lbl}</span>
      <strong>${c.val}</strong>
    </div>`;
  }).join('');

  /* ---------- 3. LIVE STATUS (WIB) & WEATHER (OPEN-METEO) ---------- */
  const getWibNow = () => {
    const now = new Date();
    return new Date(now.getTime() + (now.getTimezoneOffset() + 420) * 60000);
  };
  const updateOpenStatus = () => {
    const wib = getWibNow();
    const hh = String(wib.getHours()).padStart(2, '0');
    const mm = String(wib.getMinutes()).padStart(2, '0');
    const curHour = wib.getHours() + wib.getMinutes() / 60;
    $('#ddNowWib').textContent = `${hh}:${mm} WIB`;
    $('#ddHoursText').textContent = dest.hours || 'Belum tersedia';
    $('#ddBestTime').textContent = dest.time || 'Belum tersedia';

    const rule = dest.hoursRule || { mode: 'check' };
    let cls = 'check', text = rule.label || 'Cek jadwal resmi';
    if (rule.mode === '24h') {
      cls = 'open'; text = rule.label || 'Buka 24 Jam';
    } else if (rule.mode === 'daily') {
      const isOpen = curHour >= rule.open && curHour < rule.close;
      cls = isOpen ? 'open' : 'closed';
      text = isOpen ? 'Buka Sekarang' : 'Tutup Sekarang';
      if (rule.note) $('#ddHoursNote').textContent = rule.note + ' · Status dihitung otomatis berdasarkan waktu WIB saat ini.';
    }
    const heroSt = $('#ddHeroStatus');
    heroSt.className = `dd-status-badge ${cls}`;
    heroSt.querySelector('span').textContent = text;
    const pill = $('#ddOpenPill');
    pill.className = `dd-open-pill ${cls}`;
    $('#ddOpenLabel').textContent = text;
  };
  updateOpenStatus();
  setInterval(updateOpenStatus, 30000);

  const WMO = {
    0: 'Cerah', 1: 'Cerah berawan', 2: 'Berawan sebagian', 3: 'Mendung',
    45: 'Berkabut', 48: 'Kabut beku',
    51: 'Gerimis ringan', 53: 'Gerimis', 55: 'Gerimis lebat',
    61: 'Hujan ringan', 63: 'Hujan sedang', 65: 'Hujan lebat',
    80: 'Hujan lokal ringan', 81: 'Hujan lokal', 82: 'Hujan lokal lebat',
    95: 'Badai petir', 96: 'Badai petir + es', 99: 'Badai petir lebat'
  };
  const wmoDesc = c => WMO[c] || 'Cuaca terkini';
  const hhmm = iso => (iso || '').slice(11, 16) || '--:--';

  const loadWeather = async () => {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${dest.lat}&longitude=${dest.lon}` +
        '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
        '&hourly=temperature_2m,precipitation_probability,weather_code' +
        '&daily=precipitation_probability_max,sunrise,sunset' +
        '&timezone=Asia%2FJakarta&forecast_days=2';
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const c = j.current || {}, d = j.daily || {}, h = j.hourly || {};
      const tempTxt = `${fmtNum(c.temperature_2m, 1)}°C`;
      $('#ddQuickTemp').textContent = tempTxt;
      $('#ddWTemp').textContent = `${Math.round(c.temperature_2m)}°`;
      $('#ddWCond').textContent = wmoDesc(c.weather_code);
      $('#ddWFeels').textContent = `Terasa seperti ${Math.round(c.apparent_temperature)}°C`;
      $('#ddWHum').textContent = `${Math.round(c.relative_humidity_2m)}%`;
      $('#ddWWind').textContent = `${fmtNum(c.wind_speed_10m)} km/j`;
      $('#ddWRain').textContent = typeof d.precipitation_probability_max?.[0] === 'number' ? `${Math.round(d.precipitation_probability_max[0])}%` : 'Belum tersedia';
      $('#ddWSun').textContent = `${hhmm(d.sunrise?.[0])} / ${hhmm(d.sunset?.[0])}`;
      $('#ddWUpdated').textContent = `UPDATE ${hhmm(c.time)} WIB`;

      // Next 8 hourly slots starting from current hour
      const times = h.time || [];
      const curKey = (c.time || '').slice(0, 13);
      let startIdx = times.findIndex(t => t.slice(0, 13) >= curKey);
      if (startIdx < 0) startIdx = 0;
      const slots = times.slice(startIdx, startIdx + 8).map((t, k) => {
        const idx = startIdx + k;
        return `<div class="dd-hour-card">
          <span class="mono">${hhmm(t)}</span>
          <strong>${Math.round(h.temperature_2m[idx])}°</strong>
          <small>${Math.round(h.precipitation_probability[idx] || 0)}% hujan</small>
        </div>`;
      });
      $('#ddHourly').innerHTML = slots.join('') || '<div class="dd-hour-empty">Prakiraan per jam belum tersedia.</div>';
    } catch {
      $('#ddQuickTemp').textContent = `${dest.temp} (estimasi)`;
      $('#ddWCond').textContent = 'Data cuaca live tidak tersedia';
      $('#ddWFeels').textContent = `Estimasi iklim area: ${dest.temp}`;
      $('#ddHourly').innerHTML = '<div class="dd-hour-empty">Gagal terhubung ke Open-Meteo — cek koneksi internet.</div>';
    }
  };
  loadWeather();

  /* ---------- 4. RECOMMENDED RENTAL PRODUCTS (REAL CATALOG) ---------- */
  let gearFilter = 'all';
  const recItems = (dest.recommendedGear || []).map(id => CATALOG[id]).filter(Boolean);
  const renderProducts = () => {
    const list = recItems.filter(it => gearFilter === 'all' || it.type === gearFilter);
    if (!list.length) {
      $('#ddProducts').innerHTML = '<div class="dd-card" style="grid-column:1/-1;color:var(--ink-3)">Belum ada item pada filter ini untuk destinasi ini.</div>';
      return;
    }
    $('#ddProducts').innerHTML = list.map(it => `
      <article class="dd-prod-card">
        <div class="dd-prod-media">
          ${it.img ? `<img src="${it.img}" alt="${it.name}" loading="lazy">` : `<span class="dd-prod-emoji">${it.emoji || '📦'}</span>`}
          <span class="dd-prod-type ${it.type}">${it.type === 'paket' ? 'Paket' : 'Satuan'}</span>
        </div>
        <div class="dd-prod-body">
          <span class="mono dd-prod-cat">${it.cat}</span>
          <h3 class="dd-prod-name">${it.name}</h3>
          <p class="dd-prod-desc">${it.desc || 'Tersedia di katalog Penak Kemping BWI.'}</p>
          <div class="dd-prod-price">${fmtRp(it.price)} <small>/ ${it.duration}</small></div>
          <div class="dd-prod-actions">
            <button type="button" class="btn btn-outline btn-sm" data-view-prod="${it.id}">Lihat Detail</button>
            <button type="button" class="btn btn-amber btn-sm" data-rent-prod="${it.id}">Sewa Sekarang</button>
          </div>
        </div>
      </article>`).join('');
  };
  renderProducts();
  $$('#ddGearTabs .dest-tab').forEach(btn => btn.addEventListener('click', () => {
    $$('#ddGearTabs .dest-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gearFilter = btn.dataset.geartype;
    renderProducts();
  }));

  /* ---------- 5. AUTOMATIC GEAR CHECKLIST BY PROFILE ---------- */
  const profile = PROFILES[dest.gearProfile];
  if (profile) {
    $('#ddProfileLabel').textContent = `${profile.label} — dipilih otomatis berdasarkan tipe dan medan ${dest.name}.`;
    $('#ddAutoGear').innerHTML = profile.items.map(g => {
      const prod = g.id ? CATALOG[g.id] : null;
      return `<div class="dd-ag-card">
        <div class="dd-ag-top">
          <h3>${g.label}</h3>
          ${prod ? `<span class="dd-chip" style="margin:0;padding:3px 9px;font-size:11px">${fmtRp(prod.price)}/hr</span>` : `<span class="dd-ag-na">${g.note || 'Belum tersedia'}</span>`}
        </div>
        <p>${g.reason}</p>
        <div class="dd-ag-foot">
          <span class="mono">${prod ? prod.name : 'Bawa pribadi / cek admin'}</span>
          ${prod ? `<button type="button" class="btn btn-amber btn-sm" data-rent-prod="${prod.id}">+ Sewa</button>` : ''}
        </div>
      </div>`;
    }).join('');
  }

  /* ---------- 6. GALLERY, LIGHTBOX & GUIDES ---------- */
  const gallery = dest.gallery && dest.gallery.length ? dest.gallery : [{ src: dest.img, caption: dest.name }];
  $('#ddGallery').innerHTML = gallery.map((g, i) => `
    <figure class="dd-gal-item" data-lb-idx="${i}" role="button" tabindex="0" aria-label="Perbesar foto ${i + 1}">
      <img src="${g.src}" alt="${g.caption || dest.name}" loading="lazy">
      <figcaption class="dd-gal-cap">${g.caption || dest.name}</figcaption>
    </figure>`).join('');
  $('#ddTips').innerHTML = (dest.tips || []).map(t => `<li>${t}</li>`).join('');
  $('#ddBring').innerHTML = (dest.bringList || []).map(b => `<li>${b}</li>`).join('');
  $('#ddRoad').textContent = dest.roadCondition || 'Belum tersedia';
  $('#ddWarnings').innerHTML = (dest.warnings || []).map(w => `<li>${w}</li>`).join('');

  /* ---------- RELATED DESTINATIONS ---------- */
  const related = DESTS.filter(d => d.id !== dest.id).slice(0, 4);
  $('#ddRelated').innerHTML = related.map(r => `
    <a class="dd-rel-card" href="destinasi.html?id=${encodeURIComponent(r.id)}">
      <img src="${r.img}" alt="${r.alt || r.name}" loading="lazy">
      <div class="dd-rel-meta">
        <span class="mono">${CATS[r.cat] || r.cat}</span>
        <strong>${r.name}</strong>
      </div>
    </a>`).join('');

  /* ---------- PRODUCT DETAIL MODAL ---------- */
  const pmOv = $('#prodModalOv');
  let activeProdId = null;
  const openProdModal = id => {
    const it = CATALOG[id];
    if (!it) return;
    activeProdId = id;
    $('#pmMedia').innerHTML = it.img ? `<img src="${it.img}" alt="${it.name}">` : `<span>${it.emoji || '📦'}</span>`;
    $('#pmCat').textContent = `${it.type === 'paket' ? 'PAKET SEWA' : 'ITEM SATUAN'} · ${it.cat}`;
    $('#pmTitle').textContent = it.name;
    $('#pmPrice').textContent = fmtRp(it.price);
    $('#pmDur').textContent = `/ ${it.duration}`;
    $('#pmDesc').textContent = it.desc || 'Tersedia untuk disewa di Penak Kemping BWI.';
    const waMsg = encodeURIComponent(`Halo Penak Kemping BWI! Saya mau tanya ketersediaan ${it.name} (${fmtRp(it.price)}/${it.duration}) untuk trip ke ${dest.name}.`);
    $('#pmWa').href = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;
    pmOv.classList.add('open');
    document.body.classList.add('locked');
  };
  const closeProdModal = () => {
    pmOv.classList.remove('open');
    document.body.classList.remove('locked');
  };
  $('#pmClose')?.addEventListener('click', closeProdModal);
  pmOv?.addEventListener('click', e => { if (e.target === pmOv) closeProdModal(); });
  $('#pmAdd')?.addEventListener('click', () => {
    const it = CATALOG[activeProdId];
    if (!it) return;
    addToCart(it.name, it.price, it.emoji || '📦');
    closeProdModal();
    openCart();
  });

  /* ---------- LIGHTBOX ---------- */
  const lb = $('#lightbox');
  let lbIdx = 0;
  const renderLb = () => {
    const g = gallery[lbIdx];
    if (!g) return;
    $('#lbImg').src = g.src;
    $('#lbImg').alt = g.caption || dest.name;
    $('#lbCap').textContent = g.caption || dest.name;
    $('#lbCount').textContent = `${lbIdx + 1} / ${gallery.length}`;
  };
  const openLb = i => {
    lbIdx = (i + gallery.length) % gallery.length;
    renderLb();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
  };
  const closeLb = () => {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
  };
  $('#lbClose')?.addEventListener('click', closeLb);
  $('#lbPrev')?.addEventListener('click', () => { lbIdx = (lbIdx - 1 + gallery.length) % gallery.length; renderLb(); });
  $('#lbNext')?.addEventListener('click', () => { lbIdx = (lbIdx + 1) % gallery.length; renderLb(); });
  lb?.addEventListener('click', e => { if (e.target === lb) closeLb(); });

  /* ---------- SHARED CART (LOCALSTORAGE) ---------- */
  const CART_KEY = 'pkb_cart_v2';
  const DATE_KEY = 'pkb_cart_date_v2';
  const DUR_KEY = 'pkb_cart_dur_v2';
  const cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(saved)) {
      saved.forEach(it => {
        if (it && it.name && Number(it.price) > 0 && Number(it.qty) > 0) {
          cart.push({ name: String(it.name), price: Number(it.price), emoji: String(it.emoji || '📦'), qty: Math.min(99, Number(it.qty)) });
        }
      });
    }
  } catch {}
  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };
  const cartDrawer = $('#cartDrawer'), cartOv = $('#cartOv');
  const openCart = () => { cartDrawer?.classList.add('open'); cartOv?.classList.add('open'); document.body.classList.add('locked'); };
  const closeCart = () => { cartDrawer?.classList.remove('open'); cartOv?.classList.remove('open'); document.body.classList.remove('locked'); };
  $('#navCartBtn')?.addEventListener('click', openCart);
  $('#dcBtn')?.addEventListener('click', openCart);
  $('#cartClose')?.addEventListener('click', closeCart);
  cartOv?.addEventListener('click', closeCart);

  const getDuration = () => {
    const el = $('#cartDur');
    const v = Math.max(1, Math.min(30, parseInt(el?.value || '1', 10) || 1));
    if (el && el.value !== String(v)) el.value = v;
    return v;
  };
  const updateCartUI = () => {
    saveCart();
    const qty = cart.reduce((s, c) => s + c.qty, 0);
    const daily = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const dur = getDuration();
    $('#dcCount').textContent = `${qty} item · ${fmtRp(daily)}/hari`;
    $('#demoCart')?.classList.toggle('show', qty > 0);
    $('#navCartCount').textContent = qty;
    $('#navCartCount').classList.toggle('show', qty > 0);
    $('#cdTotal').textContent = fmtRp(daily * dur);
    $('#cdDurLabel').textContent = dur;
    $('#cartEmpty').classList.toggle('hidden', qty > 0);
    $('#cartItems').innerHTML = cart.map((c, idx) => `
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
        <button type="button" class="ci-remove" data-remove="${idx}" aria-label="Hapus">✕</button>
      </div>`).join('');
  };
  const addToCart = (name, price, emoji = '📦') => {
    const ex = cart.find(c => c.name === name);
    if (ex) ex.qty++;
    else cart.push({ name, price, emoji, qty: 1 });
    updateCartUI();
    showToast(`✓ ${name} masuk keranjang`);
  };

  const cartDate = $('#cartDate');
  if (cartDate) {
    const todayStr = new Date().toISOString().slice(0, 10);
    cartDate.min = todayStr;
    const savedDate = localStorage.getItem(DATE_KEY);
    cartDate.value = savedDate && savedDate >= todayStr ? savedDate : todayStr;
    cartDate.addEventListener('change', () => { try { localStorage.setItem(DATE_KEY, cartDate.value); } catch {} });
  }
  const cartDurEl = $('#cartDur');
  if (cartDurEl) {
    const savedDur = parseInt(localStorage.getItem(DUR_KEY) || '', 10);
    if (savedDur >= 1 && savedDur <= 30) cartDurEl.value = savedDur;
  }
  const saveDur = () => { try { localStorage.setItem(DUR_KEY, String(getDuration())); } catch {} };
  $('#durMinus')?.addEventListener('click', () => { $('#cartDur').value = Math.max(1, getDuration() - 1); saveDur(); updateCartUI(); });
  $('#durPlus')?.addEventListener('click', () => { $('#cartDur').value = Math.min(30, getDuration() + 1); saveDur(); updateCartUI(); });
  $('#cartDur')?.addEventListener('input', () => { saveDur(); updateCartUI(); });
  updateCartUI();

  $('#cdCheckout')?.addEventListener('click', () => {
    if (!cart.length) { showToast('Keranjang masih kosong — pilih item dulu ya'); return; }
    const dur = getDuration();
    const daily = cart.reduce((s, c) => s + c.price * c.qty, 0);
    const lines = cart.map((c, i) => `${i + 1}. ${c.name} ×${c.qty} — ${fmtRp(c.price * c.qty)}/hari`).join('\n');
    const msg = encodeURIComponent(
      `Halo Penak Kemping BWI! Saya mau sewa untuk trip ke ${dest.name}:\n\n${lines}\n\nTanggal ambil: ${cartDate.value || '-'}\nDurasi: ${dur} hari\nTotal estimasi: ${fmtRp(daily * dur)}\n\nTerima kasih!`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank', 'noopener');
    closeCart();
    showToast('Membuka WhatsApp — kirim pesan untuk konfirmasi 🚀');
  });

  /* ---------- GLOBAL EVENTS ---------- */
  document.addEventListener('click', e => {
    const vp = e.target.closest('[data-view-prod]');
    if (vp) { openProdModal(vp.dataset.viewProd); return; }
    const rp = e.target.closest('[data-rent-prod]');
    if (rp) {
      const it = CATALOG[rp.dataset.rentProd];
      if (it) { addToCart(it.name, it.price, it.emoji || '📦'); openCart(); }
      return;
    }
    const lbItem = e.target.closest('[data-lb-idx]');
    if (lbItem) { openLb(Number(lbItem.dataset.lbIdx)); return; }
    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.idx), delta = Number(qtyBtn.dataset.qty);
      if (cart[idx]) { cart[idx].qty += delta; if (cart[idx].qty <= 0) cart.splice(idx, 1); updateCartUI(); }
      return;
    }
    const rmBtn = e.target.closest('[data-remove]');
    if (rmBtn) { cart.splice(Number(rmBtn.dataset.remove), 1); updateCartUI(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeProdModal(); closeLb(); }
    if (lb.classList.contains('open')) {
      if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % gallery.length; renderLb(); }
      if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + gallery.length) % gallery.length; renderLb(); }
    }
  });
})();
