// เนื้อหาบทที่ 17 เรื่องทั้งหมดแต่งขึ้น ไม่ใช่คำแนะนำทางการแพทย์
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[17] = {
  title: 'คำบอกลักษณะ และคำบอกวิธีทำ',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'healthy', meaning: 'แข็งแรง สุขภาพดี' },
        { word: 'sick', meaning: 'ป่วย' },
        { word: 'tired', meaning: 'เหนื่อย' },
        { word: 'headache', meaning: 'อาการปวดหัว' },
        { word: 'hospital', meaning: 'โรงพยาบาล' },
        { word: 'medicine', meaning: 'ยา (กินยา ใช้ take medicine ไม่ใช่ eat)' },
        { word: 'exercise', meaning: 'ออกกำลังกาย' },
        { word: 'sleep', meaning: 'นอนหลับ' },
        { word: 'careful', meaning: 'ระมัดระวัง' },
        { word: 'clear', meaning: 'ชัดเจน' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'คำบอกลักษณะ อยู่หน้าสิ่งของ',
          text: 'คำอย่าง new, healthy บอกว่าคนหรือสิ่งของเป็นอย่างไร เรียกว่า adjective ภาษาไทยไว้ข้างหลัง แต่อังกฤษไว้ข้างหน้า',
          points: [
            'อาหารสุขภาพ คือ *healthy food* ไม่ใช่ food healthy',
            'หลายสิ่งก็ไม่เติม s เช่น 2 *old* cars (รถเก่า 2 คัน)',
            'ไว้หลัง am, is, are ได้ เช่น He *is sick*. (เขาป่วย)'
          ],
          form: [
            'คำบอกลักษณะ + สิ่งของ'
          ]
        }
      ],
      questions: [
        {
          id: '17-01',
          rule: 'adj-first',
          text: 'He went to a ___.',
          thai: 'เขาไปโรงพยาบาลใหม่',
          choices: ['new hospital', 'hospital new'],
          correct: 'new hospital',
          why: 'เพราะคำบอกลักษณะอยู่หน้าสิ่งของ กลับกับภาษาไทย ถ้าไว้ข้างหลังต้องมี is เช่น The hospital is new.',
          retry: {
            id: '17-01r',
            rule: 'adj-first',
            text: 'She bought a ___.',
            thai: 'เธอซื้อถุงใบเล็ก',
            choices: ['bag small', 'small bag'],
            correct: 'small bag',
            why: 'เพราะคำบอกลักษณะอยู่หน้าสิ่งของ กลับกับภาษาไทย ถ้าไว้ข้างหลังต้องมี is เช่น The bag is small.'
          }
        },
        {
          id: '17-02',
          rule: 'adj-no-s',
          text: 'We saw 2 ___ players.',
          thai: 'พวกเราเห็นผู้เล่นที่เหนื่อย 2 คน',
          choices: ['tireds', 'tired'],
          correct: 'tired',
          why: 'เพราะ tired เป็นคำบอกลักษณะ จึงไม่เติม s แม้มีหลายคน คำที่เติม s คือ players',
          retry: {
            id: '17-02r',
            rule: 'adj-no-s',
            text: 'They are ___ children.',
            thai: 'พวกเขาเป็นเด็กที่แข็งแรง',
            choices: ['healthy', 'healthys'],
            correct: 'healthy',
            why: 'เพราะ healthy เป็นคำบอกลักษณะ จึงไม่เติม s แม้มีหลายคน คำที่บอกว่าหลายคนคือ children'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'คำบอกวิธีทำ มักเติม ly',
          text: 'คำที่บอกว่าทำอย่างไร เรียกว่า adverb มักสร้างจากคำบอกลักษณะแล้วเติม ly',
          points: [
            'เช่น safe เป็น safe*ly* : They play *safely*. (พวกเขาเล่นอย่างปลอดภัย)',
            'ลงท้ายด้วย y เปลี่ยนเป็น ily เช่น busy เป็น bus*ily*',
            'กฎจำง่าย: บอกว่า *ทำ* อย่างไรใช้ ly บอกว่า *เป็น* อย่างไรไม่ใช้'
          ],
          form: [
            'ทำอย่างไร: ประธาน + กริยาหลัก + คำเติม ly',
            'เป็นอย่างไร: ประธาน + am, is, are + คำบอกลักษณะ'
          ]
        }
      ],
      questions: [
        {
          id: '17-03',
          rule: 'adv-ly',
          text: 'My mother drives ___.',
          thai: 'แม่ของฉันขับรถอย่างระมัดระวัง',
          choices: ['careful', 'carefully'],
          correct: 'carefully',
          why: 'เพราะ drives เป็นกริยาหลัก และเราบอกว่าขับอย่างไร จึงใช้ ly ถ้าบอกว่าแม่เป็นคนอย่างไรใช้ careful เช่น My mother is careful.',
          retry: {
            id: '17-03r',
            rule: 'adv-ly',
            text: 'The doctor talks ___.',
            thai: 'หมอพูดอย่างชัดเจน',
            choices: ['clearly', 'clear'],
            correct: 'clearly',
            why: 'เพราะ talks เป็นกริยาหลัก และเราบอกว่าพูดอย่างไร จึงใช้ ly ถ้าอยู่หลัง is ใช้ clear เช่น The photo is clear.'
          }
        },
        {
          id: '17-04',
          rule: 'adj-after-be',
          text: 'This message is ___.',
          thai: 'ข้อความนี้ชัดเจน',
          choices: ['clearly', 'clear'],
          correct: 'clear',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก เราบอกลักษณะของข้อความ หลัง is จึงใช้ clear ถ้ามีกริยาหลักใช้ ly เช่น He writes clearly.',
          retry: {
            id: '17-04r',
            rule: 'adj-after-be',
            text: 'The new doctor is ___.',
            thai: 'หมอคนใหม่เป็นคนระมัดระวัง',
            choices: ['careful', 'carefully'],
            correct: 'careful',
            why: 'เพราะประโยคนี้ไม่มีกริยาหลัก เราบอกลักษณะของหมอ หลัง is จึงใช้ careful ถ้ามีกริยาหลักใช้ ly เช่น He works carefully.'
          }
        },
        {
          id: '17-05',
          rule: 'adv-spell',
          text: 'He finished the job ___.',
          thai: 'เขาทำงานเสร็จอย่างง่ายดาย',
          choices: ['easyly', 'easily'],
          correct: 'easily',
          why: 'เพราะ easy ลงท้ายด้วย y จึงเปลี่ยนเป็น ily ต่างจาก safe ที่เติมได้เลย เป็น safely',
          retry: {
            id: '17-05r',
            rule: 'adv-spell',
            text: 'My father eats ___.',
            thai: 'พ่อของฉันกินอาหารอย่างดีต่อสุขภาพ',
            choices: ['healthily', 'healthyly'],
            correct: 'healthily',
            why: 'เพราะ healthy ลงท้ายด้วย y จึงเปลี่ยนเป็น ily ต่างจาก clear ที่เติมได้เลย เป็น clearly'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'คำพิเศษ ไม่เติม ly',
          text: '3 คำนี้ใช้บ่อย ต้องจำ กดที่คำเพื่อฟังเสียง',
          points: [
            'good เปลี่ยนเป็น well เช่น She speaks English *well*. (เธอพูดอังกฤษได้ดี)',
            'fast กับ hard ใช้รูปเดิม เช่น He works *hard*. (เขาทำงานหนัก)'
          ]
        }
      ],
      vocab: [
        { word: 'good, well', meaning: 'ดี, ทำได้ดี' },
        { word: 'fast', meaning: 'เร็ว อย่างรวดเร็ว' },
        { word: 'hard', meaning: 'หนัก อย่างหนัก' }
      ],
      questions: [
        {
          id: '17-06',
          rule: 'adv-special',
          text: 'My father cooks ___.',
          thai: 'พ่อของฉันทำอาหารเก่ง',
          choices: ['good', 'well'],
          correct: 'well',
          why: 'เพราะบอกว่าทำอาหารได้ดีแค่ไหน good จึงเปลี่ยนเป็น well ถ้าบอกว่าอาหารเป็นอย่างไรใช้ good เช่น The food is good.',
          retry: {
            id: '17-06r',
            rule: 'adv-special',
            text: 'This robot works ___.',
            thai: 'หุ่นยนต์ตัวนี้ทำงานได้ดี',
            choices: ['well', 'good'],
            correct: 'well',
            why: 'เพราะบอกว่าทำงานได้ดีแค่ไหน good จึงเปลี่ยนเป็น well ถ้าบอกว่าหุ่นยนต์เป็นอย่างไรใช้ good เช่น The robot is good.'
          }
        },
        {
          id: '17-07',
          rule: 'adv-special',
          text: 'My brother runs ___.',
          thai: 'พี่ชายของฉันวิ่งเร็ว',
          choices: ['fastly', 'fast'],
          correct: 'fast',
          why: 'เพราะ fast เป็นคำพิเศษ ใช้รูปเดิม ไม่เติม ly ต่างจาก careful ที่เป็น carefully',
          retry: {
            id: '17-07r',
            rule: 'adv-special',
            text: 'The new train goes ___.',
            thai: 'รถไฟขบวนใหม่วิ่งเร็ว',
            choices: ['fast', 'fastly'],
            correct: 'fast',
            why: 'เพราะ fast เป็นคำพิเศษ ใช้รูปเดิม ไม่เติม ly ต่างจาก safe ที่เป็น safely'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ทำบ่อยแค่ไหน',
          text: 'คำบอกความบ่อยอยู่หน้ากริยาหลัก แต่อยู่หลัง am, is, are',
          points: [
            'I *usually walk* to work. (ปกติฉันเดินไปทำงาน)',
            'She *is always* busy. (เธอยุ่งเสมอ)',
            `never แปลว่า "ไม่เคย" อยู่แล้ว จึงไม่ใส่ don't หรือ not อีก`
          ],
          form: [
            'ประธาน + คำบอกความบ่อย + กริยาหลัก',
            'ประธาน + am, is, are + คำบอกความบ่อย'
          ]
        }
      ],
      vocab: [
        { word: 'always', meaning: 'เสมอ ทุกครั้ง' },
        { word: 'usually', meaning: 'ปกติ มักจะ' },
        { word: 'sometimes', meaning: 'บางครั้ง' },
        { word: 'never', meaning: 'ไม่เคย ไม่เลย' }
      ],
      questions: [
        {
          id: '17-08',
          rule: 'freq-place',
          text: 'He ___ at home.',
          thai: 'เขากินข้าวที่บ้านเสมอ',
          choices: ['always eats', 'eats always'],
          correct: 'always eats',
          why: 'เพราะ eats เป็นกริยาหลัก คำบอกความบ่อยจึงอยู่ข้างหน้า ถ้าใช้ is ให้อยู่ข้างหลัง เช่น He is always at home.',
          retry: {
            id: '17-08r',
            rule: 'freq-place',
            text: 'We ___ to the beach.',
            thai: 'พวกเราไม่เคยไปชายหาด',
            choices: ['go never', 'never go'],
            correct: 'never go',
            why: 'เพราะ go เป็นกริยาหลัก คำบอกความบ่อยจึงอยู่ข้างหน้า ถ้าใช้ are ให้อยู่ข้างหลัง เช่น We are never late.'
          }
        },
        {
          id: '17-09',
          rule: 'freq-never',
          text: 'I ___ take this medicine.',
          thai: 'ฉันไม่เคยกินยานี้',
          choices: ["don't never", 'never'],
          correct: 'never',
          why: `เพราะ never มีคำว่า "ไม่" อยู่แล้ว จึงไม่ใส่ don't อีก ถ้าใช้ don't ไม่ต้องมี never เช่น I don't take this medicine.`,
          retry: {
            id: '17-09r',
            rule: 'freq-never',
            text: 'She ___ late for work.',
            thai: 'เธอไม่เคยไปทำงานสาย',
            choices: ['is never', "isn't never"],
            correct: 'is never',
            why: `เพราะ never มีคำว่า "ไม่" อยู่แล้ว จึงใช้ is ไม่ใช่ isn't ถ้าใช้ isn't ไม่ต้องมี never เช่น She isn't late.`
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องสุขภาพของ Nid',
          text: 'Nid ทำงานที่บ้านและเหนื่อยมาก อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'more', meaning: 'มากขึ้น เช่น sleep more (นอนให้มากขึ้น)' },
        { word: 'a week', meaning: 'ต่อสัปดาห์ เช่น 3 days a week (สัปดาห์ละ 3 วัน)' }
      ],
      passage: `Nid works online at home. Last year she was always tired, and her headaches were bad. She worked hard, but she never exercised.
In January she went to the hospital. The doctor talked clearly. "You are not sick, but you must sleep more."
Now Nid sleeps well, eats healthy food, and exercises 3 days a week. She is healthier than last year.`,
      passageThai: `Nid ทำงานออนไลน์ที่บ้าน ปีที่แล้วเธอเหนื่อยอยู่เสมอ และปวดหัวมาก เธอทำงานหนัก แต่ไม่เคยออกกำลังกายเลย
เดือนมกราคมเธอไปโรงพยาบาล หมอพูดอย่างชัดเจนว่า "คุณไม่ได้ป่วย แต่คุณต้องนอนให้มากขึ้น"
ตอนนี้ Nid นอนหลับดี กินอาหารที่ดีต่อสุขภาพ และออกกำลังกายสัปดาห์ละ 3 วัน เธอแข็งแรงกว่าปีที่แล้ว`,
      questions: [
        {
          id: '17-10',
          rule: 'read-detail',
          text: 'หมอบอกให้ Nid ทำอะไร',
          choices: ['กินยา', 'นอนให้มากขึ้น'],
          correct: 'นอนให้มากขึ้น',
          why: 'เพราะหมอบอกว่า you must sleep more. ในเรื่องไม่ได้พูดถึงยา และหมอบอกว่า You are not sick',
          retry: {
            id: '17-10r',
            rule: 'read-detail',
            text: 'ปีที่แล้ว Nid เป็นอย่างไร',
            choices: ['เหนื่อยอยู่เสมอ', 'ออกกำลังกายบ่อย'],
            correct: 'เหนื่อยอยู่เสมอ',
            why: 'เพราะในเรื่องบอกว่า Last year she was always tired ส่วนการออกกำลังกาย เรื่องบอกว่า she never exercised'
          }
        },
        {
          id: '17-11',
          rule: 'read-detail',
          text: 'ตอนนี้ Nid ออกกำลังกายบ่อยแค่ไหน',
          choices: ['ทุกวัน', 'สัปดาห์ละ 3 วัน'],
          correct: 'สัปดาห์ละ 3 วัน',
          why: 'เพราะในเรื่องบอกว่า exercises 3 days a week ถ้าทำทุกวันจะเป็น exercises every day',
          retry: {
            id: '17-11r',
            rule: 'read-detail',
            text: 'เทียบกับปีที่แล้ว ตอนนี้ Nid เป็นอย่างไร',
            choices: ['แข็งแรงกว่า', 'เหนื่อยกว่า'],
            correct: 'แข็งแรงกว่า',
            why: 'เพราะในเรื่องบอกว่า She is healthier than last year. ส่วนที่เหนื่อยเสมอคือปีที่แล้ว'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ฟังคำบอกความบ่อยก่อนกริยา และคำบอกวิธีทำท้ายประโยค',
          points: []
        }
      ],
      questions: [
        {
          id: '17-12',
          rule: 'listen-freq',
          text: 'ฉันออกกำลังกายตอนกลางคืนบ่อยแค่ไหน',
          say: 'I sometimes exercise at night.',
          thai: 'บางครั้งฉันออกกำลังกายตอนกลางคืน',
          choices: ['เสมอ', 'บางครั้ง'],
          correct: 'บางครั้ง',
          why: 'เพราะประโยคคือ I sometimes exercise at night. ได้ยิน sometimes คือบางครั้ง ถ้าทำเสมอจะเป็น I always exercise at night.',
          retry: {
            id: '17-12r',
            rule: 'listen-freq',
            text: 'แม่กินยาบ่อยแค่ไหน',
            say: 'My mother never takes medicine.',
            thai: 'แม่ของฉันไม่เคยกินยาเลย',
            choices: ['ไม่เคย', 'เสมอ'],
            correct: 'ไม่เคย',
            why: 'เพราะประโยคคือ My mother never takes medicine. ได้ยิน never คือไม่เคย ถ้ากินเสมอจะเป็น My mother always takes medicine.'
          }
        },
        {
          id: '17-13',
          rule: 'listen-how',
          text: 'หมอขับรถอย่างไร',
          say: 'The doctor drives carefully.',
          thai: 'หมอขับรถอย่างระมัดระวัง',
          choices: ['เร็ว', 'ระมัดระวัง'],
          correct: 'ระมัดระวัง',
          why: 'เพราะประโยคคือ The doctor drives carefully. ได้ยิน carefully คืออย่างระมัดระวัง ถ้าขับเร็วจะเป็น The doctor drives fast.',
          retry: {
            id: '17-13r',
            rule: 'listen-how',
            text: 'นักข่าวพูดอย่างไร',
            say: 'The reporter talks fast.',
            thai: 'นักข่าวพูดเร็ว',
            choices: ['เร็ว', 'ชัดเจน'],
            correct: 'เร็ว',
            why: 'เพราะประโยคคือ The reporter talks fast. ได้ยิน fast คือเร็ว ถ้าพูดชัดเจนจะเป็น The reporter talks clearly.'
          }
        }
      ]
    },

    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        {
          heading: 'แบบทดสอบท้ายบท',
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 16, 15 และ 14',
          points: []
        }
      ],
      questions: [
        {
          id: '17-t01',
          rule: 'adj-first',
          text: 'The doctor works at a ___.',
          thai: 'หมอทำงานที่โรงพยาบาลใหญ่',
          choices: ['hospital big', 'big hospital', 'hospital is big'],
          correct: 'big hospital',
          why: 'เพราะคำบอกลักษณะอยู่หน้าสิ่งของ กลับกับภาษาไทย ถ้าไว้ข้างหลังต้องขึ้นประโยคใหม่และมี is เช่น The hospital is big.'
        },
        {
          id: '17-t02',
          rule: 'adj-no-s',
          text: 'These are ___ masks.',
          thai: 'เหล่านี้คือหน้ากากที่สะอาด',
          choices: ['cleans', 'clean', 'cleanly'],
          correct: 'clean',
          why: 'เพราะ clean เป็นคำบอกลักษณะของ masks จึงไม่เติม s และไม่เติม ly คำที่เติม s คือ masks'
        },
        {
          id: '17-t03',
          rule: 'adv-ly',
          text: 'She read the warning ___.',
          thai: 'เธออ่านคำเตือนอย่างระมัดระวัง',
          choices: ['careful', 'carefully', 'more careful'],
          correct: 'carefully',
          why: 'เพราะ read เป็นกริยาหลัก และเราบอกว่าอ่านอย่างไร จึงใช้ ly ถ้าอยู่หลัง is ใช้ careful เช่น She is careful.'
        },
        {
          id: '17-t04',
          rule: 'adj-after-be',
          text: 'The children are ___.',
          thai: 'เด็ก ๆ แข็งแรง',
          choices: ['healthily', 'healthys', 'healthy'],
          correct: 'healthy',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง are จึงใช้ healthy และไม่เติม s ถ้ามีกริยาหลักใช้ ly เช่น The children eat healthily.'
        },
        {
          id: '17-t05',
          rule: 'adv-special',
          text: 'She writes English ___.',
          thai: 'เธอเขียนภาษาอังกฤษได้ดี',
          choices: ['good', 'well', 'goodly'],
          correct: 'well',
          why: 'เพราะบอกว่าเขียนได้ดีแค่ไหน good จึงเปลี่ยนเป็น well ถ้าบอกว่าเรื่องเป็นอย่างไรใช้ good เช่น Her story is good.'
        },
        {
          id: '17-t06',
          rule: 'freq-place',
          text: 'ประโยคไหนถูก',
          thai: 'ฉันดื่มน้ำตอนกลางคืนเสมอ',
          choices: ['I drink always water at night.', 'I am always drink water at night.', 'I always drink water at night.'],
          correct: 'I always drink water at night.',
          why: 'เพราะ drink เป็นกริยาหลัก always จึงอยู่ข้างหน้า และไม่ต้องมี am ถ้าไม่มีกริยาหลักจึงใช้ am เช่น I am always tired at night.'
        },
        {
          id: '17-t07',
          rule: 'freq-never',
          text: 'He ___ exercises.',
          thai: 'เขาไม่เคยออกกำลังกาย',
          choices: ['never', "doesn't never", "isn't never"],
          correct: 'never',
          why: `เพราะ never มีคำว่า "ไม่" อยู่แล้ว จึงไม่ใส่ doesn't หรือ isn't อีก ถ้าใช้ doesn't ไม่ต้องมี never เช่น He doesn't exercise.`
        },
        {
          id: '17-t08',
          rule: 'er-than',
          text: 'This medicine is ___ than that medicine.',
          thai: 'ยานี้ถูกกว่ายานั้น',
          choices: ['more cheaper', 'cheaper', 'cheapest'],
          correct: 'cheaper',
          why: 'เพราะเทียบ 2 อย่างและมี than จึงใช้ cheaper และไม่ใส่ more อีก ถ้าถูกที่สุดใช้ the cheapest เช่น This is the cheapest medicine.'
        },
        {
          id: '17-t09',
          rule: 'will-base',
          text: 'The doctor will ___ you tomorrow.',
          thai: 'พรุ่งนี้หมอจะโทรหาคุณ',
          choices: ['calls', 'calling', 'call'],
          correct: 'call',
          why: 'เพราะหลัง will กริยาหลักเป็นรูปเดิม ถ้าไม่มี will จึงเติม s เช่น The doctor calls me every week.'
        },
        {
          id: '17-t10',
          rule: 'did-base',
          text: 'Did you ___ well last night?',
          thai: 'เมื่อคืนคุณหลับดีไหม',
          choices: ['sleep', 'sleeps', 'sleeping'],
          correct: 'sleep',
          why: 'เพราะ Did บอกอดีตไปแล้ว กริยาหลักจึงเป็นรูปเดิม ถ้าถามเรื่องประจำใช้ Do เช่น Do you sleep well every night?'
        }
      ]
    }
  ]
};
