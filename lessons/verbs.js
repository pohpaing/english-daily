// กริยา 3 ช่อง แบ่งกลุ่มตามรูปแบบ หน้า verbs.html ดึงไปแสดงเอง
// เพิ่มคำใหม่: เพิ่ม 1 บรรทัดในกลุ่มที่ตรงกัน เรียงเป็น ช่อง 1, ช่อง 2, ช่อง 3, ความหมาย
// say ใส่เฉพาะคำที่ต้องเขียนอีกแบบเพื่อให้เครื่องอ่านออกเสียงถูก
const verbGroups = [
  {
    name: 'เติม ed ทั้งช่อง 2 และ 3',
    note: 'กริยาส่วนใหญ่อยู่กลุ่มนี้ ระวังตัวสะกด เช่น close เติมแค่ d, study เปลี่ยน y เป็น ied, stop เพิ่ม p',
    verbs: [
      { forms: ['work', 'worked', 'worked'], meaning: 'ทำงาน' },
      { forms: ['call', 'called', 'called'], meaning: 'โทร' },
      { forms: ['plant', 'planted', 'planted'], meaning: 'ปลูก' },
      { forms: ['close', 'closed', 'closed'], meaning: 'ปิด' },
      { forms: ['study', 'studied', 'studied'], meaning: 'เรียน' },
      { forms: ['stop', 'stopped', 'stopped'], meaning: 'หยุด' }
    ]
  },
  {
    name: 'ช่อง 2 กับ 3 เหมือนกัน',
    note: 'จำแค่ 2 รูป ใช้ได้ทั้งเรื่องที่ผ่านไปแล้ว และหลัง have, has',
    verbs: [
      { forms: ['buy', 'bought', 'bought'], meaning: 'ซื้อ' },
      { forms: ['have', 'had', 'had'], meaning: 'มี' },
      { forms: ['keep', 'kept', 'kept'], meaning: 'เก็บไว้' },
      { forms: ['leave', 'left', 'left'], meaning: 'ออกจาก' },
      { forms: ['lend', 'lent', 'lent'], meaning: 'ให้ยืม' },
      { forms: ['make', 'made', 'made'], meaning: 'ทำ ผลิต' },
      { forms: ['pay', 'paid', 'paid'], meaning: 'จ่าย' },
      { forms: ['say', 'said', 'said'], meaning: 'พูด' },
      { forms: ['sell', 'sold', 'sold'], meaning: 'ขาย' },
      { forms: ['send', 'sent', 'sent'], meaning: 'ส่ง' },
      { forms: ['sleep', 'slept', 'slept'], meaning: 'นอนหลับ' },
      { forms: ['spend', 'spent', 'spent'], meaning: 'ใช้เงิน ใช้เวลา' },
      { forms: ['tell', 'told', 'told'], meaning: 'บอก' }
    ]
  },
  {
    name: 'ช่อง 1 กับ 3 เหมือนกัน',
    note: 'เปลี่ยนเฉพาะช่อง 2 กลุ่มนี้มีน้อย',
    verbs: [
      { forms: ['come', 'came', 'come'], meaning: 'มา' },
      { forms: ['run', 'ran', 'run'], meaning: 'วิ่ง' }
    ]
  },
  {
    name: 'เหมือนกันทั้ง 3 ช่อง',
    note: 'ดูเวลาจากคำอื่นในประโยค เช่น yesterday ส่วน read ช่อง 2 และ 3 อ่านว่า เร้ด',
    verbs: [
      { forms: ['cut', 'cut', 'cut'], meaning: 'ตัด' },
      { forms: ['put', 'put', 'put'], meaning: 'วาง ใส่' },
      { forms: ['read', 'read', 'read'], meaning: 'อ่าน', say: 'read, red, red' }
    ]
  },
  {
    name: 'ต่างกันทั้ง 3 ช่อง',
    note: 'กลุ่มนี้ต้องจำมากที่สุด ช่อง 3 หลายคำลงท้ายด้วย n',
    verbs: [
      { forms: ['go', 'went', 'gone'], meaning: 'ไป' },
      { forms: ['am, is, are', 'was, were', 'been'], meaning: 'เป็น อยู่ คือ' },
      { forms: ['do', 'did', 'done'], meaning: 'ทำ' },
      { forms: ['drink', 'drank', 'drunk'], meaning: 'ดื่ม' },
      { forms: ['drive', 'drove', 'driven'], meaning: 'ขับรถ' },
      { forms: ['eat', 'ate', 'eaten'], meaning: 'กิน' },
      { forms: ['grow', 'grew', 'grown'], meaning: 'ปลูก เติบโต' },
      { forms: ['know', 'knew', 'known'], meaning: 'รู้' },
      { forms: ['see', 'saw', 'seen'], meaning: 'เห็น' },
      { forms: ['speak', 'spoke', 'spoken'], meaning: 'พูด' },
      { forms: ['take', 'took', 'taken'], meaning: 'เอา ถ่ายรูป' },
      { forms: ['write', 'wrote', 'written'], meaning: 'เขียน' }
    ]
  }
];
