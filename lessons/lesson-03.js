// เนื้อหาบทที่ 3 ประโยคทั้งหมดแต่งขึ้น
lessonData[3] = {
  title: 'my / your, this / that',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        { heading: 'คำศัพท์ 10 คำ', text: 'กดที่คำเพื่อฟังเสียง', points: [] }
      ],
      vocab: [
        { word: 'app', meaning: 'แอป' },
        { word: 'account', meaning: 'บัญชีผู้ใช้' },
        { word: 'password', meaning: 'รหัสผ่าน' },
        { word: 'link', meaning: 'ลิงก์' },
        { word: 'screen', meaning: 'หน้าจอ' },
        { word: 'battery', meaning: 'แบตเตอรี่' },
        { word: 'photo', meaning: 'รูปถ่าย' },
        { word: 'new', meaning: 'ใหม่' },
        { word: 'old', meaning: 'เก่า' },
        { word: 'low', meaning: 'ต่ำ เหลือน้อย' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ของฉัน ของคุณ',
          text: 'ภาษาไทยพูด "โทรศัพท์ของฉัน" แต่ภาษาอังกฤษเอาเจ้าของไว้หน้า: *my* phone',
          points: [
            'I เปลี่ยนเป็น *my* (ของฉัน)',
            'you เปลี่ยนเป็น *your* (ของคุณ)',
            'he เปลี่ยนเป็น *his* (ของเขา ผู้ชาย)',
            'she เปลี่ยนเป็น *her* (ของเธอ ผู้หญิง)'
          ]
        }
      ],
      questions: [
        {
          id: '3-01',
          rule: 'owner-word',
          text: 'โทรศัพท์ของฉันใหม่: ___ phone is new.',
          choices: ['I', 'My'],
          correct: 'My',
          why: 'เพราะ "ของฉัน" ใช้ my วางหน้าสิ่งของ ส่วน I ใช้เป็นประธาน เช่น I am new here.',
          retry: {
            id: '3-01r',
            rule: 'owner-word',
            text: 'แบตเตอรี่ของคุณเหลือน้อย: ___ battery is low.',
            choices: ['Your', 'You'],
            correct: 'Your',
            why: 'เพราะ "ของคุณ" ใช้ your วางหน้าสิ่งของ ส่วน You ใช้เป็นประธาน เช่น You are busy.'
          }
        },
        {
          id: '3-02',
          rule: 'owner-word',
          text: 'หน้าจอของเขา (ผู้ชาย) เก่า: ___ screen is old.',
          choices: ['His', 'Her'],
          correct: 'His',
          why: 'เพราะเจ้าของเป็นผู้ชาย ใช้ his ส่วนผู้หญิงใช้ her เช่น Her screen is old.',
          retry: {
            id: '3-02r',
            rule: 'owner-word',
            text: 'โทรศัพท์ของเธอ (ผู้หญิง) ใหม่: ___ phone is new.',
            choices: ['His', 'Her'],
            correct: 'Her',
            why: 'เพราะเจ้าของเป็นผู้หญิง ใช้ her ส่วนผู้ชายใช้ his เช่น His phone is new.'
          }
        },
        {
          id: '3-03',
          rule: 'owner-first',
          text: '"โทรศัพท์ของฉัน" พูดว่าอย่างไร',
          choices: ['phone my', 'my phone'],
          correct: 'my phone',
          why: 'เพราะภาษาอังกฤษเอาเจ้าของไว้หน้าสิ่งของ กลับกับภาษาไทย เช่น your phone คือโทรศัพท์ของคุณ',
          retry: {
            id: '3-03r',
            rule: 'owner-first',
            text: '"รหัสผ่านของคุณ" พูดว่าอย่างไร',
            choices: ['your password', 'password your'],
            correct: 'your password',
            why: 'เพราะเจ้าของต้องอยู่หน้าสิ่งของ กลับกับภาษาไทย เช่น my password คือรหัสผ่านของฉัน'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ของเรา ของพวกเขา',
          text: 'ยังมีอีก 2 คำ',
          points: [
            'we เปลี่ยนเป็น *our* (ของเรา)',
            'they เปลี่ยนเป็น *their* (ของพวกเขา)'
          ]
        },
        {
          heading: 'เลือก is หรือ are',
          text: 'ให้ดูที่สิ่งของ ไม่ใช่ดูที่เจ้าของ',
          points: [
            'Their app *is* new. เจ้าของหลายคน แต่แอปมีอันเดียว',
            'My photos *are* new. เจ้าของคนเดียว แต่มีหลายรูป'
          ]
        }
      ],
      questions: [
        {
          id: '3-04',
          rule: 'owner-word',
          text: 'รูปของเราอยู่ในโทรศัพท์ฉัน: ___ photos are on my phone.',
          choices: ['Our', 'Their'],
          correct: 'Our',
          why: 'เพราะ "ของเรา" ใช้ our ส่วน "ของพวกเขา" ใช้ their เช่น Their photos are on my phone.',
          retry: {
            id: '3-04r',
            rule: 'owner-word',
            text: 'แอปของพวกเขาเก่า: ___ app is old.',
            choices: ['Our', 'Their'],
            correct: 'Their',
            why: 'เพราะ "ของพวกเขา" ใช้ their ส่วน "ของเรา" ใช้ our เช่น Our app is old.'
          }
        },
        {
          id: '3-05',
          rule: 'owner-be',
          text: 'Their account ___ safe.',
          thai: 'บัญชีของพวกเขาปลอดภัย',
          choices: ['are', 'is'],
          correct: 'is',
          why: 'เพราะ account มีบัญชีเดียว จึงใช้ is แม้เจ้าของมีหลายคน ถ้ามีหลายบัญชีใช้ are เช่น Their accounts are safe.',
          retry: {
            id: '3-05r',
            rule: 'owner-be',
            text: 'Their phones ___ old.',
            thai: 'โทรศัพท์ (หลายเครื่อง) ของพวกเขาเก่า',
            choices: ['is', 'are'],
            correct: 'are',
            why: 'เพราะ phones คือหลายเครื่อง จึงใช้ are ถ้ามีเครื่องเดียวใช้ is เช่น Their phone is old.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'นี่ กับ นั่น',
          text: 'ใช้กับสิ่งเดียว ถ้ามีหลายสิ่งจะเรียนในบทที่ 4',
          // word คือคำใต้รูป alt คือคำบรรยายสำหรับคนที่มองไม่เห็นรูป
          pictures: [
            { file: 'pictures/this.svg', word: 'This', meaning: 'นี่ (ใกล้ตัว)', alt: 'คนถือโทรศัพท์อยู่ในมือ' },
            { file: 'pictures/that.svg', word: 'That', meaning: 'นั่น (ไกลตัว)', alt: 'คนชี้ไปที่โทรศัพท์บนโต๊ะที่อยู่ไกลออกไป' }
          ],
          points: [
            'ใกล้ตัว ใช้ *this* เช่น *This* is my phone.',
            'ไกลตัว ใช้ *that* เช่น *That* is your phone.',
            'วางหน้าสิ่งของได้ด้วย เช่น *This* app is new.'
          ]
        }
      ],
      questions: [
        {
          id: '3-06',
          rule: 'this-that',
          text: 'โทรศัพท์อยู่ในมือฉัน: ___ is my phone.',
          thai: 'นี่คือโทรศัพท์ของฉัน',
          choices: ['This', 'That'],
          correct: 'This',
          why: 'เพราะอยู่ใกล้ตัวใช้ this ถ้าอยู่ไกลใช้ that เช่น That is my phone.',
          retry: {
            id: '3-06r',
            rule: 'this-that',
            text: 'ลิงก์อยู่บนหน้าจอตรงหน้าเรา: ___ link is safe.',
            thai: 'ลิงก์นี้ปลอดภัย',
            choices: ['That', 'This'],
            correct: 'This',
            why: 'เพราะอยู่ใกล้ตัวใช้ this ถ้าอยู่ไกลใช้ that เช่น That link is safe.'
          }
        },
        {
          id: '3-07',
          rule: 'this-that',
          text: 'โทรศัพท์อยู่อีกฝั่งของห้อง: ___ is your phone.',
          thai: 'นั่นคือโทรศัพท์ของคุณ',
          choices: ['This', 'That'],
          correct: 'That',
          why: 'เพราะอยู่ไกลตัวใช้ that ถ้าอยู่ใกล้ใช้ this เช่น This is your phone.',
          retry: {
            id: '3-07r',
            rule: 'this-that',
            text: 'รูปอยู่บนผนังอีกฝั่ง: ___ photo is old.',
            thai: 'รูปนั้นเก่า',
            choices: ['That', 'This'],
            correct: 'That',
            why: 'เพราะอยู่ไกลตัวใช้ that ถ้าอยู่ใกล้ใช้ this เช่น This photo is old.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        { heading: 'อ่านเรื่องสั้น', text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ', points: [] }
      ],
      passage: 'My brother is at home. His phone is old and the battery is low. He sees a message: "Your account is not safe." He reads the message and calls his bank. His account is safe. That message is not safe.',
      passageThai: 'พี่ชายหรือน้องชายของฉันอยู่ที่บ้าน โทรศัพท์ของเขาเก่าและแบตเตอรี่เหลือน้อย เขาเห็นข้อความว่า "บัญชีของคุณไม่ปลอดภัย" เขาอ่านข้อความแล้วโทรหาธนาคารของเขา บัญชีของเขาปลอดภัย ข้อความนั้นต่างหากที่ไม่ปลอดภัย',
      questions: [
        {
          id: '3-08',
          rule: 'read-detail',
          text: 'โทรศัพท์ของพี่ชายหรือน้องชายเป็นอย่างไร',
          choices: ['ใหม่', 'เก่า'],
          correct: 'เก่า',
          why: 'เพราะในเรื่องบอกว่า His phone is old ถ้าใหม่จะเป็น His phone is new.',
          retry: {
            id: '3-08r',
            rule: 'read-detail',
            text: 'แบตเตอรี่เป็นอย่างไร',
            choices: ['เหลือน้อย', 'เหลือมาก'],
            correct: 'เหลือน้อย',
            why: 'เพราะในเรื่องบอกว่า the battery is low คำว่า low แปลว่าเหลือน้อย ถ้าไม่น้อยจะเป็น the battery is not low'
          }
        },
        {
          id: '3-09',
          rule: 'read-detail',
          text: 'จริง ๆ แล้วบัญชีของเขาเป็นอย่างไร',
          choices: ['ปลอดภัย', 'ไม่ปลอดภัย'],
          correct: 'ปลอดภัย',
          why: 'เพราะหลังโทรหาธนาคาร เรื่องบอกว่า His account is safe. ส่วน Your account is not safe. เป็นแค่คำในข้อความที่ส่งมา',
          retry: {
            id: '3-09r',
            rule: 'read-detail',
            text: 'ข้อความที่ได้รับเป็นอย่างไร',
            choices: ['ปลอดภัย', 'ไม่ปลอดภัย'],
            correct: 'ไม่ปลอดภัย',
            why: 'เพราะประโยคสุดท้ายบอกว่า That message is not safe. ส่วนที่ปลอดภัยคือบัญชี: His account is safe.'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        { heading: 'ฟังแล้วตอบ', text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่าเป็นของใคร', points: [] }
      ],
      questions: [
        {
          id: '3-10',
          rule: 'listen-owner',
          text: 'รหัสผ่านของใคร',
          say: 'Her password is not safe.',
          thai: 'รหัสผ่านของเธอไม่ปลอดภัย',
          choices: ['ของผู้ชาย', 'ของผู้หญิง'],
          correct: 'ของผู้หญิง',
          why: 'เพราะประโยคคือ Her password is not safe. คำว่า her คือของผู้หญิง ถ้าของผู้ชายจะเป็น His password is not safe.',
          retry: {
            id: '3-10r',
            rule: 'listen-owner',
            text: 'แบตเตอรี่ของใคร',
            say: 'His battery is low.',
            thai: 'แบตเตอรี่ของเขาเหลือน้อย',
            choices: ['ของผู้ชาย', 'ของผู้หญิง'],
            correct: 'ของผู้ชาย',
            why: 'เพราะประโยคคือ His battery is low. คำว่า his คือของผู้ชาย ถ้าของผู้หญิงจะเป็น Her battery is low.'
          }
        },
        {
          id: '3-11',
          rule: 'listen-owner',
          text: 'รูปของใคร',
          say: 'That is our photo.',
          thai: 'นั่นคือรูปของเรา',
          choices: ['ของเรา', 'ของพวกเขา'],
          correct: 'ของเรา',
          why: 'เพราะประโยคคือ That is our photo. คำว่า our คือของเรา ถ้าของพวกเขาจะเป็น That is their photo.',
          retry: {
            id: '3-11r',
            rule: 'listen-owner',
            text: 'แอปของใคร',
            say: 'This is their app.',
            thai: 'นี่คือแอปของพวกเขา',
            choices: ['ของเรา', 'ของพวกเขา'],
            correct: 'ของพวกเขา',
            why: 'เพราะประโยคคือ This is their app. คำว่า their คือของพวกเขา ถ้าของเราจะเป็น This is our app.'
          }
        }
      ]
    },

    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        { heading: 'แบบทดสอบท้ายบท', text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 1 และ 2', points: [] }
      ],
      questions: [
        {
          id: '3-t01',
          rule: 'owner-word',
          text: 'โทรศัพท์ของฉันอยู่ที่บ้าน: ___ phone is at home.',
          choices: ['I', 'My', 'Your'],
          correct: 'My',
          why: 'เพราะ "ของฉัน" ใช้ my ส่วน I ใช้เป็นประธาน เช่น I am at home.'
        },
        {
          id: '3-t02',
          rule: 'owner-word',
          text: 'แบตเตอรี่ของเธอ (ผู้หญิง) เหลือน้อย: ___ battery is low.',
          choices: ['She', 'His', 'Her'],
          correct: 'Her',
          why: 'เพราะ "ของเธอ" ใช้ her ส่วน she ใช้เป็นประธาน และ his คือของผู้ชาย เช่น His battery is low.'
        },
        {
          id: '3-t03',
          rule: 'owner-word',
          text: 'บัญชีของพวกเขาปลอดภัย: ___ account is safe.',
          choices: ['They', 'Our', 'Their'],
          correct: 'Their',
          why: 'เพราะ "ของพวกเขา" ใช้ their ส่วน our แปลว่าของเรา เช่น Our account is safe.'
        },
        {
          id: '3-t04',
          rule: 'owner-first',
          text: '"รหัสผ่านของเรา" พูดว่าอย่างไร',
          choices: ['password our', 'our password', 'we password'],
          correct: 'our password',
          why: 'เพราะ we เปลี่ยนเป็น our และเจ้าของอยู่หน้าสิ่งของ เช่น their password คือรหัสผ่านของพวกเขา'
        },
        {
          id: '3-t05',
          rule: 'owner-be',
          text: 'Our phones ___ new.',
          thai: 'โทรศัพท์ (หลายเครื่อง) ของเราใหม่',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ phones คือหลายเครื่อง ให้ดูที่สิ่งของ ไม่ใช่เจ้าของ ถ้ามีเครื่องเดียวใช้ is เช่น Our phone is new.'
        },
        {
          id: '3-t06',
          rule: 'this-that',
          text: 'ชี้คนที่ยืนอยู่ไกล ๆ: ___ is my mother.',
          thai: 'นั่นคือแม่ของฉัน',
          choices: ['This', 'That', 'Her'],
          correct: 'That',
          why: 'เพราะอยู่ไกลตัวใช้ that ส่วน her แปลว่าของเธอ ถ้าอยู่ใกล้ใช้ this เช่น This is my mother.'
        },
        {
          id: '3-t07',
          rule: 'owner-word',
          text: 'ประโยคไหนถูก',
          thai: 'นี่คือโทรศัพท์ของเขา',
          choices: ['This is his phone.', 'This is he phone.', 'This is phone his.'],
          correct: 'This is his phone.',
          why: 'เพราะ he เปลี่ยนเป็น his และเจ้าของอยู่หน้าสิ่งของ ส่วน he ใช้เป็นประธาน เช่น He is busy.'
        },
        {
          id: '3-t08',
          rule: 'be-news',
          text: 'The news ___ on my screen.',
          thai: 'ข่าวอยู่บนหน้าจอของฉัน',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ news มี s แต่ใช้ is เสมอ ต่างจาก photos ที่ใช้ are เช่น The photos are on my screen.'
        },
        {
          id: '3-t09',
          rule: 'be-not',
          text: 'Your photos ___ old.',
          thai: 'รูป (หลายรูป) ของคุณไม่เก่า',
          choices: ['is not', 'are not', 'not are'],
          correct: 'are not',
          why: 'เพราะ photos คือหลายรูป จึงใช้ are และ not อยู่หลัง are ถ้ามีรูปเดียวใช้ is not เช่น Your photo is not old.'
        },
        {
          id: '3-t10',
          rule: 'es-add',
          text: 'My sister ___ her phone.',
          thai: 'พี่สาวหรือน้องสาวของฉันซ่อมโทรศัพท์ของเธอ',
          choices: ['fix', 'fixs', 'fixes'],
          correct: 'fixes',
          why: 'เพราะ My sister คือคนเดียว และ fix ลงท้ายด้วย x จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I fix my phone.'
        }
      ]
    }
  ]
};
