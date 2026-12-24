// คลังโจทย์ Daily Quiz หน้าแรกหยิบวันละ 1 ข้อ (daily.js)
// lesson คือบทที่ต้องผ่านก่อนจึงจะได้โจทย์ข้อนี้ rule คือกฎใน lessons/rules.js
// ห้ามเปลี่ยนหรือนำ id เก่ามาใช้ซ้ำ เพราะเว็บใช้จำว่าใครเคยตอบข้อไหนแล้ว
const dailyList = [
  {
    id: 'd-001',
    lesson: 1,
    rule: 's-add',
    text: 'เธอกินข้าว: She ___ rice.',
    choices: ['eat', 'eats'],
    correct: 'eats',
    why: 'เพราะ She คือคนเดียว จึงใช้ eats ส่วน I ใช้ eat เช่น I eat rice.'
  },
  {
    id: 'd-002',
    lesson: 1,
    rule: 's-none',
    text: 'พวกเขาทำงานที่บ้าน: They ___ at home.',
    choices: ['work', 'works'],
    correct: 'work',
    why: 'เพราะ They คือหลายคน จึงใช้ work ส่วน He คือคนเดียว ใช้ works เช่น He works at home.'
  },
  {
    id: 'd-003',
    lesson: 1,
    rule: 'es-add',
    text: 'เขาซ่อมโทรศัพท์: He ___ phones.',
    choices: ['fixs', 'fixes'],
    correct: 'fixes',
    why: 'เพราะ fix ลงท้ายด้วย x จึงเติม es ส่วน repair (ซ่อม) ลงท้ายด้วย r เติมแค่ s เช่น He repairs phones.'
  },
  {
    id: 'd-004',
    lesson: 2,
    rule: 'be-are',
    text: 'วันนี้เราอยู่บ้าน: We ___ at home today.',
    choices: ['are', 'is'],
    correct: 'are',
    why: 'เพราะ We คือหลายคน จึงใช้ are ส่วน She คือคนเดียว ใช้ is เช่น She is at home today.'
  },
  {
    id: 'd-005',
    lesson: 2,
    rule: 'be-not',
    text: 'แบตเตอรี่ไม่เต็ม: The battery ___ full.',
    choices: ['not is', 'is not'],
    correct: 'is not',
    why: 'เพราะ not ต้องอยู่หลัง is เทียบกับแบตเตอรี่เต็ม คือ The battery is full.'
  },
  {
    id: 'd-006',
    lesson: 3,
    rule: 'owner-be',
    text: 'ลูกชายทั้งสองของฉันตัวสูง: My two sons ___ tall.',
    choices: ['is', 'are'],
    correct: 'are',
    why: 'เพราะ two sons คือลูกสองคน จึงใช้ are ถึงเจ้าของคือฉันคนเดียวก็ไม่เกี่ยว ถ้าลูกคนเดียวใช้ is เช่น My son is tall.'
  },
  {
    id: 'd-007',
    lesson: 4,
    rule: 'a-an',
    text: 'ฉันมีไอเดียหนึ่งอย่าง: I have ___ idea.',
    choices: ['an', 'a'],
    correct: 'an',
    why: 'เพราะ idea ขึ้นต้นด้วยเสียงสระ จึงใช้ an ส่วน plan ขึ้นต้นด้วยเสียงพยัญชนะ ใช้ a เช่น I have a plan.'
  },
  {
    id: 'd-008',
    lesson: 5,
    rule: 'dont-base',
    text: "แม่ไม่กินเนื้อ: My mother doesn't ___ meat.",
    choices: ['eats', 'eat'],
    correct: 'eat',
    why: "เพราะมี doesn't แล้ว กริยาหลักจึงไม่เติม s เทียบกับแม่กินเนื้อ คือ My mother eats meat."
  },
  {
    id: 'd-009',
    lesson: 6,
    rule: 'ask-do',
    text: 'ร้านนี้รับเงินสดไหม: ___ this shop take cash?',
    choices: ['Does', 'Do'],
    correct: 'Does',
    why: 'เพราะ this shop คือร้านเดียว จึงใช้ Does ถ้าหลายร้านใช้ Do เช่น Do these shops take cash?'
  },
  {
    id: 'd-010',
    lesson: 6,
    rule: 'ask-word',
    text: 'ประชุมเริ่มเมื่อไร: ___ does the meeting start?',
    choices: ['Where', 'When'],
    correct: 'When',
    why: 'เพราะ "เมื่อไร" ถามเวลา จึงใช้ When ส่วน Where ถามสถานที่ เช่น Where does she work?'
  },
  {
    id: 'd-011',
    lesson: 1,
    rule: 's-none',
    text: 'ฉันตื่นหกโมง: I ___ up at six.',
    choices: ['get', 'gets'],
    correct: 'get',
    why: 'เพราะ I เป็นประธานพิเศษ กริยาไม่เติม s ส่วน She คือคนเดียว ใช้ gets เช่น She gets up at six.'
  },
  {
    id: 'd-012',
    lesson: 1,
    rule: 's-add',
    text: 'แอปนี้แปลภาษาไทย: This app ___ Thai.',
    choices: ['translate', 'translates'],
    correct: 'translates',
    why: 'เพราะ This app คือแอปเดียว จึงใช้ translates ส่วน I ใช้ translate เช่น I translate Thai.'
  },
  {
    id: 'd-013',
    lesson: 1,
    rule: 'es-add',
    text: 'พ่อล้างรถทุกวันเสาร์: My father ___ the car every Saturday.',
    choices: ['washes', 'washs'],
    correct: 'washes',
    why: 'เพราะ wash ลงท้ายด้วย sh จึงเติม es ส่วน clean (ทำความสะอาด) ลงท้ายด้วย n เติมแค่ s เช่น My father cleans the car.'
  },
  {
    id: 'd-014',
    lesson: 1,
    rule: 's-none',
    text: 'เพื่อน ๆ ของฉันชอบเกมนี้: My friends ___ this game.',
    choices: ['likes', 'like'],
    correct: 'like',
    why: 'เพราะ My friends คือหลายคน จึงใช้ like ส่วนเพื่อนคนเดียวใช้ likes เช่น My friend likes this game.'
  },
  {
    id: 'd-015',
    lesson: 2,
    rule: 'be-am',
    text: 'ฉันพร้อมแล้ว: I ___ ready.',
    choices: ['is', 'am'],
    correct: 'am',
    why: 'เพราะ I ใช้คู่กับ am ส่วน He คือคนเดียว ใช้ is เช่น He is ready.'
  },
  {
    id: 'd-016',
    lesson: 2,
    rule: 'be-news',
    text: 'ข่าวนี้สำคัญ: The news ___ important.',
    choices: ['is', 'are'],
    correct: 'is',
    why: 'เพราะ news มี s ท้ายคำอยู่แล้วแต่นับเป็นเรื่องเดียว จึงใช้ is ส่วน stories คือหลายเรื่อง ใช้ are เช่น The stories are important.'
  },
  {
    id: 'd-017',
    lesson: 3,
    rule: 'owner-first',
    text: 'นี่คือกระเป๋าของเธอ: This is ___.',
    choices: ['bag her', 'her bag'],
    correct: 'her bag',
    why: 'เพราะภาษาอังกฤษพูดเจ้าของก่อน จึงเป็น her bag เหมือน my phone คือโทรศัพท์ของฉัน'
  },
  {
    id: 'd-018',
    lesson: 4,
    rule: 'plural-s',
    text: 'ฉันมีที่ชาร์จสองอัน: I have two ___.',
    choices: ['chargers', 'charger'],
    correct: 'chargers',
    why: 'เพราะ two คือสองอัน จึงเติม s ถ้ามีอันเดียวไม่เติม เช่น I have a charger.'
  },
  {
    id: 'd-019',
    lesson: 4,
    rule: 'these-those',
    text: 'รูปเหล่านี้สวย: ___ photos are beautiful.',
    choices: ['This', 'These'],
    correct: 'These',
    why: 'เพราะ photos คือหลายรูป จึงใช้ These ถ้ารูปเดียวใช้ This เช่น This photo is beautiful.'
  },
  {
    id: 'd-020',
    lesson: 5,
    rule: 'dont-doesnt',
    text: 'พวกเขาไม่ขับรถ: They ___ drive.',
    choices: ["don't", "doesn't"],
    correct: "don't",
    why: "เพราะ They คือหลายคน จึงใช้ don't ส่วน She คือคนเดียว ใช้ doesn't เช่น She doesn't drive."
  },
  {
    id: 'd-021',
    lesson: 5,
    rule: 'dont-or-be',
    text: 'แม่ไม่เหนื่อย: My mother ___ tired.',
    choices: ['does not', 'is not'],
    correct: 'is not',
    why: 'เพราะประโยคนี้ไม่มีกริยาหลัก tired แปลว่าเหนื่อย เป็นคำบอกลักษณะ จึงใช้ is not ส่วน work เป็นกริยาหลัก ใช้ does not เช่น My mother does not work.'
  },
  {
    id: 'd-022',
    lesson: 7,
    rule: 'can-base',
    text: 'หุ่นยนต์ตัวนี้ทำความสะอาดพื้นได้: This robot can ___ the floor.',
    choices: ['cleans', 'clean'],
    correct: 'clean',
    why: 'เพราะหลัง can กริยาเป็นรูปเดิมเสมอ จึงใช้ clean ถ้าไม่มี can จึงเติม s เช่น This robot cleans the floor.'
  },
  {
    id: 'd-023',
    lesson: 7,
    rule: 'object-word',
    text: 'กรุณาช่วยพวกเรา: Please help ___.',
    choices: ['us', 'we'],
    correct: 'us',
    why: 'เพราะอยู่หลังกริยา help คือคนที่ได้รับการช่วย จึงใช้ us ส่วน we ใช้เป็นคนทำ เช่น We help them.'
  },
  {
    id: 'd-024',
    lesson: 8,
    rule: 'time-prep',
    text: 'เครื่องบินออกเจ็ดโมง: The plane leaves ___ seven.',
    choices: ['on', 'at'],
    correct: 'at',
    why: 'เพราะ seven คือเวลาบนนาฬิกา จึงใช้ at ส่วนวันใช้ on เช่น The plane leaves on Monday.'
  },
  {
    id: 'd-025',
    lesson: 8,
    rule: 'place-ride',
    text: 'ตอนนี้ฉันนั่งอยู่บนรถเมล์: I am ___ the bus now.',
    choices: ['on', 'at'],
    correct: 'on',
    why: 'เพราะ bus เป็นรถคันใหญ่ที่เดินข้างในได้ จึงใช้ on ส่วน at ใช้กับจุดหรือสถานที่ เช่น I am at the bus stop.'
  },
  {
    id: 'd-026',
    lesson: 9,
    rule: 'have-has',
    text: 'โรงแรมนี้มีสระว่ายน้ำ: This hotel ___ a pool.',
    choices: ['has', 'have'],
    correct: 'has',
    why: 'เพราะ This hotel คือโรงแรมเดียว จึงใช้ has ถ้าหลายโรงแรมใช้ have เช่น These hotels have pools.'
  },
  {
    id: 'd-027',
    lesson: 9,
    rule: 'there-uncount',
    text: 'มีน้ำอยู่ในขวด: There ___ water in the bottle.',
    choices: ['are', 'is'],
    correct: 'is',
    why: 'เพราะ water นับเป็นหนึ่ง สอง ไม่ได้ จึงใช้ is ส่วน bottles คือหลายขวด ใช้ are เช่น There are bottles on the table.'
  },
  {
    id: 'd-028',
    lesson: 10,
    rule: 'ing-be',
    text: 'เรากำลังรอแท็กซี่: We ___ waiting for a taxi.',
    choices: ['do', 'are'],
    correct: 'are',
    why: 'เพราะกำลังทำอยู่ ต้องมี am, is, are หน้ากริยาที่เติม ing และ We ใช้คู่กับ are ส่วน She ใช้ is เช่น She is waiting for a taxi.'
  },
  {
    id: 'd-029',
    lesson: 10,
    rule: 'ing-not',
    text: 'ตอนนี้เขาไม่ได้หลับอยู่: He ___ sleeping now.',
    choices: ["isn't", "doesn't"],
    correct: "isn't",
    why: "เพราะ sleeping เติม ing จึงใช้ isn't ส่วน doesn't ใช้กับกริยารูปเดิม เช่น He doesn't sleep well."
  },
  {
    id: 'd-030',
    lesson: 11,
    rule: 'was-were',
    text: 'เมื่อวานถนนว่าง: The roads ___ empty yesterday.',
    choices: ['was', 'were'],
    correct: 'were',
    why: 'เพราะ roads คือถนนหลายสาย และเป็นเรื่องเมื่อวาน จึงใช้ were ถ้าถนนสายเดียวใช้ was เช่น The road was empty yesterday.'
  },
  {
    id: 'd-031',
    lesson: 12,
    rule: 'past-ed',
    text: 'เมื่อคืนฉันโทรหาแม่: I ___ my mother last night.',
    choices: ['called', 'call'],
    correct: 'called',
    why: 'เพราะ last night คือเมื่อคืน ทำไปแล้วจึงเติม ed ถ้าทำทุกวันใช้ call เช่น I call my mother every day.'
  },
  {
    id: 'd-032',
    lesson: 12,
    rule: 'ed-spell',
    text: 'เมื่อวานรถไฟหยุดที่นี่: The train ___ here yesterday.',
    choices: ['stoped', 'stopped'],
    correct: 'stopped',
    why: 'เพราะ stop เป็นคำสั้น ต้องเพิ่ม p อีกตัวก่อนเติม ed ส่วน wait ไม่ต้องเพิ่ม เช่น The train waited here yesterday.'
  },
  {
    id: 'd-033',
    lesson: 13,
    rule: 'past-irregular',
    text: 'เมื่อวานเราซื้อตั๋ว: We ___ the tickets yesterday.',
    choices: ['buyed', 'bought'],
    correct: 'bought',
    why: 'เพราะ buy เป็นกริยาพิเศษ ช่อง 2 คือ bought ไม่เติม ed ส่วน book (จอง) เป็นกริยาทั่วไป เช่น We booked the tickets yesterday.'
  },
  {
    id: 'd-034',
    lesson: 13,
    rule: 'past-irregular',
    text: 'เมื่อเช้านี้เธอลืมรหัสผ่าน: She ___ her password this morning.',
    choices: ['forgot', 'forgeted'],
    correct: 'forgot',
    why: 'เพราะ forget เป็นกริยาพิเศษ ช่อง 2 คือ forgot ไม่เติม ed ส่วน change (เปลี่ยน) เป็นกริยาทั่วไป เช่น She changed her password.'
  },
  {
    id: 'd-035',
    lesson: 14,
    rule: 'did-base',
    text: "เขาไม่ได้ส่งอีเมล: He didn't ___ the email.",
    choices: ['sent', 'send'],
    correct: 'send',
    why: "เพราะ didn't บอกอดีตแล้ว กริยาหลักจึงกลับเป็นรูปเดิม คือ send ถ้าส่งแล้วใช้ sent เช่น He sent the email."
  },
  {
    id: 'd-036',
    lesson: 14,
    rule: 'did-ask',
    text: 'เมื่อคืนคุณนอนหลับดีไหม: ___ you sleep well last night?',
    choices: ['Did', 'Do'],
    correct: 'Did',
    why: 'เพราะ last night คือเมื่อคืน ผ่านไปแล้วจึงถามด้วย Did ถ้าถามเรื่องปกติใช้ Do เช่น Do you sleep well?'
  },
  {
    id: 'd-037',
    lesson: 15,
    rule: 'will-be',
    text: 'พรุ่งนี้ตลาดจะคนเยอะ: The market ___ busy tomorrow.',
    choices: ['will be', 'will'],
    correct: 'will be',
    why: 'เพราะประโยคนี้ไม่มีกริยาหลัก จึงต้องใส่ be หลัง will ถ้ามีกริยาหลักไม่ต้องใส่ เช่น The market will open tomorrow.'
  },
  {
    id: 'd-038',
    lesson: 15,
    rule: 'going-base',
    text: 'เธอจะขายรถของเธอ: She is going to ___ her car.',
    choices: ['selling', 'sell'],
    correct: 'sell',
    why: 'เพราะหลัง going to กริยาเป็นรูปเดิม จึงใช้ sell ถ้ากำลังขายอยู่ตอนนี้ใช้ selling เช่น She is selling her car.'
  },
  {
    id: 'd-039',
    lesson: 16,
    rule: 'er-spell',
    text: 'วันนี้ร้อนกว่าเมื่อวาน: Today is ___ than yesterday.',
    choices: ['hotter', 'hoter'],
    correct: 'hotter',
    why: 'เพราะ hot เป็นคำสั้น ต้องเพิ่ม t อีกตัวก่อนเติม er ส่วน cold ไม่ต้องเพิ่ม เช่น Today is colder than yesterday.'
  },
  {
    id: 'd-040',
    lesson: 16,
    rule: 'er-special',
    text: 'กล้องตัวนี้ดีกว่าตัวนั้น: This camera is ___ than that one.',
    choices: ['gooder', 'better'],
    correct: 'better',
    why: 'เพราะ good เปลี่ยนเป็น better ไม่เติม er ส่วน cheap เป็นคำทั่วไป เช่น This camera is cheaper than that one.'
  },
  {
    id: 'd-041',
    lesson: 17,
    rule: 'adv-ly',
    text: 'เขาตอบอย่างสุภาพ: He answered ___.',
    choices: ['polite', 'politely'],
    correct: 'politely',
    why: 'เพราะบอกว่าตอบอย่างไร จึงเติม ly เป็น politely ถ้าบอกว่าคนเป็นอย่างไรใช้ polite เช่น He is polite.'
  },
  {
    id: 'd-042',
    lesson: 18,
    rule: 'conj-because',
    text: 'เราเดินกลับบ้านเพราะไม่มีรถเมล์: We walked home ___ there was no bus.',
    choices: ['because', 'so'],
    correct: 'because',
    why: 'เพราะข้างหลังคือสาเหตุ จึงใช้ because ส่วน so ตามด้วยผล เช่น There was no bus, so we walked home.'
  },
  {
    id: 'd-043',
    lesson: 18,
    rule: 'if-present',
    text: 'ถ้าเธอมาถึงเร็ว เราจะกินข้าวด้วยกัน: If she ___ early, we will eat together.',
    choices: ['will arrive', 'arrives'],
    correct: 'arrives',
    why: 'เพราะหลัง if ไม่ใส่ will ถึงจะเป็นเรื่องอนาคต จึงใช้ arrives ส่วน will อยู่ในท่อนผล เช่น We will eat together if she arrives early.'
  },
  {
    id: 'd-044',
    lesson: 19,
    rule: 'since-for',
    text: 'ฉันเรียนภาษาอังกฤษมาสามเดือนแล้ว: I have studied English ___ three months.',
    choices: ['since', 'for'],
    correct: 'for',
    why: 'เพราะ three months บอกว่านานเท่าไร จึงใช้ for ส่วน since บอกจุดเริ่ม เช่น I have studied English since May.'
  },
  {
    id: 'd-045',
    lesson: 19,
    rule: 'perf-special',
    text: 'เขากินข้าวเย็นแล้ว: He has ___ dinner.',
    choices: ['eaten', 'ate'],
    correct: 'eaten',
    why: 'เพราะหลัง has ใช้กริยาช่อง 3 คือ eaten ส่วน ate คือช่อง 2 ใช้โดยไม่มี has เช่น He ate dinner at six.'
  },
  {
    id: 'd-046',
    lesson: 20,
    rule: 'pass-be',
    text: 'แอปนี้ถูกใช้ในหลายประเทศ: This app ___ in many countries.',
    choices: ['uses', 'is used'],
    correct: 'is used',
    why: 'เพราะแอปใช้ตัวเองไม่ได้ มันถูกคนใช้ จึงเป็น is used ถ้าประธานเป็นคนใช้เอง เช่น She uses this app.'
  },
  {
    id: 'd-047',
    lesson: 20,
    rule: 'pass-past',
    text: 'สะพานนี้ถูกสร้างเมื่อปี 2019: This bridge ___ built in 2019.',
    choices: ['was', 'is'],
    correct: 'was',
    why: 'เพราะปี 2019 ผ่านไปแล้ว จึงใช้ was ถ้าเป็นเรื่องปกติใช้ is เช่น This car is built in Thailand.'
  },
  {
    id: 'd-048',
    lesson: 21,
    rule: 'rel-who',
    text: 'ฉันมีเพื่อนที่ทำงานกับหุ่นยนต์: I have a friend ___ works with robots.',
    choices: ['who', 'which'],
    correct: 'who',
    why: 'เพราะ friend คือคน จึงใช้ who ส่วน which ใช้กับสิ่งของ เช่น I have an app which works with robots.'
  },
  {
    id: 'd-049',
    lesson: 21,
    rule: 'rel-no-repeat',
    text: 'นี่คือเพลงที่ฉันชอบ: This is the song that I ___.',
    choices: ['like it', 'like'],
    correct: 'like',
    why: 'เพราะ that แทนเพลงแล้ว จึงไม่ใส่ it ซ้ำ ถ้าเป็นประโยคธรรมดาใส่ it ได้ เช่น I like it.'
  },
  {
    id: 'd-050',
    lesson: 22,
    rule: 'if2-were',
    text: 'ถ้าฉันเป็นคุณ ฉันจะไม่กดลิงก์นั้น: If I ___ you, I would not click that link.',
    choices: ['am', 'were'],
    correct: 'were',
    why: 'เพราะฉันเป็นคุณจริง ๆ ไม่ได้ เป็นเรื่องสมมติ จึงใช้ were กับทุกประธาน ส่วนเรื่องจริงใช้ am เช่น I am your friend.'
  },
  {
    id: 'd-051',
    lesson: 23,
    rule: 'verb-ing',
    text: 'เธอชอบวาดรูปมาก: She enjoys ___ pictures.',
    choices: ['drawing', 'to draw'],
    correct: 'drawing',
    why: 'เพราะหลัง enjoy ใช้กริยาเติม ing ส่วน want ใช้ to เช่น She wants to draw pictures.'
  },
  {
    id: 'd-052',
    lesson: 23,
    rule: 'to-purpose',
    text: 'ฉันไปธนาคารเพื่อเปิดบัญชี: I went to the bank ___ an account.',
    choices: ['for open', 'to open'],
    correct: 'to open',
    why: 'เพราะบอกว่า "เพื่อ" ทำอะไร จึงใช้ to กับกริยาช่อง 1 ส่วน for ตามด้วยสิ่งของได้ เช่น I went to the bank for a new card.'
  },
  {
    id: 'd-053',
    lesson: 24,
    rule: 'say-tell',
    text: 'เขาบอกฉันว่าเขามาสาย: He ___ me that he was late.',
    choices: ['said', 'told'],
    correct: 'told',
    why: 'เพราะมีคนฟัง คือ me ตามหลังทันที จึงใช้ told ส่วน said ไม่มีคนฟังตามทันที เช่น He said that he was late.'
  },
  {
    id: 'd-054',
    lesson: 25,
    rule: 'subj-each',
    text: 'ทุกห้องมีหน้าต่าง: Every room ___ a window.',
    choices: ['has', 'have'],
    correct: 'has',
    why: 'เพราะ every นับทีละห้อง จึงเป็นหนึ่งและใช้ has ส่วน all the rooms คือหลายห้อง ใช้ have เช่น All the rooms have a window.'
  },
  {
    id: 'd-055',
    lesson: 25,
    rule: 'subj-one-of',
    text: 'รถเมล์คันหนึ่งในกลุ่มนั้นเสีย: One of the buses ___ broken.',
    choices: ['are', 'is'],
    correct: 'is',
    why: 'เพราะประธานตัวจริงคือ One คันเดียว จึงใช้ is ถ้าเสียสองคันใช้ are เช่น Two of the buses are broken.'
  },
  {
    id: 'd-056',
    lesson: 26,
    rule: 'ed-ing-adj',
    text: 'การประชุมน่าเบื่อ: The meeting was ___.',
    choices: ['boring', 'bored'],
    correct: 'boring',
    why: 'เพราะการประชุมทำให้คนเบื่อ จึงใช้ boring แปลว่าน่าเบื่อ ส่วนคนที่รู้สึกเบื่อใช้ bored เช่น I was bored.'
  },
  {
    id: 'd-057',
    lesson: 26,
    rule: 'parallel',
    text: 'เธอชอบอ่านหนังสือและวิ่ง: She likes reading and ___.',
    choices: ['run', 'running'],
    correct: 'running',
    why: 'เพราะหน้า and คือ reading เติม ing หลัง and จึงต้องเป็นรูปเดียวกัน ถ้าใช้ to ก็ต้องเหมือนกัน เช่น She likes to read and run.'
  },
  {
    id: 'd-058',
    lesson: 27,
    rule: 'word-pair',
    text: 'เมื่อวานฉันทำผิดไปหนึ่งอย่าง: I ___ a mistake yesterday.',
    choices: ['did', 'made'],
    correct: 'made',
    why: 'เพราะ make a mistake เป็นก้อนที่ต้องจำ และช่อง 2 ของ make คือ made ส่วน do ใช้กับ homework เช่น I did my homework.'
  },
  {
    id: 'd-059',
    lesson: 28,
    rule: 'fam-person',
    text: 'น้องสาวของฉันเป็นนักวิทยาศาสตร์: My sister is a ___.',
    choices: ['science', 'scientist'],
    correct: 'scientist',
    why: 'เพราะท้ายคำ ist บอกว่าเป็นคน จึงใช้ scientist ส่วน science คือวิชาวิทยาศาสตร์ เช่น My sister studies science.'
  },
  {
    id: 'd-060',
    lesson: 28,
    rule: 'prefix-not',
    text: 'คำตอบนี้ไม่ถูกต้อง: This answer is ___.',
    choices: ['incorrect', 'uncorrect'],
    correct: 'incorrect',
    why: 'เพราะ correct ใช้คู่กับ in เป็น incorrect ส่วน un ใช้กับคำอื่น เช่น This road is unsafe.'
  },
  {
    id: 'd-061',
    lesson: 22,
    rule: 'should-might',
    text: 'คุณควรเปลี่ยนรหัสผ่าน: You ___ change your password.',
    choices: ['might', 'should'],
    correct: 'should',
    why: 'เพราะเป็นคำแนะนำ จึงใช้ should ถ้ายังไม่แน่ว่าจะทำใช้ might เช่น I might change my password.'
  },
  {
    id: 'd-062',
    lesson: 22,
    rule: 'should-might',
    text: 'รถเมล์อาจจะมาสาย: The bus ___ be late.',
    choices: ['might', 'should'],
    correct: 'might',
    why: 'เพราะยังไม่แน่ว่าจะสาย จึงใช้ might ส่วน should ใช้แนะนำ เช่น You should take the bus.'
  },
  {
    id: 'd-063',
    lesson: 22,
    rule: 'should-base',
    text: 'เขาควรดื่มน้ำให้มากขึ้น: He should ___ more water.',
    choices: ['drinks', 'drink'],
    correct: 'drink',
    why: 'เพราะหลัง should ใช้รูปเดิม ไม่เติม s ถ้าไม่มี should จึงเติม เช่น He drinks water every day.'
  },
  {
    id: 'd-064',
    lesson: 22,
    rule: 'should-not',
    text: 'คุณไม่ควรขับรถตอนเหนื่อย: You ___ drive when you are tired.',
    choices: ["shouldn't", "don't should"],
    correct: "shouldn't",
    why: "เพราะ should เติม not ได้เลย ไม่ต้องใช้ don't ส่วน don't ใช้กับกริยาทั่วไป เช่น I don't drive at night."
  },
  {
    id: 'd-065',
    lesson: 24,
    rule: 'past-ing',
    text: "เมื่อวานตอน 2 ทุ่ม ฉันกำลังทำงานอยู่: I was ___ at 8 o'clock yesterday.",
    choices: ['working', 'work'],
    correct: 'working',
    why: 'เพราะตอนนั้นกำลังทำอยู่ จึงใช้ was กับกริยาเติม ing ถ้าทำเสร็จไปแล้วใช้กริยาช่อง 2 เช่น I worked yesterday.'
  },
  {
    id: 'd-066',
    lesson: 24,
    rule: 'past-ing',
    text: 'พวกเขากำลังกินข้าวอยู่ ตอนที่ฉันมาถึง: They ___ eating when I arrived.',
    choices: ['was', 'were'],
    correct: 'were',
    why: 'เพราะ They คือหลายคน จึงใช้ were ถ้าคนเดียวใช้ was เช่น She was eating when I arrived.'
  },
  {
    id: 'd-067',
    lesson: 24,
    rule: 'past-ing-when',
    text: 'ฉันกำลังเดินไปตลาด ตอนที่ฝนเริ่มตก: I was walking to the market when the rain ___.',
    choices: ['started', 'starts'],
    correct: 'started',
    why: 'เพราะฝนเป็นเรื่องที่แทรกเข้ามาในอดีต จึงใช้กริยาช่อง 2 ถ้าเป็นประจำใช้ starts เช่น The class starts at 9 every day.'
  },
  {
    id: 'd-068',
    lesson: 24,
    rule: 'had-v3',
    text: 'ตอนที่ฉันโทรไป พวกเขาเห็นข่าวแล้ว: They had ___ the news when I called.',
    choices: ['saw', 'seen'],
    correct: 'seen',
    why: 'เพราะหลัง had ใช้กริยาช่อง 3 คือ seen ส่วน saw เป็นช่อง 2 ใช้โดยไม่มี had เช่น They saw the news yesterday.'
  },
  {
    id: 'd-069',
    lesson: 24,
    rule: 'had-first',
    text: 'ตอนที่ฉันมาถึงเมื่อวาน การประชุมเริ่มไปแล้ว: The meeting ___ started when I arrived yesterday.',
    choices: ['had', 'has'],
    correct: 'had',
    why: 'เพราะการประชุมเริ่มก่อนฉันมาถึง และเป็นเรื่องของเมื่อวาน จึงใช้ had ถ้าพูดถึงตอนนี้ใช้ has เช่น The meeting has started.'
  },
  {
    id: 'd-070',
    lesson: 24,
    rule: 'rep-had',
    text: 'เมื่อคืน Ann บอกว่าเธอกินข้าวแล้ว: Last night Ann said that she ___ eaten.',
    choices: ['has', 'had'],
    correct: 'had',
    why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว has จึงถอยเป็น had ถ้าเธอกินแล้วตอนนี้ใช้ has เช่น Ann has eaten.'
  }
];
