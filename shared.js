// ==================== TELEPHARMA CLINICAL PRO v6.1 ====================
const STORAGE_KEY = 'telepharma_patients_db_v6';
const GROUPS_KEY = 'telepharma_groups_db_v6';
const APPOINTMENTS_KEY = 'telepharma_appointments_db_v6';
const SELECTED_PATIENT_KEY = 'telepharma_selected_patient_v6';
const ALERTS_KEY = 'telepharma_active_alerts_v6';
const LANG_KEY = 'telepharma_ui_lang_v6';
const CALL_SESSION_KEY = 'telepharma_call_session_v6';
const DRUG_STOCK_KEY = 'telepharma_drug_stock_db_v6';

const channel = new BroadcastChannel('telepharma_clinical_channel_v6');

const I18N = {
  th: {
    brandSub: 'ศูนย์ปฏิบัติการเภสัชกรรมทางไกลและเวชระเบียนระดับพรีเมียม',
    openPatientApp: 'เปิดหน้าจอฝั่งผู้ป่วย',
    drugStockBtn: 'คลังเวชภัณฑ์ รพ.',
    apptCenterBtn: 'นัดหมาย & เรียกคิว',
    testCallChime: 'ทดสอบเสียงเรียก',
    testSosChime: 'ทดสอบเสียง SOS',
    registryTitle: 'ทะเบียนผู้ป่วย & คิวบริการ',
    createGroupBtn: 'สร้างกลุ่ม',
    registerNewBtn: 'ลงทะเบียนผู้ป่วยใหม่',
    selectAll: 'เลือกทั้งหมด',
    selectedCount: 'เลือกแล้ว',
    callQueueBatch: 'เรียกคิวที่เลือก',
    broadcastMsgBatch: 'ส่งข้อความกลุ่มที่เลือก',
    issueQueueBtn: 'ออกคิว/นัดหมาย',
    patientCardBtn: 'บัตรผู้ป่วย / QR',
    tabAll: 'ทั้งหมด',
    patientInfoBtn: 'เวชระเบียนผู้ป่วย',
    medHistoryBtn: 'แฟ้มประวัติการรักษา',
    drugHistoryBtn: 'แฟ้มประวัติการใช้ยา',
    printPdfBtn: 'พิมพ์ / PDF',
    callPatientBtn: 'โทรเรียกผู้ป่วย',
    hangupBtn: 'วางสาย / จบการสนทนา',
    startVoiceBtn: 'เปิดสนทนาเสียง 2 ทาง (HD)',
    liveVoiceBtn: 'กำลังสนทนา (กดเพื่อวางสาย)',
    dspOn: 'ตัดเสียงรบกวน: เปิด',
    dspOff: 'ตัดเสียงรบกวน: ปิด',
    scanAudioBtn: 'ค้นหาอุปกรณ์เสียง',
    sendDrugStockBtn: 'ส่งข้อมูลยาจากคลัง',
    chatPlaceholder: 'พิมพ์คำแนะนำการใช้ยา หรือข้อซักถามทางคลินิก...',
    sendBtn: 'ส่งข้อความ',
    patHeaderLabel: 'บริการเภสัชกรรมทางไกลส่วนบุคคล',
    patDiseasePrefix: 'ข้อมูลทางคลินิก:',
    patMicOn: 'เปิดไมค์คุยกับเภสัชกร',
    patMicLive: 'กำลังสนทนา (กดวางสาย)',
    patDspBadge: 'ระบบตัดเสียงรบกวนอัตโนมัติ',
    patBgActive: 'โหมดเฝ้าระวังพื้นหลัง: ทำงานตลอดเวลา',
    patCallTitle: 'CALL',
    patCallSub: 'โทรปรึกษาเภสัชกรประจำตัว',
    patSosTitle: 'SOS',
    patSosSub: 'กดค้าง 10 วินาที เพื่อแจ้งเหตุฉุกเฉิน',
    patChatMenu: 'แชท / ส่งรูปซองยา',
    patDrugsMenu: 'รายการยาของฉัน',
    patApptMenu: 'คิว & นัดหมายของฉัน',
    patBackHome: 'กลับหน้าหลัก',
    patChatHeader: 'ห้องปรึกษาเภสัชกรคลินิก',
    patDrugHeader: 'รายการยาตามใบสั่งแพทย์',
    patApptHeader: 'บัตรคิวและตารางนัดหมาย',
    patIncomingTitle: 'สายเรียกเข้าจากศูนย์เภสัชกรรม',
    patIncomingSub: 'เภสัชกรกำลังติดต่อคุณ',
    patIncomingHint: 'กดปุ่มสีเขียวเพื่อรับสายสนทนาเสียง 2 ทาง',
    patAnswerBtn: 'รับสายสนทนาทันที',
    patDeclineBtn: 'ปฏิเสธสาย',
    patQueueBannerTitle: 'ถึงคิวเข้ารับบริการของท่านแล้ว',
    patAckQueueBtn: 'รับทราบ / เข้าห้องปรึกษา'
  },
  en: {
    brandSub: 'Executive Telepharmacy & Clinical Records Command Center',
    openPatientApp: 'Open Patient Client',
    drugStockBtn: 'Hospital Formulary',
    apptCenterBtn: 'Appointments & Queue',
    testCallChime: 'Test Call Chime',
    testSosChime: 'Test SOS Alarm',
    registryTitle: 'Patient Registry & Queue',
    createGroupBtn: 'New Group',
    registerNewBtn: 'Register New Patient',
    selectAll: 'Select All',
    selectedCount: 'Selected',
    callQueueBatch: 'Call Selected Queue',
    broadcastMsgBatch: 'Message Selected',
    issueQueueBtn: 'Issue Queue / Appt',
    patientCardBtn: 'Patient Card / QR',
    tabAll: 'All Patients',
    patientInfoBtn: 'Patient Profile',
    medHistoryBtn: 'Medical Records',
    drugHistoryBtn: 'Medication Folder',
    printPdfBtn: 'Print / PDF',
    callPatientBtn: 'Call Patient',
    hangupBtn: 'End Call / Hang Up',
    startVoiceBtn: 'Start 2-Way HD Voice',
    liveVoiceBtn: 'Live Call (Hang Up)',
    dspOn: 'Noise Cancellation: ON',
    dspOff: 'Noise Cancellation: OFF',
    scanAudioBtn: 'Detect Audio Devices',
    sendDrugStockBtn: 'Send Drug Info',
    chatPlaceholder: 'Enter clinical medication counseling or follow-up message...',
    sendBtn: 'Send',
    patHeaderLabel: 'PERSONAL CLINICAL TELEPHARMACY',
    patDiseasePrefix: 'Clinical Notes:',
    patMicOn: 'Start Voice Call',
    patMicLive: 'Live Call (End Call)',
    patDspBadge: 'Medical Noise Suppression',
    patBgActive: 'Background Monitor: Active 24/7',
    patCallTitle: 'CALL',
    patCallSub: 'Consult Clinical Pharmacist',
    patSosTitle: 'SOS',
    patSosSub: 'Press and hold 10s for medical emergency',
    patChatMenu: 'Chat / Photo Upload',
    patDrugsMenu: 'My Medications',
    patApptMenu: 'My Queue & Appts',
    patBackHome: 'Back to Home',
    patChatHeader: 'Clinical Consultation Room',
    patDrugHeader: 'Prescribed Medications',
    patApptHeader: 'Digital Queue & Appointments',
    patIncomingTitle: 'INCOMING HOSPITAL CALL',
    patIncomingSub: 'Clinical Pharmacist is Calling',
    patIncomingHint: 'Tap green button to start 2-way voice consultation',
    patAnswerBtn: 'Answer Call Now',
    patDeclineBtn: 'Decline Call',
    patQueueBannerTitle: 'YOUR QUEUE NUMBER IS CALLED',
    patAckQueueBtn: 'Acknowledge & Enter Chat'
  }
};

function getCurrentLang() { return localStorage.getItem(LANG_KEY) || 'th'; }
function setCurrentLang(lang, broadcast = true) {
  localStorage.setItem(LANG_KEY, lang);
  if (broadcast) channel.postMessage({ type: 'LANG_CHANGED', lang });
}
function t(key) {
  const lang = getCurrentLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.th[key] || key;
}

const thaiAddressDB = [
  { subdistrict: 'บางพลัด', district: 'บางพลัด', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'บางอ้อ', district: 'บางพลัด', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'บางบำหรุ', district: 'บางพลัด', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'บางยี่ขัน', district: 'บางพลัด', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'ศิริราช', district: 'บางกอกน้อย', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'บ้านช่างหล่อ', district: 'บางกอกน้อย', province: 'กรุงเทพมหานคร', zip: '10700' },
  { subdistrict: 'หัวหมาก', district: 'บางกะปิ', province: 'กรุงเทพมหานคร', zip: '10240' },
  { subdistrict: 'ปทุมวัน', district: 'ปทุมวัน', province: 'กรุงเทพมหานคร', zip: '10330' },
  { subdistrict: 'ลุมพินี', district: 'ปทุมวัน', province: 'กรุงเทพมหานคร', zip: '10330' },
  { subdistrict: 'สามเสนใน', district: 'พญาไท', province: 'กรุงเทพมหานคร', zip: '10400' },
  { subdistrict: 'แสนสุข', district: 'เมืองชลบุรี', province: 'ชลบุรี', zip: '20130' },
  { subdistrict: 'อ่างศิลา', district: 'เมืองชลบุรี', province: 'ชลบุรี', zip: '20000' },
  { subdistrict: 'ศรีราชา', district: 'ศรีราชา', province: 'ชลบุรี', zip: '20110' },
  { subdistrict: 'สุเทพ', district: 'เมืองเชียงใหม่', province: 'เชียงใหม่', zip: '50200' },
  { subdistrict: 'ในเมือง', district: 'เมืองขอนแก่น', province: 'ขอนแก่น', zip: '40000' },
  { subdistrict: 'หาดใหญ่', district: 'หาดใหญ่', province: 'สงขลา', zip: '90110' }
];

function makeDrugSVG(title, subtitle, colorHex, pillShape) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">
    <rect width="320" height="160" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
    <rect x="0" y="0" width="320" height="32" rx="10" fill="#0A1628"/>
    <text x="14" y="21" font-family="sans-serif" font-size="11" font-weight="bold" fill="#D4AF37">MEDICAL FORMULARY • HOSPITAL STOCK</text>
    ${pillShape === 'capsule'
      ? `<rect x="22" y="50" width="64" height="28" rx="14" fill="${colorHex}"/><rect x="54" y="50" width="32" height="28" rx="14" fill="#ffffff" stroke="${colorHex}" stroke-width="2"/>`
      : pillShape === 'bottle'
      ? `<rect x="34" y="45" width="40" height="10" rx="3" fill="#334155"/><rect x="28" y="55" width="52" height="48" rx="8" fill="#ffffff" stroke="${colorHex}" stroke-width="2"/><rect x="34" y="66" width="40" height="20" fill="${colorHex}" opacity="0.22"/>`
      : `<circle cx="54" cy="72" r="22" fill="#ffffff" stroke="${colorHex}" stroke-width="2.5"/><line x1="36" y1="72" x2="72" y2="72" stroke="${colorHex}" stroke-width="2"/>`
    }
    <text x="102" y="68" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0F172A">${title}</text>
    <text x="102" y="88" font-family="sans-serif" font-size="11.5" fill="#475569">${subtitle}</text>
    <text x="14" y="138" font-family="sans-serif" font-size="10.5" fill="#64748B">Dispensed under Clinical Pharmacist Supervision</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const hospitalDrugStock = [
  { code: 'DRG-001', name: 'Amlodipine 5 mg (แอมโลดิพีน)', category: 'Antihypertensive', stock: 420, unit: 'เม็ด', dosage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า', warning: 'ห้ามหยุดยาเอง อาจทำให้ความดันโลหิตสูงเฉียบพลัน', image: makeDrugSVG('Amlodipine 5 mg', 'Antihypertensive • 1 Tab After Breakfast', '#0F4C5C', 'tablet') },
  { code: 'DRG-002', name: 'Metformin 500 mg (เมทฟอร์มิน)', category: 'Antidiabetic', stock: 650, unit: 'เม็ด', dosage: 'รับประทานครั้งละ 1 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็นทันที', warning: 'ควรทานพร้อมหรือหลังอาหารทันทีเพื่อลดอาการคลื่นไส้/ปวดท้อง', image: makeDrugSVG('Metformin 500 mg', 'Antidiabetic • 1 Tab BID with Meals', '#0D9488', 'tablet') },
  { code: 'DRG-003', name: 'Atorvastatin 20 mg (อะทอร์วาสแตติน)', category: 'Lipid-Lowering', stock: 310, unit: 'เม็ด', dosage: 'รับประทานครั้งละ 1 เม็ด วันละ 1 ครั้ง ก่อนนอน', warning: 'หากมีอาการปวดเมื่อยกล้ามเนื้อรุนแรงผิดปกติ ให้แจ้งเภสัชกรทันที', image: makeDrugSVG('Atorvastatin 20 mg', 'Statin Therapy • 1 Tab at Bedtime', '#1E3A8A', 'tablet') },
  { code: 'DRG-004', name: 'Amoxicillin 500 mg (อะม็อกซีซิลลิน)', category: 'Antibiotic', stock: 280, unit: 'แคปซูล', dosage: 'รับประทานครั้งละ 1 แคปซูล วันละ 3 ครั้ง หลังอาหาร เช้า-กลางวัน-เย็น', warning: 'ต้องรับประทานติดต่อกันจนหมดแผง ห้ามใช้ในผู้ที่แพ้ยา Penicillin', image: makeDrugSVG('Amoxicillin 500 mg', 'Antibiotic • Complete Full Course', '#B91C1C', 'capsule') },
  { code: 'DRG-005', name: 'Paracetamol 500 mg (พาราเซตามอล)', category: 'Analgesic', stock: 1200, unit: 'เม็ด', dosage: 'รับประทานครั้งละ 1-2 เม็ด ทุก 4-6 ชั่วโมง เมื่อมีอาการปวดหรือมีไข้', warning: 'ห้ามรับประทานเกินวันละ 8 เม็ด (4,000 mg)', image: makeDrugSVG('Paracetamol 500 mg', 'Analgesic / Antipyretic • PRN q4-6h', '#0369A1', 'tablet') },
  { code: 'DRG-006', name: 'Omeprazole 20 mg (โอเมพราโซล)', category: 'Proton Pump Inhibitor', stock: 540, unit: 'แคปซูล', dosage: 'รับประทานครั้งละ 1 แคปซูล ก่อนอาหารเช้า 30 นาที', warning: 'กลืนทั้งแคปซูล ห้ามเคี้ยวหรือบดเม็ดยา', image: makeDrugSVG('Omeprazole 20 mg', 'Gastric Acid Reducer • 30m Before Breakfast', '#B45309', 'capsule') }
];

const defaultPatients = [
  {
    id: 'P001', hn: 'HN-69001', fname: 'สมชาย', lname: 'ใจดี', age: 68,
    address: '123/45 ซ.จรัญสนิทวงศ์ แขวงบางพลัด เขตบางพลัด จ.กรุงเทพมหานคร 10700',
    phone: '081-234-5678', email: 'somchai.j@email.com', lineId: 'somchai_68',
    relativePhone: '089-876-5432 (คุณนิดา - บุตรสาว)', disease: 'ความดันโลหิตสูง, เบาหวานชนิดที่ 2',
    group: 'กลุ่มผู้ป่วยโรคเรื้อรัง (NCDs)',
    queueNo: 'Q-101', queueStatus: 'waiting',
    medHistoryFolder: [
      { date: '2026-11-20', diagnosis: 'ติดตามอาการความดันโลหิตและเบาหวาน', detail: 'BP 134/82 mmHg, HbA1c 6.7%, ไม่มีอาการหน้ามืดหรือใจสั่น', doctor: 'พญ. สุภาพร / ภก. สิทธิชัย' }
    ],
    drugHistoryFolder: [
      { date: '2026-11-20', drugName: 'Amlodipine 5 mg', regimen: 'ทานครั้งละ 1 เม็ด วันละ 1 ครั้ง หลังอาหารเช้า', qty: '30 เม็ด' },
      { date: '2026-11-20', drugName: 'Metformin 500 mg', regimen: 'ทานครั้งละ 1 เม็ด วันละ 2 ครั้ง หลังอาหารเช้า-เย็น', qty: '60 เม็ด' }
    ],
    messages: [
      { sender: 'pharmacist', text: 'สวัสดีครับคุณสมชาย วันนี้ทานยาหลังอาหารเช้าเรียบร้อยไหมครับ?', time: '09:30' },
      { sender: 'patient', text: 'ทานเรียบร้อยครับเภสัช แต่เมื่อเช้าวัดความดันได้ 142/88 ครับ', time: '09:32' }
    ]
  },
  {
    id: 'P002', hn: 'HN-69002', fname: 'มาลี', lname: 'ศรีสุข', age: 72,
    address: '88/12 หมู่ 4 ต.แสนสุข อ.เมืองชลบุรี จ.ชลบุรี 20130',
    phone: '086-555-4321', email: 'malee.s@email.com', lineId: 'malee_chon',
    relativePhone: '085-111-2222 (คุณเอก - บุตรชาย)', disease: 'ไขมันในเลือดสูง, ข้อเข่าเสื่อม, แพ้ยา Aspirin',
    group: 'กลุ่มผู้สูงอายุต้องเฝ้าระวัง',
    queueNo: 'Q-102', queueStatus: 'waiting',
    medHistoryFolder: [
      { date: '2026-11-25', diagnosis: 'ข้อเข่าเสื่อมระยะเริ่มต้น', detail: 'แนะนำกายภาพและใช้ยาทาเฉพาะที่', doctor: 'นพ. วีระ' }
    ],
    drugHistoryFolder: [
      { date: '2026-11-25', drugName: 'Atorvastatin 20 mg', regimen: 'ทานวันละ 1 เม็ด ก่อนนอน', qty: '30 เม็ด' }
    ],
    messages: [
      { sender: 'pharmacist', text: 'สวัสดีครับคุณมาลี อาการปวดเข่าหลังทายาดีขึ้นบ้างไหมครับ?', time: '10:15' }
    ]
  }
];

const defaultGroups = [
  'กลุ่มผู้ป่วยโรคเรื้อรัง (NCDs)',
  'กลุ่มผู้สูงอายุต้องเฝ้าระวัง',
  'กลุ่มติดตามผลหลังได้รับยาปฏิชีวนะ',
  'กลุ่มผู้ป่วยทั่วไป'
];

const defaultAppointments = [
  { id: 'APT-01', patientId: 'P001', hn: 'HN-69001', patientName: 'คุณสมชาย ใจดี', queueNo: 'Q-101', date: '2026-12-04', time: '11:00', topic: 'ติดตามผลความดันโลหิตและปรับขนาดยา', status: 'scheduled' },
  { id: 'APT-02', patientId: 'P002', hn: 'HN-69002', patientName: 'คุณมาลี ศรีสุข', queueNo: 'Q-102', date: '2026-12-04', time: '11:30', topic: 'ติดตามอาการข้อเข่าและผลตรวจไขมัน', status: 'scheduled' }
];

function nowTime() { return new Date().toTimeString().slice(0, 5); }

function loadPatients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { savePatients(defaultPatients, false); return JSON.parse(JSON.stringify(defaultPatients)); }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : JSON.parse(JSON.stringify(defaultPatients));
  } catch (e) { return JSON.parse(JSON.stringify(defaultPatients)); }
}

function savePatients(data, broadcast = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (broadcast) channel.postMessage({ type: 'DB_UPDATED' });
}

function findPatientById(list, id) { return list.find(p => p.id === id) || list[0] || null; }

function appendPatientMessage(patientId, sender, text, image = null, broadcast = true) {
  const list = loadPatients();
  const p = findPatientById(list, patientId);
  if (!p) return null;
  p.messages = Array.isArray(p.messages) ? p.messages : [];
  p.messages.push({ sender, text, image, time: nowTime() });
  savePatients(list, broadcast);
  return p;
}

function loadGroups() {
  try {
    const raw = localStorage.getItem(GROUPS_KEY);
    if (!raw) { saveGroups(defaultGroups, false); return [...defaultGroups]; }
    return JSON.parse(raw);
  } catch (e) { return [...defaultGroups]; }
}

function saveGroups(groups, broadcast = true) {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
  if (broadcast) channel.postMessage({ type: 'GROUPS_UPDATED' });
}

function loadAppointments() {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) { saveAppointments(defaultAppointments, false); return JSON.parse(JSON.stringify(defaultAppointments)); }
    return JSON.parse(raw);
  } catch (e) { return JSON.parse(JSON.stringify(defaultAppointments)); }
}

function saveAppointments(apts, broadcast = true) {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(apts));
  if (broadcast) channel.postMessage({ type: 'APPT_UPDATED' });
}

function loadDrugStock() {
  try {
    const raw = localStorage.getItem(DRUG_STOCK_KEY);
    if (!raw) {
      saveDrugStock(hospitalDrugStock, false);
      return JSON.parse(JSON.stringify(hospitalDrugStock));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : JSON.parse(JSON.stringify(hospitalDrugStock));
  } catch (e) {
    return JSON.parse(JSON.stringify(hospitalDrugStock));
  }
}

function saveDrugStock(stock, broadcast = true) {
  localStorage.setItem(DRUG_STOCK_KEY, JSON.stringify(stock));
  if (broadcast) channel.postMessage({ type: 'DRUG_STOCK_UPDATED' });
}

function loadActiveAlerts() {
  try { return JSON.parse(localStorage.getItem(ALERTS_KEY) || '{}'); } catch (e) { return {}; }
}

function setPatientAlertState(patientId, alertType, broadcast = true) {
  const alerts = loadActiveAlerts();
  if (alertType) alerts[patientId] = { type: alertType, timestamp: Date.now() };
  else delete alerts[patientId];
  localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
  if (broadcast) channel.postMessage({ type: 'ALERTS_UPDATED', patientId, alertType });
}

function getCallSession() {
  try {
    const raw = JSON.parse(localStorage.getItem(CALL_SESSION_KEY) || '{"status":"idle","patientId":null,"caller":null,"updatedAt":0}');
    if (!raw || !['idle', 'ringing', 'active'].includes(raw.status)) {
      return { status: 'idle', patientId: null, caller: null, updatedAt: 0 };
    }
    return raw;
  } catch (e) {
    return { status: 'idle', patientId: null, caller: null, updatedAt: 0 };
  }
}

function setCallSession(status, patientId, caller = null, broadcast = true) {
  const session = { status, patientId, caller, updatedAt: Date.now() };
  localStorage.setItem(CALL_SESSION_KEY, JSON.stringify(session));
  if (broadcast) channel.postMessage({ type: 'CALL_STATE_CHANGED', session });
  return session;
}

function getSelectedPatientId() {
  const list = loadPatients();
  const saved = localStorage.getItem(SELECTED_PATIENT_KEY);
  if (saved && list.some(p => p.id === saved)) return saved;
  return list[0] ? list[0].id : 'P001';
}

function setSelectedPatientId(id, broadcast = true) {
  localStorage.setItem(SELECTED_PATIENT_KEY, id);
  if (broadcast) channel.postMessage({ type: 'PATIENT_SELECTED', patientId: id });
}

let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playLuxuryBellNote(freq, startTime, duration, gainLevel = 0.24) {
  const ctx = getAudioCtx();
  [
    { ratio: 1.0, weight: 1.00, decay: duration },
    { ratio: 2.0, weight: 0.42, decay: duration * 0.72 },
    { ratio: 3.0, weight: 0.16, decay: duration * 0.45 },
    { ratio: 4.02, weight: 0.06, decay: duration * 0.25 }
  ].forEach(p => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * p.ratio, startTime);
    const peak = (gainLevel * p.weight) / 1.4;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + p.decay);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(startTime); osc.stop(startTime + p.decay + 0.03);
  });
}

function playClinicalTelemetryPulse(freq, startTime, duration, gainLevel = 0.28) {
  const ctx = getAudioCtx();
  [{ ratio: 1.0, weight: 1.0 }, { ratio: 2.0, weight: 0.55 }, { ratio: 3.0, weight: 0.28 }].forEach(h => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * h.ratio, startTime);
    const peak = (gainLevel * h.weight) / 1.6;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.014);
    gain.gain.setValueAtTime(peak, Math.max(startTime + 0.015, startTime + duration - 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(startTime); osc.stop(startTime + duration + 0.02);
  });
}

function playHospitalChime(mode) {
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    if (mode === 'call') {
      playLuxuryBellNote(349.23, now + 0.00, 0.85, 0.25);
      playLuxuryBellNote(440.00, now + 0.14, 0.85, 0.25);
      playLuxuryBellNote(523.25, now + 0.28, 0.90, 0.27);
      playLuxuryBellNote(659.25, now + 0.42, 1.15, 0.28);
    } else if (mode === 'sos') {
      const dur = 0.11, step = 0.145;
      const pattern = [
        { f: 523.25, t: 0.00 }, { f: 440.00, t: step * 1 },
        { f: 349.23, t: step * 2 }, { f: 440.00, t: step * 3 + 0.12 },
        { f: 349.23, t: step * 4 + 0.12 }
      ];
      pattern.forEach(p => playClinicalTelemetryPulse(p.f, now + p.t, dur, 0.32));
      pattern.forEach(p => playClinicalTelemetryPulse(p.f, now + 0.96 + p.t, dur, 0.32));
    } else if (mode === 'queue') {
      playLuxuryBellNote(783.99, now + 0.00, 0.65, 0.26);
      playLuxuryBellNote(659.25, now + 0.20, 0.65, 0.26);
      playLuxuryBellNote(523.25, now + 0.40, 0.95, 0.28);
    } else if (mode === 'paging') {
      playLuxuryBellNote(587.33, now + 0.00, 0.55, 0.28);
      playLuxuryBellNote(880.00, now + 0.18, 0.85, 0.30);
      playLuxuryBellNote(587.33, now + 0.65, 0.55, 0.28);
      playLuxuryBellNote(880.00, now + 0.83, 0.95, 0.30);
    } else if (mode === 'hangup') {
      playLuxuryBellNote(523.25, now + 0.00, 0.35, 0.18);
      playLuxuryBellNote(392.00, now + 0.14, 0.50, 0.18);
    }
  } catch (e) {}
}

function speakQueueAnnouncement(queueNo, patientName) {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(`ขอเชิญหมายเลขคิว ${queueNo} คุณ${patientName} เข้าห้องปรึกษาเภสัชกรค่ะ`);
    msg.lang = 'th-TH'; msg.rate = 0.95; msg.pitch = 1.05;
    setTimeout(() => window.speechSynthesis.speak(msg), 650);
  } catch (e) {}
}

function buildOfflineQrDataUrl(text) {
  const size = 220, cells = 21, cellSize = Math.floor(size / cells);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rects = [];
  const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r < 7 ? r : r - (cells - 7);
        const lc = c < 7 ? c : c - (cells - 7);
        dark = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        dark = (((hash >>> ((r * cells + c) % 31)) ^ (r * 131 + c * 17)) & 1) === 1;
      }
      if (dark) rects.push(`<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize}" height="${cellSize}" fill="#071120"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

class ClinicalVoiceEngine {
  constructor(onStatusChange, onLevelUpdate) {
    this.onStatusChange = onStatusChange || (() => {});
    this.onLevelUpdate = onLevelUpdate || (() => {});
    this.isActive = false;
    this.isSimulated = false;
    this.micStream = null;
    this.audioCtx = null;
    this.micGainNode = null;
    this.analyserNode = null;
    this.selectedOutputId = 'default';
    this.noiseSuppression = true;
    this.levelTimer = null;
  }

  async detectDevices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return { inputs: [], outputs: [] };
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return {
        inputs: devices.filter(d => d.kind === 'audioinput'),
        outputs: devices.filter(d => d.kind === 'audiooutput')
      };
    } catch (e) { return { inputs: [], outputs: [] }; }
  }

  async startVoice(noiseSuppression = true, inputDeviceId = null) {
    this.stopVoice(false);
    this.noiseSuppression = noiseSuppression;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.isActive = true;
      this.isSimulated = true;
      this.onStatusChange(true, { simulated: true });
      this.startSimulatedMeter();
      return false;
    }

    try {
      const constraints = {
        audio: {
          deviceId: inputDeviceId && inputDeviceId !== 'default' ? { exact: inputDeviceId } : undefined,
          echoCancellation: { ideal: true },
          noiseSuppression: { ideal: noiseSuppression },
          autoGainControl: { ideal: true },
          sampleRate: { ideal: 48000 },
          channelCount: 1
        }
      };
      this.micStream = await navigator.mediaDevices.getUserMedia(constraints);
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass({ sampleRate: 48000 });
      const source = this.audioCtx.createMediaStreamSource(this.micStream);

      const highPass = this.audioCtx.createBiquadFilter();
      highPass.type = 'highpass'; highPass.frequency.value = 120;

      const voicePresence = this.audioCtx.createBiquadFilter();
      voicePresence.type = 'peaking'; voicePresence.frequency.value = 2400;
      voicePresence.Q.value = 1.2; voicePresence.gain.value = 4.5;

      const compressor = this.audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -24; compressor.knee.value = 18;
      compressor.ratio.value = 4; compressor.attack.value = 0.005; compressor.release.value = 0.15;

      this.micGainNode = this.audioCtx.createGain();
      this.micGainNode.gain.value = 1.0;

      this.analyserNode = this.audioCtx.createAnalyser();
      this.analyserNode.fftSize = 256;

      source.connect(highPass);
      highPass.connect(voicePresence);
      voicePresence.connect(compressor);
      compressor.connect(this.micGainNode);
      this.micGainNode.connect(this.analyserNode);

      this.isActive = true;
      this.isSimulated = false;
      this.onStatusChange(true, { simulated: false });
      this.startMeter();
      return true;
    } catch (err) {
      this.isActive = false;
      this.isSimulated = false;
      this.onStatusChange(false, { error: err });
      return false;
    }
  }

  stopVoice(notify = true) {
    this.isActive = false;
    this.isSimulated = false;
    clearInterval(this.levelTimer);
    this.levelTimer = null;
    if (this.micStream) {
      this.micStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
      this.micStream = null;
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.micGainNode = null;
    this.analyserNode = null;
    this.onLevelUpdate(0);
    if (notify) this.onStatusChange(false, { simulated: false });
  }

  setMicVolume(percent) {
    const val = Math.max(0, Math.min(200, Number(percent) || 0)) / 100;
    if (this.micGainNode) this.micGainNode.gain.value = val;
  }

  setSpeakerVolume(percent) {
    const val = Math.max(0, Math.min(100, Number(percent) || 0)) / 100;
    document.querySelectorAll('audio, video').forEach(el => { el.volume = val; });
  }

  async setOutputDevice(deviceId) {
    this.selectedOutputId = deviceId;
    for (const el of document.querySelectorAll('audio, video')) {
      if (typeof el.setSinkId === 'function') { try { await el.setSinkId(deviceId); } catch (e) {} }
    }
  }

  startMeter() {
    clearInterval(this.levelTimer);
    const data = new Uint8Array(this.analyserNode.frequencyBinCount);
    this.levelTimer = setInterval(() => {
      if (!this.isActive || !this.analyserNode) return;
      this.analyserNode.getByteFrequencyData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      this.onLevelUpdate(Math.min(100, Math.round((sum / data.length) * 1.8)));
    }, 80);
  }

  startSimulatedMeter() {
    clearInterval(this.levelTimer);
    this.levelTimer = setInterval(() => {
      if (!this.isActive) return;
      this.onLevelUpdate(Math.floor(15 + Math.random() * 35));
    }, 220);
  }
}
