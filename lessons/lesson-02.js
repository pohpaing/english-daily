// เนื้อหาบทที่ 2 ประโยคทั้งหมดแต่งขึ้น ไม่ใช่ข่าวจริง
lessonData[2] = {
  title: 'am / is / are',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        { heading: 'คำศัพท์ 14 คำ', text: 'กดที่คำเพื่อฟังเสียง', points: [] }
      ],
      vocab: [
        { word: 'news', meaning: 'ข่าว' },
        { word: 'weather', meaning: 'สภาพอากาศ เช่น ร้อน ฝนตก' },
        { word: 'air', meaning: 'อากาศที่เราหายใจ' },
        { word: 'price', meaning: 'ราคา' },
        { word: 'phone', meaning: 'โทรศัพท์' },
        { word: 'message', meaning: 'ข้อความ' },
        { word: 'hot', meaning: 'ร้อน' },
        { word: 'high', meaning: 'สูง' },
        { word: 'safe', meaning: 'ปลอดภัย' },
        { word: 'busy', meaning: 'ยุ่ง' },
        { word: 'good', meaning: 'ดี' },
        { word: 'bad', meaning: 'แย่ ไม่ดี' },
        { word: 'today', meaning: 'วันนี้' },
        { word: 'see', meaning: 'เห็น' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'เลือก am, is, are',
          text: 'am, is, are แปลว่า เป็น อยู่ หรือคือ ภาษาไทยพูดว่า "ฉันยุ่ง" ได้เลย แต่ภาษาอังกฤษต้องมีคำนี้: I *am* busy.',
          points: [
            'I ใช้ *am*',
            'he, she, it หรือคนเดียว สิ่งเดียว ใช้ *is*',
            'you, we, they หรือหลายคน หลายสิ่ง ใช้ *are*',
            'ถ้ามีกริยาอย่าง read, eat อยู่แล้ว ไม่ต้องใส่ am, is, are เช่น She *reads*. ไม่ใช่ She is reads.'
          ],
          form: [
            'ประธาน + am, is, are + คำบอกลักษณะหรือสถานที่'
          ]
        }
      ],
      questions: [
        {
          id: '2-01',
          rule: 'be-am',
          text: 'I ___ at home.',
          thai: 'ฉันอยู่ที่บ้าน',
          choices: ['am', 'is'],
          correct: 'am',
          why: 'เพราะ I ใช้ am เท่านั้น ส่วน he, she, it ใช้ is เช่น She is at home.',
          retry: {
            id: '2-01r',
            rule: 'be-am',
            text: 'I ___ busy today.',
            thai: 'วันนี้ฉันยุ่ง',
            choices: ['are', 'am'],
            correct: 'am',
            why: 'เพราะ I ใช้ am เท่านั้น ส่วน you, we, they ใช้ are เช่น They are busy today.'
          }
        },
        {
          id: '2-02',
          rule: 'be-is',
          text: 'The weather ___ hot today.',
          thai: 'วันนี้อากาศร้อน',
          choices: ['is', 'are'],
          correct: 'is',
          why: 'เพราะ The weather คือสิ่งเดียว ใช้แทนด้วย it ได้ จึงใช้ is ส่วนหลายคนหรือหลายสิ่งใช้ are เช่น They are hot.',
          retry: {
            id: '2-02r',
            rule: 'be-is',
            text: 'The air ___ bad today.',
            thai: 'วันนี้คุณภาพอากาศแย่',
            choices: ['are', 'is'],
            correct: 'is',
            why: 'เพราะ The air คือสิ่งเดียว ใช้แทนด้วย it ได้ จึงใช้ is ส่วนหลายสิ่งใช้ are เช่น The phones are bad.'
          }
        },
        {
          id: '2-03',
          rule: 'be-are',
          text: 'We ___ safe.',
          thai: 'พวกเราปลอดภัย',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะ We คือหลายคน จึงใช้ are เหมือน you, they ส่วนคนเดียวใช้ is เช่น He is safe.',
          retry: {
            id: '2-03r',
            rule: 'be-are',
            text: 'They ___ busy.',
            thai: 'พวกเขายุ่ง',
            choices: ['is', 'are'],
            correct: 'are',
            why: 'เพราะ They คือหลายคน จึงใช้ are เหมือน you, we ส่วนคนเดียวใช้ is เช่น She is busy.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'หนึ่งหรือหลาย',
          text: 'ก่อนเลือก ให้ดูว่าประธานมีหนึ่งหรือหลาย ตัว s ท้ายสิ่งของ แปลว่ามีหลายอัน คนละเรื่องกับ s ท้ายกริยาในบทที่ 1',
          points: [
            'The phone *is* new. มีเครื่องเดียว',
            'The phones *are* new. มีหลายเครื่อง',
            'My sister and I *are* busy. สองคนรวมกัน เท่ากับ we',
            'The news *is* good. คำว่า news มี s แต่ใช้ is เสมอ'
          ]
        }
      ],
      questions: [
        {
          id: '2-04',
          rule: 'be-are',
          text: 'The prices ___ high.',
          thai: 'ราคา (หลายราคา) สูง',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะ prices มี s คือหลายราคา จึงใช้ are ส่วนราคาเดียวใช้ is เช่น The price is high.',
          retry: {
            id: '2-04r',
            rule: 'be-are',
            text: 'The phones ___ new.',
            thai: 'โทรศัพท์ (หลายเครื่อง) ใหม่',
            choices: ['is', 'are'],
            correct: 'are',
            why: 'เพราะ phones มี s คือหลายเครื่อง จึงใช้ are ส่วนเครื่องเดียวใช้ is เช่น The phone is new.'
          }
        },
        {
          id: '2-05',
          rule: 'be-news',
          text: 'The news ___ bad today.',
          thai: 'ข่าววันนี้ไม่ดี',
          choices: ['is', 'are'],
          correct: 'is',
          why: 'เพราะ news เป็นคำพิเศษ มี s แต่ใช้ is เสมอ ต่างจาก messages ที่เป็นหลายข้อความ เช่น The messages are bad.',
          retry: {
            id: '2-05r',
            rule: 'be-news',
            text: 'The news ___ on my phone.',
            thai: 'ข่าวอยู่ในโทรศัพท์ของฉัน',
            choices: ['are', 'is'],
            correct: 'is',
            why: 'เพราะ news มี s แต่ใช้ is เสมอ ต่างจาก messages ที่ใช้ are เช่น The messages are on my phone.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'บอกว่า "ไม่"',
          text: 'วาง not ไว้หลัง am, is, are',
          points: [
            'I am *not* hot.',
            'The air is *not* good.',
            'They are *not* busy.'
          ],
          form: [
            'ประธาน + am, is, are + not + คำบอกลักษณะหรือสถานที่'
          ]
        }
      ],
      questions: [
        {
          id: '2-06',
          rule: 'be-not',
          text: 'The message ___ safe.',
          thai: 'ข้อความไม่ปลอดภัย',
          choices: ['is not', 'not is'],
          correct: 'is not',
          why: 'เพราะ not ต้องอยู่หลัง is ถ้าไม่มี not ความหมายจะตรงข้าม เช่น The message is safe.',
          retry: {
            id: '2-06r',
            rule: 'be-not',
            text: 'I ___ busy.',
            thai: 'ฉันไม่ยุ่ง',
            choices: ['not am', 'am not'],
            correct: 'am not',
            why: 'เพราะ not ต้องอยู่หลัง am ถ้าไม่มี not ความหมายจะตรงข้าม เช่น I am busy.'
          }
        },
        {
          id: '2-07',
          rule: 'be-are',
          text: 'The prices ___ high today.',
          thai: 'วันนี้ราคา (หลายราคา) ไม่สูง',
          choices: ['is not', 'are not'],
          correct: 'are not',
          why: 'เพราะ prices คือหลายราคา จึงใช้ are แล้วตามด้วย not ส่วนราคาเดียวใช้ is not เช่น The price is not high.',
          retry: {
            id: '2-07r',
            rule: 'be-are',
            text: 'We ___ at home.',
            thai: 'พวกเราไม่ได้อยู่ที่บ้าน',
            choices: ['is not', 'are not'],
            correct: 'are not',
            why: 'เพราะ We คือหลายคน จึงใช้ are แล้วตามด้วย not ส่วนคนเดียวใช้ is not เช่น He is not at home.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        { heading: 'อ่านเรื่องสั้น', text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ', points: [] }
      ],
      passage: 'Today is Monday. The weather is hot and the air is not good. My sister is at home. She reads the news on her phone. The prices are high today. Then she sees a message. The message is not safe. She calls the bank.',
      passageThai: 'วันนี้วันจันทร์ อากาศร้อนและคุณภาพอากาศไม่ดี พี่สาวหรือน้องสาวของฉันอยู่ที่บ้าน เธออ่านข่าวในโทรศัพท์ วันนี้ราคาสูง แล้วเธอก็เห็นข้อความหนึ่ง ข้อความนั้นไม่ปลอดภัย เธอโทรหาธนาคาร',
      questions: [
        {
          id: '2-08',
          rule: 'read-detail',
          text: 'พี่สาวหรือน้องสาวอยู่ที่ไหน',
          choices: ['ที่บ้าน', 'ที่ธนาคาร'],
          correct: 'ที่บ้าน',
          why: 'เพราะในเรื่องบอกว่า My sister is at home. ส่วนธนาคารคือที่ที่โทรไปหา: She calls the bank.',
          retry: {
            id: '2-08r',
            rule: 'read-detail',
            text: 'วันนี้ราคาเป็นอย่างไร',
            choices: ['สูง', 'ไม่สูง'],
            correct: 'สูง',
            why: 'เพราะในเรื่องบอกว่า The prices are high today. ไม่มีคำว่า not ถ้าไม่สูงจะเป็น The prices are not high.'
          }
        },
        {
          id: '2-09',
          rule: 'read-detail',
          text: 'ข้อความที่ได้รับเป็นอย่างไร',
          choices: ['ปลอดภัย', 'ไม่ปลอดภัย'],
          correct: 'ไม่ปลอดภัย',
          why: 'เพราะในเรื่องบอกว่า The message is not safe. มีคำว่า not ถ้าปลอดภัยจะเป็น The message is safe.',
          retry: {
            id: '2-09r',
            rule: 'read-detail',
            text: 'อากาศที่หายใจวันนี้เป็นอย่างไร',
            choices: ['ดี', 'ไม่ดี'],
            correct: 'ไม่ดี',
            why: 'เพราะในเรื่องบอกว่า the air is not good มีคำว่า not ถ้าดีจะเป็น the air is good'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        { heading: 'ฟังแล้วตอบ', text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่ามีคำว่า not ไหม', points: [] }
      ],
      questions: [
        {
          id: '2-10',
          rule: 'listen-not',
          text: 'โทรศัพท์เป็นอย่างไร',
          say: 'The phones are not new.',
          thai: 'โทรศัพท์ (หลายเครื่อง) ไม่ใหม่',
          choices: ['ใหม่', 'ไม่ใหม่'],
          correct: 'ไม่ใหม่',
          why: 'เพราะประโยคคือ The phones are not new. มี not หลัง are ถ้าใหม่จะเป็น The phones are new.',
          retry: {
            id: '2-10r',
            rule: 'listen-not',
            text: 'ข้อความเป็นอย่างไร',
            say: 'The message is safe.',
            thai: 'ข้อความปลอดภัย',
            choices: ['ปลอดภัย', 'ไม่ปลอดภัย'],
            correct: 'ปลอดภัย',
            why: 'เพราะประโยคคือ The message is safe. ไม่มี not ถ้าไม่ปลอดภัยจะเป็น The message is not safe.'
          }
        },
        {
          id: '2-11',
          rule: 'listen-not',
          text: 'วันนี้อากาศเป็นอย่างไร',
          say: 'The weather is not hot today.',
          thai: 'วันนี้อากาศไม่ร้อน',
          choices: ['ร้อน', 'ไม่ร้อน'],
          correct: 'ไม่ร้อน',
          why: 'เพราะประโยคคือ The weather is not hot today. มี not หลัง is ถ้าร้อนจะเป็น The weather is hot today.',
          retry: {
            id: '2-11r',
            rule: 'listen-not',
            text: 'ราคาเป็นอย่างไร',
            say: 'The prices are not high.',
            thai: 'ราคา (หลายราคา) ไม่สูง',
            choices: ['สูง', 'ไม่สูง'],
            correct: 'ไม่สูง',
            why: 'เพราะประโยคคือ The prices are not high. มี not หลัง are ถ้าสูงจะเป็น The prices are high.'
          }
        }
      ]
    },

    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        { heading: 'แบบทดสอบท้ายบท', text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 1', points: [] }
      ],
      questions: [
        {
          id: '2-t01',
          rule: 'be-is',
          text: 'My mother ___ busy today.',
          thai: 'วันนี้แม่ของฉันยุ่ง',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ My mother คือคนเดียว ใช้แทนด้วย she ได้ จึงใช้ is ส่วนหลายคนใช้ are เช่น They are busy today.'
        },
        {
          id: '2-t02',
          rule: 'be-are',
          text: 'The messages ___ on my phone.',
          thai: 'ข้อความ (หลายข้อความ) อยู่ในโทรศัพท์ของฉัน',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ messages คือหลายข้อความ จึงใช้ are ส่วนข้อความเดียวใช้ is เช่น The message is on my phone.'
        },
        {
          id: '2-t03',
          rule: 'be-am',
          text: 'I ___ not at home.',
          thai: 'ฉันไม่ได้อยู่ที่บ้าน',
          choices: ['am', 'is', 'are'],
          correct: 'am',
          why: 'เพราะ I ใช้ am เท่านั้น แม้มี not ตามหลัง ส่วนคนเดียวอื่น ๆ ใช้ is เช่น He is not at home.'
        },
        {
          id: '2-t04',
          rule: 'be-news',
          text: 'The news ___ good today.',
          thai: 'ข่าววันนี้ดี',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ news ใช้ is เสมอ แม้มี s ต่างจาก prices ที่ใช้ are เช่น The prices are good today.'
        },
        {
          id: '2-t05',
          rule: 'be-are',
          text: 'You ___ safe here.',
          thai: 'คุณปลอดภัยที่นี่',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ You ใช้ are แม้พูดกับคนเดียว ส่วน he, she, it ใช้ is เช่น She is safe here.'
        },
        {
          id: '2-t06',
          rule: 'be-are',
          text: 'My sister and I ___ at home.',
          thai: 'ฉันกับพี่สาวหรือน้องสาวอยู่ที่บ้าน',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ My sister and I คือสองคน เท่ากับ we จึงใช้ are อย่าดูแค่คำว่า I เทียบกับ I am at home.'
        },
        {
          id: '2-t07',
          rule: 'be-not',
          text: 'ประโยคไหนถูก',
          thai: 'คุณภาพอากาศไม่ดี',
          choices: ['The air is not good.', 'The air not is good.', 'The air are not good.'],
          correct: 'The air is not good.',
          why: 'เพราะ The air คือสิ่งเดียวจึงใช้ is และ not ต้องอยู่หลัง is ส่วนหลายสิ่งใช้ are not เช่น The phones are not good.'
        },
        {
          id: '2-t08',
          rule: 's-add',
          text: 'My brother ___ the news.',
          thai: 'พี่ชายหรือน้องชายของฉันอ่านข่าว',
          choices: ['read', 'reads'],
          correct: 'reads',
          why: 'เพราะ My brother คือคนเดียว กริยาจึงเติม s ส่วน I, you, we, they ไม่เติม เช่น I read the news.'
        },
        {
          id: '2-t09',
          rule: 's-none',
          text: 'They ___ in a bank.',
          thai: 'พวกเขาทำงานในธนาคาร',
          choices: ['work', 'works'],
          correct: 'work',
          why: 'เพราะ They คือหลายคน กริยาไม่เติม s ส่วนคนเดียวเติม s เช่น She works in a bank.'
        },
        {
          id: '2-t10',
          rule: 'es-add',
          text: 'My father ___ English.',
          thai: 'พ่อของฉันสอนภาษาอังกฤษ',
          choices: ['teachs', 'teaches'],
          correct: 'teaches',
          why: 'เพราะ My father คือคนเดียว และ teach ลงท้ายด้วย ch จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I teach English.'
        }
      ]
    }
  ]
};
