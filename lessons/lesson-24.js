// เนื้อหาบทที่ 24 การสัมภาษณ์และข่าวโลก เรื่อง คน และประเทศทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[24] = {
  title: 'เล่าคำพูดคนอื่น (said that)',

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
        { word: 'interview', meaning: 'การสัมภาษณ์' },
        { word: 'government', meaning: 'รัฐบาล' },
        { word: 'leader', meaning: 'ผู้นำ' },
        { word: 'expert', meaning: 'ผู้เชี่ยวชาญ' },
        { word: 'election', meaning: 'การเลือกตั้ง' },
        { word: 'economy', meaning: 'เศรษฐกิจ' },
        { word: 'peace', meaning: 'สันติภาพ' },
        { word: 'agree', meaning: 'เห็นด้วย' },
        { word: 'announce', meaning: 'ประกาศ' },
        { word: 'explain', meaning: 'อธิบาย' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'said หรือ told',
          text: 'แปลว่า "พูดว่า" หรือ "บอกว่า" เหมือนกัน ต่างกันที่มีคนฟังตามหลังไหม',
          points: [
            'She *said that* it was hot. (เธอพูดว่าอากาศร้อน)',
            'She *told me that* it was hot. (เธอบอกฉันว่าอากาศร้อน)',
            'explained, announced ใช้แบบเดียวกับ said และ that ละได้ เช่น She said it was hot.'
          ],
          form: [
            'ไม่บอกคนฟัง: ประธาน + said + that + ประโยค',
            'บอกคนฟัง: ประธาน + told + คนฟัง + that + ประโยค'
          ]
        },
        {
          heading: 'เคล็ดลับ: told ต้องมีคนตามหลังทันที',
          text: 'มองคำหลังช่องว่าง เจอ me, us, him หรือชื่อคน ให้ใช้ told',
          points: [],
          verbs: true
        }
      ],
      vocab: [
        { word: 'say, said, said', meaning: 'พูด' },
        { word: 'tell, told, told', meaning: 'บอก' }
      ],
      questions: [
        {
          id: '24-01',
          rule: 'say-tell',
          text: 'She ___ me that the road was closed.',
          thai: 'เธอบอกฉันว่าถนนปิด',
          choices: ['said', 'told'],
          correct: 'told',
          why: 'เพราะมีคนฟังคือ me ตามหลังทันที จึงใช้ told ถ้าไม่มีคนฟังใช้ said เช่น She said that the road was closed.',
          retry: {
            id: '24-01r',
            rule: 'say-tell',
            text: 'He ___ us that he was tired.',
            thai: 'เขาบอกพวกเราว่าเขาเหนื่อย',
            choices: ['told', 'said'],
            correct: 'told',
            why: 'เพราะมีคนฟังคือ us ตามหลังทันที จึงใช้ told ถ้าไม่มีคนฟังใช้ said เช่น He said that he was tired.'
          }
        },
        {
          id: '24-02',
          rule: 'say-tell',
          text: 'The expert ___ that the ice was not safe.',
          thai: 'ผู้เชี่ยวชาญพูดว่าน้ำแข็งไม่ปลอดภัย',
          choices: ['said', 'told'],
          correct: 'said',
          why: 'เพราะหลังช่องว่างเป็น that เลย ไม่มีคนฟัง จึงใช้ said ถ้ามีคนฟังใช้ told เช่น The expert told them that the ice was not safe.',
          retry: {
            id: '24-02r',
            rule: 'say-tell',
            text: 'My father ___ that the food was good.',
            thai: 'พ่อพูดว่าอาหารอร่อย',
            choices: ['told', 'said'],
            correct: 'said',
            why: 'เพราะหลังช่องว่างเป็น that เลย ไม่มีคนฟัง จึงใช้ said ถ้ามีคนฟังใช้ told เช่น My father told me that the food was good.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'เล่าต่อ ให้ถอยหนึ่งก้าว',
          text: 'คำพูดนั้นผ่านไปแล้ว กริยาจึงถอยเป็นอดีต เหมือนที่ถอยในบทที่ 22',
          points: [
            'Ben: "I *am* late." เล่าต่อ: Ben said that he *was* late.',
            'Ben: "I *have* a car." เล่าต่อ: Ben said that he *had* a car.',
            'Ben: "I *will* wait." เล่าต่อ: Ben said that he *would* wait.'
          ],
          form: [
            'ประธาน + said + that + ประธาน + V2',
            'ประธาน + said + that + ประธาน + would, could + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถอยเป็นคู่',
          text: 'am, is เป็น was / are เป็น were / will เป็น would / can เป็น could',
          points: [
            'ถ้าเรื่องนั้นยังจริงอยู่ เวลาพูดบางคนไม่ถอย แต่ตอนทำข้อสอบให้ถอยไว้ก่อน',
            'ถ้าใช้ says (พูดตอนนี้) ไม่ต้องถอย เช่น Ben *says* that he *is* late.'
          ]
        }
      ],
      vocab: [
        { word: 'could', meaning: 'ทำได้ (ถอยจาก can)' }
      ],
      questions: [
        {
          id: '24-03',
          rule: 'rep-back',
          text: 'Ann: "I am busy." เล่าต่อ: Ann said that she ___ busy yesterday.',
          thai: 'Ann บอกว่าเมื่อวานเธอยุ่ง',
          choices: ['is', 'was'],
          correct: 'was',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว am จึงถอยเป็น was ถ้าเธอกำลังพูดเองตอนนี้ใช้ am เช่น "I am busy."',
          retry: {
            id: '24-03r',
            rule: 'rep-back',
            text: 'พวกเขา: "We are cold." เล่าต่อ: They said that they ___ cold last night.',
            thai: 'พวกเขาบอกว่าเมื่อคืนพวกเขาหนาว',
            choices: ['were', 'are'],
            correct: 'were',
            why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว are จึงถอยเป็น were ถ้าพูดเองตอนนี้ใช้ are เช่น "We are cold."'
          }
        },
        {
          id: '24-04',
          rule: 'rep-back',
          text: 'Ton: "I need help." เล่าต่อ: Ton said that he ___ help.',
          thai: 'Ton บอกว่าเขาต้องการความช่วยเหลือ',
          choices: ['needed', 'need'],
          correct: 'needed',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว need จึงถอยเป็นกริยาช่อง 2 คือ needed ถ้าใช้ says ไม่ต้องถอย เช่น Ton says that he needs help.',
          retry: {
            id: '24-04r',
            rule: 'rep-back',
            text: 'Nok: "I want a new job." เล่าต่อ: Nok said that she ___ a new job.',
            thai: 'Nok บอกว่าเธออยากได้งานใหม่',
            choices: ['want', 'wanted'],
            correct: 'wanted',
            why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว want จึงถอยเป็นกริยาช่อง 2 คือ wanted ถ้าใช้ says ไม่ต้องถอย เช่น Nok says that she wants a new job.'
          }
        },
        {
          id: '24-05',
          rule: 'rep-modal',
          text: `เขา: "I will come." เล่าต่อ: He said that he ___ come, but he didn't.`,
          thai: 'เขาบอกว่าจะมา แต่เขาไม่ได้มา',
          choices: ['will', 'would'],
          correct: 'would',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว will จึงถอยเป็น would ถ้าใช้ says ไม่ต้องถอย เช่น He says that he will come.',
          retry: {
            id: '24-05r',
            rule: 'rep-modal',
            text: `เธอ: "I can help." เล่าต่อ: She said that she ___ help, but she didn't.`,
            thai: 'เธอบอกว่าช่วยได้ แต่เธอไม่ได้ช่วย',
            choices: ['could', 'can'],
            correct: 'could',
            why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว can จึงถอยเป็น could ถ้าใช้ says ไม่ต้องถอย เช่น She says that she can help.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'เปลี่ยน I เป็นใคร',
          text: 'คนเล่าไม่ใช่คนพูด คำแทนคนจึงต้องเปลี่ยนตาม',
          points: [
            'I เปลี่ยนเป็น he, she และ my เปลี่ยนเป็น his, her',
            'we เปลี่ยนเป็น they และ our เปลี่ยนเป็น their',
            'Ben: "*I* love *my* city." เล่าต่อ: Ben said that *he* loved *his* city.'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถามว่า "I คนนั้นคือใคร"',
          text: 'ถ้าไม่เปลี่ยน ความหมายจะผิดคน Ben said that *I* was late. แปลว่า *ฉัน* สาย ไม่ใช่ Ben',
          points: [
            'เล่าคนละวัน คำบอกเวลาก็เปลี่ยน เช่น tomorrow เป็น the next day (วันถัดไป)'
          ]
        }
      ],
      questions: [
        {
          id: '24-06',
          rule: 'rep-person',
          text: 'แม่: "I am sick." เล่าต่อ: My mother said that ___ was sick.',
          thai: 'แม่บอกว่าแม่ป่วย',
          choices: ['she', 'I'],
          correct: 'she',
          why: 'เพราะ I ในคำพูดของแม่คือแม่ จึงเปลี่ยนเป็น she ถ้าใช้ I จะแปลว่าฉันป่วย เช่น My mother said that I was sick.',
          retry: {
            id: '24-06r',
            rule: 'rep-person',
            text: 'พ่อ: "I am tired." เล่าต่อ: My father said that ___ was tired.',
            thai: 'พ่อบอกว่าพ่อเหนื่อย',
            choices: ['I', 'he'],
            correct: 'he',
            why: 'เพราะ I ในคำพูดของพ่อคือพ่อ จึงเปลี่ยนเป็น he ถ้าใช้ I จะแปลว่าฉันเหนื่อย เช่น My father said that I was tired.'
          }
        },
        {
          id: '24-07',
          rule: 'rep-person',
          text: 'พี่ชาย: "I like my job." เล่าต่อ: My brother said that he liked ___ job.',
          thai: 'พี่ชายบอกว่าเขาชอบงานของเขา',
          choices: ['my', 'his'],
          correct: 'his',
          why: 'เพราะ my ในคำพูดคือของพี่ชาย จึงเปลี่ยนเป็น his ถ้าใช้ my จะแปลว่างานของฉัน เช่น My brother said that he liked my job.',
          retry: {
            id: '24-07r',
            rule: 'rep-person',
            text: 'พวกเขา: "We need our money." เล่าต่อ: They said that they needed ___ money.',
            thai: 'พวกเขาบอกว่าพวกเขาต้องการเงินของพวกเขา',
            choices: ['their', 'our'],
            correct: 'their',
            why: 'เพราะ our ในคำพูดคือของพวกเขา จึงเปลี่ยนเป็น their ถ้าใช้ our จะแปลว่าเงินของพวกเรา เช่น They said that they needed our money.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'เล่าคำถามของคนอื่น',
          text: 'พอเล่าต่อ ประโยคไม่ใช่คำถามแล้ว จึงไม่มี do, does, did และประธานกลับมาอยู่หน้ากริยา',
          points: [
            '"*Is it* hot?" เล่าต่อ: She asked *if it was* hot. (เธอถามว่าอากาศร้อนไหม)',
            '"*Where do you* live?" เล่าต่อ: She asked *where I lived*. (เธอถามว่าฉันอยู่ที่ไหน)',
            'if ตรงนี้แปลว่า "ไหม" หรือ "หรือเปล่า" ไม่ได้แปลว่า "ถ้า"'
          ],
          form: [
            'ตอบว่าใช่หรือไม่: ประธาน + asked + if + ประธาน + V2',
            'ถามรายละเอียด: ประธาน + asked + Wh + ประธาน + V2'
          ]
        }
      ],
      questions: [
        {
          id: '24-08',
          rule: 'rep-if',
          text: 'เธอ: "Are you tired?" เล่าต่อ: She asked me ___ I was tired.',
          thai: 'เธอถามฉันว่าเหนื่อยไหม',
          choices: ['that', 'if'],
          correct: 'if',
          why: 'เพราะเป็นคำถามที่ตอบว่าใช่หรือไม่ จึงใช้ if แปลว่า "ไหม" ส่วน that ใช้เล่าประโยคบอกเล่า เช่น She said that she was tired.',
          retry: {
            id: '24-08r',
            rule: 'rep-if',
            text: 'เขา: "Do you have a car?" เล่าต่อ: He asked me ___ I had a car.',
            thai: 'เขาถามฉันว่ามีรถไหม',
            choices: ['if', 'that'],
            correct: 'if',
            why: 'เพราะเป็นคำถามที่ตอบว่าใช่หรือไม่ จึงใช้ if แปลว่า "ไหม" ส่วน that ใช้เล่าประโยคบอกเล่า เช่น He said that he had a car.'
          }
        },
        {
          id: '24-09',
          rule: 'rep-ask-order',
          text: 'นักข่าว: "Where is the leader?" เล่าต่อ: The reporter asked where ___.',
          thai: 'นักข่าวถามว่าผู้นำอยู่ที่ไหน',
          choices: ['the leader was', 'was the leader'],
          correct: 'the leader was',
          why: 'เพราะเล่าต่อแล้วไม่ใช่คำถาม ประธาน the leader จึงกลับมาอยู่หน้า was ถ้าถามตรง ๆ จึงสลับ เช่น Where is the leader?',
          retry: {
            id: '24-09r',
            rule: 'rep-ask-order',
            text: 'เขา: "What do you want?" เล่าต่อ: He asked me what ___.',
            thai: 'เขาถามฉันว่าอยากได้อะไร',
            choices: ['did I want', 'I wanted'],
            correct: 'I wanted',
            why: 'เพราะเล่าต่อแล้วไม่ใช่คำถาม จึงไม่มี did และกริยาถอยเป็น wanted ถ้าถามตรง ๆ จึงใช้ do, did เช่น What did you want?'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'เล่าคำสั่งหรือคำแนะนำ',
          text: 'คำสั่งไม่มีประธาน จึงเล่าด้วย to แบบบทที่ 23',
          points: [
            '"Wait here." เล่าต่อ: He told me *to wait* there. (เขาบอกให้ฉันรอที่นั่น)',
            'here เปลี่ยนเป็น there เพราะตอนเล่าต่อ คนเล่าไม่ได้อยู่ตรงนั้นแล้ว',
            `"Don't wait." เล่าต่อ: He told me *not to wait*. (เขาบอกฉันว่าอย่ารอ)`,
            "เคล็ดลับ: Don't กลายเป็น *not to* ทั้งก้อน"
          ],
          form: [
            'บอกให้ทำ: ประธาน + told + คนฟัง + to + V1',
            'บอกว่าอย่าทำ: ประธาน + told + คนฟัง + not to + V1'
          ]
        }
      ],
      questions: [
        {
          id: '24-10',
          rule: 'rep-told-to',
          text: 'หมอ: "Drink more water." เล่าต่อ: The doctor told me ___ more water.',
          thai: 'หมอบอกให้ฉันดื่มน้ำมากขึ้น',
          choices: ['drink', 'to drink'],
          correct: 'to drink',
          why: 'เพราะเล่าคำสั่งใช้ told ตามด้วยคนฟัง แล้ว to กับกริยาช่อง 1 ถ้าสั่งตรง ๆ จึงไม่มี to เช่น Drink more water.',
          retry: {
            id: '24-10r',
            rule: 'rep-told-to',
            text: 'แม่: "Lock the door." เล่าต่อ: My mother told me ___ the door.',
            thai: 'แม่บอกให้ฉันล็อกประตู',
            choices: ['to lock', 'locked'],
            correct: 'to lock',
            why: 'เพราะเล่าคำสั่งใช้ told ตามด้วยคนฟัง แล้ว to กับกริยาช่อง 1 ส่วน locked ใช้เล่าว่าทำแล้ว เช่น I locked the door.'
          }
        },
        {
          id: '24-11',
          rule: 'rep-not-to',
          text: `ธนาคาร: "Don't click the link." เล่าต่อ: The bank told us ___ the link.`,
          thai: 'ธนาคารบอกพวกเราว่าอย่ากดลิงก์',
          choices: ['not to click', "don't click"],
          correct: 'not to click',
          why: "เพราะเล่าคำว่า Don't ใช้ not to ตามด้วยกริยาช่อง 1 ถ้าสั่งตรง ๆ จึงใช้ don't เช่น Don't click the link.",
          retry: {
            id: '24-11r',
            rule: 'rep-not-to',
            text: `พ่อ: "Don't drive at night." เล่าต่อ: My father told me ___ at night.`,
            thai: 'พ่อบอกฉันว่าอย่าขับรถตอนกลางคืน',
            choices: ["don't drive", 'not to drive'],
            correct: 'not to drive',
            why: "เพราะเล่าคำว่า Don't ใช้ not to ตามด้วยกริยาช่อง 1 ถ้าสั่งตรง ๆ จึงใช้ don't เช่น Don't drive at night."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 6',
      teach: [
        {
          heading: 'ตอนนั้นกำลังทำ',
          text: 'บทที่ 10 ใช้ am, is, are กับกริยาเติม ing เล่าสิ่งที่กำลังทำตอนนี้ ถ้าเป็นตอนนั้นในอดีต เปลี่ยน am, is เป็น was และ are เป็น were',
          points: [
            'ตอนนี้: I *am cooking*. (ฉันกำลังทำอาหาร)',
            "ตอนนั้น: I *was cooking* at 6 o'clock yesterday. (เมื่อวานตอน 6 โมงเย็น ฉันกำลังทำอาหาร)",
            'มีเรื่องแทรก: I *was cooking* when he *called*. (ฉันกำลังทำอาหารอยู่ ตอนที่เขาโทรมา)'
          ],
          form: [
            'ตอนนั้นกำลังทำ: ประธาน + was, were + Ving',
            'มีเรื่องแทรก: ประธาน + was, were + Ving + when + ประธาน + V2'
          ]
        },
        {
          heading: 'เคล็ดลับ: เรื่องยาวกับเรื่องสั้น',
          text: 'เรื่องที่ทำค้างอยู่เป็นเรื่องยาว ใช้ was, were กับ ing ส่วนเรื่องที่แทรกเข้ามาเป็นเรื่องสั้น ใช้กริยาช่อง 2',
          points: [
            'เล่าคำพูดคนอื่นก็ถอยแบบนี้ เช่น Ben: "I *am* waiting." เล่าต่อ: Ben said that he *was* waiting.'
          ]
        }
      ],
      questions: [
        {
          id: '24-16',
          rule: 'past-ing',
          text: 'I was ___ when he called.',
          thai: 'ฉันกำลังทำอาหารอยู่ ตอนที่เขาโทรมา',
          choices: ['cook', 'cooking'],
          correct: 'cooking',
          why: 'เพราะทำค้างอยู่ตอนนั้น จึงใช้ was กับกริยาเติม ing ถ้าทำเสร็จไปแล้วใช้กริยาช่อง 2 เช่น I cooked rice yesterday.',
          retry: {
            id: '24-16r',
            rule: 'past-ing',
            text: 'They were ___ TV when the storm started.',
            thai: 'พวกเขากำลังดูทีวีอยู่ ตอนที่พายุเริ่ม',
            choices: ['watching', 'watched'],
            correct: 'watching',
            why: 'เพราะทำค้างอยู่ตอนนั้น จึงใช้ were กับกริยาเติม ing ถ้าทำเสร็จไปแล้วใช้กริยาช่อง 2 เช่น They watched TV last night.'
          }
        },
        {
          id: '24-17',
          rule: 'past-ing',
          text: 'We ___ sleeping when the earthquake happened.',
          thai: 'พวกเรากำลังนอนอยู่ ตอนที่แผ่นดินไหวเกิดขึ้น',
          choices: ['were', 'was'],
          correct: 'were',
          why: 'เพราะ We คือหลายคน จึงใช้ were ถ้าคนเดียวใช้ was เช่น He was sleeping.',
          retry: {
            id: '24-17r',
            rule: 'past-ing',
            text: 'She ___ driving when I called her last night.',
            thai: 'เธอกำลังขับรถอยู่ ตอนที่ฉันโทรหาเมื่อคืน',
            choices: ['is', 'was'],
            correct: 'was',
            why: 'เพราะ last night คือผ่านไปแล้ว จึงใช้ was ถ้ากำลังขับตอนนี้ใช้ is เช่น She is driving now.'
          }
        },
        {
          id: '24-18',
          rule: 'past-ing-when',
          text: 'I was reading when she ___ home.',
          thai: 'ฉันกำลังอ่านหนังสืออยู่ ตอนที่เธอกลับถึงบ้าน',
          choices: ['comes', 'came'],
          correct: 'came',
          why: "เพราะเป็นเรื่องที่แทรกเข้ามาในอดีต จึงใช้กริยาช่อง 2 คือ came ถ้าเป็นประจำใช้ comes เช่น She comes home at 6 o'clock every day.",
          retry: {
            id: '24-18r',
            rule: 'past-ing-when',
            text: 'We were eating when the bus ___.',
            thai: 'พวกเรากำลังกินข้าวอยู่ ตอนที่รถเมล์มาถึง',
            choices: ['arrived', 'arrives'],
            correct: 'arrived',
            why: "เพราะเป็นเรื่องที่แทรกเข้ามาในอดีต จึงใช้กริยาช่อง 2 คือ arrived ถ้าเป็นประจำใช้ arrives เช่น The bus arrives at 8 o'clock every day."
          }
        },
        {
          id: '24-19',
          rule: 'rep-back',
          text: 'Ben: "I am waiting." เล่าต่อ: Ben said that he ___ waiting at the station last night.',
          thai: 'Ben บอกว่าเมื่อคืนเขากำลังรออยู่ที่สถานี',
          choices: ['was', 'is'],
          correct: 'was',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว am จึงถอยเป็น was ถ้าใช้ says ไม่ต้องถอย เช่น Ben says that he is waiting.',
          retry: {
            id: '24-19r',
            rule: 'rep-back',
            text: 'พวกเขา: "We are working." เล่าต่อ: They said that they ___ working last night.',
            thai: 'พวกเขาบอกว่าเมื่อคืนพวกเขากำลังทำงานอยู่',
            choices: ['are', 'were'],
            correct: 'were',
            why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว are จึงถอยเป็น were ถ้าใช้ say ไม่ต้องถอย เช่น They say that they are working.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 7',
      teach: [
        {
          heading: 'เกิดก่อนอีกเรื่องในอดีต',
          text: 'เล่าอดีต 2 เรื่องที่เกิดไม่พร้อมกัน เรื่องที่เกิดก่อนใช้ had กับกริยาช่อง 3 จะได้รู้ว่าอะไรเกิดก่อน',
          points: [
            'When I arrived, the train *had left*. (ตอนฉันมาถึง รถไฟออกไปก่อนแล้ว) ฉันไม่ทันรถไฟ',
            'When I arrived, the train *left*. (พอฉันมาถึง รถไฟก็ออก) ฉันมาถึงก่อน แล้วรถไฟจึงออก',
            'had ใช้เหมือนกันทุกประธาน เช่น She *had* eaten. / They *had* eaten.'
          ],
          form: [
            'เกิดก่อน: ประธาน + had + V3',
            'เกิดทีหลัง: ประธาน + V2'
          ]
        },
        {
          heading: 'เคล็ดลับ: ใส่เลข 1 กับ 2',
          text: 'เขียนเลข 1 บนเรื่องที่เกิดก่อน และเลข 2 บนเรื่องที่เกิดทีหลัง เลข 1 ใช้ *had กับกริยาช่อง 3*',
          points: [
            'เล่าคำพูดคนอื่น have, has ก็ถอยเป็น had เช่น Ben: "I *have* finished." เล่าต่อ: Ben said that he *had* finished.'
          ],
          verbs: true
        }
      ],
      questions: [
        {
          id: '24-20',
          rule: 'had-v3',
          text: 'She had ___ home when I called.',
          thai: 'ตอนที่ฉันโทรไป เธอกลับบ้านไปแล้ว',
          choices: ['went', 'gone'],
          correct: 'gone',
          why: "เพราะหลัง had ใช้กริยาช่อง 3 คือ gone ส่วน went เป็นช่อง 2 ใช้โดยไม่มี had เช่น She went home at 6 o'clock.",
          retry: {
            id: '24-20r',
            rule: 'had-v3',
            text: 'They had ___ when we arrived.',
            thai: 'ตอนที่พวกเราไปถึง พวกเขากินข้าวไปแล้ว',
            choices: ['eaten', 'ate'],
            correct: 'eaten',
            why: 'เพราะหลัง had ใช้กริยาช่อง 3 คือ eaten ส่วน ate เป็นช่อง 2 ใช้โดยไม่มี had เช่น They ate at home yesterday.'
          }
        },
        {
          id: '24-21',
          rule: 'had-first',
          text: 'When I arrived, the bus had left. ฉันได้ขึ้นรถคันนั้นไหม',
          thai: 'ตอนฉันมาถึง รถเมล์ออกไปแล้ว',
          choices: ['ไม่ได้ขึ้น', 'ได้ขึ้น'],
          correct: 'ไม่ได้ขึ้น',
          why: 'เพราะ had left คือเกิดก่อน รถออกไปก่อนฉันมาถึง ถ้าฉันมาถึงก่อนจะเป็น When I arrived, the bus left.',
          retry: {
            id: '24-21r',
            rule: 'had-first',
            text: 'When he came home, his mother had cooked. ตอนเขาถึงบ้าน แม่ทำอาหารเสร็จหรือยัง',
            thai: 'ตอนเขากลับถึงบ้าน แม่ทำอาหารเสร็จแล้ว',
            choices: ['ยังไม่เสร็จ', 'เสร็จแล้ว'],
            correct: 'เสร็จแล้ว',
            why: 'เพราะ had cooked คือเกิดก่อน แม่ทำเสร็จก่อนเขาถึงบ้าน ถ้ากำลังทำอยู่จะเป็น his mother was cooking'
          }
        },
        {
          id: '24-22',
          rule: 'had-first',
          text: 'The shop ___ closed when I arrived yesterday.',
          thai: 'ตอนที่ฉันไปถึงเมื่อวาน ร้านปิดไปแล้ว',
          choices: ['has', 'had'],
          correct: 'had',
          why: 'เพราะร้านปิดก่อนฉันไปถึง และเป็นเรื่องของเมื่อวาน จึงใช้ had ถ้าพูดถึงตอนนี้ใช้ has เช่น The shop has closed.',
          retry: {
            id: '24-22r',
            rule: 'had-first',
            text: 'The match ___ finished when we arrived last night.',
            thai: 'ตอนที่พวกเราไปถึงเมื่อคืน การแข่งขันจบไปแล้ว',
            choices: ['had', 'has'],
            correct: 'had',
            why: 'เพราะการแข่งขันจบก่อนพวกเราไปถึง และเป็นเรื่องของเมื่อคืน จึงใช้ had ถ้าพูดถึงตอนนี้ใช้ has เช่น The match has finished.'
          }
        },
        {
          id: '24-23',
          rule: 'rep-had',
          text: 'พี่ชาย: "I have finished." เล่าต่อ: Last night my brother said that he ___ finished.',
          thai: 'เมื่อคืนพี่ชายบอกว่าเขาทำเสร็จแล้ว',
          choices: ['had', 'has'],
          correct: 'had',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว have จึงถอยเป็น had ถ้าใช้ says ไม่ต้องถอย เช่น He says that he has finished.',
          retry: {
            id: '24-23r',
            rule: 'rep-had',
            text: 'พวกเขา: "We have seen the news." เล่าต่อ: Last night they said that they ___ seen the news.',
            thai: 'เมื่อคืนพวกเขาบอกว่าเห็นข่าวแล้ว',
            choices: ['have', 'had'],
            correct: 'had',
            why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว have จึงถอยเป็น had ถ้าใช้ say ไม่ต้องถอย เช่น They say that they have seen the news.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านข่าวจากเกาะเล็ก ๆ',
          text: 'ข่าวนี้แต่งขึ้น อ่านแล้วแยกว่าใครพูดอะไร (higher แปลว่า สูงขึ้น)',
          points: []
        }
      ],
      passage: `Last week a reporter interviewed Ms Lee, the leader of a small island country.
The reporter asked if the island was safe. Ms Lee said that the sea was higher every year. She announced that the government would move 200 houses.
She told people not to leave the island. "We have time," she said.
An expert said that the plan was good but expensive.`,
      passageThai: `สัปดาห์ที่แล้วนักข่าวสัมภาษณ์คุณ Lee ผู้นำของประเทศเกาะเล็ก ๆ แห่งหนึ่ง
นักข่าวถามว่าเกาะปลอดภัยไหม คุณ Lee บอกว่าน้ำทะเลสูงขึ้นทุกปี เธอประกาศว่ารัฐบาลจะย้ายบ้าน 200 หลัง
เธอบอกประชาชนว่าอย่าออกจากเกาะ เธอพูดว่า "เรายังมีเวลา"
ผู้เชี่ยวชาญบอกว่าแผนนี้ดีแต่แพง`,
      questions: [
        {
          id: '24-12',
          rule: 'read-detail',
          text: 'ใครจะย้ายบ้าน 200 หลัง',
          choices: ['นักข่าว', 'รัฐบาล'],
          correct: 'รัฐบาล',
          why: 'เพราะในข่าวบอกว่า the government would move 200 houses ส่วนนักข่าวเป็นคนถาม',
          retry: {
            id: '24-12r',
            rule: 'read-detail',
            text: 'นักข่าวถามเรื่องอะไร',
            choices: ['เกาะปลอดภัยไหม', 'เกาะอยู่ที่ไหน'],
            correct: 'เกาะปลอดภัยไหม',
            why: 'เพราะในข่าวบอกว่า The reporter asked if the island was safe. ถ้าถามว่าอยู่ที่ไหนจะเป็น asked where the island was'
          }
        },
        {
          id: '24-13',
          rule: 'read-detail',
          text: 'คุณ Lee บอกประชาชนว่าอะไร',
          choices: ['อย่าออกจากเกาะ', 'ให้ออกจากเกาะ'],
          correct: 'อย่าออกจากเกาะ',
          why: 'เพราะในข่าวบอกว่า She told people not to leave the island. มี not คืออย่าทำ ถ้าให้ออกจะเป็น told people to leave',
          retry: {
            id: '24-13r',
            rule: 'read-detail',
            text: 'ผู้เชี่ยวชาญคิดว่าแผนเป็นอย่างไร',
            choices: ['ดีและถูก', 'ดีแต่แพง'],
            correct: 'ดีแต่แพง',
            why: 'เพราะในข่าวบอกว่า the plan was good but expensive คำว่า but บอกว่ามีข้อเสียตามมา'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ฟังว่าใครเป็นคนพูด ใครเป็นคนฟัง และมี not ไหม',
          points: []
        }
      ],
      vocab: [
        { word: 'was raining', meaning: 'ตอนนั้นฝนกำลังตก (ถอยจาก is raining)' }
      ],
      questions: [
        {
          id: '24-14',
          rule: 'listen-who-said',
          text: 'ใครเป็นคนพูด',
          say: 'Ann told Ben that the shop was closed.',
          thai: 'Ann บอก Ben ว่าร้านปิด',
          choices: ['Ann', 'Ben'],
          correct: 'Ann',
          why: 'เพราะประโยคคือ Ann told Ben that the shop was closed. คนที่อยู่หน้า told คือคนพูด ถ้า Ben พูดจะเป็น Ben told Ann',
          retry: {
            id: '24-14r',
            rule: 'listen-who-said',
            text: 'ใครเป็นคนฟัง',
            say: 'My brother told my mother that it was raining.',
            thai: 'พี่ชายบอกแม่ว่าฝนตก',
            choices: ['พี่ชาย', 'แม่'],
            correct: 'แม่',
            why: 'เพราะประโยคคือ My brother told my mother that it was raining. คนที่อยู่หลัง told คือคนฟัง ถ้าแม่พูดจะเป็น My mother told my brother'
          }
        },
        {
          id: '24-15',
          rule: 'listen-told',
          text: 'หมอบอกอะไร',
          say: 'The doctor told me not to take this medicine.',
          thai: 'หมอบอกฉันว่าอย่ากินยานี้',
          choices: ['ให้กินยานี้', 'อย่ากินยานี้'],
          correct: 'อย่ากินยานี้',
          why: 'เพราะประโยคคือ The doctor told me not to take this medicine. ได้ยิน not to คืออย่าทำ ถ้าให้กินจะเป็น told me to take',
          retry: {
            id: '24-15r',
            rule: 'listen-told',
            text: 'เธอบอกอะไร',
            say: 'She told me to wait at the station.',
            thai: 'เธอบอกให้ฉันรอที่สถานี',
            choices: ['ให้รอที่สถานี', 'อย่ารอที่สถานี'],
            correct: 'ให้รอที่สถานี',
            why: 'เพราะประโยคคือ She told me to wait at the station. ไม่มี not คือให้ทำ ถ้าห้ามจะเป็น told me not to wait'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 23, 22 และ 21',
          points: []
        }
      ],
      questions: [
        {
          id: '24-t01',
          rule: 'say-tell',
          text: 'The government ___ people that the airport was open.',
          thai: 'รัฐบาลบอกประชาชนว่าสนามบินเปิดแล้ว',
          choices: ['told', 'said', 'talked'],
          correct: 'told',
          why: 'เพราะมีคนฟังคือ people ตามหลังทันที จึงใช้ told ถ้าไม่มีคนฟังใช้ said เช่น The government said that the airport was open.'
        },
        {
          id: '24-t02',
          rule: 'rep-back',
          text: 'ผู้เชี่ยวชาญ: "The economy is good." เล่าต่อ: Last year the expert said that the economy ___ good, but now it is bad.',
          thai: 'ปีที่แล้วผู้เชี่ยวชาญบอกว่าเศรษฐกิจดี แต่ตอนนี้ไม่ดี',
          choices: ['is', 'be', 'was'],
          correct: 'was',
          why: 'เพราะเล่าคำพูดของปีที่แล้ว is จึงถอยเป็น was ถ้าใช้ says ไม่ต้องถอย เช่น The expert says that the economy is good.'
        },
        {
          id: '24-t03',
          rule: 'rep-modal',
          text: `ผู้นำ: "I will reduce the tax." เล่าต่อ: He said that he ___ reduce the tax, but he didn't.`,
          thai: 'เขาบอกว่าจะลดภาษี แต่เขาไม่ได้ทำ',
          choices: ['will', 'would', 'is'],
          correct: 'would',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว will จึงถอยเป็น would ถ้าใช้ says ไม่ต้องถอย เช่น He says that he will reduce the tax.'
        },
        {
          id: '24-t04',
          rule: 'rep-person',
          text: 'ผู้นำสองคน: "We want peace." เล่าต่อ: The two leaders said that ___ wanted peace.',
          thai: 'ผู้นำสองคนบอกว่าพวกเขาต้องการสันติภาพ',
          choices: ['we', 'you', 'they'],
          correct: 'they',
          why: 'เพราะ We ในคำพูดคือผู้นำสองคน จึงเปลี่ยนเป็น they ถ้าใช้ we จะแปลว่าพวกเรา เช่น The leaders said that we wanted peace.'
        },
        {
          id: '24-t05',
          rule: 'rep-if',
          text: 'นักข่าว: "Do you agree?" เล่าต่อ: The reporter asked her ___ she agreed.',
          thai: 'นักข่าวถามเธอว่าเห็นด้วยไหม',
          choices: ['if', 'that', 'do'],
          correct: 'if',
          why: 'เพราะเป็นคำถามที่ตอบว่าใช่หรือไม่ จึงใช้ if แปลว่า "ไหม" ส่วน that ใช้เล่าประโยคบอกเล่า เช่น She said that she agreed.'
        },
        {
          id: '24-t06',
          rule: 'rep-ask-order',
          text: 'ประโยคไหนถูก',
          thai: 'เธอถามฉันว่าการเลือกตั้งมีเมื่อไร',
          choices: ['She asked me when was the election.', 'She asked me when the election was.', 'She asked me when did the election was.'],
          correct: 'She asked me when the election was.',
          why: 'เพราะเล่าต่อแล้วไม่ใช่คำถาม ประธาน the election จึงอยู่หน้า was และไม่มี did ถ้าถามตรง ๆ จึงสลับ เช่น When is the election?'
        },
        {
          id: '24-t07',
          rule: 'rep-not-to',
          text: `เพื่อน: "Don't share this photo." เล่าต่อ: My friend told me ___ this photo.`,
          thai: 'เพื่อนบอกฉันว่าอย่าแชร์รูปนี้',
          choices: ["don't share", 'not sharing', 'not to share'],
          correct: 'not to share',
          why: "เพราะเล่าคำว่า Don't ใช้ not to ตามด้วยกริยาช่อง 1 ถ้าสั่งตรง ๆ จึงใช้ don't เช่น Don't share this photo."
        },
        {
          id: '24-t08',
          rule: 'verb-ing',
          text: 'I enjoy ___ interviews.',
          thai: 'ฉันชอบดูการสัมภาษณ์',
          choices: ['to watch', 'watching', 'watch'],
          correct: 'watching',
          why: 'เพราะหลัง enjoy ใช้กริยาเติม ing ส่วน to ใช้หลัง want เช่น I want to watch the interview.'
        },
        {
          id: '24-t09',
          rule: 'if2-were',
          text: 'If I ___ the leader, I would help older people.',
          thai: 'ถ้าฉันเป็นผู้นำ ฉันจะช่วยผู้สูงอายุ',
          choices: ['were', 'am', 'be'],
          correct: 'were',
          why: 'เพราะฉันไม่ได้เป็นผู้นำจริง ๆ จึงถอยจาก am เป็น were ให้เข้าคู่กับ would ถ้าเป็นเรื่องจริงใช้ am เช่น I am the leader.'
        },
        {
          id: '24-t10',
          rule: 'rel-that',
          text: 'This is the story ___ I read yesterday.',
          thai: 'นี่คือเรื่องที่ฉันอ่านเมื่อวาน',
          choices: ['what', 'who', 'that'],
          correct: 'that',
          why: 'เพราะมีคำนาม the story อยู่ข้างหน้า และเป็นสิ่งของ จึงใช้ that ถ้าไม่มีคำนามข้างหน้าใช้ what เช่น This is what I read yesterday.'
        }
      ]
    }
  ]
};
