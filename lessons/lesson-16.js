// เนื้อหาบทที่ 16 ราคาและค่าใช้จ่ายทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[16] = {
  title: 'การเปรียบเทียบ และ much / many',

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
        { word: 'rent', meaning: 'ค่าเช่า' },
        { word: 'bill', meaning: 'บิล ใบแจ้งค่าใช้จ่าย' },
        { word: 'salary', meaning: 'เงินเดือน' },
        { word: 'month', meaning: 'เดือน' },
        { word: 'save', meaning: 'ประหยัด เก็บเงิน' },
        { word: 'big', meaning: 'ใหญ่' },
        { word: 'small', meaning: 'เล็ก' },
        { word: 'easy', meaning: 'ง่าย' },
        { word: 'difficult', meaning: 'ยาก' },
        { word: 'than', meaning: 'กว่า ใช้ตอนเปรียบเทียบ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: '"กว่า" ด้วย er',
          text: 'คำสั้นเติม er แล้วตามด้วย than ใช้เทียบ 2 สิ่ง คำสั้นคือคำพยางค์เดียว หรือคำ 2 พยางค์ที่ลงท้ายด้วย y',
          points: [
            'My phone is old*er than* your phone. (โทรศัพท์ของฉันเก่ากว่าของคุณ)',
            'คำพยางค์เดียวที่ลงท้ายด้วยสระ 1 ตัวและพยัญชนะ 1 ตัว เพิ่มตัวท้ายอีกตัว เช่น hot เป็น hot*ter* แต่ cheap มีสระ 2 ตัว จึงเป็น cheap*er*',
            'ลงท้ายด้วย y เปลี่ยนเป็น ier เช่น busy เป็น bus*ier*'
          ],
          form: [
            'A + is, are + คำสั้นเติม er + than + B'
          ]
        }
      ],
      questions: [
        {
          id: '16-01',
          rule: 'er-than',
          text: 'This shop is ___ than that shop.',
          thai: 'ร้านนี้ราคาถูกกว่าร้านนั้น',
          choices: ['cheap', 'cheaper'],
          correct: 'cheaper',
          why: 'เพราะเทียบ 2 ร้านและมี than จึงเติม er ถ้าไม่ได้เทียบไม่ต้องเติม เช่น This shop is cheap.',
          retry: {
            id: '16-01r',
            rule: 'er-than',
            text: 'My house is ___ than your house.',
            thai: 'บ้านของฉันเล็กกว่าบ้านของคุณ',
            choices: ['smaller', 'small'],
            correct: 'smaller',
            why: 'เพราะเทียบ 2 หลังและมี than จึงเติม er ถ้าไม่ได้เทียบไม่ต้องเติม เช่น My house is small.'
          }
        },
        {
          id: '16-02',
          rule: 'er-spell',
          text: 'This car is ___ than that car.',
          thai: 'รถคันนี้ใหญ่กว่าคันนั้น',
          choices: ['biger', 'bigger'],
          correct: 'bigger',
          why: 'เพราะ big เป็นคำสั้นที่ต้องเพิ่ม g อีกตัวก่อนเติม er ต่างจาก small ที่เติมได้เลย เป็น smaller',
          retry: {
            id: '16-02r',
            rule: 'er-spell',
            text: 'This app is ___ than that app.',
            thai: 'แอปนี้ง่ายกว่าแอปนั้น',
            choices: ['easyer', 'easier'],
            correct: 'easier',
            why: 'เพราะ easy ลงท้ายด้วย y จึงเปลี่ยนเป็น ier ต่างจาก cheap ที่เติมได้เลย เป็น cheaper'
          }
        },
        {
          id: '16-03',
          rule: 'er-than',
          text: 'The bus is cheaper ___ the train.',
          thai: 'รถเมล์ถูกกว่ารถไฟ',
          choices: ['then', 'than'],
          correct: 'than',
          why: 'เพราะ "กว่า" ใช้ than ส่วน then แปลว่า แล้วก็ ใช้เล่าลำดับ เช่น Then we took the train.',
          retry: {
            id: '16-03r',
            rule: 'er-than',
            text: 'The rent here is higher ___ the rent in my city.',
            thai: 'ค่าเช่าที่นี่สูงกว่าค่าเช่าในเมืองของฉัน',
            choices: ['than', 'that'],
            correct: 'than',
            why: 'เพราะ "กว่า" ใช้ than ส่วน that แปลว่า นั้น เช่น That rent is high.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: '"กว่า" ด้วย more และคำพิเศษ',
          text: 'คำที่ยาวกว่านั้นส่วนใหญ่ไม่เติม er แต่ใส่ more ข้างหน้า',
          points: [
            'This photo is *more beautiful than* that photo. (beautiful แปลว่า สวย)',
            'เลือกอย่างเดียว ใช้ er แล้วไม่ใส่ more อีก',
            'good กับ bad เป็นคำพิเศษ ต้องจำ กดที่คำเพื่อฟังทั้งคู่'
          ],
          form: [
            'A + is, are + more + คำยาว + than + B'
          ]
        }
      ],
      vocab: [
        { word: 'good, better', meaning: 'ดี, ดีกว่า' },
        { word: 'bad, worse', meaning: 'แย่, แย่กว่า' }
      ],
      questions: [
        {
          id: '16-04',
          rule: 'more-long',
          text: 'This hotel is ___ than that hotel.',
          thai: 'โรงแรมนี้แพงกว่าโรงแรมนั้น',
          choices: ['expensiver', 'more expensive'],
          correct: 'more expensive',
          why: 'เพราะ expensive เป็นคำยาว จึงใส่ more ข้างหน้า ต่างจากคำสั้น เช่น This hotel is cheaper than that hotel.',
          retry: {
            id: '16-04r',
            rule: 'more-long',
            text: 'My new job is ___ than my old job.',
            thai: 'งานใหม่ของฉันยากกว่างานเก่า',
            choices: ['more difficult', 'difficulter'],
            correct: 'more difficult',
            why: 'เพราะ difficult เป็นคำยาว จึงใส่ more ข้างหน้า ต่างจาก easy ที่เปลี่ยนเป็น easier'
          }
        },
        {
          id: '16-05',
          rule: 'er-special',
          text: 'This phone is ___ than my old phone.',
          thai: 'โทรศัพท์เครื่องนี้ดีกว่าเครื่องเก่าของฉัน',
          choices: ['better', 'gooder'],
          correct: 'better',
          why: 'เพราะ good เป็นคำพิเศษ เปลี่ยนเป็น better ไม่เติม er ต่างจาก old ที่เป็น older',
          retry: {
            id: '16-05r',
            rule: 'er-special',
            text: 'The weather today is ___ than yesterday.',
            thai: 'วันนี้อากาศแย่กว่าเมื่อวาน',
            choices: ['badder', 'worse'],
            correct: 'worse',
            why: 'เพราะ bad เป็นคำพิเศษ เปลี่ยนเป็น worse ไม่เติม er ต่างจาก hot ที่เป็น hotter'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: '"ที่สุด"',
          text: 'ใช้เมื่อเทียบตั้งแต่ 3 สิ่งขึ้นไป และใส่ the ข้างหน้าเสมอ',
          pictures: [
            { file: 'pictures/big.svg', word: 'big', meaning: 'ใหญ่', alt: 'บ้านหลังแรก เล็กกว่าอีก 2 หลัง' },
            { file: 'pictures/bigger.svg', word: 'bigger', meaning: 'ใหญ่กว่า', alt: 'บ้านหลังที่ 2 ใหญ่กว่าหลังแรก' },
            { file: 'pictures/biggest.svg', word: 'the biggest', meaning: 'ใหญ่ที่สุด', alt: 'บ้านหลังที่ 3 ใหญ่ที่สุด' }
          ],
          points: [
            'คำสั้นเติม est เช่น *the* old*est* car (รถที่เก่าที่สุด)',
            'คำยาวใส่ most เช่น *the most beautiful* beach (ชายหาดที่สวยที่สุด)',
            'คำพิเศษ: good เป็น *the best* (ดีที่สุด), bad เป็น *the worst* (แย่ที่สุด)'
          ],
          form: [
            'คำสั้น: the + คำเติม est',
            'คำยาว: the most + คำยาว'
          ]
        }
      ],
      questions: [
        {
          id: '16-06',
          rule: 'est-most',
          text: 'This is the ___ shop in the city.',
          thai: 'นี่คือร้านที่ถูกที่สุดในเมือง',
          choices: ['cheaper', 'cheapest'],
          correct: 'cheapest',
          why: 'เพราะเทียบกับทุกร้านในเมืองและมี the จึงใช้ cheapest ถ้าเทียบแค่ 2 ร้านใช้ cheaper than เช่น This shop is cheaper than that shop.',
          retry: {
            id: '16-06r',
            rule: 'est-most',
            text: 'It is the ___ house on this road.',
            thai: 'มันคือบ้านที่ใหญ่ที่สุดบนถนนนี้',
            choices: ['biggest', 'bigger'],
            correct: 'biggest',
            why: 'เพราะเทียบกับทุกหลังบนถนนและมี the จึงใช้ biggest ถ้าเทียบแค่ 2 หลังใช้ bigger than เช่น This house is bigger than that house.'
          }
        },
        {
          id: '16-07',
          rule: 'est-most',
          text: 'It is the ___ hotel in Phuket.',
          thai: 'มันคือโรงแรมที่แพงที่สุดในภูเก็ต',
          choices: ['more expensive', 'most expensive'],
          correct: 'most expensive',
          why: 'เพราะเทียบกับทุกโรงแรมและมี the จึงใช้ most ถ้าเทียบแค่ 2 แห่งใช้ more เช่น This hotel is more expensive than that hotel.',
          retry: {
            id: '16-07r',
            rule: 'est-most',
            text: 'This is the ___ job in my team.',
            thai: 'นี่คืองานที่ยากที่สุดในทีมของฉัน',
            choices: ['most difficult', 'more difficult'],
            correct: 'most difficult',
            why: 'เพราะเทียบกับทุกงานในทีมและมี the จึงใช้ most ถ้าเทียบแค่ 2 งานใช้ more เช่น This job is more difficult than that job.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'How much / How many',
          text: 'ใช้วิธีเช็กนับได้ นับไม่ได้ จากบทที่ 9',
          points: [
            'นับได้ ใช้ many กับคำที่เป็นหลายอย่าง: How *many cars* are there? (มีรถกี่คัน)',
            'นับไม่ได้ ใช้ much: How *much rice* is there? (มีข้าวเท่าไร)',
            'ถามราคา ใช้ How *much* เสมอ: How *much* is this bag? (ถุงใบนี้ราคาเท่าไร)'
          ],
          form: [
            'นับได้: How many + คำนามหลายสิ่ง',
            'นับไม่ได้: How much + คำนาม'
          ]
        }
      ],
      questions: [
        {
          id: '16-08',
          rule: 'much-many',
          text: 'How ___ bills are there?',
          thai: 'มีบิลกี่ใบ',
          choices: ['much', 'many'],
          correct: 'many',
          why: 'เพราะ bills นับได้ เช่น 2 bills จึงใช้ many ส่วนคำที่นับไม่ได้ใช้ much เช่น How much money is there?',
          retry: {
            id: '16-08r',
            rule: 'much-many',
            text: 'How ___ water is there?',
            thai: 'มีน้ำเท่าไร',
            choices: ['many', 'much'],
            correct: 'much',
            why: 'เพราะ water นับไม่ได้ จึงใช้ much ส่วนคำที่นับได้ใช้ many เช่น How many boxes are there?'
          }
        },
        {
          id: '16-09',
          rule: 'much-many',
          text: 'How ___ is the rent?',
          thai: 'ค่าเช่าเท่าไร',
          choices: ['much', 'many'],
          correct: 'much',
          why: 'เพราะถามราคาใช้ How much เสมอ ส่วนถามจำนวนของที่นับได้ใช้ many เช่น How many houses are there?',
          retry: {
            id: '16-09r',
            rule: 'much-many',
            text: 'How ___ people are there in your house?',
            thai: 'บ้านของคุณมีกี่คน',
            choices: ['much', 'many'],
            correct: 'many',
            why: 'เพราะ people คือหลายคน นับได้ จึงใช้ many ส่วนถามราคาใช้ much เช่น How much is your house?'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านแล้วเปรียบเทียบ',
          text: 'บ้าน 2 หลังอยู่คนละถนน อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'a month', meaning: 'ต่อเดือน (ตามหลังราคา)' }
      ],
      passage: `My mother and I saw 2 houses last week. The house on River Road is bigger, and the rent is 9,000 baht a month. The house on Park Road is smaller and older, but it is cleaner. The rent is 6,000 baht a month.
My salary is not high, and I must save money. We are going to take the house on Park Road.`,
      passageThai: `สัปดาห์ที่แล้วแม่กับฉันไปดูบ้าน 2 หลัง บ้านบนถนน River ใหญ่กว่า ค่าเช่าเดือนละ 9,000 บาท บ้านบนถนน Park เล็กกว่าและเก่ากว่า แต่สะอาดกว่า ค่าเช่าเดือนละ 6,000 บาท
เงินเดือนของฉันไม่สูง และฉันต้องเก็บเงิน พวกเราจะเช่าบ้านบนถนน Park`,
      questions: [
        {
          id: '16-10',
          rule: 'read-detail',
          text: 'บ้านหลังไหนค่าเช่าถูกกว่า',
          choices: ['River Road', 'Park Road'],
          correct: 'Park Road',
          why: 'เพราะ Park Road ค่าเช่า 6,000 บาท ส่วน River Road ค่าเช่า 9,000 บาท ในเรื่องไม่ได้บอกตรง ๆ ต้องเทียบตัวเลขเอง',
          retry: {
            id: '16-10r',
            rule: 'read-detail',
            text: 'บ้านหลังไหนสะอาดกว่า',
            choices: ['River Road', 'Park Road'],
            correct: 'Park Road',
            why: 'เพราะในเรื่องบอกว่า The house on Park Road is smaller and older, but it is cleaner. ส่วน River Road บอกแค่ว่าใหญ่กว่า'
          }
        },
        {
          id: '16-11',
          rule: 'read-detail',
          text: 'ทำไมฉันเลือกบ้านบนถนน Park',
          choices: ['ต้องเก็บเงิน', 'บ้านใหญ่กว่า'],
          correct: 'ต้องเก็บเงิน',
          why: 'เพราะในเรื่องบอกว่า I must save money. ส่วนบ้านที่ใหญ่กว่าคือ River Road',
          retry: {
            id: '16-11r',
            rule: 'read-detail',
            text: 'เงินเดือนของฉันเป็นอย่างไร',
            choices: ['สูง', 'ไม่สูง'],
            correct: 'ไม่สูง',
            why: 'เพราะในเรื่องบอกว่า My salary is not high ฉันจึงต้องเก็บเงิน'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตัวเลข 13 กับ 30 หรือ 15 กับ 50 เสียงคล้ายกัน แบบ teen ลงเสียงหนักท้ายคำ แบบ ty ลงเสียงหนักต้นคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'thirteen', meaning: '13' },
        { word: 'thirty', meaning: '30' },
        { word: 'fifteen', meaning: '15' },
        { word: 'fifty', meaning: '50' }
      ],
      questions: [
        {
          id: '16-12',
          rule: 'listen-compare',
          text: 'อะไรแพงกว่า',
          say: 'The train is more expensive than the bus.',
          thai: 'รถไฟแพงกว่ารถเมล์',
          choices: ['รถไฟ', 'รถเมล์'],
          correct: 'รถไฟ',
          why: 'เพราะประโยคคือ The train is more expensive than the bus. สิ่งที่พูดก่อนคือสิ่งที่แพงกว่า ถ้ารถเมล์แพงกว่าจะเป็น The bus is more expensive than the train.',
          retry: {
            id: '16-12r',
            rule: 'listen-compare',
            text: 'อะไรถูกกว่า',
            say: 'Oranges are cheaper than eggs today.',
            thai: 'วันนี้ส้มถูกกว่าไข่',
            choices: ['ไข่', 'ส้ม'],
            correct: 'ส้ม',
            why: 'เพราะประโยคคือ Oranges are cheaper than eggs today. สิ่งที่พูดก่อนคือสิ่งที่ถูกกว่า ถ้าไข่ถูกกว่าจะเป็น Eggs are cheaper than oranges.'
          }
        },
        {
          id: '16-13',
          rule: 'listen-number',
          text: 'บิลราคาเท่าไร',
          say: 'The bill is fifty baht.',
          thai: 'บิลราคา 50 บาท',
          choices: ['15 บาท', '50 บาท'],
          correct: '50 บาท',
          why: 'เพราะประโยคคือ The bill is fifty baht. ได้ยิน fifty ลงเสียงหนักต้นคำคือ 50 ส่วน 15 คือ fifteen ลงเสียงหนักท้ายคำ',
          retry: {
            id: '16-13r',
            rule: 'listen-number',
            text: 'ถุงราคาเท่าไร',
            say: 'The bag is thirteen baht.',
            thai: 'ถุงราคา 13 บาท',
            choices: ['13 บาท', '30 บาท'],
            correct: '13 บาท',
            why: 'เพราะประโยคคือ The bag is thirteen baht. ได้ยิน thirteen ลงเสียงหนักท้ายคำคือ 13 ส่วน 30 คือ thirty ลงเสียงหนักต้นคำ'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 15, 14 และ 13',
          points: []
        }
      ],
      questions: [
        {
          id: '16-t01',
          rule: 'er-than',
          text: 'This bill is ___ than my old bill.',
          thai: 'บิลนี้สูงกว่าบิลเก่าของฉัน',
          choices: ['high', 'higher', 'highest'],
          correct: 'higher',
          why: 'เพราะเทียบ 2 ใบและมี than จึงใช้ higher ถ้าสูงที่สุดจากทุกใบใช้ the highest เช่น This is the highest bill.'
        },
        {
          id: '16-t02',
          rule: 'er-spell',
          text: 'This job is ___ than that job.',
          thai: 'งานนี้ง่ายกว่างานนั้น',
          choices: ['easyer', 'easier', 'easiest'],
          correct: 'easier',
          why: 'เพราะเทียบ 2 งาน และ easy ลงท้ายด้วย y จึงเปลี่ยนเป็น ier ถ้าง่ายที่สุดใช้ the easiest เช่น This is the easiest job.'
        },
        {
          id: '16-t03',
          rule: 'more-long',
          text: 'This bag is ___ than that bag.',
          thai: 'ถุงใบนี้แพงกว่าใบนั้น',
          choices: ['expensiver', 'more expensive', 'most expensive'],
          correct: 'more expensive',
          why: 'เพราะเทียบ 2 ใบ และ expensive เป็นคำยาว จึงใช้ more ถ้าแพงที่สุดใช้ the most expensive เช่น This is the most expensive bag.'
        },
        {
          id: '16-t04',
          rule: 'er-special',
          text: 'My new job is ___ than my old job.',
          thai: 'งานใหม่ของฉันดีกว่างานเก่า',
          choices: ['good', 'gooder', 'better'],
          correct: 'better',
          why: 'เพราะเทียบ 2 งาน และ good เปลี่ยนเป็น better ถ้าดีที่สุดใช้ the best เช่น This is the best job.'
        },
        {
          id: '16-t05',
          rule: 'est-most',
          text: 'This is the ___ hotel on the island.',
          thai: 'นี่คือโรงแรมที่เล็กที่สุดบนเกาะ',
          choices: ['small', 'smaller', 'smallest'],
          correct: 'smallest',
          why: 'เพราะเทียบกับทุกโรงแรมบนเกาะและมี the จึงใช้ smallest ถ้าเทียบแค่ 2 แห่งใช้ smaller than เช่น This hotel is smaller than that hotel.'
        },
        {
          id: '16-t06',
          rule: 'much-many',
          text: 'How ___ money is there in the bag?',
          thai: 'มีเงินในกระเป๋าเท่าไร',
          choices: ['many', 'much', 'any'],
          correct: 'much',
          why: 'เพราะ money นับไม่ได้ จึงใช้ much ส่วนคำที่นับได้ใช้ many เช่น How many tickets are there?'
        },
        {
          id: '16-t07',
          rule: 'er-than',
          text: 'ประโยคไหนถูก',
          thai: 'ไข่ถูกกว่าส้ม',
          choices: ['Eggs are more cheaper than oranges.', 'Eggs are cheaper than oranges.', 'Eggs are cheaper then oranges.'],
          correct: 'Eggs are cheaper than oranges.',
          why: 'เพราะใช้ er แล้วไม่ใส่ more อีก และ "กว่า" ใช้ than ไม่ใช่ then ต่างจากคำยาวที่ใช้ more เช่น Eggs are more expensive than oranges.'
        },
        {
          id: '16-t08',
          rule: 'will-be',
          text: 'The prices will ___ high next year.',
          thai: 'ปีหน้าราคาจะสูง',
          choices: ['are', 'be', 'were'],
          correct: 'be',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง will จึงใส่ be ถ้าเป็นตอนนี้ใช้ are เช่น The prices are high now.'
        },
        {
          id: '16-t09',
          rule: 'didnt',
          text: 'I ___ save money last month.',
          thai: 'เดือนที่แล้วฉันไม่ได้เก็บเงิน',
          choices: ["didn't", "don't", "wasn't"],
          correct: "didn't",
          why: "เพราะ last month คือผ่านไปแล้ว และ save เป็นกริยาหลัก จึงใช้ didn't ถ้าไม่เก็บเป็นประจำใช้ don't เช่น I don't save money every month."
        },
        {
          id: '16-t10',
          rule: 'past-irregular',
          text: 'She ___ rice at the market yesterday.',
          thai: 'เมื่อวานเธอซื้อข้าวที่ตลาด',
          choices: ['buys', 'buyed', 'bought'],
          correct: 'bought',
          why: 'เพราะ yesterday คือทำไปแล้ว และ buy เปลี่ยนเป็น bought ถ้าซื้อเป็นประจำใช้ buys เช่น She buys rice every month.'
        }
      ]
    }
  ]
};
