// เนื้อหาบทที่ 12 การแข่งขันทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[12] = {
  title: 'อดีตเติม ed',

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
        { word: 'play', meaning: 'เล่น' },
        { word: 'kick', meaning: 'เตะ' },
        { word: 'jump', meaning: 'กระโดด' },
        { word: 'start', meaning: 'เริ่ม' },
        { word: 'finish', meaning: 'จบ เสร็จ' },
        { word: 'match', meaning: 'การแข่งขัน' },
        { word: 'player', meaning: 'ผู้เล่น' },
        { word: 'ball', meaning: 'ลูกบอล' },
        { word: 'goal', meaning: 'ประตู การทำประตูได้' },
        { word: 'fan', meaning: 'แฟนกีฬา คนที่มาเชียร์' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'เล่าเรื่องที่ทำไปแล้ว',
          text: 'กริยาหลักส่วนใหญ่เติม ed และใช้เหมือนกันทุกประธาน',
          points: [
            'I jump*ed*. / She jump*ed*. / They jump*ed*. ใช้รูปเดียวกันหมด',
            'มี ed แล้ว ไม่ต้องเติม s แม้ประธานเป็นคนเดียว',
            'มักมีคำบอกเวลา เช่น yesterday, last night, last week'
          ],
          form: [
            'ทำไปแล้ว: ประธาน + V2 (เติม ed)'
          ]
        }
      ],
      questions: [
        {
          id: '12-01',
          rule: 'past-ed',
          text: 'We ___ football yesterday.',
          thai: 'เมื่อวานพวกเราเล่นฟุตบอล',
          choices: ['play', 'played'],
          correct: 'played',
          why: 'เพราะ yesterday คือทำไปแล้ว จึงเติม ed ถ้าเล่นเป็นประจำไม่เติม เช่น We play football every day.',
          retry: {
            id: '12-01r',
            rule: 'past-ed',
            text: 'I ___ TV last night.',
            thai: 'เมื่อคืนฉันดูทีวี',
            choices: ['watched', 'watch'],
            correct: 'watched',
            why: 'เพราะ last night คือทำไปแล้ว จึงเติม ed ถ้าดูเป็นประจำไม่เติม เช่น I watch TV every day.'
          }
        },
        {
          id: '12-02',
          rule: 'past-ed',
          text: "The match ___ at 7 o'clock last night.",
          thai: 'เมื่อคืนการแข่งขันเริ่มตอน 1 ทุ่ม',
          choices: ['starts', 'started'],
          correct: 'started',
          why: "เพราะ last night คือผ่านไปแล้ว จึงเติม ed ถ้าเริ่มเวลานี้เป็นประจำจึงเติม s เช่น The match starts at 7 o'clock every day.",
          retry: {
            id: '12-02r',
            rule: 'past-ed',
            text: 'My sister ___ the bank yesterday.',
            thai: 'เมื่อวานพี่สาวหรือน้องสาวของฉันโทรหาธนาคาร',
            choices: ['called', 'calls'],
            correct: 'called',
            why: 'เพราะ yesterday คือผ่านไปแล้ว จึงเติม ed ถ้าโทรเป็นประจำจึงเติม s เช่น My sister calls the bank every day.'
          }
        },
        {
          id: '12-03',
          rule: 'past-same',
          text: 'He ___ the ball yesterday.',
          thai: 'เมื่อวานเขาเตะบอล',
          choices: ['kicked', 'kickeds'],
          correct: 'kicked',
          why: 'เพราะมี ed แล้วไม่ต้องเติม s ทุกประธานใช้เหมือนกัน เช่น They kicked the ball yesterday.',
          retry: {
            id: '12-03r',
            rule: 'past-same',
            text: 'She ___ here last week.',
            thai: 'สัปดาห์ที่แล้วเธอทำงานที่นี่',
            choices: ['workeds', 'worked'],
            correct: 'worked',
            why: 'เพราะมี ed แล้วไม่ต้องเติม s ทุกประธานใช้เหมือนกัน เช่น I worked here last week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'เติม ed อย่างไร',
          text: 'ส่วนใหญ่เติม ed ได้เลย แต่บางคำต้องเปลี่ยนก่อน',
          points: [
            'ลงท้ายด้วย e เติมแค่ d เช่น change เป็น change*d*',
            'ลงท้ายด้วย y และตัวหน้า y ไม่ใช่ a, e, i, o, u เปลี่ยน y เป็น ied เช่น try (ลอง) เป็น tr*ied* แต่ play เป็น play*ed*',
            'คำพยางค์เดียวที่ลงท้ายด้วยสระ 1 ตัวและพยัญชนะ 1 ตัว เพิ่มตัวท้ายอีกตัว เช่น plan (วางแผน) เป็น plan*ned*',
            'ถ้ามีสระ 2 ตัวหรือพยัญชนะ 2 ตัว เติม ed ได้เลย เช่น wait เป็น wait*ed*, jump เป็น jump*ed*',
            'ยกเว้นคำที่ลงท้ายด้วย w, x, y ไม่ต้องเพิ่มตัวท้าย เช่น fix เป็น fix*ed*'
          ]
        }
      ],
      questions: [
        {
          id: '12-04',
          rule: 'ed-spell',
          text: 'He ___ the photo yesterday.',
          thai: 'เมื่อวานเขาแชร์รูป',
          choices: ['shareed', 'shared'],
          correct: 'shared',
          why: 'เพราะ share ลงท้ายด้วย e อยู่แล้ว จึงเติมแค่ d ต่างจาก open ที่เติม ed เช่น He opened the photo.',
          retry: {
            id: '12-04r',
            rule: 'ed-spell',
            text: 'She ___ my phone last night.',
            thai: 'เมื่อคืนเธอใช้โทรศัพท์ของฉัน',
            choices: ['used', 'useed'],
            correct: 'used',
            why: 'เพราะ use ลงท้ายด้วย e อยู่แล้ว จึงเติมแค่ d ต่างจาก fix ที่เติม ed เช่น She fixed my phone.'
          }
        },
        {
          id: '12-05',
          rule: 'ed-spell',
          text: 'เรียน (study): I ___ English last night.',
          thai: 'เมื่อคืนฉันเรียนภาษาอังกฤษ',
          choices: ['studyed', 'studied'],
          correct: 'studied',
          why: 'เพราะหน้า y คือ d ไม่ใช่ a, e, i, o, u จึงเปลี่ยน y เป็น ied ต่างจาก play ที่เป็น played',
          retry: {
            id: '12-05r',
            rule: 'ed-spell',
            text: 'ถือ (carry): He ___ my bag yesterday.',
            thai: 'เมื่อวานเขาถือกระเป๋าของฉัน',
            choices: ['carried', 'carryed'],
            correct: 'carried',
            why: 'เพราะหน้า y คือ r ไม่ใช่ a, e, i, o, u จึงเปลี่ยน y เป็น ied ต่างจาก play ที่เป็น played'
          }
        },
        {
          id: '12-06',
          rule: 'ed-spell',
          text: 'หยุด (stop): The bus ___ here last night.',
          thai: 'เมื่อคืนรถเมล์หยุดที่นี่',
          choices: ['stoped', 'stopped'],
          correct: 'stopped',
          why: 'เพราะ stop เป็นคำสั้นที่ต้องเพิ่ม p อีกตัวก่อนเติม ed ต่างจาก start ที่เติมได้เลย เป็น started',
          retry: {
            id: '12-06r',
            rule: 'ed-spell',
            text: 'ทำตก (drop): She ___ her phone yesterday.',
            thai: 'เมื่อวานเธอทำโทรศัพท์ตก',
            choices: ['dropped', 'droped'],
            correct: 'dropped',
            why: 'เพราะ drop เป็นคำสั้นที่ต้องเพิ่ม p อีกตัวก่อนเติม ed ต่างจาก open ที่เติมได้เลย เป็น opened'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'เลือกแบบไหนดี',
          text: 'ดูว่าเรื่องนั้นเกิดเมื่อไร',
          points: [
            'ทำเป็นประจำ: He *jumps* every day.',
            'กำลังทำตอนนี้: He *is jumping* now.',
            'ทำไปแล้ว: He *jumped* yesterday.'
          ],
          form: [
            'ทุกวัน: ประธาน + V1 (he, she, it เติม s/es)',
            'กำลังทำ: ประธาน + am, is, are + Ving',
            'ทำไปแล้ว: ประธาน + V2'
          ]
        }
      ],
      questions: [
        {
          id: '12-07',
          rule: 'which-time',
          text: 'ทุกวันนี้ยังทำอยู่: They ___ football every day.',
          thai: 'พวกเขาเล่นฟุตบอลทุกวัน',
          choices: ['play', 'played'],
          correct: 'play',
          why: 'เพราะทุกวันนี้ยังทำอยู่เป็นประจำ จึงใช้รูปเดิม ถ้าทำไปแล้วจบใช้ ed เช่น They played football yesterday.',
          retry: {
            id: '12-07r',
            rule: 'which-time',
            text: 'ทุกวันนี้ยังทำอยู่: My father ___ TV every day.',
            thai: 'พ่อของฉันดูทีวีทุกวัน',
            choices: ['watched', 'watches'],
            correct: 'watches',
            why: 'เพราะทุกวันนี้ยังทำอยู่เป็นประจำ จึงเติม es ถ้าทำไปแล้วจบใช้ ed เช่น My father watched TV last night.'
          }
        },
        {
          id: '12-08',
          rule: 'which-time',
          text: 'He ___ the ball now.',
          thai: 'ตอนนี้เขากำลังเตะบอล',
          choices: ['is kicking', 'kicked'],
          correct: 'is kicking',
          why: 'เพราะ now คือกำลังทำ จึงใช้ is กับ ing ถ้าทำไปแล้วใช้ ed เช่น He kicked the ball yesterday.',
          retry: {
            id: '12-08r',
            rule: 'which-time',
            text: 'We ___ the match last week.',
            thai: 'สัปดาห์ที่แล้วพวกเราดูการแข่งขัน',
            choices: ['are watching', 'watched'],
            correct: 'watched',
            why: 'เพราะ last week คือทำไปแล้ว จึงใช้ ed ถ้ากำลังดูตอนนี้จะเป็น We are watching the match now.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ed อ่านออกเสียงอย่างไร',
          text: 'รู้วิธีออกเสียง จะช่วยให้ฟังออกด้วย',
          points: [
            'กริยาลงท้ายด้วยเสียง t หรือ d อ่าน ed เพิ่มอีกพยางค์ คล้าย "อิด" เช่น visit (ไปเยี่ยม) เป็น visit*ed*',
            'กริยาอื่นไม่เพิ่มพยางค์ เสียง ed สั้นมาก คล้าย ท หรือ ด เบา ๆ เช่น jump*ed*, call*ed*'
          ]
        }
      ],
      questions: [
        {
          id: '12-09',
          rule: 'ed-sound',
          text: 'คำไหนอ่าน ed เพิ่มอีกพยางค์',
          choices: ['played', 'started'],
          correct: 'started',
          why: 'เพราะ start ลงท้ายด้วยเสียง t จึงอ่าน ed เป็นอีกพยางค์ ส่วน played ไม่เพิ่มพยางค์',
          retry: {
            id: '12-09r',
            rule: 'ed-sound',
            text: 'คำไหนอ่าน ed เพิ่มอีกพยางค์',
            choices: ['waited', 'watched'],
            correct: 'waited',
            why: 'เพราะ wait ลงท้ายด้วยเสียง t จึงอ่าน ed เป็นอีกพยางค์ ส่วน watched ไม่เพิ่มพยางค์'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องสั้น',
          text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `My brother plays football every day. Yesterday his team played a match in the park. The match started at 5 o'clock and finished at 7 o'clock. There were many fans. My brother kicked the ball, and it was a goal! My mother and I were at home. We watched the match on my phone.`,
      passageThai: `พี่ชายหรือน้องชายของฉันเล่นฟุตบอลทุกวัน เมื่อวานทีมของเขาแข่งในสวน การแข่งขันเริ่ม 5 โมงเย็นและจบตอน 1 ทุ่ม มีแฟนกีฬามากมาย พี่ชายหรือน้องชายของฉันเตะบอล แล้วเข้าประตู! แม่กับฉันอยู่ที่บ้าน พวกเราดูการแข่งขันในโทรศัพท์ของฉัน`,
      questions: [
        {
          id: '12-10',
          rule: 'read-detail',
          text: 'การแข่งขันจบตอนไหน',
          choices: ["5 o'clock", "7 o'clock"],
          correct: "7 o'clock",
          why: "เพราะในเรื่องบอกว่า finished at 7 o'clock ส่วน 5 o'clock คือเวลาเริ่ม: started at 5 o'clock",
          retry: {
            id: '12-10r',
            rule: 'read-detail',
            text: 'เมื่อวานทีมแข่งที่ไหน',
            choices: ['ในสวน', 'ที่บ้าน'],
            correct: 'ในสวน',
            why: 'เพราะในเรื่องบอกว่า his team played a match in the park ส่วนที่บ้านคือที่ที่แม่กับฉันอยู่'
          }
        },
        {
          id: '12-11',
          rule: 'read-detail',
          text: 'แม่กับฉันดูการแข่งขันอย่างไร',
          choices: ['ไปดูที่สวน', 'ดูในโทรศัพท์'],
          correct: 'ดูในโทรศัพท์',
          why: 'เพราะในเรื่องบอกว่า We watched the match on my phone. แม่กับฉันอยู่ที่บ้าน ไม่ได้ไปที่สวน',
          retry: {
            id: '12-11r',
            rule: 'read-detail',
            text: 'ใครเตะบอลเข้าประตู',
            choices: ['พี่ชายหรือน้องชาย', 'แฟนกีฬา'],
            correct: 'พี่ชายหรือน้องชาย',
            why: 'เพราะในเรื่องบอกว่า My brother kicked the ball, and it was a goal! ส่วนแฟนกีฬามาดูการแข่งขัน'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังคำบอกเวลา เพราะเสียง ed เบามาก',
          points: []
        }
      ],
      questions: [
        {
          id: '12-12',
          rule: 'listen-past',
          text: 'เรื่องนี้เป็นแบบไหน',
          say: 'She played football yesterday.',
          thai: 'เมื่อวานเธอเล่นฟุตบอล',
          choices: ['ทำไปแล้ว', 'ทำทุกวัน'],
          correct: 'ทำไปแล้ว',
          why: 'เพราะประโยคคือ She played football yesterday. ได้ยิน yesterday คือทำไปแล้ว ถ้าทำทุกวันจะเป็น She plays football every day.',
          retry: {
            id: '12-12r',
            rule: 'listen-past',
            text: 'เรื่องนี้เป็นแบบไหน',
            say: 'They watch the news every day.',
            thai: 'พวกเขาดูข่าวทุกวัน',
            choices: ['ทำไปแล้ว', 'ทำทุกวัน'],
            correct: 'ทำทุกวัน',
            why: 'เพราะประโยคคือ They watch the news every day. ได้ยิน every day คือทำทุกวัน ถ้าทำไปแล้วจะเป็น They watched the news yesterday.'
          }
        },
        {
          id: '12-13',
          rule: 'listen-action',
          text: 'ตอน 8 นาฬิกาเกิดอะไรขึ้น',
          say: "The match started at 8 o'clock.",
          thai: 'การแข่งขันเริ่ม 8 นาฬิกา',
          choices: ['การแข่งขันเริ่ม', 'การแข่งขันจบ'],
          correct: 'การแข่งขันเริ่ม',
          why: "เพราะประโยคคือ The match started at 8 o'clock. ได้ยิน started คือเริ่ม ถ้าจบจะเป็น The match finished at 8 o'clock.",
          retry: {
            id: '12-13r',
            rule: 'listen-action',
            text: 'เมื่อคืนเขาทำอะไร',
            say: 'He waited for the bus last night.',
            thai: 'เมื่อคืนเขารอรถเมล์',
            choices: ['รอรถเมล์', 'ล้างรถเมล์'],
            correct: 'รอรถเมล์',
            why: 'เพราะประโยคคือ He waited for the bus last night. ได้ยิน waited คือรอ ส่วนล้างคือ washed'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 11, 10 และ 9',
          points: []
        }
      ],
      questions: [
        {
          id: '12-t01',
          rule: 'past-ed',
          text: 'They ___ a match last night.',
          thai: 'เมื่อคืนพวกเขาแข่งหนึ่งนัด',
          choices: ['play', 'plays', 'played'],
          correct: 'played',
          why: 'เพราะ last night คือทำไปแล้ว จึงเติม ed ถ้าเล่นเป็นประจำใช้รูปเดิม เช่น They play football every day.'
        },
        {
          id: '12-t02',
          rule: 'past-ed',
          text: 'My sister ___ the ball yesterday.',
          thai: 'เมื่อวานพี่สาวหรือน้องสาวของฉันเตะบอล',
          choices: ['kick', 'kicks', 'kicked'],
          correct: 'kicked',
          why: 'เพราะ yesterday คือทำไปแล้ว จึงเติม ed ถ้าทำเป็นประจำจึงเติม s เช่น My sister kicks the ball every day.'
        },
        {
          id: '12-t03',
          rule: 'ed-spell',
          text: 'I ___ my password last week.',
          thai: 'สัปดาห์ที่แล้วฉันเปลี่ยนรหัสผ่าน',
          choices: ['changeed', 'changed', 'changied'],
          correct: 'changed',
          why: 'เพราะ change ลงท้ายด้วย e อยู่แล้ว จึงเติมแค่ d ต่างจาก call ที่เติม ed เป็น called'
        },
        {
          id: '12-t04',
          rule: 'ed-spell',
          text: 'เรียน (study): She ___ English yesterday.',
          thai: 'เมื่อวานเธอเรียนภาษาอังกฤษ',
          choices: ['studyed', 'studied', 'studies'],
          correct: 'studied',
          why: 'เพราะทำไปแล้ว และหน้า y คือ d จึงเปลี่ยน y เป็น ied ถ้าเรียนเป็นประจำใช้ studies เช่น She studies English every day.'
        },
        {
          id: '12-t05',
          rule: 'past-same',
          text: 'ประโยคไหนถูก',
          thai: 'เมื่อวานเขาเล่นฟุตบอล',
          choices: ['He played football yesterday.', 'He playeds football yesterday.', 'He is play football yesterday.'],
          correct: 'He played football yesterday.',
          why: 'เพราะทำไปแล้วใช้ played อย่างเดียว ไม่เติม s และไม่ใส่ is ถ้ากำลังเล่นตอนนี้จะเป็น He is playing football now.'
        },
        {
          id: '12-t06',
          rule: 'which-time',
          text: 'We ___ the match now.',
          thai: 'ตอนนี้พวกเรากำลังดูการแข่งขัน',
          choices: ['watched', 'watches', 'are watching'],
          correct: 'are watching',
          why: 'เพราะ now คือกำลังทำ จึงใช้ are กับ ing ถ้าทำไปแล้วใช้ ed เช่น We watched the match last night.'
        },
        {
          id: '12-t07',
          rule: 'ed-sound',
          text: 'คำไหนอ่าน ed เพิ่มอีกพยางค์',
          choices: ['kicked', 'waited', 'opened'],
          correct: 'waited',
          why: 'เพราะ wait ลงท้ายด้วยเสียง t จึงอ่าน ed เป็นอีกพยางค์ ส่วน kicked กับ opened ไม่เพิ่มพยางค์'
        },
        {
          id: '12-t08',
          rule: 'was-were',
          text: 'The fans ___ at the park last night.',
          thai: 'เมื่อคืนแฟนกีฬาอยู่ที่สวน',
          choices: ['are', 'was', 'were'],
          correct: 'were',
          why: 'เพราะ fans คือหลายคน และ last night คือผ่านไปแล้ว จึงใช้ were ถ้ามีคนเดียวใช้ was เช่น The player was at the park last night.'
        },
        {
          id: '12-t09',
          rule: 'ing-ask',
          text: '___ they playing now?',
          thai: 'ตอนนี้พวกเขากำลังเล่นไหม',
          choices: ['Are', 'Do', 'Is'],
          correct: 'Are',
          why: 'เพราะ playing เติม ing และ they คือหลายคน จึงถามด้วย Are ถ้าเป็นกริยารูปเดิมถามด้วย Do เช่น Do they play every day?'
        },
        {
          id: '12-t10',
          rule: 'there-not',
          text: "There aren't ___ balls in the box.",
          thai: 'ไม่มีลูกบอลในกล่องเลย',
          choices: ['a', 'an', 'any'],
          correct: 'any',
          why: "เพราะ balls คือหลายลูก จึงใช้ any ส่วน a ใช้กับลูกเดียว เช่น There isn't a ball in the box."
        }
      ]
    }
  ]
};
