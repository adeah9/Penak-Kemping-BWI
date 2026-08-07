// Admin logic (Google Sheet + auth)
let adminStockLoaded = false;
let adminOrdersAll = [];
let adminFilterState = {mode:'today',date:'',month:'',keyword:''};
let adminFilterDraft = {mode:'today',date:'',month:'',keyword:''};
let adminStockSnapshot = {};
let pendingStockChanges = {};
let stockSearchKeyword = '';
let adminItemSearchKeyword = '';
let adminStatusPending = new Set();
let adminSearchDebounceTimer = null;
let adminActiveSection = 'orders';
const DEBUG_LOGIN_FLOW = (location.hostname==='127.0.0.1' || location.hostname==='localhost' || location.hostname==='::1');

function debugLoginLog(step, data){
  if(!DEBUG_LOGIN_FLOW) return;
  try{
    console.log(`[PKB-LOGIN] ${step}`, data||'');
  }catch(_err){}
}

function getAdminToken(){
  const fromSession=(sessionStorage.getItem(ADMIN_TOKEN_KEY)||'').trim();
  const raw=fromSession;
  if(!raw)return'';
  return /^[A-Za-z0-9._-]{20,}$/.test(raw)?raw:'';
}
function isAdminLoggedIn(){return !!getAdminToken()}
function setAdminLoginState(token){
  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  sessionStorage.removeItem('penak_admin_login');
  localStorage.removeItem('penak_admin_login');
  const safe=String(token||'').trim();
  if(safe){
    sessionStorage.setItem(ADMIN_TOKEN_KEY,safe);
    debugLoginLog('token_saved',{key:ADMIN_TOKEN_KEY,length:safe.length,stored:!!sessionStorage.getItem(ADMIN_TOKEN_KEY)});
  }else{
    debugLoginLog('token_cleared',{key:ADMIN_TOKEN_KEY});
  }
}
function updateAdminAuthButton(){
  const b=document.getElementById('adminAuthBtn');
  if(!b)return;
  if(isAdminLoggedIn()){
    b.classList.remove('hdr-admin-gear');
    b.innerHTML='<i class="fas fa-right-from-bracket"></i><span>Logout</span>';
    b.setAttribute('aria-label','Logout Admin');
    b.setAttribute('title','Logout Admin');
  }else{
    b.classList.add('hdr-admin-gear');
    b.innerHTML='<i class="fas fa-gear"></i>';
    b.setAttribute('aria-label','Akses Admin');
    b.setAttribute('title','Akses Admin');
  }
  updateInvoiceDbButton();
}
function updateInvoiceDbButton(){
  const loggedIn=isAdminLoggedIn();
  const printBtn=document.getElementById('btnPrintAct');
  if(printBtn){
    printBtn.style.display=loggedIn?'inline-flex':'none';
  }
  ['btnDbEntryD','btnDbEntryMobBar','btnDbEntryM'].forEach(id=>{
    const btn=document.getElementById(id);
    if(!btn)return;
    btn.style.display=loggedIn?'inline-flex':'none';
    btn.disabled=false;
    if(!btn.innerHTML.includes('Masuk Database')){
      btn.innerHTML='<i class="fas fa-database"></i> Masuk Database';
    }
  });
  const customerBtn=document.getElementById('btnPesanCustomer');
  if(customerBtn){
    customerBtn.style.display=loggedIn?'none':'inline-flex';
    customerBtn.disabled=false;
  }
  const mobileOrderBtn=document.getElementById('btnOrderM');
  if(mobileOrderBtn){
    mobileOrderBtn.classList.toggle('btn-order-full',!loggedIn);
  }
}
function showAdminPanel(show){
  const panel=document.getElementById('adminPanel');
  if(!panel)return;
  panel.classList.toggle('show',!!show);
  if(show)setAdminSection('orders');
}
let isCustomerOrderSubmitting=false;
function bukaKonfirmasiPesan(){
  if(isAdminLoggedIn())return;
  if(!lastInvoicePayload)lastInvoicePayload=buildCurrentOrderPayload();
  const modal=document.getElementById('modalKonfirmasiPesan');
  const input=document.getElementById('customerOrderPassword');
  if(!modal)return;
  if(input)input.value='';
  modal.classList.add('show');
  setTimeout(()=>{if(input)input.focus()},80);
}
function tutupKonfirmasiPesan(){
  const modal=document.getElementById('modalKonfirmasiPesan');
  if(modal)modal.classList.remove('show');
}
function tutupOrderSuccess(){
  const modal=document.getElementById('modalOrderSuccess');
  if(modal)modal.classList.remove('show');
}
function showCustomerOrderSuccess(payload,response){
  const code=String((response&& (response.kodePesanan||response.noPesanan)) || payload.kodePesanan || payload.noPesanan || '-');
  const codeEl=document.getElementById('customerSuccessCode');
  const detailEl=document.getElementById('customerSuccessDetail');
  const items=cart.map((item,index)=>`${index+1}. ${item.name} x${item.qty}`).join('\n');
  if(codeEl)codeEl.textContent=`Kode Pesanan: ${code}`;
  if(detailEl)detailEl.textContent=[
    `Nama: ${payload.nama||'-'}`,
    `Tanggal ambil: ${formatDbDate(payload.tanggalAmbil)}`,
    `Tanggal kembali: ${formatDbDate(payload.tanggalKembali)}`,
    `Daftar pesanan:\n${items}`,
    `Total: ${fmt(Number(payload.total)||0)}`
  ].join('\n');
  const modal=document.getElementById('modalOrderSuccess');
  if(modal)modal.classList.add('show');
}
async function konfirmasiPesanCustomer(){
  if(isCustomerOrderSubmitting)return;
  const input=document.getElementById('customerOrderPassword');
  const password=String(input&&input.value||'').trim();
  if(!password){toast('Password pesanan wajib diisi');if(input)input.focus();return}
  if(!lastInvoicePayload)lastInvoicePayload=buildCurrentOrderPayload();
  const payload=buildCurrentOrderPayload();
  isCustomerOrderSubmitting=true;
  const button=document.getElementById('btnConfirmCustomerOrder');
  if(button){button.disabled=true;button.innerHTML='<i class="fas fa-spinner fa-spin"></i> Menyimpan...'}
  try{
    const response=await createCustomerOrderToSheet(payload,password);
    if(response && response.success===false)throw new Error(response.message||'Gagal menyimpan pesanan');
    const code=(response && (response.kodePesanan||response.noPesanan))||'';
    if(code){payload.kodePesanan=code;payload.noPesanan=code}
    lastInvoicePayload=payload;
    tutupKonfirmasiPesan();
    tutupModal();
    showCustomerOrderSuccess(payload,response||{});
  }catch(err){
    toast(`Gagal menyimpan pesanan: ${normalizeApiMessage(err.message)}`);
  }finally{
    isCustomerOrderSubmitting=false;
    if(button){button.disabled=false;button.innerHTML='<i class="fas fa-paper-plane"></i> Pesan'}
  }
}
['modalKonfirmasiPesan','modalOrderSuccess'].forEach(id=>{
  const modal=document.getElementById(id);
  if(modal)modal.addEventListener('click',e=>{if(e.target===modal){id==='modalKonfirmasiPesan'?tutupKonfirmasiPesan():tutupOrderSuccess()}});
});

function setAdminSection(section){
  const allowed=['orders','manual','items','stock'];
  const next=allowed.includes(section)?section:'orders';
  adminActiveSection=next;

  const sections={
    orders:['adminOrdersSection','adminOrdersListSection'],
    manual:['adminFormWrap'],
    items:['adminItemWrap'],
    stock:['adminStockWrap']
  };
  const allIds=[...new Set(Object.values(sections).flat())];
  allIds.forEach(id=>{
    const el=document.getElementById(id);
    if(el)el.style.display=sections[next].includes(id)?'block':'none';
  });

  const buttons={
    orders:'btnAdminOrders',
    manual:'btnAdminManual',
    items:'btnAdminItems',
    stock:'btnAdminStock'
  };
  Object.entries(buttons).forEach(([key,id])=>{
    const btn=document.getElementById(id);
    if(btn)btn.classList.toggle('active',key===next);
  });

  if(next==='manual'){
    resetAdminForm();
  }else if(next==='items'){
    populateAdminItemCategories();
    renderAdminItemManager();
  }else if(next==='stock'){
    loadStockMapFromServer();
  }else{
    closeAdminItemForm();
    pendingStockChanges={};
    updateSaveStockButtonState();
  }
}
function isAuthTokenExpiredMessage(message){
  const txt=String(message||'').toLowerCase();
  if(!txt)return false;
  if(txt.includes('unauthorized'))return true;
  if(!txt.includes('token'))return false;
  return txt.includes('expired')
    || txt.includes('kadaluarsa')
    || txt.includes('tidak valid')
    || txt.includes('invalid')
    || txt.includes('silakan login ulang')
    || txt.includes('akses ditolak');
}
function handleSessionExpired(message){
  if(!isAuthTokenExpiredMessage(message))return false;
  setAdminLoginState('');
  updateAdminAuthButton();
  showAdminPanel(false);
  toast('Sesi admin habis. Silakan login ulang.');
  return true;
}
function openAdminLoginModal(){document.getElementById('modalAdminLogin').classList.add('show')}
function closeAdminLoginModal(){document.getElementById('modalAdminLogin').classList.remove('show')}
async function handleAdminAuth(){
  if(isAdminLoggedIn()){
    try{
      await adminLogoutRequest();
    }catch(_err){}
    setAdminLoginState('');
    updateAdminAuthButton();
    showAdminPanel(false);
    toast('Logout admin berhasil');
    return;
  }
  openAdminLoginModal();
}
async function submitAdminLogin(){
  const u=(document.getElementById('adminUsername').value||'').trim();
  const p=document.getElementById('adminPassword').value||'';
  debugLoginLog('submit_clicked',{username:u,passwordLength:p.length,url:getActiveGasUrl()||GAS_WEB_APP_URL,candidates:getGasUrlCandidates()});
  if(!u || !p){
    toast('Username / password wajib diisi');
    return;
  }
  try{
    const res=await adminLoginRequest(u,p);
    debugLoginLog('login_response',res);
    if(!res || !res.success || !res.token){
      throw new Error(normalizeApiMessage((res && res.message) ? res.message : 'Login gagal'));
    }
    setAdminLoginState(res.token);
    debugLoginLog('post_login_state',{isAdminLoggedIn:isAdminLoggedIn(),tokenLen:getAdminToken().length});
    document.getElementById('adminPassword').value='';
    updateAdminAuthButton();
    closeAdminLoginModal();
    showAdminPanel(true);
    resetAdminForm();
    loadStockMapFromServer();
    loadOrdersFromSheet();
    toast('Login admin berhasil');
    return;
  }catch(err){
    debugLoginLog('login_error',{message:err && err.message ? err.message : String(err)});
    document.getElementById('adminPassword').value='';
    toast(normalizeApiMessage(err.message||'Username / password admin salah'));
  }
}
window.submitAdminLogin = submitAdminLogin;
function resetAdminForm(){
  const today=toISODate(new Date());
  document.getElementById('admNama').value='';
  document.getElementById('admWA').value='';
  document.getElementById('admJaminan').value='';
  document.getElementById('admTglAmbil').value=today;
  document.getElementById('admDurasi').value=1;
  document.getElementById('admTglKembali').value=getTanggalKembaliISO(today,1);
  document.getElementById('admDaftarItem').value='';
  document.getElementById('admCatatan').value='';
  document.getElementById('admTotal').value=0;
  document.getElementById('admStatus').value='Baru';
}
function toggleAdminForm(){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  setAdminSection(adminActiveSection==='manual'?'orders':'manual');
}
function hitungAdminKembali(){
  const tgl=document.getElementById('admTglAmbil').value;
  const dur=document.getElementById('admDurasi').value||1;
  document.getElementById('admTglKembali').value=getTanggalKembaliISO(tgl,dur);
}
function setAdminMeta(text){document.getElementById('adminMeta').innerText=text}
function normalizePublicOrderCode(code){
  const raw=String(code||'').trim().toUpperCase();
  return /^PKB-[0-9A-Z]{3}$/.test(raw)?raw:'';
}
function normalizeOrderRow(row){
  const kode=normalizePublicOrderCode(
    row.kodePesanan||row.noPesanan||row['Kode Pesanan']||row['No Pesanan']||''
  );
  return {
    idInternal: row.idInternal||row['ID Internal']||'',
    kodePesanan: kode,
    noPesanan: kode,
    nama: row.nama||row['Nama']||'',
    whatsapp: row.whatsapp||row['WhatsApp']||'',
    jaminan: row.jaminan||row['Jaminan']||'',
    tanggalAmbil: row.tanggalAmbil||row['Tanggal Ambil']||'',
    tanggalKembali: row.tanggalKembali||row['Tanggal Kembali']||'',
    durasi: row.durasi||row['Durasi']||'',
    daftarItem: row.daftarItem||row['Daftar Item']||'',
    catatan: row.catatan||row['Catatan']||'',
    total: Number(row.total||row['Total']||0)||0,
    waktuOrder: row.waktuOrder||row['Waktu Order']||'',
    status: row.status||row['Status']||'Baru'
  };
}
function normalizeOrderDateKey(value){
  if(value===null || typeof value==='undefined')return'';
  const raw=String(value).trim();
  if(!raw)return'';
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw))return raw;
  if(/^\d{4}-\d{2}-\d{2}T/.test(raw)){
    const d=new Date(raw);
    if(!Number.isNaN(d.getTime()))return toISODate(d);
  }
  if(/^\d{2}\/\d{2}\/\d{4}$/.test(raw)){
    const p=raw.split('/');
    return `${p[2]}-${p[1]}-${p[0]}`;
  }
  const idLong = parseIndonesianLongDateToIso_(raw);
  if(idLong)return idLong;
  const d2=new Date(raw);
  if(!Number.isNaN(d2.getTime()))return toISODate(d2);
  return '';
}
function parseIndonesianLongDateToIso_(raw){
  const m=String(raw||'').trim().toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i);
  if(!m)return'';
  const monthMap={
    januari:1,februari:2,maret:3,april:4,mei:5,juni:6,juli:7,agustus:8,september:9,oktober:10,november:11,desember:12
  };
  const day=Number(m[1]);
  const month=monthMap[m[2].toLowerCase()];
  const year=Number(m[3]);
  if(!month || !day || !year)return'';
  const d=new Date(year,month-1,day);
  if(Number.isNaN(d.getTime()))return'';
  return `${String(year)}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}
function parseWaktuOrderMs(value){
  if(value===null || typeof value==='undefined')return 0;
  const raw=String(value).trim();
  if(!raw)return 0;
  const idLike=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,\s*|\s+)?(\d{1,2})?[.:]?(\d{1,2})?[.:]?(\d{1,2})?$/);
  if(idLike){
    const day=Number(idLike[1]);
    const month=Number(idLike[2]);
    const year=Number(idLike[3]);
    const hour=Number(idLike[4]||0);
    const min=Number(idLike[5]||0);
    const sec=Number(idLike[6]||0);
    const d=new Date(year,month-1,day,hour,min,sec);
    return Number.isNaN(d.getTime()) ? 0 : d.getTime();
  }
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw)){
    const dIso=new Date(`${raw}T00:00:00`);
    return Number.isNaN(dIso.getTime()) ? 0 : dIso.getTime();
  }
  const idIso=parseIndonesianLongDateToIso_(raw);
  if(idIso){
    const dId=new Date(`${idIso}T00:00:00`);
    return Number.isNaN(dId.getTime()) ? 0 : dId.getTime();
  }
  const parsed=new Date(raw);
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}
function dateKeyToMs(key){
  if(!key)return 0;
  const d=new Date(`${key}T00:00:00`);
  return Number.isNaN(d.getTime()) ? 0 : d.getTime();
}
function getTodayDateKey(){
  const d=new Date();
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function getOrderSortKey(order){
  const ambilKey=normalizeOrderDateKey(order.tanggalAmbil||'');
  const kembaliKey=normalizeOrderDateKey(order.tanggalKembali||'');
  return {
    ambilMs: dateKeyToMs(ambilKey),
    kembaliMs: dateKeyToMs(kembaliKey),
    waktuMs: parseWaktuOrderMs(order.waktuOrder||'')
  };
}
function compareOrderRows(a,b){
  const aKey=getOrderSortKey(a);
  const bKey=getOrderSortKey(b);
  if(aKey.ambilMs!==bKey.ambilMs)return bKey.ambilMs-aKey.ambilMs;
  if(aKey.kembaliMs!==bKey.kembaliMs)return bKey.kembaliMs-aKey.kembaliMs;
  if(aKey.waktuMs!==bKey.waktuMs)return bKey.waktuMs-aKey.waktuMs;
  return String(b.noPesanan||'').localeCompare(String(a.noPesanan||''));
}
function hasOrderFilter(stateObj){
  const s=stateObj||adminFilterState;
  if((s.mode||'all')==='all')return false;
  if((s.mode||'')==='today')return true;
  if((s.mode||'date')==='month')return !!s.month;
  return !!s.date;
}
function setAdminFilterMode(mode){
  if(mode==='today'){
    adminFilterDraft.mode='today';
  }else if(mode==='month'){
    adminFilterDraft.mode='month';
  }else if(mode==='all'){
    adminFilterDraft.mode='all';
  }else{
    adminFilterDraft.mode='date';
  }
  if(adminFilterDraft.mode==='date'){
    adminFilterDraft.month='';
  }else if(adminFilterDraft.mode==='month'){
    adminFilterDraft.date='';
  }else{
    adminFilterDraft.date='';
    adminFilterDraft.month='';
  }
  syncAdminFilterInputs();
  applyAdminFilters();
}
function setAdminFilterDateInput(v){
  adminFilterDraft.date=(v||'').trim();
  applyAdminFilters();
}
function setAdminFilterMonthInput(v){
  adminFilterDraft.month=(v||'').trim();
  applyAdminFilters();
}
function setAdminSearchKeyword(v){
  adminFilterDraft.keyword=String(v||'').trim();
}
function onAdminSearchInput(v){
  setAdminSearchKeyword(v);
  if(adminSearchDebounceTimer){
    clearTimeout(adminSearchDebounceTimer);
  }
  adminSearchDebounceTimer=setTimeout(()=>{
    adminFilterState.keyword=adminFilterDraft.keyword;
    refreshAdminOrderView();
  },200);
}
function syncAdminFilterInputs(){
  const modeEl=document.getElementById('adminFilterMode');
  const fDate=document.getElementById('adminFilterDate');
  const fMonth=document.getElementById('adminFilterMonth');
  const searchEl=document.getElementById('adminOrderSearch');
  const timeLbl=document.getElementById('adminFilterTimeLabel');
  if(modeEl)modeEl.value=adminFilterDraft.mode;
  if(fDate){
    fDate.value=adminFilterDraft.date||'';
    fDate.disabled=adminFilterDraft.mode!=='date';
    fDate.style.display=adminFilterDraft.mode==='date'?'block':'none';
  }
  if(fMonth){
    fMonth.value=adminFilterDraft.month||'';
    fMonth.disabled=adminFilterDraft.mode!=='month';
    fMonth.style.display=adminFilterDraft.mode==='month'?'block':'none';
  }
  if(searchEl)searchEl.value=adminFilterDraft.keyword||'';
  if(timeLbl){
    if(adminFilterDraft.mode==='month')timeLbl.innerText='Filter Bulan';
    else if(adminFilterDraft.mode==='today')timeLbl.innerText='Hari Ini';
    else if(adminFilterDraft.mode==='all')timeLbl.innerText='';
    else timeLbl.innerText='Filter Tanggal';
  }
}
function applyAdminFilters(){
  adminFilterState={...adminFilterDraft};
  refreshAdminOrderView();
}
function applyAdminOrderFilters(rows){
  let list = Array.isArray(rows) ? [...rows] : [];
  const keyword=String(adminFilterState.keyword||'').trim().toLowerCase();
  if(keyword){
    list=list.filter(r=>{
      return String(r.kodePesanan||r.noPesanan||'').toLowerCase().includes(keyword)
        || String(r.nama||'').toLowerCase().includes(keyword)
        || String(r.whatsapp||'').toLowerCase().includes(keyword);
    });
  }
  if(hasOrderFilter(adminFilterState)){
    if(adminFilterState.mode==='month'){
      list=list.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'').startsWith(`${adminFilterState.month}-`));
    }else if(adminFilterState.mode==='today'){
      const todayKey=getTodayDateKey();
      list=list.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'')===todayKey);
    }else{
      list=list.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'')===adminFilterState.date);
    }
  }
  list.sort(compareOrderRows);
  return list;
}
function refreshAdminOrderView(){
  const filtered=applyAdminOrderFilters(adminOrdersAll);
  renderAdminOrders(filtered);
  updateAdminRecap(filtered);
}
function resetAdminFilters(){
  adminFilterState={mode:'today',date:'',month:'',keyword:''};
  adminFilterDraft={mode:'today',date:'',month:'',keyword:''};
  if(adminSearchDebounceTimer){
    clearTimeout(adminSearchDebounceTimer);
    adminSearchDebounceTimer=null;
  }
  syncAdminFilterInputs();
  refreshAdminOrderView();
}
function lihatSemuaOrder(){
  adminFilterDraft.mode='all';
  adminFilterDraft.date='';
  adminFilterDraft.month='';
  adminFilterDraft.keyword='';
  applyAdminFilters();
}
function updateAdminRecap(filteredRows){
  const orderLabel=document.getElementById('recapOrderLabel');
  const omzetLabel=document.getElementById('recapOmzetLabel');
  const sourceRows=Array.isArray(filteredRows)?filteredRows:[];
  const totalOrder=sourceRows.length;
  const totalOmzet=sourceRows.reduce((sum,r)=>sum+(Number(r.total)||0),0);
  const mode=(adminFilterState && adminFilterState.mode) ? adminFilterState.mode : 'all';

  if(mode==='month'){
    if(orderLabel)orderLabel.innerText='Order Bulan Ini';
    if(omzetLabel)omzetLabel.innerText='Omzet Bulan Ini';
  }else if(mode==='date'){
    if(orderLabel)orderLabel.innerText='Order Tanggal Ini';
    if(omzetLabel)omzetLabel.innerText='Omzet Tanggal Ini';
  }else if(mode==='today'){
    if(orderLabel)orderLabel.innerText='Order Hari Ini';
    if(omzetLabel)omzetLabel.innerText='Omzet Hari Ini';
  }else{
    if(orderLabel)orderLabel.innerText='Total Order';
    if(omzetLabel)omzetLabel.innerText='Total Omzet';
  }

  const activeCount = sourceRows.filter(r=>{
    const s=String(r.status||'').toLowerCase();
    return s!=='selesai' && s!=='cancel';
  }).length;
  const doneCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='selesai').length;
  const baruCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='baru').length;
  const diprosesCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='diproses').length;
  const diambilCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='diambil').length;
  const cancelCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='cancel').length;
  document.getElementById('recapOrderToday').innerText=String(totalOrder);
  document.getElementById('recapOmzetToday').innerText=fmt(totalOmzet);
  document.getElementById('recapOrderActive').innerText=String(activeCount);
  document.getElementById('recapOrderDone').innerText=String(doneCount);
  const recapBaru=document.getElementById('recapStatusBaru');
  const recapDiproses=document.getElementById('recapStatusDiproses');
  const recapDiambil=document.getElementById('recapStatusDiambil');
  const recapCancel=document.getElementById('recapStatusCancel');
  if(recapBaru)recapBaru.innerText=String(baruCount);
  if(recapDiproses)recapDiproses.innerText=String(diprosesCount);
  if(recapDiambil)recapDiambil.innerText=String(diambilCount);
  if(recapCancel)recapCancel.innerText=String(cancelCount);
}
function renderAdminOrdersLoading(){
  const body=document.getElementById('adminOrdersBody');
  const mobileWrap=document.getElementById('adminOrdersMobile');
  if(body){
    body.innerHTML='<tr><td colspan="9" class="admin-empty">Memuat data order...</td></tr>';
  }
  if(mobileWrap){
    mobileWrap.innerHTML=`
      <div class="admin-loading-list">
        <div class="admin-loading-item"></div>
        <div class="admin-loading-item"></div>
        <div class="admin-loading-item"></div>
      </div>
    `;
  }
}
function getAdminOrdersEmptyMessage(){
  if(String(adminFilterState.keyword||'').trim()){
    return 'Order tidak ditemukan.';
  }
  const mode=(adminFilterState && adminFilterState.mode) ? adminFilterState.mode : 'all';
  if(mode==='month')return 'Belum ada order pada bulan yang dipilih.';
  if(mode==='date')return 'Belum ada order pada tanggal yang dipilih.';
  if(mode==='today')return 'Belum ada order hari ini.';
  return 'Belum ada data order.';
}
function parseDateFlexibleAdmin_(value){
  if(value===null || typeof value==='undefined')return null;
  if(Object.prototype.toString.call(value)==='[object Date]' && !Number.isNaN(value.getTime()))return value;
  const raw=String(value).trim();
  if(!raw)return null;
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw)){
    const d=new Date(`${raw}T00:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if(/^\d{4}-\d{2}-\d{2}T/.test(raw)){
    const d2=new Date(raw);
    return Number.isNaN(d2.getTime()) ? null : d2;
  }
  if(/^\d{2}\/\d{2}\/\d{4}$/.test(raw)){
    const p=raw.split('/');
    const d3=new Date(Number(p[2]),Number(p[1])-1,Number(p[0]));
    return Number.isNaN(d3.getTime()) ? null : d3;
  }
  const parsed=new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function formatDbDate(value){
  if(value===null || typeof value==='undefined') return '-';
  const raw=String(value).trim();
  if(!raw) return '-';
  const parsed=parseDateFlexibleAdmin_(raw);
  if(parsed && !Number.isNaN(parsed.getTime())){
    return parsed.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
  }
  return raw;
}
function getAdminTokenRequired(){
  const token=getAdminToken();
  if(!token){
    throw new Error('Token admin tidak valid. Silakan login ulang.');
  }
  return token;
}
function isLegacyActionError(message){
  const txt=String(message||'').toLowerCase();
  return txt.includes('unknown action') && txt.includes('list/create/update/delete') && !txt.includes('login');
}
function isDoGetDoPostMissingError(message){
  const txt=String(message||'').toLowerCase();
  return txt.includes('fungsi skrip tidak ditemukan: doget') || txt.includes('fungsi skrip tidak ditemukan: dopost');
}
function looksLikeHtmlResponse(text){
  const raw=String(text||'').trim().toLowerCase();
  return raw.startsWith('<!doctype html') || raw.startsWith('<html') || raw.includes('<body');
}
function getGasUrlCandidates(preferredUrl){
  const out=[];
  const add=(value)=>{
    const normalized=(typeof normalizeGasEndpointUrl==='function')
      ? normalizeGasEndpointUrl(value)
      : String(value||'').trim();
    if(normalized && !out.includes(normalized)) out.push(normalized);
  };
  add(preferredUrl);
  add(window.__PKB_ACTIVE_GAS_URL||'');
  add(typeof GAS_WEB_APP_URL!=='undefined'?GAS_WEB_APP_URL:'');
  try{
    const key=(typeof GAS_WEB_APP_URL_KEY!=='undefined')?GAS_WEB_APP_URL_KEY:'PKB_GAS_WEB_APP_URL';
    add(localStorage.getItem(key)||'');
  }catch(_err){}
  add(typeof GAS_WEB_APP_URL_DEFAULT!=='undefined'?GAS_WEB_APP_URL_DEFAULT:'');
  return out;
}
function setWorkingGasUrl(url){
  const normalized=(typeof normalizeGasEndpointUrl==='function')
    ? normalizeGasEndpointUrl(url)
    : String(url||'').trim();
  if(!normalized)return;
  window.__PKB_ACTIVE_GAS_URL=normalized;
  try{
    const key=(typeof GAS_WEB_APP_URL_KEY!=='undefined')?GAS_WEB_APP_URL_KEY:'PKB_GAS_WEB_APP_URL';
    localStorage.setItem(key,normalized);
  }catch(_err){}
}
function clearStoredGasUrlIfBroken(url,message){
  const msg=String(message||'').toLowerCase();
  if(!(msg.includes('fungsi skrip tidak ditemukan') || msg.includes('gagal terhubung') || msg.includes('timeout koneksi') || msg.includes('bukan json') || msg.includes('unexpected token'))){
    return;
  }
  try{
    const key=(typeof GAS_WEB_APP_URL_KEY!=='undefined')?GAS_WEB_APP_URL_KEY:'PKB_GAS_WEB_APP_URL';
    const saved=(typeof normalizeGasEndpointUrl==='function')
      ? normalizeGasEndpointUrl(localStorage.getItem(key)||'')
      : String(localStorage.getItem(key)||'').trim();
    const target=(typeof normalizeGasEndpointUrl==='function')
      ? normalizeGasEndpointUrl(url||'')
      : String(url||'').trim();
    if(saved && target && saved===target){
      localStorage.removeItem(key);
    }
  }catch(_err){}
}
function getActiveGasUrl(){
  const active=(typeof normalizeGasEndpointUrl==='function')
    ? normalizeGasEndpointUrl(window.__PKB_ACTIVE_GAS_URL||'')
    : String(window.__PKB_ACTIVE_GAS_URL||'').trim();
  if(active)return active;
  return String(typeof GAS_WEB_APP_URL!=='undefined'?GAS_WEB_APP_URL:'').trim();
}
function shouldTryNextEndpoint(message){
  const txt=String(message||'').toLowerCase();
  if(!txt)return false;
  return txt.includes('unknown action')
    || txt.includes('versi lama')
    || txt.includes('belum support login token')
    || txt.includes('gagal terhubung')
    || txt.includes('timeout koneksi')
    || txt.includes('respons web app tidak valid')
    || txt.includes('bukan json')
    || txt.includes('unexpected token')
    || txt.includes('fungsi skrip tidak ditemukan')
    || txt.includes('http ');
}
async function runAcrossGasEndpoints(executor){
  const urls=getGasUrlCandidates();
  if(!urls.length) throw new Error('URL Google Apps Script belum diisi');
  let lastError=null;
  for(let i=0;i<urls.length;i++){
    const endpoint=urls[i];
    try{
      const data=await executor(endpoint,i,urls.length);
      setWorkingGasUrl(endpoint);
      return data;
    }catch(err){
      const message=normalizeApiMessage((err && err.message) ? err.message : String(err));
      lastError=new Error(message||'Gagal terhubung ke Google Sheet');
      clearStoredGasUrlIfBroken(endpoint,message);
      debugLoginLog('endpoint_failed',{endpoint,index:i,total:urls.length,message});
      if(i===urls.length-1 || !shouldTryNextEndpoint(message)){
        throw lastError;
      }
    }
  }
  throw lastError || new Error('Gagal terhubung ke Google Sheet');
}
function normalizeApiMessage(message){
  const raw=String(message||'').trim();
  if(!raw) return '';
  if(isDoGetDoPostMissingError(raw)){
    return 'Endpoint Google Apps Script ini belum berisi doGet/doPost. Deploy ulang Web App dari project Apps Script yang benar, lalu pakai URL /exec terbaru.';
  }
  if(looksLikeHtmlResponse(raw)){
    return 'Endpoint Google Apps Script mengembalikan HTML, bukan JSON API. Pastikan URL yang dipakai adalah Web App /exec.';
  }
  if(isLegacyActionError(raw)){
    return 'Endpoint Web App masih versi lama (belum support login token). Deploy ulang Google Apps Script versi terbaru lalu update URL /exec di GAS_WEB_APP_URL.';
  }
  return raw;
}
function ensureApiSuccess(resp,fallbackMessage){
  if(!resp || resp.success===false){
    const msg=normalizeApiMessage((resp && resp.message) || fallbackMessage || 'Permintaan gagal.');
    handleSessionExpired(msg);
    throw new Error(msg);
  }
  return resp;
}
function jsonpRequest(params, endpointUrl){
  return new Promise((resolve,reject)=>{
    if(!isGasConfigured()){reject(new Error('URL Google Apps Script belum diisi'));return}
    const targetUrl=(endpointUrl || getActiveGasUrl()).trim();
    if(!targetUrl){reject(new Error('URL Google Apps Script belum diisi'));return}
    const cb='cb_'+Date.now()+'_'+(window.__pkbCbSeq=(window.__pkbCbSeq||0)+1);
    const script=document.createElement('script');
    const url=new URL(targetUrl);
    Object.keys(params||{}).forEach(k=>url.searchParams.set(k,params[k]));
    url.searchParams.set('callback',cb);
    const timeout=setTimeout(()=>{cleanup();reject(new Error('Timeout koneksi Google Sheet'));},15000);
    function cleanup(){clearTimeout(timeout);delete window[cb];if(script.parentNode)script.parentNode.removeChild(script)}
    window[cb]=(resp)=>{cleanup();setWorkingGasUrl(targetUrl);resolve(resp||{})};
    script.onerror=()=>{cleanup();reject(new Error(`Gagal terhubung ke Google Sheet (${targetUrl})`))};
    script.src=url.toString();
    document.body.appendChild(script);
  });
}
async function adminLoginRequest(username,password){
  if(!isGasConfigured()) throw new Error('URL Google Apps Script belum diisi');
  const body=new URLSearchParams({action:'login',username,password});
  return runAcrossGasEndpoints(async(endpoint)=>{
    const tryFetch=async()=>{
      debugLoginLog('fetch_login_request',{method:'POST',url:endpoint,body:body.toString()});
      const res=await fetch(endpoint,{method:'POST',body});
      const text=await res.text();
      debugLoginLog('fetch_login_raw',{status:res.status,ok:res.ok,text});
      if(!res.ok) throw new Error(`HTTP ${res.status}`);
      if(isDoGetDoPostMissingError(text) || looksLikeHtmlResponse(text)){
        throw new Error(text);
      }
      let data=null;
      try{data=JSON.parse(text)}catch(_err){
        throw new Error('Respons login tidak valid (bukan JSON).');
      }
      if(!data || typeof data.success==='undefined') throw new Error('Respons login tidak valid');
      if(data.success===false && isLegacyActionError(data.message||'')){
        throw new Error(String(data.message||'Unknown action'));
      }
      return data;
    };
    try{
      return await tryFetch();
    }catch(fetchErr){
      debugLoginLog('fetch_login_failed',{url:endpoint,message:fetchErr && fetchErr.message ? fetchErr.message : String(fetchErr)});
      debugLoginLog('jsonp_login_request',{url:endpoint,action:'login',username});
      const data=await jsonpRequest({action:'login',username,password},endpoint);
      debugLoginLog('jsonp_login_response',data);
      if(!data || typeof data.success==='undefined') throw new Error('Respons login tidak valid');
      if(data.success===false && isLegacyActionError(data.message||'')){
        throw new Error(String(data.message||'Unknown action'));
      }
      return data;
    }
  });
}
async function adminLogoutRequest(){
  const token=getAdminToken();
  if(!token || !isGasConfigured())return {success:true};
  try{
    return await jsonpRequest({action:'logout',token});
  }catch(_err){
    return {success:false};
  }
}
async function createOrderToSheet(orderData){
  if(!isGasConfigured()) return {success:false,message:'URL Google Apps Script belum diisi'};
  const token=getAdminTokenRequired();
  const payload=JSON.stringify(orderData);
  const tryFetch = async () => {
    const endpoint=getActiveGasUrl();
    const res=await fetch(endpoint,{method:'POST',body:new URLSearchParams({action:'create',payload,token})});
    const body=await res.text();
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    if(isDoGetDoPostMissingError(body) || looksLikeHtmlResponse(body)){
      throw new Error(body);
    }
    let data=null;
    try{data=JSON.parse(body)}catch(_){ }
    if(!data || typeof data.success==='undefined'){
      throw new Error('Respons Web App tidak valid (bukan JSON).');
    }
    return ensureApiSuccess(data,'Akses ditolak.');
  };

  try{
    return await tryFetch();
  }catch(fetchErr){
    try{
      const data=await jsonpRequest({action:'create',payload,token});
      if(!data || typeof data.success==='undefined'){
        throw new Error('Respons JSONP tidak valid.');
      }
      return ensureApiSuccess(data,'Akses ditolak.');
    }catch(jsonpErr){
      const detail=normalizeApiMessage((jsonpErr && jsonpErr.message) || (fetchErr && fetchErr.message) || 'unknown error');
      throw new Error(`Gagal koneksi ke Google Sheet. Pastikan Web App aksesnya "Anyone". Detail: ${detail}`);
    }
  }
}
async function createCustomerOrderToSheet(orderData,password){
  if(!isGasConfigured()) throw new Error('URL Google Apps Script belum diisi');
  const payload=JSON.stringify(orderData);
  return runAcrossGasEndpoints(async(endpoint)=>{
    const params={action:'customercreate',payload,orderPassword:String(password||'')};
    try{
      const res=await fetch(endpoint,{method:'POST',body:new URLSearchParams(params)});
      const body=await res.text();
      if(!res.ok)throw new Error(`HTTP ${res.status}`);
      if(isDoGetDoPostMissingError(body)||looksLikeHtmlResponse(body))throw new Error(body);
      let data=null;
      try{data=JSON.parse(body)}catch(_err){throw new Error('Respons Web App tidak valid (bukan JSON).')}
      return ensureApiSuccess(data,'Gagal menyimpan pesanan.');
    }catch(_fetchErr){
      const data=await jsonpRequest(params,endpoint);
      return ensureApiSuccess(data,'Gagal menyimpan pesanan.');
    }
  });
}
async function loadOrdersFromSheet(){
  if(!isAdminLoggedIn())return;
  syncAdminFilterInputs();
  if(!isGasConfigured()){
    adminOrdersAll=[];
    setAdminMeta('Isi URL Google Apps Script di variabel GAS_WEB_APP_URL.');
    refreshAdminOrderView();
    return;
  }
  setAdminMeta('Memuat data order terbaru...');
  renderAdminOrdersLoading();
  try{
    const token=getAdminTokenRequired();
    const resp=await jsonpRequest({action:'list',token});
    const rows=(resp.data||[]).map(normalizeOrderRow);
    ordersCache=rows;
    adminOrdersAll=rows;
    refreshAdminOrderView();
    setAdminMeta(`Total ${rows.length} order - update ${new Date().toLocaleString('id-ID')}`);
    if(!adminStockLoaded)loadStockMapFromServer();
  }catch(err){
    adminOrdersAll=[];
    refreshAdminOrderView();
    setAdminMeta(`Gagal memuat data: ${normalizeApiMessage(err.message)}`);
    toast('Data order belum bisa dimuat. Coba refresh lagi.');
  }
}
function renderAdminOrders(rows){
  const body=document.getElementById('adminOrdersBody');
  const mobileWrap=document.getElementById('adminOrdersMobile');
  if(!rows || rows.length===0){
    const emptyMessage=getAdminOrdersEmptyMessage();
    body.innerHTML=`<tr><td colspan="9" class="admin-empty">${escapeHtml(emptyMessage)}</td></tr>`;
    if(mobileWrap){
      mobileWrap.innerHTML=`<div class="admin-mobile-empty">${escapeHtml(emptyMessage)}</div>`;
    }
    return;
  }
  body.innerHTML=rows.map((r)=>{
    const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===r.status?' selected':''}>${s}</option>`).join('');
    const noEnc=encodeURIComponent(r.noPesanan||'');
    return `<tr>
      <td data-label="Kode"><span class="admin-code-pill">${escapeHtml(r.kodePesanan||r.noPesanan||'-')}</span></td>
      <td data-label="Nama">${escapeHtml(r.nama)}</td>
      <td data-label="WhatsApp">${escapeHtml(r.whatsapp)}</td>
      <td data-label="Tgl Ambil">${escapeHtml(formatDbDate(r.tanggalAmbil))}</td>
      <td data-label="Durasi">${escapeHtml(r.durasi)} hari</td>
      <td data-label="Item" class="admin-item-cell">${escapeHtml(r.daftarItem)}</td>
      <td data-label="Total">${fmt(Number(r.total)||0)}</td>
      <td data-label="Status">
        <select class="admin-status" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
      </td>
      <td data-label="Aksi">
        <div class="admin-row-actions">
          <button class="admin-mini-btn danger" onclick="deleteOrder(decodeURIComponent('${noEnc}'))">Hapus</button>
          <button class="admin-mini-btn icon" type="button" title="Cetak invoice" aria-label="Cetak invoice ${escapeHtml(r.kodePesanan||r.noPesanan||'')}" onclick="printAdminOrder(decodeURIComponent('${noEnc}'))"><i class="fas fa-print"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
  if(mobileWrap){
    mobileWrap.innerHTML=rows.map((r)=>{
      const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===r.status?' selected':''}>${s}</option>`).join('');
      const noEnc=encodeURIComponent(r.noPesanan||'');
      return `<div class="admin-mobile-card">
        <div class="admin-mobile-top">
          <div>
            <div class="admin-mobile-code">${escapeHtml(r.kodePesanan||r.noPesanan||'-')}</div>
            <div class="admin-mobile-name">${escapeHtml(r.nama||'-')}</div>
          </div>
          <div class="admin-mobile-total">${fmt(Number(r.total)||0)}</div>
        </div>
        <div class="admin-mobile-meta">
          <span>${escapeHtml(formatDbDate(r.tanggalAmbil))}</span>
          <span>${escapeHtml(r.durasi)} hari</span>
          <span>${escapeHtml(r.whatsapp||'-')}</span>
        </div>
        <details class="admin-mobile-detail">
          <summary>Lihat Detail</summary>
          <div class="admin-mobile-item"><b>Item:</b> ${escapeHtml(r.daftarItem||'-')}</div>
          <div class="admin-mobile-item"><b>Catatan:</b> ${escapeHtml(r.catatan||'-')}</div>
        </details>
        <div class="admin-mobile-actions">
          <select class="admin-status" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
          <button class="admin-mini-btn danger" onclick="deleteOrder(decodeURIComponent('${noEnc}'))">Hapus</button>
          <button class="admin-mini-btn icon" type="button" title="Cetak invoice" aria-label="Cetak invoice ${escapeHtml(r.kodePesanan||r.noPesanan||'')}" onclick="printAdminOrder(decodeURIComponent('${noEnc}'))"><i class="fas fa-print"></i></button>
        </div>
      </div>`;
    }).join('');
  }
}
function getCatalogPriceByName(name){
  const target=String(name||'').trim().toLowerCase();
  if(!target)return 0;
  const source=[
    ...(typeof ITEMS_SATUAN!=='undefined'?ITEMS_SATUAN:[]),
    ...(typeof ITEMS_PAKET!=='undefined'?ITEMS_PAKET:[])
  ];
  const found=source.find(item=>String(item.name||'').trim().toLowerCase()===target);
  return found ? Number(found.price)||0 : 0;
}
function parseAdminOrderItems(daftarItem,duration){
  const dur=Math.max(1,Number(duration)||1);
  return String(daftarItem||'')
    .split(',')
    .map(part=>part.trim())
    .filter(Boolean)
    .map(part=>{
      const match=part.match(/^(.*?)\s+x(\d+)$/i);
      const name=(match?match[1]:part).trim();
      const qty=match?Number(match[2])||1:1;
      const price=getCatalogPriceByName(name);
      return {name,qty,price,total:price*qty*dur,duration:dur};
    });
}
function fillInvoiceFromAdminOrder(order){
  if(!order)return false;
  const dur=Math.max(1,Number(order.durasi)||1);
  const total=Number(order.total)||0;
  const perHari=dur>0?Math.round(total/dur):total;
  const items=parseAdminOrderItems(order.daftarItem,dur);
  const tbody=document.getElementById('rcptTbody');

  document.getElementById('rcptDate').innerText=formatDbDate(order.waktuOrder||new Date());
  applyKodePesananToInvoice(order.kodePesanan||order.noPesanan||'');
  document.getElementById('rcptNama').innerText=order.nama||'-';
  document.getElementById('rcptWA').innerText=order.whatsapp||'-';
  document.getElementById('rcptJaminan').innerText=order.jaminan||'-';
  const rcptNote=document.getElementById('rcptCatatan');
  if(rcptNote)rcptNote.innerText=order.catatan||'-';
  document.getElementById('rcptAmbil').innerText=formatDbDate(order.tanggalAmbil);
  document.getElementById('rcptKembali').innerText=formatDbDate(order.tanggalKembali);
  document.getElementById('rcptDurasi').innerText=dur;
  document.getElementById('rcptDurRow').innerText=dur;
  if(tbody){
    tbody.innerHTML='';
    if(items.length){
      items.forEach(item=>{
        const tr=document.createElement('tr');
        tr.innerHTML=`<td>${escapeHtml(item.name)}</td><td>${item.price?fmt(item.price):'-'}</td><td>${item.qty}</td><td>${item.total?fmt(item.total):'-'}</td>`;
        tbody.appendChild(tr);
      });
    }else{
      const tr=document.createElement('tr');
      tr.innerHTML='<td colspan="4">Tidak ada item</td>';
      tbody.appendChild(tr);
    }
  }
  document.getElementById('rcptSubtotal').innerText=fmt(perHari);
  document.getElementById('rcptGrandTotal').innerText=fmt(total);
  lastInvoicePayload={
    kodePesanan:order.kodePesanan||order.noPesanan||'',
    noPesanan:order.kodePesanan||order.noPesanan||'',
    nama:order.nama||'',
    whatsapp:order.whatsapp||'',
    jaminan:order.jaminan||'',
    catatan:order.catatan||'',
    tanggalAmbil:order.tanggalAmbil||'',
    tanggalKembali:order.tanggalKembali||'',
    durasi:dur,
    daftarItem:order.daftarItem||'',
    total,
    waktuOrder:order.waktuOrder||'',
    status:order.status||'Baru'
  };
  updateInvoiceDbButton();
  return true;
}
function printAdminOrder(noPesanan){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  const key=String(noPesanan||'');
  const order=(adminOrdersAll||[]).find(r=>
    String(r.noPesanan||'')===key ||
    String(r.kodePesanan||'')===key ||
    String(r.idInternal||'')===key
  );
  if(!order){toast('Order tidak ditemukan');return}
  if(!fillInvoiceFromAdminOrder(order)){toast('Invoice belum bisa dibuat');return}
  const modal=document.getElementById('modalRingkasan');
  if(modal)modal.classList.remove('show');
  document.body.style.overflow='';
  setTimeout(()=>window.print(),80);
}
async function updateOrderStatus(noPesanan,status){
  const key=`${noPesanan}|${status}`;
  if(adminStatusPending.has(key))return;
  adminStatusPending.add(key);
  try{
    const token=getAdminTokenRequired();
    const resp=await jsonpRequest({action:'update',id:noPesanan,status,token});
    ensureApiSuccess(resp,'Gagal update status.');
    toast('Status order diperbarui');
    loadOrdersFromSheet();
  }catch(err){
    const msg=normalizeApiMessage(err.message);
    if(handleSessionExpired(msg))return;
    toast(`Gagal update status: ${msg}`);
  }finally{
    adminStatusPending.delete(key);
  }
}
async function deleteOrder(noPesanan){
  if(!confirm('Hapus / cancel order ini?'))return;
  try{
    const token=getAdminTokenRequired();
    const resp=await jsonpRequest({action:'delete',id:noPesanan,token});
    ensureApiSuccess(resp,'Gagal hapus order.');
    toast('Order berhasil dihapus');
    loadOrdersFromSheet();
  }catch(err){
    const msg=normalizeApiMessage(err.message);
    if(handleSessionExpired(msg))return;
    toast(`Gagal hapus order: ${msg}`);
  }
}
async function addManualOrder(){
  const nama=(document.getElementById('admNama').value||'').trim();
  if(!nama){toast('Nama wajib diisi');return}
  const payload={
    noPesanan:'',
    nama,
    whatsapp:(document.getElementById('admWA').value||'').trim(),
    jaminan:document.getElementById('admJaminan').value||'',
    tanggalAmbil:formatDateForDb(document.getElementById('admTglAmbil').value||''),
    tanggalKembali:formatDateForDb(document.getElementById('admTglKembali').value||''),
    durasi:parseInt(document.getElementById('admDurasi').value)||1,
    daftarItem:(document.getElementById('admDaftarItem').value||'').trim(),
    catatan:(document.getElementById('admCatatan').value||'').trim(),
    total:parseInt(document.getElementById('admTotal').value)||0,
    waktuOrder:formatDbDate(new Date()),
    status:document.getElementById('admStatus').value||'Baru'
  };
  try{
    await createOrderToSheet(payload);
    toast('Order manual tersimpan');
    resetAdminForm();
    loadOrdersFromSheet();
  }catch(err){
    const msg=normalizeApiMessage(err.message);
    if(handleSessionExpired(msg))return;
    toast(`Gagal simpan order: ${msg}`);
  }
}
async function pushCurrentOrderToSheet(orderData){
  if(!isGasConfigured())return;
  const res=await createOrderToSheet(orderData);
  if(res && res.success===false)throw new Error(res.message||'Sync gagal');
  return res;
}

async function masukDatabaseOrder(){
  if(!isAdminLoggedIn()){toast('Login admin dulu untuk masuk database');return}
  if(!isGasConfigured()){toast('URL Google Apps Script belum diisi');return}
  if(!getNamaPemesan()){toast('Nama pemesan wajib diisi');return}
  if(cart.length===0){toast('Pilih minimal 1 item terlebih dahulu');return}

  lastInvoicePayload=buildCurrentOrderPayload();
  const buttons=['btnDbEntryD','btnDbEntryMobBar','btnDbEntryM']
    .map(id=>document.getElementById(id))
    .filter(Boolean);
  const oldLabels=buttons.map(btn=>btn.innerHTML);
  buttons.forEach(btn=>{
    btn.disabled=true;
    btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
  });
  try{
    const res=await createOrderToSheet(lastInvoicePayload);
    if(res && res.success===false) throw new Error(res.message||'Gagal simpan');
    if(res && (res.kodePesanan || res.noPesanan)){
      lastInvoicePayload.kodePesanan=res.kodePesanan||res.noPesanan;
      lastInvoicePayload.noPesanan=res.kodePesanan||res.noPesanan;
      if(typeof applyKodePesananToInvoice==='function'){
        applyKodePesananToInvoice(lastInvoicePayload.kodePesanan);
      }
    }
    toast(res && res.duplicate ? 'Order sudah ada, data diperbarui' : 'Order masuk database');
    showAdminPanel(true);
    loadOrdersFromSheet();
  }catch(err){
    const msg=normalizeApiMessage(err.message);
    if(handleSessionExpired(msg))return;
    toast(`Gagal masuk database: ${msg}`);
  }finally{
    buttons.forEach((btn,idx)=>{
      btn.disabled=false;
      btn.innerHTML=oldLabels[idx]||'<i class="fas fa-database"></i> Masuk Database';
    });
  }
}

function toggleStockPanel(){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  setAdminSection(adminActiveSection==='stock'?'orders':'stock');
}

function toggleItemPanel(){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  setAdminSection(adminActiveSection==='items'?'orders':'items');
}

function populateAdminItemCategories(){
  const list=document.getElementById('adminItemCategoryList');
  if(!list || typeof getItemCategories!=='function')return;
  list.innerHTML=getItemCategories()
    .map(cat=>`<option value="${escapeHtml(cat)}"></option>`)
    .join('');
}

function openAdminItemForm(itemId){
  const form=document.getElementById('adminItemForm');
  if(!form)return;
  const items=typeof getManagedItems==='function' ? getManagedItems() : [];
  const item=itemId ? items.find(i=>i.id===itemId) : null;
  document.getElementById('admItemId').value=item ? item.id : '';
  document.getElementById('admItemNama').value=item ? item.name : '';
  document.getElementById('admItemKategori').value=item ? item.cat : '';
  document.getElementById('admItemHarga').value=item ? item.price : '';
  document.getElementById('admItemTipe').value=item ? item.type : 'satuan';
  document.getElementById('admItemDeskripsi').value=item ? (item.desc||'') : '';
  populateAdminItemCategories();
  form.style.display='block';
  document.getElementById('admItemNama').focus();
}

function closeAdminItemForm(){
  const form=document.getElementById('adminItemForm');
  if(!form)return;
  form.style.display='none';
  ['admItemId','admItemNama','admItemKategori','admItemHarga','admItemDeskripsi'].forEach(id=>{
    const el=document.getElementById(id);
    if(el)el.value='';
  });
  const type=document.getElementById('admItemTipe');
  if(type)type.value='satuan';
}

function saveAdminItem(){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  if(typeof getManagedItems!=='function' || typeof saveManagedItems!=='function'){
    toast('Data item belum siap');
    return;
  }
  const idRaw=(document.getElementById('admItemId').value||'').trim();
  const name=(document.getElementById('admItemNama').value||'').trim();
  const cat=(document.getElementById('admItemKategori').value||'').trim();
  const price=Number(document.getElementById('admItemHarga').value||0);
  const type=(document.getElementById('admItemTipe').value||'satuan').trim();
  const desc=(document.getElementById('admItemDeskripsi').value||'').trim();
  if(!name){toast('Nama item wajib diisi');return}
  if(!cat){toast('Kategori wajib diisi');return}
  if(!Number.isFinite(price) || price<0){toast('Harga item tidak valid');return}
  const items=getManagedItems();
  const id=idRaw || `adm_${type}_${Date.now().toString(36)}`;
  const next={id,name,cat,price,desc,type};
  const idx=items.findIndex(item=>item.id===id);
  if(idx>=0)items[idx]=next;
  else items.push(next);
  saveManagedItems(items);
  closeAdminItemForm();
  toast(idx>=0?'Item diperbarui':'Item baru ditambahkan');
}

function filterAdminItems(keyword){
  adminItemSearchKeyword=String(keyword||'');
  renderAdminItemManager();
}

function renderAdminItemManager(){
  const wrap=document.getElementById('adminItemGroups');
  if(!wrap || typeof getManagedItems!=='function')return;
  populateAdminItemCategories();
  const keyword=adminItemSearchKeyword.toLowerCase().trim();
  let items=getManagedItems();
  if(keyword){
    items=items.filter(item=>
      String(item.name||'').toLowerCase().includes(keyword)
      || String(item.cat||'').toLowerCase().includes(keyword)
      || String(item.desc||'').toLowerCase().includes(keyword)
    );
  }
  items=items.sort((a,b)=>{
    const catCompare=String(a.cat||'').localeCompare(String(b.cat||''),'id',{sensitivity:'base'});
    if(catCompare!==0)return catCompare;
    return String(a.name||'').localeCompare(String(b.name||''),'id',{sensitivity:'base'});
  });
  if(!items.length){
    wrap.innerHTML='<div class="admin-empty">Item tidak ditemukan.</div>';
    return;
  }
  const groups=new Map();
  items.forEach(item=>{
    if(!groups.has(item.cat))groups.set(item.cat,[]);
    groups.get(item.cat).push(item);
  });
  wrap.innerHTML=[...groups.entries()].map(([cat,groupItems])=>`
    <section class="admin-item-group">
      <div class="admin-item-group-head">
        <span>${escapeHtml(cat)}</span>
        <small>${groupItems.length} item</small>
      </div>
      <div class="admin-item-list">
        ${groupItems.map(item=>`
          <div class="admin-item-row">
            <div class="admin-item-main">
              <div class="admin-item-name">${escapeHtml(item.name)}</div>
              <div class="admin-item-desc">${escapeHtml(item.desc||'-')}</div>
            </div>
            <div class="admin-item-price">${fmt(Number(item.price)||0)}</div>
            <span class="admin-item-type">${item.type==='paket'?'Paket':'Satuan'}</span>
            <button class="admin-mini-btn" onclick="openAdminItemForm('${escapeHtml(item.id)}')">Edit</button>
          </div>
        `).join('')}
      </div>
    </section>
  `).join('');
}

async function loadStockMapFromServer(){
  if(!isGasConfigured())return;
  try{
    const token=getAdminTokenRequired();
    const resp=await jsonpRequest({action:'stockList',token});
    ensureApiSuccess(resp,'Gagal memuat data stok.');
    const map=(resp && resp.data) ? resp.data : {};
    adminStockSnapshot={...map};
    pendingStockChanges={};
    applyStockMap(adminStockSnapshot);
    adminStockLoaded=true;
    if(isAdminLoggedIn()){
      renderStockRows(adminStockSnapshot);
    }
    updateSaveStockButtonState();
  }catch(_err){
    if(isAdminLoggedIn()){
      adminStockSnapshot={...itemStockMap};
      renderStockRows(adminStockSnapshot);
      updateSaveStockButtonState();
    }
  }
}

function renderStockRows(currentMap){
  const body=document.getElementById('adminStockBody');
  if(!body)return;
  const statusPriority={habis:0,maintenance:1,tersedia:2};
  const merged=[...ITEMS_SATUAN,...ITEMS_PAKET,...ITEMS_PIKNIK];
  const itemMap=new Map();
  merged.forEach(item=>{
    if(!item || !item.id)return;
    if(!itemMap.has(item.id)){
      itemMap.set(item.id,{...item});
    }
  });
  const all=[...itemMap.values()];
  const keyword=(stockSearchKeyword||'').toLowerCase().trim();
  let visible=all.filter(item=>{
    if(!keyword)return true;
    return String(item.name||'').toLowerCase().includes(keyword) || String(item.cat||'').toLowerCase().includes(keyword);
  });
  visible=visible.sort((a,b)=>{
    const statusA=(pendingStockChanges[a.id]?.status || currentMap?.[a.id] || 'tersedia').toLowerCase();
    const statusB=(pendingStockChanges[b.id]?.status || currentMap?.[b.id] || 'tersedia').toLowerCase();
    const rankA=(statusA in statusPriority)?statusPriority[statusA]:9;
    const rankB=(statusB in statusPriority)?statusPriority[statusB]:9;
    if(rankA!==rankB)return rankA-rankB;
    return String(a.name||'').localeCompare(String(b.name||''),'id',{sensitivity:'base'});
  });
  if(visible.length===0){
    body.innerHTML='<tr><td colspan="3" class="admin-empty">Item tidak ditemukan.</td></tr>';
    return;
  }
  body.innerHTML=visible.map(item=>{
    const base=(currentMap && currentMap[item.id]) ? String(currentMap[item.id]).toLowerCase() : 'tersedia';
    const pending=pendingStockChanges[item.id];
    const status=pending ? pending.status : base;
    const dirty=pending ? ' dirty' : '';
    return `<tr>
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.cat)}</td>
      <td>
        <select class="stock-select${dirty}" onchange="queueStockStatus('${item.id}','${encodeURIComponent(item.name)}',this.value,this)">
          <option value="tersedia"${status==='tersedia'?' selected':''}>tersedia</option>
          <option value="habis"${status==='habis'?' selected':''}>habis</option>
          <option value="maintenance"${status==='maintenance'?' selected':''}>maintenance</option>
        </select>
      </td>
    </tr>`;
  }).join('');
}

function filterStockRows(keyword){
  stockSearchKeyword=String(keyword||'');
  renderStockRows(adminStockSnapshot);
}

function queueStockStatus(itemId,itemNameEnc,status,selectEl){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  const base=(adminStockSnapshot[itemId]||'tersedia').toLowerCase();
  if(status===base){
    delete pendingStockChanges[itemId];
    if(selectEl)selectEl.classList.remove('dirty');
  }else{
    pendingStockChanges[itemId]={status,itemName:decodeURIComponent(itemNameEnc||'')};
    if(selectEl)selectEl.classList.add('dirty');
  }
  updateSaveStockButtonState();
}

function updateSaveStockButtonState(){
  const btn=document.getElementById('btnSaveStockChanges');
  if(!btn)return;
  const count=Object.keys(pendingStockChanges).length;
  btn.disabled=count===0;
  btn.innerText=count===0?'Simpan Perubahan':`Simpan Perubahan (${count})`;
}

async function saveStockChanges(){
  if(!isAdminLoggedIn()){toast('Login admin dulu');return}
  const entries=Object.entries(pendingStockChanges);
  if(entries.length===0){toast('Tidak ada perubahan stok');return}

  const btn=document.getElementById('btnSaveStockChanges');
  const oldText=btn?btn.innerText:'Simpan Perubahan';
  if(btn){
    btn.disabled=true;
    btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
  }

  let ok=0;
  try{
    const token=getAdminTokenRequired();
    for(const [itemId,payload] of entries){
      const resp=await jsonpRequest({action:'stockUpdate',itemId,itemName:payload.itemName,status:payload.status,token});
      ensureApiSuccess(resp,'Gagal menyimpan perubahan stok.');
      adminStockSnapshot[itemId]=payload.status;
      ok++;
    }
    pendingStockChanges={};
    applyStockMap(adminStockSnapshot);
    renderStockRows(adminStockSnapshot);
    updateSaveStockButtonState();
    toast(`Berhasil simpan ${ok} perubahan stok`);
  }catch(err){
    const msg=normalizeApiMessage(err.message);
    if(handleSessionExpired(msg))return;
    toast(`Gagal simpan stok: ${msg}`);
  }finally{
    if(btn){
      btn.innerText=oldText;
      updateSaveStockButtonState();
    }
  }
}
