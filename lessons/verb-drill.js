// ประโยคของแบบฝึกกริยา 3 ช่อง ชื่อข้างหน้าต้องตรงกับช่อง 1 ใน lessons/verbs.js
// past คือประโยคที่ใช้ช่อง 2, done คือประโยคที่ใช้ช่อง 3 เรียงเป็น ประโยค, คำแปล
// am, is, are ไม่อยู่ในแบบฝึก เพราะช่อง 2 มี 2 คำ คือ was กับ were
const verbDrill = {
  // เติม ed ทั้งช่อง 2 และ 3
  work: { past: ['She ___ at a hospital last year.', 'ปีที่แล้วเธอทำงานที่โรงพยาบาล'], done: ['She has ___ here for 2 years.', 'เธอทำงานที่นี่มา 2 ปีแล้ว'] },
  call: { past: ['I ___ my mother last night.', 'เมื่อคืนฉันโทรหาแม่'], done: ['He has ___ the bank.', 'เขาโทรหาธนาคารแล้ว'] },
  plant: { past: ['We ___ 10 trees last week.', 'สัปดาห์ที่แล้วพวกเราปลูกต้นไม้ 10 ต้น'], done: ['They have ___ many trees here.', 'พวกเขาปลูกต้นไม้ที่นี่หลายต้นแล้ว'] },
  close: { past: ["The shop ___ at 8 o'clock last night.", 'เมื่อคืนร้านปิดตอน 8 นาฬิกา'], done: ['They have ___ the road.', 'พวกเขาปิดถนนแล้ว'] },
  study: { past: ['He ___ English last night.', 'เมื่อคืนเขาเรียนภาษาอังกฤษ'], done: ['She has ___ English for 3 years.', 'เธอเรียนภาษาอังกฤษมา 3 ปีแล้ว'] },
  stop: { past: ['The bus ___ here yesterday.', 'เมื่อวานรถเมล์หยุดที่นี่'], done: ['The train has ___.', 'รถไฟหยุดแล้ว'] },

  // ช่อง 2 กับ 3 เหมือนกัน
  buy: { past: ['I ___ a new phone last week.', 'สัปดาห์ที่แล้วฉันซื้อโทรศัพท์ใหม่'], done: ['She has ___ a ticket.', 'เธอซื้อตั๋วแล้ว'] },
  have: { past: ['We ___ a meeting yesterday.', 'เมื่อวานพวกเรามีประชุม'], done: ['I have ___ this car for 2 years.', 'ฉันมีรถคันนี้มา 2 ปีแล้ว'] },
  keep: { past: ['He ___ the money at home last year.', 'ปีที่แล้วเขาเก็บเงินไว้ที่บ้าน'], done: ['She has ___ the photos for 10 years.', 'เธอเก็บรูปพวกนี้ไว้ 10 ปีแล้ว'] },
  leave: { past: ['They ___ the hotel yesterday.', 'เมื่อวานพวกเขาออกจากโรงแรม'], done: ['The train has ___ the station.', 'รถไฟออกจากสถานีแล้ว'] },
  lend: { past: ['She ___ me 100 baht yesterday.', 'เมื่อวานเธอให้ฉันยืม 100 บาท'], done: ['The bank has ___ him money.', 'ธนาคารให้เขายืมเงินแล้ว'] },
  make: { past: ['My mother ___ coffee yesterday.', 'เมื่อวานแม่ชงกาแฟ'], done: ['I have ___ a mistake.', 'ฉันทำผิดไปแล้ว'] },
  pay: { past: ['I ___ the bill last week.', 'สัปดาห์ที่แล้วฉันจ่ายบิล'], done: ['He has ___ the rent.', 'เขาจ่ายค่าเช่าแล้ว'] },
  say: { past: ['Last night she ___ that she was tired.', 'เมื่อคืนเธอพูดว่าเธอเหนื่อย'], done: ['The doctor has ___ that it is safe.', 'หมอพูดแล้วว่ามันปลอดภัย'] },
  sell: { past: ['He ___ his car last month.', 'เดือนที่แล้วเขาขายรถ'], done: ['They have ___ the house.', 'พวกเขาขายบ้านแล้ว'] },
  send: { past: ['I ___ the email last night.', 'เมื่อคืนฉันส่งอีเมล'], done: ['She has ___ the file.', 'เธอส่งไฟล์แล้ว'] },
  sleep: { past: ['He ___ at my house last night.', 'เมื่อคืนเขานอนที่บ้านฉัน'], done: ['She has ___ for 10 hours.', 'เธอนอนมา 10 ชั่วโมงแล้ว'] },
  spend: { past: ['We ___ 500 baht yesterday.', 'เมื่อวานพวกเราใช้เงิน 500 บาท'], done: ['I have ___ my salary.', 'ฉันใช้เงินเดือนไปแล้ว'] },
  tell: { past: ['My father ___ me the news last night.', 'เมื่อคืนพ่อบอกข่าวฉัน'], done: ['She has ___ me the code.', 'เธอบอกรหัสฉันแล้ว'] },

  // ช่อง 1 กับ 3 เหมือนกัน
  come: { past: ['My friend ___ to my house yesterday.', 'เมื่อวานเพื่อนมาบ้านฉัน'], done: ['Many tourists have ___ here.', 'นักท่องเที่ยวมาที่นี่หลายคนแล้ว'] },
  run: { past: ['He ___ in the park yesterday.', 'เมื่อวานเขาวิ่งในสวน'], done: ['She has ___ to the station.', 'เธอวิ่งไปที่สถานีแล้ว'] },

  // เหมือนกันทั้ง 3 ช่อง
  cut: { past: ['My father ___ the tree last week.', 'สัปดาห์ที่แล้วพ่อตัดต้นไม้'], done: ['They have ___ many trees.', 'พวกเขาตัดต้นไม้ไปหลายต้นแล้ว'] },
  put: { past: ['I ___ my phone in the bag last night.', 'เมื่อคืนฉันใส่โทรศัพท์ไว้ในกระเป๋า'], done: ['She has ___ the food in the box.', 'เธอใส่อาหารในกล่องแล้ว'] },
  read: { past: ['I ___ the news yesterday.', 'เมื่อวานฉันอ่านข่าว'], done: ['She has ___ this story.', 'เธออ่านเรื่องนี้แล้ว'] },

  // ต่างกันทั้ง 3 ช่อง
  go: { past: ['They ___ to the beach last week.', 'สัปดาห์ที่แล้วพวกเขาไปชายหาด'], done: ['She has ___ home.', 'เธอกลับบ้านไปแล้ว'] },
  do: { past: ['We ___ the work yesterday.', 'เมื่อวานพวกเราทำงานนั้น'], done: ['He has ___ the work.', 'เขาทำงานนั้นแล้ว'] },
  drink: { past: ['I ___ coffee last night.', 'เมื่อคืนฉันดื่มกาแฟ'], done: ['She has ___ the water.', 'เธอดื่มน้ำแล้ว'] },
  drive: { past: ['My brother ___ to the airport yesterday.', 'เมื่อวานพี่ชายขับรถไปสนามบิน'], done: ['I have ___ this car for 5 years.', 'ฉันขับรถคันนี้มา 5 ปีแล้ว'] },
  eat: { past: ['We ___ rice last night.', 'เมื่อคืนพวกเรากินข้าว'], done: ['They have ___ the food.', 'พวกเขากินอาหารแล้ว'] },
  grow: { past: ['My father ___ rice last year.', 'ปีที่แล้วพ่อปลูกข้าว'], done: ['She has ___ coffee for 10 years.', 'เธอปลูกกาแฟมา 10 ปีแล้ว'] },
  know: { past: ['I ___ the password last week.', 'สัปดาห์ที่แล้วฉันรู้รหัสผ่าน'], done: ['We have ___ her for 3 years.', 'พวกเรารู้จักเธอมา 3 ปีแล้ว'] },
  see: { past: ['I ___ a big ship yesterday.', 'เมื่อวานฉันเห็นเรือลำใหญ่'], done: ['He has ___ the photo.', 'เขาเห็นรูปแล้ว'] },
  speak: { past: ['She ___ to the doctor yesterday.', 'เมื่อวานเธอพูดกับหมอ'], done: ['I have ___ to the bank.', 'ฉันพูดกับธนาคารแล้ว'] },
  take: { past: ['He ___ the train yesterday.', 'เมื่อวานเขาขึ้นรถไฟ'], done: ['She has ___ many photos.', 'เธอถ่ายรูปไปหลายรูปแล้ว'] },
  write: { past: ['I ___ an email last night.', 'เมื่อคืนฉันเขียนอีเมล'], done: ['He has ___ 3 stories.', 'เขาเขียนเรื่องไปแล้ว 3 เรื่อง'] }
};
