// เนื้อหาบทที่ 20 เรื่อง บริษัท และภาษีทั้งหมดแต่งขึ้น ไม่ใช่ข่าวจริง
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[20] = {
  title: 'ประโยคถูกกระทำ (is made)',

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
        { word: 'product', meaning: 'สินค้า' },
        { word: 'country', meaning: 'ประเทศ' },
        { word: 'factory', meaning: 'โรงงาน' },
        { word: 'company', meaning: 'บริษัท' },
        { word: 'customer', meaning: 'ลูกค้า' },
        { word: 'ship', meaning: 'เรือขนส่ง' },
        { word: 'tax', meaning: 'ภาษี' },
        { word: 'export', meaning: 'ส่งออก' },
        { word: 'import', meaning: 'นำเข้า' },
        { word: 'coffee', meaning: 'กาแฟ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ใครทำ หรือถูกทำ',
          text: 'ถ้าประธานไม่ได้ทำเอง แต่ถูกทำ ใช้ am, is, are แล้วตามด้วยกริยาช่อง 3 จากบทที่ 19',
          points: [
            'ทำเอง: The company *exports* rice. (บริษัทส่งออกข้าว)',
            'ถูกทำ: Rice *is exported*. (ข้าวถูกส่งออก)',
            'ภาษาไทยมักไม่พูดคำว่า "ถูก" เช่น "ถุงใบนี้ผลิตในญี่ปุ่น" แต่อังกฤษต้องใช้ This bag *is made* in Japan.'
          ],
          form: [
            'ทำเอง: ประธาน + V1 (he, she, it เติม s/es)',
            'ถูกทำ: ประธาน + am, is, are + V3'
          ]
        }
      ],
      questions: [
        {
          id: '20-01',
          rule: 'pass-be',
          text: 'These products ___ made in Thailand.',
          thai: 'สินค้าเหล่านี้ผลิตในประเทศไทย',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะ These products คือหลายสิ่ง จึงใช้ are ส่วนสิ่งเดียวใช้ is เช่น This product is made in Thailand.',
          retry: {
            id: '20-01r',
            rule: 'pass-be',
            text: 'This coffee ___ exported to Japan.',
            thai: 'กาแฟนี้ส่งออกไปญี่ปุ่น',
            choices: ['is', 'are'],
            correct: 'is',
            why: 'เพราะ This coffee คือสิ่งเดียว จึงใช้ is ส่วนหลายสิ่งใช้ are เช่น These cars are exported to Japan.'
          }
        },
        {
          id: '20-02',
          rule: 'pass-form',
          text: 'Rice is ___ in many countries.',
          thai: 'ข้าวเป็นที่กินกันในหลายประเทศ',
          choices: ['eaten', 'eat'],
          correct: 'eaten',
          why: 'เพราะข้าวไม่ได้กินเอง แต่ถูกกิน หลัง is จึงใช้ช่อง 3 คือ eaten ถ้าคนเป็นผู้ทำใช้ eat เช่น Many people eat rice.',
          retry: {
            id: '20-02r',
            rule: 'pass-form',
            text: 'Plastic is ___ in many products.',
            thai: 'พลาสติกถูกใช้ในสินค้าหลายอย่าง',
            choices: ['use', 'used'],
            correct: 'used',
            why: 'เพราะพลาสติกถูกใช้ หลัง is จึงใช้ช่อง 3 คือ used ถ้าคนเป็นผู้ทำใช้ use เช่น Many factories use plastic.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'กริยาช่อง 3 ที่ใช้บ่อยเรื่องการค้า',
          text: 'จำเป็นชุดเหมือนบทที่ 19 กดที่คำเพื่อฟังทั้งชุด',
          points: [
            "ไม่ถูกทำ ใส่ not หลัง is: This car *isn't made* here. (รถคันนี้ไม่ได้ผลิตที่นี่)",
            'ถาม ย้าย is มาข้างหน้า: *Is* this car *made* here? (รถคันนี้ผลิตที่นี่ไหม)'
          ],
          form: [
            'ไม่ถูกทำ: ประธาน + am, is, are + not + V3',
            'ถาม: Is, Are + ประธาน + V3?'
          ],
          verbs: true
        }
      ],
      vocab: [
        { word: 'make, made, made', meaning: 'ทำ ผลิต' },
        { word: 'sell, sold, sold', meaning: 'ขาย' },
        { word: 'grow, grew, grown', meaning: 'ปลูกและดูแลให้โต เช่น ข้าว กาแฟ (plant คือเอาลงดิน)' },
        { word: 'send, sent, sent', meaning: 'ส่ง' }
      ],
      questions: [
        {
          id: '20-03',
          rule: 'pass-special',
          text: 'Coffee is ___ on this mountain.',
          thai: 'กาแฟปลูกบนภูเขานี้',
          choices: ['grew', 'grown'],
          correct: 'grown',
          why: 'เพราะกาแฟถูกปลูก หลัง is ใช้ช่อง 3 คือ grown ส่วน grew เป็นช่อง 2 ใช้กับอดีต เช่น They grew coffee last year.',
          retry: {
            id: '20-03r',
            rule: 'pass-special',
            text: 'Many photos are ___ here every day.',
            thai: 'มีการถ่ายรูปมากมายที่นี่ทุกวัน',
            choices: ['taken', 'took'],
            correct: 'taken',
            why: 'เพราะรูปถูกถ่าย หลัง are ใช้ช่อง 3 คือ taken ส่วน took เป็นช่อง 2 ใช้กับอดีต เช่น I took photos here yesterday.'
          }
        },
        {
          id: '20-04',
          rule: 'pass-special',
          text: 'These bags are ___ online.',
          thai: 'กระเป๋าเหล่านี้ขายทางออนไลน์',
          choices: ['sold', 'sell'],
          correct: 'sold',
          why: 'เพราะกระเป๋าถูกขาย หลัง are ใช้ช่อง 3 คือ sold ถ้าคนเป็นผู้ทำใช้ sell เช่น They sell bags online.',
          retry: {
            id: '20-04r',
            rule: 'pass-special',
            text: 'Our masks are ___ in a small factory.',
            thai: 'หน้ากากของเราผลิตในโรงงานเล็ก ๆ',
            choices: ['make', 'made'],
            correct: 'made',
            why: 'เพราะหน้ากากถูกผลิต หลัง are ใช้ช่อง 3 คือ made ถ้าคนเป็นผู้ทำใช้ make เช่น We make masks.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ถูกทำไปแล้ว และทำโดยใคร',
          text: 'เรื่องที่ผ่านไปแล้ว เปลี่ยนแค่ is, are เป็น was, were ส่วนกริยาช่อง 3 เหมือนเดิม',
          points: [
            'ปัจจุบัน: The car *is* made here. อดีต: The car *was* made here in 2020.',
            'อยากบอกว่าใครทำ ใส่ *by* แปลว่า "โดย": This robot was made *by* my father. (หุ่นยนต์ตัวนี้ทำโดยพ่อของฉัน)'
          ],
          form: [
            'ถูกทำไปแล้ว: ประธาน + was, were + V3',
            'บอกคนทำ: ... + V3 + by + คนทำ'
          ]
        }
      ],
      vocab: [
        { word: 'by', meaning: 'โดย บอกว่าใครทำ (ต่างจาก by train โดยรถไฟ และ by the sea ริมทะเล)' }
      ],
      questions: [
        {
          id: '20-05',
          rule: 'pass-past',
          text: 'The tax ___ changed last year.',
          thai: 'ภาษีถูกเปลี่ยนเมื่อปีที่แล้ว',
          choices: ['is', 'was'],
          correct: 'was',
          why: 'เพราะ last year คือผ่านไปแล้ว และ The tax คือสิ่งเดียว จึงใช้ was ถ้าเป็นตอนนี้ใช้ is เช่น The tax is changed every year.',
          retry: {
            id: '20-05r',
            rule: 'pass-past',
            text: 'The boxes ___ sent last week.',
            thai: 'กล่องถูกส่งไปเมื่อสัปดาห์ที่แล้ว',
            choices: ['were', 'are'],
            correct: 'were',
            why: 'เพราะ last week คือผ่านไปแล้ว และ The boxes คือหลายสิ่ง จึงใช้ were ถ้าเป็นตอนนี้ใช้ are เช่น The boxes are sent every week.'
          }
        },
        {
          id: '20-06',
          rule: 'pass-by',
          text: 'This app was made ___ a small team.',
          thai: 'แอปนี้ทำโดยทีมเล็ก ๆ',
          choices: ['by', 'at'],
          correct: 'by',
          why: 'เพราะทีมเป็นผู้ทำ จึงใช้ by ส่วน at บอกสถานที่ เช่น The app was made at home.',
          retry: {
            id: '20-06r',
            rule: 'pass-by',
            text: 'The city was closed ___ the flood.',
            thai: 'เมืองถูกปิดเพราะน้ำท่วม',
            choices: ['on', 'by'],
            correct: 'by',
            why: 'เพราะน้ำท่วมเป็นตัวที่ทำให้ปิด จึงใช้ by ส่วน on บอกวัน เช่น The city was closed on Monday.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'เลือกว่าทำเองหรือถูกทำ',
          text: 'ภาษาไทยไม่บอกชัด จึงต้องถามตัวเองทุกครั้ง',
          points: [
            'เคล็ดลับ: ถามว่า *"ประธานทำเองได้ไหม"* ทำเองใช้กริยาธรรมดา ทำเองไม่ได้ใช้ is, are กับช่อง 3',
            'โทรศัพท์ขายตัวเองไม่ได้ จึงเป็น The phone *is sold* here. (โทรศัพท์เครื่องนี้ขายที่นี่)',
            'ระวัง: happen, arrive, come, go ไม่มีรูปถูกทำ เช่น The bus *arrived*. ไม่ใช่ The bus was arrived.'
          ]
        }
      ],
      questions: [
        {
          id: '20-07',
          rule: 'act-or-pass',
          text: 'The company ___ coffee to Japan.',
          thai: 'บริษัทส่งออกกาแฟไปญี่ปุ่น',
          choices: ['is exported', 'exports'],
          correct: 'exports',
          why: 'เพราะบริษัทเป็นผู้ส่งออกเอง จึงใช้กริยาธรรมดา ถ้าเอากาแฟเป็นประธานใช้ is exported เช่น Coffee is exported to Japan.',
          retry: {
            id: '20-07r',
            rule: 'act-or-pass',
            text: 'Customers ___ these products online.',
            thai: 'ลูกค้าซื้อสินค้าเหล่านี้ทางออนไลน์',
            choices: ['buy', 'are bought'],
            correct: 'buy',
            why: 'เพราะลูกค้าเป็นผู้ซื้อเอง จึงใช้กริยาธรรมดา ถ้าเอาสินค้าเป็นประธานใช้ are bought เช่น These products are bought online.'
          }
        },
        {
          id: '20-08',
          rule: 'act-or-pass',
          text: 'The email ___ last night.',
          thai: 'อีเมลส่งไปเมื่อคืน',
          choices: ['was sent', 'sent'],
          correct: 'was sent',
          why: 'เพราะอีเมลส่งตัวเองไม่ได้ ต้องมีคนส่ง จึงใช้ was sent ถ้าเอาคนเป็นประธานใช้ sent เช่น I sent the email last night.',
          retry: {
            id: '20-08r',
            rule: 'act-or-pass',
            text: 'My car ___ in this factory.',
            thai: 'รถของฉันผลิตในโรงงานนี้',
            choices: ['made', 'was made'],
            correct: 'was made',
            why: 'เพราะรถผลิตตัวเองไม่ได้ จึงใช้ was made ถ้าเอาคนเป็นประธานใช้ made เช่น They made my car in this factory.'
          }
        },
        {
          id: '20-09',
          rule: 'pass-never',
          text: 'The ship ___ last night.',
          thai: 'เรือมาถึงเมื่อคืน',
          choices: ['was arrived', 'arrived'],
          correct: 'arrived',
          why: 'เพราะเรือมาถึงเอง ไม่มีใครทำให้ถูกมาถึง arrive จึงไม่มีรูป was arrived ต่างจาก send เช่น The ship was sent last night.',
          retry: {
            id: '20-09r',
            rule: 'pass-never',
            text: 'The storm ___ last week.',
            thai: 'พายุเกิดขึ้นเมื่อสัปดาห์ที่แล้ว',
            choices: ['happened', 'was happened'],
            correct: 'happened',
            why: 'เพราะพายุเกิดขึ้นเอง happen จึงไม่มีรูป was happened ต่างจาก close เช่น The road was closed last week.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องกาแฟจากภูเขา',
          text: 'เรื่องนี้แต่งขึ้น อ่านแล้วแยกว่าใครทำ หรืออะไรถูกทำ ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `This coffee is grown on a mountain in Thailand. It is sent to a factory in the city, and then it is sold in many countries.
Last year a tax was changed in one country, so the coffee is more expensive there now.
The company has made a new product. It is cheaper, and it is sold online. Many customers like it.`,
      passageThai: `กาแฟนี้ปลูกบนภูเขาในประเทศไทย แล้วส่งไปที่โรงงานในเมือง จากนั้นขายในหลายประเทศ
ปีที่แล้วมีการเปลี่ยนภาษีในประเทศหนึ่ง ตอนนี้กาแฟที่นั่นจึงแพงขึ้น
บริษัททำสินค้าใหม่ออกมาแล้ว ราคาถูกกว่า และขายทางออนไลน์ ลูกค้าหลายคนชอบ`,
      questions: [
        {
          id: '20-10',
          rule: 'read-detail',
          text: 'กาแฟนี้ปลูกที่ไหน',
          choices: ['ในเมือง', 'บนภูเขา'],
          correct: 'บนภูเขา',
          why: 'เพราะในเรื่องบอกว่า This coffee is grown on a mountain ส่วนในเมืองคือที่ตั้งของโรงงาน',
          retry: {
            id: '20-10r',
            rule: 'read-detail',
            text: 'กาแฟถูกส่งไปที่ไหนก่อนขาย',
            choices: ['โรงงาน', 'ตลาด'],
            correct: 'โรงงาน',
            why: 'เพราะในเรื่องบอกว่า It is sent to a factory แล้วจึง it is sold ในเรื่องไม่ได้พูดถึงตลาด'
          }
        },
        {
          id: '20-11',
          rule: 'read-detail',
          text: 'ทำไมกาแฟแพงขึ้นในประเทศหนึ่ง',
          choices: ['เพราะเปลี่ยนภาษี', 'เพราะโรงงานปิด'],
          correct: 'เพราะเปลี่ยนภาษี',
          why: 'เพราะในเรื่องบอกว่า a tax was changed แล้วใช้ so บอกผลว่ากาแฟแพงขึ้น ในเรื่องไม่ได้บอกว่าโรงงานปิด',
          retry: {
            id: '20-11r',
            rule: 'read-detail',
            text: 'สินค้าใหม่ขายที่ไหน',
            choices: ['ที่โรงงาน', 'ทางออนไลน์'],
            correct: 'ทางออนไลน์',
            why: 'เพราะในเรื่องบอกว่า it is sold online ส่วนโรงงานเป็นที่ที่กาแฟถูกส่งไป'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ได้ยิน by เมื่อไร คนที่อยู่หลัง by คือผู้ทำ',
          points: []
        }
      ],
      questions: [
        {
          id: '20-12',
          rule: 'listen-by',
          text: 'ใครเป็นคนช่วย',
          say: 'The doctor was helped by a robot.',
          thai: 'หมอได้รับความช่วยเหลือจากหุ่นยนต์',
          choices: ['หมอ', 'หุ่นยนต์'],
          correct: 'หุ่นยนต์',
          why: 'เพราะประโยคคือ The doctor was helped by a robot. หลัง by คือผู้ทำ ถ้าหมอเป็นคนช่วยจะเป็น The doctor helped a robot.',
          retry: {
            id: '20-12r',
            rule: 'listen-by',
            text: 'ใครเป็นคนส่งอีเมล',
            say: 'The email was sent by the customer.',
            thai: 'อีเมลถูกส่งโดยลูกค้า',
            choices: ['ลูกค้า', 'บริษัท'],
            correct: 'ลูกค้า',
            why: 'เพราะประโยคคือ The email was sent by the customer. หลัง by คือผู้ทำ ถ้าบริษัทส่งจะเป็น by the company'
          }
        },
        {
          id: '20-13',
          rule: 'listen-not',
          text: 'กาแฟนี้ขายทางออนไลน์ไหม',
          say: "This coffee isn't sold online.",
          thai: 'กาแฟนี้ไม่ได้ขายทางออนไลน์',
          choices: ['ขาย', 'ไม่ได้ขาย'],
          correct: 'ไม่ได้ขาย',
          why: "เพราะประโยคคือ This coffee isn't sold online. ได้ยิน isn't คือไม่ ถ้าขายจะเป็น This coffee is sold online.",
          retry: {
            id: '20-13r',
            rule: 'listen-not',
            text: 'สินค้าเหล่านี้ผลิตที่นี่ไหม',
            say: "These products aren't made here.",
            thai: 'สินค้าเหล่านี้ไม่ได้ผลิตที่นี่',
            choices: ['ไม่ได้ผลิตที่นี่', 'ผลิตที่นี่'],
            correct: 'ไม่ได้ผลิตที่นี่',
            why: "เพราะประโยคคือ These products aren't made here. ได้ยิน aren't คือไม่ ถ้าผลิตที่นี่จะเป็น These products are made here."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 19, 18 และ 17',
          points: []
        }
      ],
      questions: [
        {
          id: '20-t01',
          rule: 'pass-be',
          text: 'Eggs ___ sold at this market.',
          thai: 'ไข่มีขายที่ตลาดนี้',
          choices: ['is', 'are', 'be'],
          correct: 'are',
          why: 'เพราะ Eggs คือหลายสิ่ง และไข่ถูกขาย จึงใช้ are sold ส่วนสิ่งเดียวใช้ is เช่น Coffee is sold at this market.'
        },
        {
          id: '20-t02',
          rule: 'pass-form',
          text: 'New products are ___ every month.',
          thai: 'สินค้าใหม่ถูกนำเข้าทุกเดือน',
          choices: ['imported', 'import', 'imports'],
          correct: 'imported',
          why: 'เพราะสินค้าถูกนำเข้า หลัง are จึงใช้ช่อง 3 ถ้าบริษัทเป็นผู้ทำใช้ imports เช่น The company imports new products.'
        },
        {
          id: '20-t03',
          rule: 'pass-special',
          text: 'This story was ___ by a child.',
          thai: 'เรื่องนี้เขียนโดยเด็กคนหนึ่ง',
          choices: ['wrote', 'write', 'written'],
          correct: 'written',
          why: 'เพราะเรื่องถูกเขียน หลัง was ใช้ช่อง 3 คือ written ส่วน wrote เป็นช่อง 2 เช่น A child wrote this story.'
        },
        {
          id: '20-t04',
          rule: 'pass-past',
          text: 'The park ___ opened last year.',
          thai: 'สวนสาธารณะเปิดเมื่อปีที่แล้ว',
          choices: ['is', 'was', 'were'],
          correct: 'was',
          why: 'เพราะ last year คือผ่านไปแล้ว และ The park คือสิ่งเดียว จึงใช้ was ส่วนหลายสิ่งใช้ were เช่น The parks were opened last year.'
        },
        {
          id: '20-t05',
          rule: 'pass-by',
          text: 'These photos were taken ___ a reporter.',
          thai: 'รูปเหล่านี้ถ่ายโดยนักข่าว',
          choices: ['by', 'at', 'in'],
          correct: 'by',
          why: 'เพราะนักข่าวเป็นผู้ถ่าย จึงใช้ by ส่วน at บอกสถานที่ เช่น These photos were taken at the station.'
        },
        {
          id: '20-t06',
          rule: 'act-or-pass',
          text: 'ประโยคไหนถูก',
          thai: 'รถคันนี้ผลิตในประเทศไทย',
          choices: ['This car made in Thailand.', 'This car is make in Thailand.', 'This car is made in Thailand.'],
          correct: 'This car is made in Thailand.',
          why: 'เพราะรถผลิตตัวเองไม่ได้ จึงต้องมีทั้ง is และช่อง 3 คือ made ถ้าเอาคนเป็นประธานไม่ใช้ is เช่น They make this car in Thailand.'
        },
        {
          id: '20-t07',
          rule: 'pass-never',
          text: 'What ___ at the factory last night?',
          thai: 'เมื่อคืนเกิดอะไรขึ้นที่โรงงาน',
          choices: ['was happened', 'happened', 'is happened'],
          correct: 'happened',
          why: 'เพราะเรื่องเกิดขึ้นเอง happen จึงไม่มีรูป was happened ต่างจาก make เช่น What was made at the factory?'
        },
        {
          id: '20-t08',
          rule: 'perf-special',
          text: 'The ship has ___.',
          thai: 'เรือออกไปแล้ว',
          choices: ['gone', 'went', 'go'],
          correct: 'gone',
          why: 'เพราะหลัง has ใช้ช่อง 3 คือ gone ส่วน went เป็นช่อง 2 ใช้กับอดีต เช่น The ship went to Japan last week.'
        },
        {
          id: '20-t09',
          rule: 'conj-so',
          text: 'The bus was full, ___ we waited for a new bus.',
          thai: 'รถเมล์เต็ม พวกเราจึงรอคันใหม่',
          choices: ['because', 'or', 'so'],
          correct: 'so',
          why: 'เพราะการรอคันใหม่เป็นผล ข้างหน้าผลใช้ so ถ้าเอาเหตุไว้ข้างหลังใช้ because เช่น We waited because the bus was full.'
        },
        {
          id: '20-t10',
          rule: 'adv-ly',
          text: 'They work ___ in the factory.',
          thai: 'พวกเขาทำงานอย่างปลอดภัยในโรงงาน',
          choices: ['safe', 'safely', 'safes'],
          correct: 'safely',
          why: 'เพราะ work เป็นกริยาหลัก และเราบอกว่าทำงานอย่างไร จึงใช้ ly ถ้าอยู่หลัง is ใช้ safe เช่น The factory is safe.'
        }
      ]
    }
  ]
};
