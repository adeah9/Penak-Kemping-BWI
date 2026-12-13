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
<<<<<<< HEAD
function isAdminPortalPage(){return !!document.getElementById('adminPanel')}
function updateInvoiceDbButton(){
  const loggedIn=isAdminPortalPage() && isAdminLoggedIn();
=======
function updateInvoiceDbButton(){
  const loggedIn=isAdminLoggedIn();
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
  const gate=document.getElementById('adminLoginGate');
  if(panel){
    panel.classList.toggle('show',!!show);
  }
  if(gate){
    gate.style.display=show?'none':'flex';
  }
  if(show){
    setAdminSection('dashboard');
  }else{
    const userEl=document.getElementById('adminUsername');
    if(userEl && gate) setTimeout(()=>userEl.focus(),60);
  }
}
let isCustomerOrderSubmitting=false;
function bukaKonfirmasiPesan(){
  if(isAdminPortalPage() && isAdminLoggedIn())return;
=======
  if(!panel)return;
  panel.classList.toggle('show',!!show);
  if(show)setAdminSection('orders');
}
let isCustomerOrderSubmitting=false;
function bukaKonfirmasiPesan(){
  if(isAdminLoggedIn())return;
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
  if(!lastInvoicePayload)lastInvoicePayload=buildCurrentOrderPayload();
  const modal=document.getElementById('modalKonfirmasiPesan');
  const input=document.getElementById('customerOrderPassword');
  if(!modal)return;
  if(input)input.value='';
  modal.classList.add('show');
  setTimeout(()=>{if(input)input.focus()},80);
}
function tutupKonfirmasiPesan(){
<<<<<<< HEAD
  const input=document.getElementById('customerOrderPassword');
  if(input)input.value='';
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    if(input)input.value='';
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
    isCustomerOrderSubmitting=false;
    if(button){button.disabled=false;button.innerHTML='<i class="fas fa-paper-plane"></i> Pesan'}
  }
}
['modalKonfirmasiPesan','modalOrderSuccess'].forEach(id=>{
  const modal=document.getElementById(id);
  if(modal)modal.addEventListener('click',e=>{if(e.target===modal){id==='modalKonfirmasiPesan'?tutupKonfirmasiPesan():tutupOrderSuccess()}});
});

function setAdminSection(section){
<<<<<<< HEAD
  const allowed=['dashboard','orders','store','manual','items','stock'];
=======
  const allowed=['orders','manual','items','stock'];
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
  const next=allowed.includes(section)?section:'orders';
  adminActiveSection=next;

  const sections={
<<<<<<< HEAD
    dashboard:['adminDashSection'],
    orders:['adminOrdersSection','adminOrdersListSection'],
    store:['adminStoreSection'],
=======
    orders:['adminOrdersSection','adminOrdersListSection'],
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    dashboard:'btnAdminDash',
    orders:'btnAdminOrders',
    store:'btnAdminStore',
=======
    orders:'btnAdminOrders',
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
    manual:'btnAdminManual',
    items:'btnAdminItems',
    stock:'btnAdminStock'
  };
  Object.entries(buttons).forEach(([key,id])=>{
    const btn=document.getElementById(id);
    if(btn)btn.classList.toggle('active',key===next);
  });

<<<<<<< HEAD
  if(next==='store'){
    if(typeof renderTab==='function')renderTab();
    if(typeof requestCartUiRefresh==='function')requestCartUiRefresh();
    updateInvoiceDbButton();
  }else if(next==='manual'){
=======
  if(next==='manual'){
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
    resetAdminForm();
  }else if(next==='items'){
    populateAdminItemCategories();
    renderAdminItemManager();
  }else if(next==='stock'){
    loadStockMapFromServer();
<<<<<<< HEAD
  }else if(next==='dashboard'){
    renderAdminDashboard();
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
function openAdminLoginModal(){
  const modal=document.getElementById('modalAdminLogin');
  if(modal){modal.classList.add('show');return}
  showAdminPanel(false);
}
function closeAdminLoginModal(){
  const modal=document.getElementById('modalAdminLogin');
  if(modal)modal.classList.remove('show');
}
=======
function openAdminLoginModal(){document.getElementById('modalAdminLogin').classList.add('show')}
function closeAdminLoginModal(){document.getElementById('modalAdminLogin').classList.remove('show')}
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
  document.getElementById('admStatus').value='Aktif';
=======
  document.getElementById('admStatus').value='Baru';
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    status: normalizeOrderStatusAdmin(row.status||row['Status']||'Aktif')
  };
}
function normalizeOrderStatusAdmin(value){
  const v=String(value||'').trim();
  if(!v)return'Aktif';
  if(v.toLowerCase()==='selesai')return'Selesai';
  return'Aktif';
}
=======
    status: row.status||row['Status']||'Baru'
  };
}
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
  if(!document.getElementById('dashPeriodMode')){
    updateAdminRecap(filtered);
  }
  renderAdminDashboard();
=======
  updateAdminRecap(filtered);
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    return s!=='selesai';
  }).length;
  const doneCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='selesai').length;
=======
    return s!=='selesai' && s!=='cancel';
  }).length;
  const doneCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='selesai').length;
  const baruCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='baru').length;
  const diprosesCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='diproses').length;
  const diambilCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='diambil').length;
  const cancelCount = sourceRows.filter(r=>String(r.status||'').toLowerCase()==='cancel').length;
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
  document.getElementById('recapOrderToday').innerText=String(totalOrder);
  document.getElementById('recapOmzetToday').innerText=fmt(totalOmzet);
  document.getElementById('recapOrderActive').innerText=String(activeCount);
  document.getElementById('recapOrderDone').innerText=String(doneCount);
<<<<<<< HEAD
  const recapProses=document.getElementById('recapStatusProses');
  const recapSelesai=document.getElementById('recapStatusSelesai');
  if(recapProses)recapProses.innerText=String(activeCount);
  if(recapSelesai)recapSelesai.innerText=String(doneCount);
}

// --- Dashboard charts ---
const ADM_CHART_COLORS=['#C8102E','#E4572E','#2E86AB','#4CAF50','#9E9E9E'];
function setupAdminCanvas(canvas,height){
  if(!canvas)return null;
  const parent=canvas.parentElement;
  const parentW=parent?parent.clientWidth:0;
  if(parentW<=0)return null;
  const dpr=window.devicePixelRatio||1;
  const width=parentW-2;
  const h=height||180;
  canvas.width=Math.round(width*dpr);
  canvas.height=Math.round(h*dpr);
  canvas.style.width=`${width}px`;
  canvas.style.height=`${h}px`;
  const ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  return {ctx,width,height:h};
}
function drawAdminBarChart(canvas,labels,values,color,formatter){
  const s=setupAdminCanvas(canvas);
  if(!s)return;
  const {ctx,width,height}=s;
  ctx.clearRect(0,0,width,height);
  const padL=8,padR=8,padT=22,padB=26;
  const plotW=width-padL-padR,plotH=height-padT-padB;
  const max=Math.max(1,...values);
  const n=values.length||1;
  const slot=Math.max(1,plotW/n);
  const barW=Math.max(2,Math.min(34,slot*0.55));
  ctx.font='600 10px "Plus Jakarta Sans",sans-serif';
  ctx.textAlign='center';
  for(let i=0;i<n;i++){
    const v=values[i]||0;
    const barH=Math.max(v>0?3:0,(v/max)*plotH);
    const x=padL+slot*i+(slot-barW)/2;
    const y=padT+plotH-barH;
    ctx.fillStyle=color;
    ctx.beginPath();
    const r=Math.max(0,Math.min(5,barW/2));
    ctx.moveTo(x,y+barH);
    ctx.lineTo(x,y+r);
    ctx.arcTo(x,y,x+r,y,r);
    ctx.lineTo(x+barW-r,y);
    ctx.arcTo(x+barW,y,x+barW,y+r,r);
    ctx.lineTo(x+barW,y+barH);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#1c1c1e';
    ctx.fillText(formatter?formatter(v):String(v),x+barW/2,y-6);
    ctx.fillStyle='#8a8a8e';
    ctx.fillText(labels[i]||'',x+barW/2,height-9);
  }
}
function drawAdminStatusDonut(canvas,counts){
  const s=setupAdminCanvas(canvas);
  if(!s)return;
  const {ctx,width,height}=s;
  ctx.clearRect(0,0,width,height);
  const total=counts.reduce((sum,c)=>sum+c.value,0);
  const cx=width*0.3,cy=height/2;
  const rOut=Math.min(width*0.26,height*0.38),rIn=rOut*0.62;
  let start=-Math.PI/2;
  if(total===0){
    ctx.fillStyle='#e5e5ea';
    ctx.beginPath();
    ctx.arc(cx,cy,rOut,0,Math.PI*2);
    ctx.arc(cx,cy,rIn,0,Math.PI*2,true);
    ctx.fill();
  }else{
    counts.forEach((c,i)=>{
      if(c.value<=0)return;
      const angle=(c.value/total)*Math.PI*2;
      ctx.fillStyle=ADM_CHART_COLORS[i%ADM_CHART_COLORS.length];
      ctx.beginPath();
      ctx.arc(cx,cy,rOut,start,start+angle);
      ctx.arc(cx,cy,rIn,start+angle,start,true);
      ctx.closePath();
      ctx.fill();
      start+=angle;
    });
  }
  ctx.fillStyle='#1c1c1e';
  ctx.font='800 18px "Plus Jakarta Sans",sans-serif';
  ctx.textAlign='center';
  ctx.fillText(String(total),cx,cy+2);
  ctx.font='600 9px "Plus Jakarta Sans",sans-serif';
  ctx.fillStyle='#8a8a8e';
  ctx.fillText('TOTAL',cx,cy+15);
  // legend
  const lx=width*0.58;
  let ly=cy-counts.length*10+6;
  ctx.textAlign='left';
  counts.forEach((c,i)=>{
    ctx.fillStyle=ADM_CHART_COLORS[i%ADM_CHART_COLORS.length];
    ctx.fillRect(lx,ly-7,9,9);
    ctx.fillStyle='#48484a';
    ctx.font='600 10.5px "Plus Jakarta Sans",sans-serif';
    ctx.fillText(`${c.label}: ${c.value}`,lx+14,ly+1);
    ly+=20;
  });
}
let dashFilterState = { mode: 'month', month: '' };
function getCurrentMonthKey(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}
function formatDashMonthName(ym){
  if(!/^\d{4}-\d{2}$/.test(String(ym||'')))return ym||'-';
  const [y,m]=ym.split('-').map(Number);
  const dt=new Date(y,m-1,1);
  return dt.toLocaleDateString('id-ID',{month:'long',year:'numeric'});
}
function syncDashFilterControls(){
  if(!dashFilterState.month)dashFilterState.month=getCurrentMonthKey();
  const modeEl=document.getElementById('dashPeriodMode');
  const monthEl=document.getElementById('dashMonthInput');
  const lblEl=document.getElementById('dashPeriodLabel');
  if(modeEl)modeEl.value=dashFilterState.mode;
  if(monthEl){
    monthEl.value=dashFilterState.month;
    monthEl.style.display=dashFilterState.mode==='month'?'block':'none';
  }
  if(lblEl){
    if(dashFilterState.mode==='month'){
      lblEl.innerText=`Menampilkan rekap bulan ${formatDashMonthName(dashFilterState.month)}`;
    }else if(dashFilterState.mode==='today'){
      lblEl.innerText='Menampilkan rekap hari ini';
    }else{
      lblEl.innerText='Menampilkan seluruh riwayat order';
    }
  }
}
function onDashPeriodChange(){
  const modeEl=document.getElementById('dashPeriodMode');
  const monthEl=document.getElementById('dashMonthInput');
  if(modeEl)dashFilterState.mode=modeEl.value||'month';
  if(monthEl && monthEl.value)dashFilterState.month=monthEl.value;
  if(!dashFilterState.month)dashFilterState.month=getCurrentMonthKey();
  syncDashFilterControls();
  renderAdminDashboard();
}
function resetDashPeriod(){
  dashFilterState={mode:'month',month:getCurrentMonthKey()};
  syncDashFilterControls();
  renderAdminDashboard();
}
function getDashboardFilteredOrders(){
  const rows=Array.isArray(adminOrdersAll)?adminOrdersAll:[];
  if(dashFilterState.mode==='month'){
    const ym=dashFilterState.month||getCurrentMonthKey();
    return rows.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'').startsWith(`${ym}-`));
  }
  if(dashFilterState.mode==='today'){
    const todayKey=getTodayDateKey();
    return rows.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'')===todayKey);
  }
  return rows;
}
function updateDashboardRecap(dashRows){
  const orderLabel=document.getElementById('recapOrderLabel');
  const omzetLabel=document.getElementById('recapOmzetLabel');
  const sourceRows=Array.isArray(dashRows)?dashRows:[];
  const totalOrder=sourceRows.length;
  const totalOmzet=sourceRows.reduce((sum,r)=>sum+(Number(r.total)||0),0);

  if(dashFilterState.mode==='month'){
    const mName=formatDashMonthName(dashFilterState.month||getCurrentMonthKey());
    if(orderLabel)orderLabel.innerText=`Order (${mName})`;
    if(omzetLabel)omzetLabel.innerText=`Omzet (${mName})`;
  }else if(dashFilterState.mode==='today'){
    if(orderLabel)orderLabel.innerText='Order Hari Ini';
    if(omzetLabel)omzetLabel.innerText='Omzet Hari Ini';
  }else{
    if(orderLabel)orderLabel.innerText='Total Order';
    if(omzetLabel)omzetLabel.innerText='Total Omzet';
  }

  const activeCount=sourceRows.filter(r=>String(r.status||'').toLowerCase()!=='selesai').length;
  const doneCount=sourceRows.filter(r=>String(r.status||'').toLowerCase()==='selesai').length;
  const setTxt=(id,val)=>{const el=document.getElementById(id);if(el)el.innerText=val};
  setTxt('recapOrderToday',String(totalOrder));
  setTxt('recapOmzetToday',fmt(totalOmzet));
  setTxt('recapOrderActive',String(activeCount));
  setTxt('recapOrderDone',String(doneCount));
  setTxt('recapStatusProses',String(activeCount));
  setTxt('recapStatusSelesai',String(doneCount));
}
function renderAdminDashboard(){
  try{
    if(document.getElementById('dashPeriodMode')){
      syncDashFilterControls();
      const dashRows=getDashboardFilteredOrders();
      updateDashboardRecap(dashRows);
      renderAdminDashboardCharts(dashRows);
    }else{
      renderAdminDashboardCharts(adminOrdersAll);
    }
  }catch(_err){
    // chart gagal jangan sampai menghambat render data tabel
  }
}
function renderAdminDashboardCharts(filteredRows){
  const rows=Array.isArray(filteredRows)?filteredRows:[];
  const labels=[],orderCounts=[],omzetValues=[];
  if(dashFilterState.mode==='month' && document.getElementById('dashPeriodMode')){
    const buckets=[0,0,0,0,0];
    const bucketOmzet=[0,0,0,0,0];
    rows.forEach(r=>{
      const key=normalizeOrderDateKey(r.tanggalAmbil||'');
      const day=Number(key.slice(8,10))||1;
      const idx=Math.min(4,Math.floor((day-1)/7));
      buckets[idx]++;
      bucketOmzet[idx]+=(Number(r.total)||0);
    });
    for(let i=0;i<5;i++){
      labels.push(`Mg ${i+1}`);
      orderCounts.push(buckets[i]);
      omzetValues.push(bucketOmzet[i]);
    }
  }else{
    const dayNames=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
    const today=new Date();
    today.setHours(0,0,0,0);
    for(let i=6;i>=0;i--){
      const d=new Date(today);
      d.setDate(d.getDate()-i);
      const key=toISODate(d);
      labels.push(i===0?'Hari ini':dayNames[d.getDay()]);
      const dayRows=rows.filter(r=>normalizeOrderDateKey(r.tanggalAmbil||'')===key);
      orderCounts.push(dayRows.length);
      omzetValues.push(dayRows.reduce((sum,r)=>sum+(Number(r.total)||0),0));
    }
  }
  const isDone=s=>String(s||'').toLowerCase()==='selesai';
  const statusCounts=[
    {label:'Aktif',value:rows.filter(r=>!isDone(r.status)).length},
    {label:'Selesai',value:rows.filter(r=>isDone(r.status)).length}
  ];
  drawAdminBarChart(document.getElementById('adminChartOrders'),labels,orderCounts,ADM_CHART_COLORS[0]);
  drawAdminBarChart(document.getElementById('adminChartOmzet'),labels,omzetValues,ADM_CHART_COLORS[2],v=>fmt(v));
  drawAdminStatusDonut(document.getElementById('adminChartStatus'),statusCounts);
=======
  const recapBaru=document.getElementById('recapStatusBaru');
  const recapDiproses=document.getElementById('recapStatusDiproses');
  const recapDiambil=document.getElementById('recapStatusDiambil');
  const recapCancel=document.getElementById('recapStatusCancel');
  if(recapBaru)recapBaru.innerText=String(baruCount);
  if(recapDiproses)recapDiproses.innerText=String(diprosesCount);
  if(recapDiambil)recapDiambil.innerText=String(diambilCount);
  if(recapCancel)recapCancel.innerText=String(cancelCount);
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
const ORDERS_CACHE_KEY='pkb_orders_cache_v1';
let adminOrdersLoadingPromise=null;
function saveOrdersCache(rows){
  try{localStorage.setItem(ORDERS_CACHE_KEY,JSON.stringify({ts:Date.now(),rows}))}catch(_err){}
}
function readOrdersCache(){
  try{
    const raw=localStorage.getItem(ORDERS_CACHE_KEY);
    if(!raw)return null;
    const data=JSON.parse(raw);
    return (data && Array.isArray(data.rows))?data:null;
  }catch(_err){return null}
}
function hydrateOrdersFromCache(){
  const cached=readOrdersCache();
  if(!cached)return false;
  adminOrdersAll=cached.rows.map(normalizeOrderRow);
  ordersCache=adminOrdersAll;
  refreshAdminOrderView();
  const t=new Date(cached.ts||Date.now()).toLocaleString('id-ID');
  setAdminMeta(`Data tersimpan ${t} - memperbarui...`);
  return true;
}
async function fetchOrdersListFast(token){
  // fetch langsung lebih cepat dari JSONP; fallback ke JSONP bila gagal
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  try{
    const url=new URL(getActiveGasUrl());
    url.searchParams.set('action','list');
    url.searchParams.set('token',token);
    const res=await fetch(url.toString(),{signal:controller.signal});
    if(!res.ok)throw new Error(`HTTP ${res.status}`);
    const text=await res.text();
    if(looksLikeHtmlResponse(text))throw new Error(text);
    let data=null;
    try{data=JSON.parse(text)}catch(_err){throw new Error('Respons Web App tidak valid (bukan JSON).')}
    if(!data||typeof data.success==='undefined')throw new Error('Respons tidak valid');
    if(data.success===false)throw data; // respons valid dari server, lemparkan tanpa fallback
    setWorkingGasUrl(getActiveGasUrl());
    return data;
  }catch(err){
    if(err && typeof err==='object' && err.success===false)throw err;
    return jsonpRequest({action:'list',token});
  }finally{
    clearTimeout(timer);
  }
}
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
async function loadOrdersFromSheet(){
  if(!isAdminLoggedIn())return;
  syncAdminFilterInputs();
  if(!isGasConfigured()){
    adminOrdersAll=[];
    setAdminMeta('Isi URL Google Apps Script di variabel GAS_WEB_APP_URL.');
    refreshAdminOrderView();
    return;
  }
<<<<<<< HEAD
  // 1. Render instan dari cache lokal supaya data langsung terlihat
  const hydrated=hydrateOrdersFromCache();
  if(!hydrated){
    setAdminMeta('Memuat data order terbaru...');
    renderAdminOrdersLoading();
  }
  // 2. Cegah request ganda bersamaan
  if(adminOrdersLoadingPromise)return adminOrdersLoadingPromise;
  adminOrdersLoadingPromise=(async()=>{
    try{
      const token=getAdminTokenRequired();
      const resp=await fetchOrdersListFast(token);
      const rows=(resp.data||[]).map(normalizeOrderRow);
      ordersCache=rows;
      adminOrdersAll=rows;
      saveOrdersCache(rows);
      refreshAdminOrderView();
      setAdminMeta(`Total ${rows.length} order - update ${new Date().toLocaleString('id-ID')}`);
      if(!adminStockLoaded)loadStockMapFromServer();
    }catch(err){
      const hasCached=adminOrdersAll.length>0;
      if(!hasCached){
        adminOrdersAll=[];
        refreshAdminOrderView();
      }
      setAdminMeta(`Gagal memuat data terbaru: ${normalizeApiMessage(err.message)}${hasCached?' (menampilkan data tersimpan)':''}`);
      if(!hasCached)toast('Data order belum bisa dimuat. Coba refresh lagi.');
    }finally{
      adminOrdersLoadingPromise=null;
    }
  })();
  return adminOrdersLoadingPromise;
}
function formatDbDateShort(value){
  const raw=String(value||'').trim();
  if(!raw)return'-';
  let d=parseDateFlexibleAdmin_(raw);
  if(!d){
    const iso=parseIndonesianLongDateToIso_(raw);
    if(iso)d=new Date(`${iso}T00:00:00`);
  }
  if(!d||Number.isNaN(d.getTime()))return raw;
  return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
}
function formatDbDateRange(ambil,kembali){
  const a=formatDbDateShort(ambil);
  const b=formatDbDateShort(kembali);
  const parts=[];
  if(a&&a!=='-')parts.push(a);
  if(b&&b!=='-'&&b!==a)parts.push(b);
  if(!parts.length)return'-';
  return escapeHtml(parts.join(' \u2192 '));
}
function renderAdminItemCell(row){
  const raw=String((row&&row.daftarItem)||'').trim();
  if(!raw)return'<span class="admin-item-empty">-</span>';
  const parts=raw.split(',').map(s=>s.trim()).filter(Boolean);
  const first=escapeHtml(parts[0]||raw);
  const extra=parts.length>1?`<span class="admin-item-more">+${parts.length-1}</span>`:'';
  const full=escapeHtml(raw);
  const id='itm_'+encodeURIComponent(raw).replace(/[^A-Za-z0-9_-]/g,'').slice(0,40);
  return `<span class="admin-item-short">${first}${extra}</span>`+
    `<button type="button" class="admin-item-toggle" aria-expanded="false" onclick="toggleAdminItemCell(this)">semua</button>`+
    `<span class="admin-item-full" hidden id="${id}">${full}</span>`;
}
function toggleAdminItemCell(btn){
  const cell=btn.closest('td')||btn.parentElement;
  if(!cell)return;
  const full=cell.querySelector('.admin-item-full');
  const short=cell.querySelector('.admin-item-short');
  if(!full)return;
  const open=full.hidden;
  full.hidden=!open;
  if(short)short.hidden=open;
  btn.textContent=open?'tutup':'semua';
  btn.setAttribute('aria-expanded',String(open));
=======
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
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    const st=normalizeOrderStatusAdmin(r.status);
    const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===st?' selected':''}>${s}</option>`).join('');
    const noEnc=encodeURIComponent(r.noPesanan||'');
    const stCls=st==='Selesai'?'st-selesai':'st-proses';
=======
    const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===r.status?' selected':''}>${s}</option>`).join('');
    const noEnc=encodeURIComponent(r.noPesanan||'');
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
    return `<tr>
      <td data-label="Kode"><span class="admin-code-pill">${escapeHtml(r.kodePesanan||r.noPesanan||'-')}</span></td>
      <td data-label="Nama">${escapeHtml(r.nama)}</td>
      <td data-label="WhatsApp">${escapeHtml(r.whatsapp)}</td>
<<<<<<< HEAD
      <td data-label="Tgl Ambil - Kembali">${formatDbDateRange(r.tanggalAmbil,r.tanggalKembali)}</td>
      <td data-label="Durasi">${escapeHtml(r.durasi)} hari</td>
      <td data-label="Item" class="admin-item-cell">${renderAdminItemCell(r)}</td>
      <td data-label="Total">${fmt(Number(r.total)||0)}</td>
      <td data-label="Status">
        <select class="admin-status ${stCls}" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
=======
      <td data-label="Tgl Ambil">${escapeHtml(formatDbDate(r.tanggalAmbil))}</td>
      <td data-label="Durasi">${escapeHtml(r.durasi)} hari</td>
      <td data-label="Item" class="admin-item-cell">${escapeHtml(r.daftarItem)}</td>
      <td data-label="Total">${fmt(Number(r.total)||0)}</td>
      <td data-label="Status">
        <select class="admin-status" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
      const st=normalizeOrderStatusAdmin(r.status);
      const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===st?' selected':''}>${s}</option>`).join('');
      const noEnc=encodeURIComponent(r.noPesanan||'');
      const stCls=st==='Selesai'?'st-selesai':'st-proses';
=======
      const opts=ORDER_STATUS.map(s=>`<option value="${s}"${s===r.status?' selected':''}>${s}</option>`).join('');
      const noEnc=encodeURIComponent(r.noPesanan||'');
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
      return `<div class="admin-mobile-card">
        <div class="admin-mobile-top">
          <div>
            <div class="admin-mobile-code">${escapeHtml(r.kodePesanan||r.noPesanan||'-')}</div>
            <div class="admin-mobile-name">${escapeHtml(r.nama||'-')}</div>
          </div>
          <div class="admin-mobile-total">${fmt(Number(r.total)||0)}</div>
        </div>
        <div class="admin-mobile-meta">
<<<<<<< HEAD
          <span>${formatDbDateRange(r.tanggalAmbil,r.tanggalKembali)}</span>
=======
          <span>${escapeHtml(formatDbDate(r.tanggalAmbil))}</span>
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
          <span>${escapeHtml(r.durasi)} hari</span>
          <span>${escapeHtml(r.whatsapp||'-')}</span>
        </div>
        <details class="admin-mobile-detail">
          <summary>Lihat Detail</summary>
          <div class="admin-mobile-item"><b>Item:</b> ${escapeHtml(r.daftarItem||'-')}</div>
          <div class="admin-mobile-item"><b>Catatan:</b> ${escapeHtml(r.catatan||'-')}</div>
        </details>
        <div class="admin-mobile-actions">
<<<<<<< HEAD
          <select class="admin-status ${stCls}" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
=======
          <select class="admin-status" onchange="updateOrderStatus(decodeURIComponent('${noEnc}'),this.value)">${opts}</select>
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    status:normalizeOrderStatusAdmin(order.status||'Aktif')
=======
    status:order.status||'Baru'
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
function syncOrderInLocalData(noPesanan,patch){
  const key=String(noPesanan||'');
  const idx=adminOrdersAll.findIndex(r=>
    String(r.noPesanan||'')===key ||
    String(r.kodePesanan||'')===key ||
    String(r.idInternal||'')===key
  );
  if(idx<0)return;
  if(patch && patch.__delete){
    adminOrdersAll.splice(idx,1);
  }else{
    Object.assign(adminOrdersAll[idx],patch||{});
  }
  ordersCache=adminOrdersAll;
  saveOrdersCache(adminOrdersAll);
  refreshAdminOrderView();
}
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
async function updateOrderStatus(noPesanan,status){
  const key=`${noPesanan}|${status}`;
  if(adminStatusPending.has(key))return;
  adminStatusPending.add(key);
  try{
    const token=getAdminTokenRequired();
    const resp=await jsonpRequest({action:'update',id:noPesanan,status,token});
    ensureApiSuccess(resp,'Gagal update status.');
    toast('Status order diperbarui');
<<<<<<< HEAD
    syncOrderInLocalData(noPesanan,{status});
=======
    loadOrdersFromSheet();
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    syncOrderInLocalData(noPesanan,{__delete:true});
=======
    loadOrdersFromSheet();
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    status:document.getElementById('admStatus').value||'Aktif'
=======
    status:document.getElementById('admStatus').value||'Baru'
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
    if(typeof tutupModal==='function')tutupModal();
    if(isAdminPortalPage()){
      setAdminSection('orders');
    }else{
      showAdminPanel(true);
    }
=======
    showAdminPanel(true);
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
  const imgEl=document.getElementById('admItemImg');
  if(imgEl)imgEl.value=item ? (item.img||'') : '';
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
  document.getElementById('admItemDeskripsi').value=item ? (item.desc||'') : '';
  populateAdminItemCategories();
  form.style.display='block';
  document.getElementById('admItemNama').focus();
}

function closeAdminItemForm(){
  const form=document.getElementById('adminItemForm');
  if(!form)return;
  form.style.display='none';
<<<<<<< HEAD
  ['admItemId','admItemNama','admItemKategori','admItemHarga','admItemImg','admItemDeskripsi'].forEach(id=>{
=======
  ['admItemId','admItemNama','admItemKategori','admItemHarga','admItemDeskripsi'].forEach(id=>{
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
  const img=(document.getElementById('admItemImg')?.value||'').trim();
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
  const desc=(document.getElementById('admItemDeskripsi').value||'').trim();
  if(!name){toast('Nama item wajib diisi');return}
  if(!cat){toast('Kategori wajib diisi');return}
  if(!Number.isFinite(price) || price<0){toast('Harga item tidak valid');return}
  const items=getManagedItems();
  const id=idRaw || `adm_${type}_${Date.now().toString(36)}`;
<<<<<<< HEAD
  const next={id,name,cat,price,desc,img,type};
=======
  const next={id,name,cat,price,desc,type};
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
<<<<<<< HEAD
            <div class="admin-item-thumb">${typeof renderItemThumb==='function'?renderItemThumb(item):''}</div>
=======
>>>>>>> 9adce5f012851fb7444e761f6cb18508216f6cf8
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
