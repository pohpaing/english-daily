// เนื้อหาบทที่ 13 การเดินทางทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[13] = {
  title: 'อดีตเปลี่ยนรูป',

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
        { word: 'beach', meaning: 'ชายหาด' },
        { word: 'mountain', meaning: 'ภูเขา' },
        { word: 'island', meaning: 'เกาะ (อ่านว่า ไอเลินด์ ไม่ออกเสียง s)' },
        { word: 'tourist', meaning: 'นักท่องเที่ยว' },
        { word: 'food', meaning: 'อาหาร' },
        { word: 'map', meaning: 'แผนที่' },
        { word: 'passport', meaning: 'หนังสือเดินทาง' },
        { word: 'take', meaning: 'ขึ้นรถ ถ่ายรูป หรือหยิบ' },
        { word: 'come', meaning: 'มา' },
        { word: 'home', meaning: 'บ้าน กลับบ้าน' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'กริยาที่ไม่เติม ed (ชุดที่ 1)',
          text: 'กริยาบางคำเปลี่ยนรูปไปเลย ต้องจำเป็นคู่ กดที่คำเพื่อฟังทั้งคู่ คำหลังคือรูปที่ใช้เล่าเรื่องที่ทำไปแล้ว',
          points: [
            'go เป็น *went* ไม่ใช่ goed',
            'จำทีละ 5 คู่ก็พอ คำเหล่านี้ใช้บ่อยมาก',
            'ไปที่ไหนใส่ to เช่น We went *to* the beach. แต่ home มีความหมายว่า "กลับบ้าน" อยู่แล้ว จึงไม่ใส่ to เช่น We *went home*.'
          ],
          verbs: true // แสดงลิงก์ไปหน้ากริยา 3 ช่อง
        }
      ],
      vocab: [
        { word: 'go, went', meaning: 'ไป' },
        { word: 'come, came', meaning: 'มา' },
        { word: 'see, saw', meaning: 'เห็น' },
        { word: 'eat, ate', meaning: 'กิน' },
        { word: 'buy, bought', meaning: 'ซื้อ' }
      ],
      questions: [
        {
          id: '13-01',
          rule: 'past-irregular',
          text: 'We ___ to the beach yesterday.',
          thai: 'เมื่อวานพวกเราไปชายหาด',
          choices: ['goed', 'went'],
          correct: 'went',
          why: 'เพราะ go เป็นคำพิเศษ เปลี่ยนเป็น went ไม่เติม ed ต่างจาก play ที่เป็น played',
          retry: {
            id: '13-01r',
            rule: 'past-irregular',
            text: 'I ___ many tourists yesterday.',
            thai: 'เมื่อวานฉันเห็นนักท่องเที่ยวมากมาย',
            choices: ['saw', 'seed'],
            correct: 'saw',
            why: 'เพราะ see เป็นคำพิเศษ เปลี่ยนเป็น saw ไม่เติม ed ต่างจาก watch ที่เป็น watched'
          }
        },
        {
          id: '13-02',
          rule: 'past-irregular',
          text: 'They ___ rice at the hotel last night.',
          thai: 'เมื่อคืนพวกเขากินข้าวที่โรงแรม',
          choices: ['ate', 'eated'],
          correct: 'ate',
          why: 'เพราะ eat เป็นคำพิเศษ เปลี่ยนเป็น ate ไม่เติม ed ต่างจาก work ที่เป็น worked',
          retry: {
            id: '13-02r',
            rule: 'past-irregular',
            text: 'My father ___ the tickets yesterday.',
            thai: 'เมื่อวานพ่อของฉันซื้อตั๋ว',
            choices: ['buyed', 'bought'],
            correct: 'bought',
            why: 'เพราะ buy เป็นคำพิเศษ เปลี่ยนเป็น bought ไม่เติม ed ต่างจาก play ที่เป็น played'
          }
        },
        {
          id: '13-03',
          rule: 'past-irregular',
          text: 'The tourists ___ to Thailand last week.',
          thai: 'สัปดาห์ที่แล้วนักท่องเที่ยวมาประเทศไทย',
          choices: ['comed', 'came'],
          correct: 'came',
          why: 'เพราะ come เป็นคำพิเศษ เปลี่ยนเป็น came ไม่เติม ed ต่างจาก arrive ที่เป็น arrived',
          retry: {
            id: '13-03r',
            rule: 'past-irregular',
            text: 'She ___ to the station last night.',
            thai: 'เมื่อคืนเธอไปที่สถานี',
            choices: ['went', 'goed'],
            correct: 'went',
            why: 'เพราะ go เป็นคำพิเศษ เปลี่ยนเป็น went ไม่เติม ed ต่างจาก call ที่เป็น called'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'กริยาที่ไม่เติม ed (ชุดที่ 2)',
          text: 'อีก 5 คู่ คำสุดท้ายเขียนเหมือนเดิม แต่อ่านต่างกัน',
          points: [
            'take มีหลายความหมาย ดูคำข้างหลัง: *take the bus* (ขึ้นรถเมล์), *take a photo* (ถ่ายรูป), *take a map* (หยิบแผนที่)',
            'read ตอนนี้ อ่านว่า "รีด" ส่วน read ที่ทำไปแล้ว อ่านว่า "เร้ด"'
          ],
          verbs: true // แสดงลิงก์ไปหน้ากริยา 3 ช่อง
        }
      ],
      vocab: [
        { word: 'take, took', meaning: 'ขึ้นรถ ถ่ายรูป หรือหยิบ' },
        { word: 'leave, left', meaning: 'ออกจาก' },
        { word: 'send, sent', meaning: 'ส่ง' },
        { word: 'write, wrote', meaning: 'เขียน' },
        { word: 'read', meaning: 'อ่าน (อดีตเขียนเหมือนเดิม)' }
      ],
      questions: [
        {
          id: '13-04',
          rule: 'past-irregular',
          text: 'I ___ a photo of the mountain last week.',
          thai: 'สัปดาห์ที่แล้วฉันถ่ายรูปภูเขา',
          choices: ['taked', 'took'],
          correct: 'took',
          why: 'เพราะ take เป็นคำพิเศษ เปลี่ยนเป็น took ไม่เติม d ต่างจาก change ที่เป็น changed',
          retry: {
            id: '13-04r',
            rule: 'past-irregular',
            text: "They ___ the hotel at 8 o'clock yesterday.",
            thai: 'เมื่อวานพวกเขาออกจากโรงแรม 8 นาฬิกา',
            choices: ['left', 'leaved'],
            correct: 'left',
            why: 'เพราะ leave เป็นคำพิเศษ เปลี่ยนเป็น left ไม่เติม d ต่างจาก share ที่เป็น shared'
          }
        },
        {
          id: '13-05',
          rule: 'past-irregular',
          text: 'She ___ a message to the hotel last night.',
          thai: 'เมื่อคืนเธอส่งข้อความถึงโรงแรม',
          choices: ['sent', 'sended'],
          correct: 'sent',
          why: 'เพราะ send เป็นคำพิเศษ เปลี่ยนเป็น sent ไม่เติม ed ต่างจาก open ที่เป็น opened',
          retry: {
            id: '13-05r',
            rule: 'past-irregular',
            text: 'He ___ an email yesterday.',
            thai: 'เมื่อวานเขาเขียนอีเมล',
            choices: ['writed', 'wrote'],
            correct: 'wrote',
            why: 'เพราะ write เป็นคำพิเศษ เปลี่ยนเป็น wrote ไม่เติม d ต่างจาก use ที่เป็น used'
          }
        },
        {
          id: '13-06',
          rule: 'past-read',
          text: 'I ___ the news yesterday.',
          thai: 'เมื่อวานฉันอ่านข่าว',
          choices: ['readed', 'read'],
          correct: 'read',
          why: 'เพราะ read ที่ทำไปแล้วเขียนเหมือนเดิม แต่อ่านว่า "เร้ด" ไม่มีคำว่า readed ต่างจาก open ที่เป็น opened',
          retry: {
            id: '13-06r',
            rule: 'past-read',
            text: 'She read the map yesterday. คำว่า read อ่านว่าอะไร',
            thai: 'เมื่อวานเธออ่านแผนที่',
            choices: ['รีด', 'เร้ด'],
            correct: 'เร้ด',
            why: 'เพราะ yesterday คือทำไปแล้ว จึงอ่านว่า "เร้ด" ถ้าอ่านเป็นประจำ เช่น I read the map every day. อ่านว่า "รีด"'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ใช้เมื่อไร และใช้กับใคร',
          text: 'รูปอดีตใช้เหมือนกันทุกประธาน และไม่เติม s เหมือนกริยาที่เติม ed',
          points: [
            'I *saw* the map. / He *saw* the map. ใช้รูปเดียวกัน',
            'ทำเป็นประจำ: He *sees* tourists every day. ทำไปแล้ว: He *saw* tourists yesterday.'
          ],
          form: [
            'ทำไปแล้ว: ประธาน + V2 (ใช้เหมือนกันทุกประธาน)'
          ]
        }
      ],
      questions: [
        {
          id: '13-07',
          rule: 'past-same',
          text: 'He ___ to the island last week.',
          thai: 'สัปดาห์ที่แล้วเขาไปเกาะ',
          choices: ['went', 'wents'],
          correct: 'went',
          why: 'เพราะรูปอดีตไม่เติม s ทุกประธานใช้เหมือนกัน ถ้าไปเป็นประจำจึงเติม es เช่น He goes to the island every day.',
          retry: {
            id: '13-07r',
            rule: 'past-same',
            text: 'My sister ___ a map yesterday.',
            thai: 'เมื่อวานพี่สาวหรือน้องสาวของฉันซื้อแผนที่',
            choices: ['boughts', 'bought'],
            correct: 'bought',
            why: 'เพราะรูปอดีตไม่เติม s ทุกประธานใช้เหมือนกัน ถ้าซื้อเป็นประจำจึงเติม s เช่น My sister buys food every day.'
          }
        },
        {
          id: '13-08',
          rule: 'which-time',
          text: 'ทุกวันนี้ยังทำอยู่: I ___ to the park every day.',
          thai: 'ฉันไปสวนทุกวัน',
          choices: ['go', 'went'],
          correct: 'go',
          why: 'เพราะทุกวันนี้ยังทำอยู่เป็นประจำ จึงใช้รูปเดิม ถ้าทำไปแล้วจบใช้ went เช่น I went to the park yesterday.',
          retry: {
            id: '13-08r',
            rule: 'which-time',
            text: 'She ___ at the beach last night.',
            thai: 'เมื่อคืนเธอกินข้าวที่ชายหาด',
            choices: ['eats', 'ate'],
            correct: 'ate',
            why: 'เพราะ last night คือทำไปแล้ว จึงใช้ ate ถ้ากินเป็นประจำจึงเติม s เช่น She eats at the beach every day.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'เล่าตามลำดับ',
          text: 'ใช้คำเหล่านี้บอกว่าอะไรเกิดก่อน อะไรเกิดทีหลัง',
          points: [
            '*First* (อย่างแรก), *Then* (แล้วก็), *After that* (หลังจากนั้น)',
            '*First*, I called the hotel. *Then* I bought a ticket. *After that*, I went home.'
          ]
        }
      ],
      questions: [
        {
          id: '13-09',
          rule: 'first-then',
          text: 'First, we ate. Then we went to the beach. พวกเราทำอะไรก่อน',
          thai: 'อย่างแรกพวกเรากินข้าว แล้วก็ไปชายหาด',
          choices: ['กินข้าว', 'ไปชายหาด'],
          correct: 'กินข้าว',
          why: 'เพราะ First คืออย่างแรก: First, we ate. ส่วน Then คือสิ่งที่ทำทีหลัง: Then we went to the beach.',
          retry: {
            id: '13-09r',
            rule: 'first-then',
            text: 'First, she bought a ticket. Then she took the train. เธอทำอะไรทีหลัง',
            thai: 'อย่างแรกเธอซื้อตั๋ว แล้วก็ขึ้นรถไฟ',
            choices: ['ซื้อตั๋ว', 'ขึ้นรถไฟ'],
            correct: 'ขึ้นรถไฟ',
            why: 'เพราะ Then คือสิ่งที่ทำทีหลัง: Then she took the train. ส่วน First คืออย่างแรก: First, she bought a ticket.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องเที่ยว',
          text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `Last week my mother and I went to an island. First, we took the train. Then we took a bus. We saw many tourists at the beach. I took photos, and my mother bought oranges at the market. We ate at the hotel. The food was cheap, but the hotel was expensive. We left the island on Saturday and came home on Sunday.`,
      passageThai: `สัปดาห์ที่แล้วแม่กับฉันไปเกาะ อย่างแรกพวกเราขึ้นรถไฟ แล้วก็ขึ้นรถเมล์ พวกเราเห็นนักท่องเที่ยวมากมายที่ชายหาด ฉันถ่ายรูป ส่วนแม่ซื้อส้มที่ตลาด พวกเรากินข้าวที่โรงแรม อาหารราคาถูก แต่โรงแรมราคาแพง พวกเราออกจากเกาะวันเสาร์ และกลับถึงบ้านวันอาทิตย์`,
      questions: [
        {
          id: '13-10',
          rule: 'read-detail',
          text: 'แม่กับฉันขึ้นอะไรก่อน',
          choices: ['รถเมล์', 'รถไฟ'],
          correct: 'รถไฟ',
          why: 'เพราะในเรื่องบอกว่า First, we took the train. ส่วนรถเมล์ขึ้นทีหลัง: Then we took a bus.',
          retry: {
            id: '13-10r',
            rule: 'read-detail',
            text: 'ใครถ่ายรูป',
            choices: ['ฉัน', 'แม่'],
            correct: 'ฉัน',
            why: 'เพราะในเรื่องบอกว่า I took photos ส่วนแม่ซื้อส้ม: my mother bought oranges'
          }
        },
        {
          id: '13-11',
          rule: 'read-detail',
          text: 'อะไรราคาแพง',
          choices: ['อาหาร', 'โรงแรม'],
          correct: 'โรงแรม',
          why: 'เพราะในเรื่องบอกว่า the hotel was expensive ส่วนอาหารราคาถูก: The food was cheap',
          retry: {
            id: '13-11r',
            rule: 'read-detail',
            text: 'พวกเรากลับถึงบ้านวันไหน',
            choices: ['วันเสาร์', 'วันอาทิตย์'],
            correct: 'วันอาทิตย์',
            why: 'เพราะในเรื่องบอกว่า came home on Sunday ส่วนวันเสาร์คือวันที่ออกจากเกาะ'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังกริยาและคำบอกเวลา',
          points: []
        }
      ],
      questions: [
        {
          id: '13-12',
          rule: 'listen-place',
          text: 'เขาไปที่ไหน',
          say: 'He went to the mountain last week.',
          thai: 'สัปดาห์ที่แล้วเขาไปภูเขา',
          choices: ['ชายหาด', 'ภูเขา'],
          correct: 'ภูเขา',
          why: 'เพราะประโยคคือ He went to the mountain last week. ถ้าไปชายหาดจะเป็น He went to the beach last week.',
          retry: {
            id: '13-12r',
            rule: 'listen-place',
            text: 'พวกเขากินข้าวที่ไหน',
            say: 'They ate at the airport.',
            thai: 'พวกเขากินข้าวที่สนามบิน',
            choices: ['ที่สนามบิน', 'ที่ตลาด'],
            correct: 'ที่สนามบิน',
            why: 'เพราะประโยคคือ They ate at the airport. ถ้ากินที่ตลาดจะเป็น They ate at the market.'
          }
        },
        {
          id: '13-13',
          rule: 'listen-past',
          text: 'เรื่องนี้เป็นแบบไหน',
          say: 'They go to the market every day.',
          thai: 'พวกเขาไปตลาดทุกวัน',
          choices: ['ทำไปแล้ว', 'ทำทุกวัน'],
          correct: 'ทำทุกวัน',
          why: 'เพราะประโยคคือ They go to the market every day. ได้ยิน go และ every day ถ้าทำไปแล้วจะเป็น They went to the market yesterday.',
          retry: {
            id: '13-13r',
            rule: 'listen-past',
            text: 'เรื่องนี้เป็นแบบไหน',
            say: 'She came here yesterday.',
            thai: 'เมื่อวานเธอมาที่นี่',
            choices: ['ทำไปแล้ว', 'ทำทุกวัน'],
            correct: 'ทำไปแล้ว',
            why: 'เพราะประโยคคือ She came here yesterday. ได้ยิน came และ yesterday ถ้าทำทุกวันจะเป็น She comes here every day.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 12, 11 และ 10',
          points: []
        }
      ],
      questions: [
        {
          id: '13-t01',
          rule: 'past-irregular',
          text: 'My brother ___ to Japan last week.',
          thai: 'สัปดาห์ที่แล้วพี่ชายหรือน้องชายของฉันไปญี่ปุ่น',
          choices: ['goes', 'goed', 'went'],
          correct: 'went',
          why: 'เพราะ last week คือทำไปแล้ว และ go เปลี่ยนเป็น went ถ้าไปเป็นประจำใช้ goes เช่น My brother goes to work every day.'
        },
        {
          id: '13-t02',
          rule: 'past-irregular',
          text: 'We ___ a storm last night.',
          thai: 'เมื่อคืนพวกเราเห็นพายุ',
          choices: ['see', 'saw', 'seed'],
          correct: 'saw',
          why: 'เพราะ last night คือทำไปแล้ว และ see เปลี่ยนเป็น saw ถ้าเห็นเป็นประจำใช้ see เช่น We see tourists every day.'
        },
        {
          id: '13-t03',
          rule: 'past-irregular',
          text: 'I ___ the train yesterday.',
          thai: 'เมื่อวานฉันขึ้นรถไฟ',
          choices: ['take', 'took', 'taked'],
          correct: 'took',
          why: 'เพราะ yesterday คือทำไปแล้ว และ take เปลี่ยนเป็น took ถ้าขึ้นเป็นประจำใช้ take เช่น I take the train every day.'
        },
        {
          id: '13-t04',
          rule: 'past-irregular',
          text: 'The tourists ___ the island yesterday.',
          thai: 'เมื่อวานนักท่องเที่ยวออกจากเกาะ',
          choices: ['leave', 'leaved', 'left'],
          correct: 'left',
          why: 'เพราะ yesterday คือทำไปแล้ว และ leave เปลี่ยนเป็น left ถ้าเป็นประจำใช้ leave เช่น The tourists leave the island every Sunday.'
        },
        {
          id: '13-t05',
          rule: 'past-same',
          text: 'ประโยคไหนถูก',
          thai: 'เธอซื้อแผนที่',
          choices: ['She bought a map.', 'She boughts a map.', 'She buyed a map.'],
          correct: 'She bought a map.',
          why: 'เพราะ buy เปลี่ยนเป็น bought และรูปอดีตไม่เติม s ทุกประธานใช้เหมือนกัน เช่น They bought a map.'
        },
        {
          id: '13-t06',
          rule: 'which-time',
          text: 'ทุกวันนี้ยังทำอยู่: She ___ emails every day.',
          thai: 'เธอส่งอีเมลทุกวัน',
          choices: ['sends', 'sent', 'is send'],
          correct: 'sends',
          why: 'เพราะทุกวันนี้ยังทำอยู่เป็นประจำ จึงเติม s ถ้าทำไปแล้วจบใช้ sent เช่น She sent an email yesterday.'
        },
        {
          id: '13-t07',
          rule: 'first-then',
          text: 'First, I went to the market. Then I ate. After that, I called my mother. ฉันทำอะไรหลังสุด',
          thai: 'อย่างแรกฉันไปตลาด แล้วก็กินข้าว หลังจากนั้นโทรหาแม่',
          choices: ['ไปตลาด', 'กินข้าว', 'โทรหาแม่'],
          correct: 'โทรหาแม่',
          why: 'เพราะ After that อยู่ท้ายสุด คือสิ่งที่ทำหลังจากกินข้าว ส่วน First คืออย่างแรก: First, I went to the market.'
        },
        {
          id: '13-t08',
          rule: 'past-ed',
          text: 'The trip ___ yesterday.',
          thai: 'ทริปจบเมื่อวาน',
          choices: ['finish', 'finishes', 'finished'],
          correct: 'finished',
          why: 'เพราะ yesterday คือผ่านไปแล้ว และ finish เป็นกริยาทั่วไป จึงเติม ed ต่างจาก go ที่เปลี่ยนเป็น went'
        },
        {
          id: '13-t09',
          rule: 'was-ask',
          text: '___ the beach clean yesterday?',
          thai: 'เมื่อวานชายหาดสะอาดไหม',
          choices: ['Is', 'Was', 'Were'],
          correct: 'Was',
          why: 'เพราะ the beach คือแห่งเดียว และ yesterday คือผ่านไปแล้ว จึงถามด้วย Was ถ้าถามถึงวันนี้ใช้ Is เช่น Is the beach clean today?'
        },
        {
          id: '13-t10',
          rule: 'ing-be',
          text: 'They ___ waiting for the train now.',
          thai: 'ตอนนี้พวกเขากำลังรอรถไฟ',
          choices: ['is', 'are', 'do'],
          correct: 'are',
          why: 'เพราะ They คือหลายคน และ waiting เติม ing จึงใช้ are ถ้าเป็นคนเดียวใช้ is เช่น He is waiting for the train now.'
        }
      ]
    }
  ]
};
