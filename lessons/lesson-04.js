// เนื้อหาบทที่ 4 ประโยคและราคาทั้งหมดแต่งขึ้น
lessonData[4] = {
  title: 'a / an / the และของหลายอย่าง',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        { heading: 'คำศัพท์ 10 คำ', text: 'กดที่คำเพื่อฟังเสียง', points: [] }
      ],
      vocab: [
        { word: 'shop', meaning: 'ร้าน' },
        { word: 'market', meaning: 'ตลาด' },
        { word: 'bag', meaning: 'ถุง กระเป๋า' },
        { word: 'box', meaning: 'กล่อง' },
        { word: 'egg', meaning: 'ไข่' },
        { word: 'orange', meaning: 'ส้ม' },
        { word: 'baht', meaning: 'บาท ไม่เติม s เช่น 20 baht' },
        { word: 'buy', meaning: 'ซื้อ' },
        { word: 'cheap', meaning: 'ราคาถูก' },
        { word: 'expensive', meaning: 'ราคาแพง' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'a กับ an',
          text: 'ใช้กับของหนึ่งอย่าง ที่ยังไม่เจาะจงว่าอันไหน',
          points: [
            '*a* ใช้ทั่วไป เช่น *a* bag (แบ็ก)',
            '*an* ใช้หน้าเสียงสระ คือคำที่ฟังเหมือนขึ้นต้นด้วย "อ" เช่น *an* egg (เอ้ก) ส่วนใหญ่ขึ้นต้นด้วย a, e, i, o, u',
            'ดูคำที่อยู่ติดกัน เช่น *a* bag แต่ *an* old bag (โอลด์)'
          ]
        }
      ],
      questions: [
        {
          id: '4-01',
          rule: 'a-an',
          text: 'This is ___ egg.',
          thai: 'นี่คือไข่หนึ่งฟอง',
          choices: ['a', 'an'],
          correct: 'an',
          why: 'เพราะ egg ขึ้นต้นด้วยเสียงสระ จึงใช้ an ส่วนคำอื่นใช้ a เช่น This is a bag.',
          retry: {
            id: '4-01r',
            rule: 'a-an',
            text: 'That is ___ orange.',
            thai: 'นั่นคือส้มหนึ่งผล',
            choices: ['a', 'an'],
            correct: 'an',
            why: 'เพราะ orange ขึ้นต้นด้วยเสียงสระ จึงใช้ an ส่วนคำอื่นใช้ a เช่น That is a box.'
          }
        },
        {
          id: '4-02',
          rule: 'a-an',
          text: 'My mother buys ___ bag.',
          thai: 'แม่ของฉันซื้อถุงหนึ่งใบ',
          choices: ['a', 'an'],
          correct: 'a',
          why: 'เพราะ bag ไม่ได้ขึ้นต้นด้วยเสียงสระ จึงใช้ a ส่วนหน้าเสียงสระใช้ an เช่น My mother buys an egg.',
          retry: {
            id: '4-02r',
            rule: 'a-an',
            text: 'This is ___ shop.',
            thai: 'นี่คือร้านหนึ่งร้าน',
            choices: ['an', 'a'],
            correct: 'a',
            why: 'เพราะ shop ไม่ได้ขึ้นต้นด้วยเสียงสระ จึงใช้ a ส่วนหน้าเสียงสระใช้ an เช่น This is an app.'
          }
        },
        {
          id: '4-03',
          rule: 'a-an',
          text: 'This is ___ old phone.',
          thai: 'นี่คือโทรศัพท์เก่าหนึ่งเครื่อง',
          choices: ['a', 'an'],
          correct: 'an',
          why: 'เพราะคำที่ติดกันคือ old ขึ้นต้นด้วยเสียงสระ จึงใช้ an ถ้าไม่มี old จะใช้ a เช่น This is a phone.',
          retry: {
            id: '4-03r',
            rule: 'a-an',
            text: 'This is ___ new orange.',
            thai: 'นี่คือส้มผลใหม่หนึ่งผล',
            choices: ['a', 'an'],
            correct: 'a',
            why: 'เพราะคำที่ติดกันคือ new ไม่ได้ขึ้นต้นด้วยเสียงสระ จึงใช้ a ถ้าไม่มี new จะใช้ an เช่น This is an orange.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ของหลายอย่าง',
          text: 'เมื่อมีหลายอย่าง คำเรียกของจะเปลี่ยนรูป และไม่ใช้ a หรือ an',
          points: [
            'ส่วนใหญ่เติม s เช่น egg เป็น *eggs*',
            'ลงท้ายด้วย s, sh, ch, x เติม es เช่น box เป็น *boxes*',
            'บางคำต้องจำ เช่น child เป็น *children* (เด็ก), ox เป็น *oxen* (วัว)'
          ]
        }
      ],
      questions: [
        {
          id: '4-04',
          rule: 'plural-s',
          text: 'I buy 3 ___.',
          thai: 'ฉันซื้อไข่ 3 ฟอง',
          choices: ['egg', 'eggs'],
          correct: 'eggs',
          why: 'เพราะมี 3 ฟอง คือหลายอย่าง จึงเติม s ถ้ามีฟองเดียวไม่เติม เช่น I buy an egg.',
          retry: {
            id: '4-04r',
            rule: 'plural-s',
            text: 'I buy 2 ___.',
            thai: 'ฉันซื้อถุง 2 ใบ',
            choices: ['bags', 'bag'],
            correct: 'bags',
            why: 'เพราะมี 2 ใบ คือหลายอย่าง จึงเติม s ถ้ามีใบเดียวไม่เติม เช่น I buy a bag.'
          }
        },
        {
          id: '4-05',
          rule: 'plural-s',
          text: 'กล่อง 4 ใบ: 4 ___',
          choices: ['boxs', 'boxes'],
          correct: 'boxes',
          why: 'เพราะ box ลงท้ายด้วย x จึงเติม es ส่วนคำทั่วไปเติมแค่ s เช่น 4 bags',
          retry: {
            id: '4-05r',
            rule: 'plural-s',
            text: 'นาฬิกาข้อมือ (watch) 2 เรือน: 2 ___',
            choices: ['watchs', 'watches'],
            correct: 'watches',
            why: 'เพราะ watch ลงท้ายด้วย ch จึงเติม es ส่วนคำทั่วไปเติมแค่ s เช่น 2 phones'
          }
        },
        {
          id: '4-06',
          rule: 'plural-special',
          text: 'เด็ก 2 คน: 2 ___',
          choices: ['childs', 'children'],
          correct: 'children',
          why: 'เพราะ child เป็นคำพิเศษ เปลี่ยนเป็น children ไม่เติม s ต่างจากคำทั่วไป เช่น 2 eggs',
          retry: {
            id: '4-06r',
            rule: 'plural-special',
            text: 'วัว 2 ตัว: 2 ___',
            choices: ['oxen', 'oxs'],
            correct: 'oxen',
            why: 'เพราะ ox เป็นคำพิเศษ เปลี่ยนเป็น oxen ต่างจาก box ที่เติม es เช่น 2 boxes'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'the',
          text: 'the แปลว่า อันที่เรารู้กันอยู่แล้ว ภาษาไทยมักไม่พูดคำนี้ออกมา',
          points: [
            'พูดถึงครั้งแรก ใช้ a หรือ an เช่น I buy *a* bag.',
            'พูดถึงอันเดิมอีกครั้ง ใช้ the เช่น *The* bag is cheap.',
            'สิ่งที่รู้กันอยู่แล้ว ใช้ the ได้เลยแม้พูดครั้งแรก เช่น *The* weather is hot.',
            'that ต่างจาก the ตรงที่ that ใช้ชี้ของที่อยู่ไกล ส่วน the ไม่ได้ชี้'
          ]
        }
      ],
      questions: [
        {
          id: '4-07',
          rule: 'the',
          text: 'I buy a bag. The bag is cheap. ถุงใบไหนราคาถูก',
          thai: 'ฉันซื้อถุงหนึ่งใบ ถุงใบที่ซื้อราคาถูก',
          choices: ['ใบที่ฉันซื้อ', 'ถุงทุกใบ'],
          correct: 'ใบที่ฉันซื้อ',
          why: 'เพราะ The bag คือถุงใบเดิมที่เพิ่งพูดถึง ถ้าหมายถึงถุงทั่วไปหลายใบ จะพูดว่า Bags are cheap.',
          retry: {
            id: '4-07r',
            rule: 'the',
            text: 'She sees a shop. The shop is new. ร้านไหนใหม่',
            thai: 'เธอเห็นร้านหนึ่งร้าน ร้านที่เธอเห็นนั้นใหม่',
            choices: ['ร้านทุกร้าน', 'ร้านที่เธอเห็น'],
            correct: 'ร้านที่เธอเห็น',
            why: 'เพราะ The shop คือร้านเดิมที่เพิ่งพูดถึง ถ้าหมายถึงร้านทั่วไปหลายร้าน จะพูดว่า Shops are new.'
          }
        },
        {
          id: '4-08',
          rule: 'the',
          text: 'ประโยคไหนพูดถึงกล่องเป็นครั้งแรก',
          thai: 'ฉันเห็นกล่องหนึ่งใบ',
          choices: ['I see a box.', 'The box is new.'],
          correct: 'I see a box.',
          why: 'เพราะ a box คือกล่องหนึ่งใบที่คนฟังยังไม่รู้จัก ส่วน The box is new. พูดถึงกล่องที่รู้กันแล้ว',
          retry: {
            id: '4-08r',
            rule: 'the',
            text: 'ประโยคไหนพูดถึงส้มเป็นครั้งแรก',
            thai: 'เขาซื้อส้มหนึ่งผล',
            choices: ['The orange is cheap.', 'He buys an orange.'],
            correct: 'He buys an orange.',
            why: 'เพราะ an orange คือส้มหนึ่งผลที่คนฟังยังไม่รู้จัก ส่วน The orange is cheap. พูดถึงส้มที่รู้กันแล้ว'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'these กับ those',
          text: 'ใช้แทน this และ that เมื่อมีหลายสิ่ง และใช้กับ are',
          // \n คือขึ้นบรรทัดใหม่
          pictures: [
            { file: 'pictures/these.svg', word: 'These', meaning: 'พวกนี้\n(ใกล้ตัว)', alt: 'คนถือถาดไข่ 3 ฟองอยู่ในมือ' },
            { file: 'pictures/those.svg', word: 'Those', meaning: 'พวกนั้น\n(ไกลตัว)', alt: 'คนชี้ไปที่กล่อง 3 ใบบนโต๊ะที่อยู่ไกลออกไป' }
          ],
          points: [
            'ใกล้ตัว: this egg เป็น *these* eggs',
            'ไกลตัว: that box เป็น *those* boxes',
            '*These* eggs *are* cheap.'
          ]
        }
      ],
      questions: [
        {
          id: '4-09',
          rule: 'these-those',
          text: 'ไข่อยู่ในมือฉัน: ___ eggs are cheap.',
          thai: 'ไข่พวกนี้ราคาถูก',
          choices: ['This', 'These'],
          correct: 'These',
          why: 'เพราะอยู่ใกล้ตัวและมีหลายฟอง จึงใช้ these ถ้ามีฟองเดียวใช้ this เช่น This egg is cheap.',
          retry: {
            id: '4-09r',
            rule: 'these-those',
            text: 'ถุงอยู่ตรงหน้าเรา: ___ bags are new.',
            thai: 'ถุงพวกนี้ใหม่',
            choices: ['These', 'This'],
            correct: 'These',
            why: 'เพราะอยู่ใกล้ตัวและมีหลายใบ จึงใช้ these ถ้ามีใบเดียวใช้ this เช่น This bag is new.'
          }
        },
        {
          id: '4-10',
          rule: 'these-those',
          text: 'กล่องอยู่อีกฝั่งของร้าน: ___ boxes are expensive.',
          thai: 'กล่องพวกนั้นราคาแพง',
          choices: ['That', 'Those'],
          correct: 'Those',
          why: 'เพราะอยู่ไกลตัวและมีหลายใบ จึงใช้ those ถ้ามีใบเดียวใช้ that เช่น That box is expensive.',
          retry: {
            id: '4-10r',
            rule: 'these-those',
            text: 'ส้มอยู่ไกล ๆ: ___ oranges are cheap.',
            thai: 'ส้มพวกนั้นราคาถูก',
            choices: ['That', 'Those'],
            correct: 'Those',
            why: 'เพราะอยู่ไกลตัวและมีหลายผล จึงใช้ those ถ้ามีผลเดียวใช้ that เช่น That orange is cheap.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        { heading: 'อ่านเรื่องสั้น', text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ', points: [] }
      ],
      passage: 'My mother is at the market. She sees an old shop. The shop is busy. The eggs are cheap today, but the oranges are expensive. She buys 10 eggs and a bag. The bag is 20 baht.',
      passageThai: 'แม่ของฉันอยู่ที่ตลาด แม่เห็นร้านเก่าร้านหนึ่ง ร้านนี้คนเยอะ วันนี้ไข่ราคาถูก แต่ส้มราคาแพง แม่ซื้อไข่ 10 ฟองกับถุงหนึ่งใบ ถุงราคา 20 บาท',
      questions: [
        {
          id: '4-11',
          rule: 'read-detail',
          text: 'แม่ซื้ออะไร',
          choices: ['ไข่กับถุง', 'ส้มกับถุง'],
          correct: 'ไข่กับถุง',
          why: 'เพราะในเรื่องบอกว่า She buys 10 eggs and a bag. ส่วนส้มแค่บอกว่าราคาแพง: the oranges are expensive',
          retry: {
            id: '4-11r',
            rule: 'read-detail',
            text: 'วันนี้อะไรราคาแพง',
            choices: ['ไข่', 'ส้ม'],
            correct: 'ส้ม',
            why: 'เพราะในเรื่องบอกว่า the oranges are expensive ส่วนไข่ราคาถูก: The eggs are cheap today.'
          }
        },
        {
          id: '4-12',
          rule: 'read-detail',
          text: 'ถุงราคาเท่าไร',
          choices: ['10 บาท', '20 บาท'],
          correct: '20 บาท',
          why: 'เพราะในเรื่องบอกว่า The bag is 20 baht. ส่วนเลข 10 คือจำนวนไข่: 10 eggs',
          retry: {
            id: '4-12r',
            rule: 'read-detail',
            text: 'ร้านเป็นอย่างไร',
            choices: ['เก่า', 'ใหม่'],
            correct: 'เก่า',
            why: 'เพราะในเรื่องบอกว่า an old shop คำว่า old แปลว่าเก่า ถ้าใหม่จะเป็น a new shop'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        { heading: 'ฟังแล้วตอบ', text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่ามีหนึ่งหรือหลาย ใกล้หรือไกล', points: [] }
      ],
      questions: [
        {
          id: '4-13',
          rule: 'listen-count',
          text: 'ซื้อไข่กี่ฟอง',
          say: 'I buy an egg.',
          thai: 'ฉันซื้อไข่หนึ่งฟอง',
          choices: ['หนึ่งฟอง', 'หลายฟอง'],
          correct: 'หนึ่งฟอง',
          why: 'เพราะประโยคคือ I buy an egg. คำว่า an คือหนึ่ง ถ้าหลายฟองจะเป็น I buy eggs.',
          retry: {
            id: '4-13r',
            rule: 'listen-count',
            text: 'ซื้อกล่องกี่ใบ',
            say: 'He buys the boxes.',
            thai: 'เขาซื้อกล่อง (หลายใบ)',
            choices: ['หนึ่งใบ', 'หลายใบ'],
            correct: 'หลายใบ',
            why: 'เพราะประโยคคือ He buys the boxes. คำว่า boxes คือหลายใบ ถ้าใบเดียวจะเป็น He buys the box.'
          }
        },
        {
          id: '4-14',
          rule: 'listen-near',
          text: 'ถุงอยู่ตรงไหน',
          say: 'Those bags are cheap.',
          thai: 'ถุงพวกนั้นราคาถูก',
          choices: ['ใกล้คนพูด', 'ไกลคนพูด'],
          correct: 'ไกลคนพูด',
          why: 'เพราะประโยคคือ Those bags are cheap. คำว่า those ใช้กับของที่อยู่ไกล ถ้าอยู่ใกล้จะเป็น These bags are cheap.',
          retry: {
            id: '4-14r',
            rule: 'listen-near',
            text: 'ถุงอยู่ตรงไหน',
            say: 'This bag is expensive.',
            thai: 'ถุงใบนี้ราคาแพง',
            choices: ['ใกล้คนพูด', 'ไกลคนพูด'],
            correct: 'ใกล้คนพูด',
            why: 'เพราะประโยคคือ This bag is expensive. คำว่า this ใช้กับของที่อยู่ใกล้ ถ้าอยู่ไกลจะเป็น That bag is expensive.'
          }
        }
      ]
    },

    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        { heading: 'แบบทดสอบท้ายบท', text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 3, 2 และ 1', points: [] }
      ],
      questions: [
        {
          id: '4-t01',
          rule: 'a-an',
          text: 'My father buys ___ orange.',
          thai: 'พ่อของฉันซื้อส้มหนึ่งผล',
          choices: ['a', 'an'],
          correct: 'an',
          why: 'เพราะ orange ขึ้นต้นด้วยเสียงสระ จึงใช้ an ส่วนคำอื่นใช้ a เช่น My father buys a box.'
        },
        {
          id: '4-t02',
          rule: 'a-an',
          text: 'This is ___ new app.',
          thai: 'นี่คือแอปใหม่หนึ่งแอป',
          choices: ['a', 'an'],
          correct: 'a',
          why: 'เพราะคำที่ติดกันคือ new ไม่ใช่ app จึงใช้ a ถ้าไม่มี new จะใช้ an เช่น This is an app.'
        },
        {
          id: '4-t03',
          rule: 'plural-s',
          text: 'I buy 5 ___.',
          thai: 'ฉันซื้อไข่ 5 ฟอง',
          choices: ['egg', 'eggs', 'an egg'],
          correct: 'eggs',
          why: 'เพราะมี 5 ฟอง จึงเติม s และไม่ใช้ an ถ้ามีฟองเดียวจะเป็น I buy an egg.'
        },
        {
          id: '4-t04',
          rule: 'plural-s',
          text: 'กล่อง 2 ใบ: 2 ___',
          choices: ['box', 'boxs', 'boxes'],
          correct: 'boxes',
          why: 'เพราะมีหลายใบ และ box ลงท้ายด้วย x จึงเติม es ส่วนคำทั่วไปเติมแค่ s เช่น 2 bags'
        },
        {
          id: '4-t05',
          rule: 'plural-special',
          text: 'วัว 3 ตัว: 3 ___',
          choices: ['ox', 'oxs', 'oxen'],
          correct: 'oxen',
          why: 'เพราะ ox เป็นคำพิเศษ เปลี่ยนเป็น oxen ต่างจาก box ที่เติม es เช่น 3 boxes'
        },
        {
          id: '4-t06',
          rule: 'the',
          text: 'I buy a bag and a box. The box is cheap. อะไรราคาถูก',
          thai: 'ฉันซื้อถุงหนึ่งใบกับกล่องหนึ่งใบ กล่องใบที่ซื้อราคาถูก',
          choices: ['กล่องทุกใบ', 'กล่องที่ฉันซื้อ', 'ถุงที่ฉันซื้อ'],
          correct: 'กล่องที่ฉันซื้อ',
          why: 'เพราะ The box คือกล่องใบเดิมที่เพิ่งพูดถึง ถ้าหมายถึงกล่องทั่วไปหลายใบ จะพูดว่า Boxes are cheap.'
        },
        {
          id: '4-t07',
          rule: 'these-those',
          text: 'ส้มอยู่ในมือฉัน: ___ oranges are cheap.',
          thai: 'ส้มพวกนี้ราคาถูก',
          choices: ['This', 'These', 'Those'],
          correct: 'These',
          why: 'เพราะอยู่ใกล้ตัวและมีหลายผล จึงใช้ these ถ้าอยู่ไกลใช้ those เช่น Those oranges are cheap.'
        },
        {
          id: '4-t08',
          rule: 'owner-word',
          text: 'ร้านของเราใหม่: ___ shop is new.',
          choices: ['We', 'Our', 'Their'],
          correct: 'Our',
          why: 'เพราะ "ของเรา" ใช้ our ส่วน we ใช้เป็นประธาน เช่น We are at the shop.'
        },
        {
          id: '4-t09',
          rule: 'be-not',
          text: 'The eggs ___ expensive.',
          thai: 'ไข่ (หลายฟอง) ราคาไม่แพง',
          choices: ['is not', 'are not', 'not are'],
          correct: 'are not',
          why: 'เพราะ eggs คือหลายฟอง จึงใช้ are และ not อยู่หลัง are ถ้ามีฟองเดียวใช้ is not เช่น The egg is not expensive.'
        },
        {
          id: '4-t10',
          rule: 's-add',
          text: 'She ___ eggs at the market.',
          thai: 'เธอซื้อไข่ที่ตลาด',
          choices: ['buy', 'buys', 'buyes'],
          correct: 'buys',
          why: 'เพราะ She คือคนเดียว กริยาจึงเติม s ส่วน I, you, we, they ไม่เติม เช่น I buy eggs at the market.'
        }
      ]
    }
  ]
};
