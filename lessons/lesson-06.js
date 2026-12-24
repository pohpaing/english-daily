// เนื้อหาบทที่ 6 เรื่อง โพสต์ และราคาทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[6] = {
  title: 'การตั้งคำถาม',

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
        { word: 'true', meaning: 'จริง' },
        { word: 'fake', meaning: 'ปลอม' },
        { word: 'free', meaning: 'ฟรี' },
        { word: 'story', meaning: 'เรื่อง ข่าว' },
        { word: 'post', meaning: 'โพสต์' },
        { word: 'website', meaning: 'เว็บไซต์' },
        { word: 'source', meaning: 'แหล่งที่มา' },
        { word: 'share', meaning: 'แชร์ แบ่งปัน' },
        { word: 'check', meaning: 'ตรวจสอบ' },
        { word: 'believe', meaning: 'เชื่อ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ถามด้วย Do / Does',
          text: 'ภาษาไทยใส่ "ไหม" ไว้ท้ายประโยค ภาษาอังกฤษใส่ Do หรือ Does ไว้หน้าประโยค',
          points: [
            'I, you, we, they และหลายคน ใช้ *Do* เช่น *Do* you read the news?',
            'he, she, it และคนเดียว สิ่งเดียว ใช้ *Does* เช่น *Does* she read the news?',
            'Do ตรงนี้ไม่ได้แปลว่า "ทำ" แค่มาช่วยถาม เหมือนคำว่า "ไหม"'
          ],
          form: [
            'Do + I, you, we, they + V1?',
            'Does + he, she, it + V1?'
          ]
        },
        {
          heading: 'กฎจำง่าย',
          text: `เมื่อมี do, does, don't, doesn't มาช่วยถามหรือบอกว่าไม่ กริยาหลักข้างหลังใช้รูปเดิมเสมอ ไม่ว่าประธานเป็นใคร (เรียกว่า Verb to do ที่เป็น "กริยาช่วย")`,
          points: [
            'She work*s* at a bank.',
            'Do*es* she *work* at a bank?',
            "She do*es*n't *work* at a bank."
          ]
        }
      ],
      questions: [
        {
          id: '6-01',
          rule: 'ask-do',
          text: '___ you check the news?',
          thai: 'คุณตรวจสอบข่าวไหม',
          choices: ['Do', 'Does'],
          correct: 'Do',
          why: 'เพราะ you ใช้ Do ถ้าเป็นคนเดียว เช่น he ใช้ Does: Does he check the news?',
          retry: {
            id: '6-01r',
            rule: 'ask-do',
            text: '___ they share posts?',
            thai: 'พวกเขาแชร์โพสต์ไหม',
            choices: ['Does', 'Do'],
            correct: 'Do',
            why: 'เพราะ they คือหลายคน จึงใช้ Do ถ้าเป็นคนเดียวใช้ Does เช่น Does she share posts?'
          }
        },
        {
          id: '6-02',
          rule: 'ask-do',
          text: '___ she know the source?',
          thai: 'เธอรู้แหล่งที่มาไหม',
          choices: ['Do', 'Does'],
          correct: 'Does',
          why: 'เพราะ she คือคนเดียว จึงใช้ Does ส่วน you ใช้ Do เช่น Do you know the source?',
          retry: {
            id: '6-02r',
            rule: 'ask-do',
            text: '___ your mother read the news?',
            thai: 'แม่ของคุณอ่านข่าวไหม',
            choices: ['Do', 'Does'],
            correct: 'Does',
            why: 'เพราะ your mother คือคนเดียว จึงใช้ Does อย่าดูแค่คำว่า your ถ้าถามถึงคุณเองใช้ Do เช่น Do you read the news?'
          }
        },
        {
          id: '6-03',
          rule: 'ask-base',
          text: 'Does he ___ the story?',
          thai: 'เขาเชื่อเรื่องนี้ไหม',
          choices: ['believe', 'believes'],
          correct: 'believe',
          why: 'เพราะมี Does แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Does จึงเติม s เช่น He believes the story.',
          retry: {
            id: '6-03r',
            rule: 'ask-base',
            text: 'Does she ___ the source?',
            thai: 'เธอตรวจสอบแหล่งที่มาไหม',
            choices: ['checks', 'check'],
            correct: 'check',
            why: 'เพราะมี Does แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Does จึงเติม s เช่น She checks the source.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ถามด้วย Is / Are',
          text: 'ถ้าประโยคไม่มีกริยาหลัก แต่มี is หรือ are ให้ย้าย is หรือ are มาไว้หน้าประโยค ไม่ต้องใช้ Do หรือ Does',
          points: [
            'The story *is* true. เป็น *Is* the story true?',
            'The posts *are* fake. เป็น *Are* the posts fake?'
          ],
          form: [
            'Is, Are + ประธาน + คำบอกลักษณะหรือสถานที่?'
          ]
        }
      ],
      questions: [
        {
          id: '6-04',
          rule: 'ask-be',
          text: '___ this story true?',
          thai: 'เรื่องนี้จริงไหม',
          choices: ['Is', 'Does'],
          correct: 'Is',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก ประโยคเดิมคือ This story is true. จึงย้าย is มาข้างหน้า ถ้ามีกริยาหลักใช้ Does เช่น Does he believe this story?',
          retry: {
            id: '6-04r',
            rule: 'ask-be',
            text: '___ the website safe?',
            thai: 'เว็บไซต์นี้ปลอดภัยไหม',
            choices: ['Does', 'Is'],
            correct: 'Is',
            why: 'เพราะประโยคนี้ไม่มีกริยาหลัก ประโยคเดิมคือ The website is safe. จึงย้าย is มาข้างหน้า ถ้ามีกริยาหลักใช้ Does เช่น Does the website work?'
          }
        },
        {
          id: '6-05',
          rule: 'ask-be',
          text: '___ the photos fake?',
          thai: 'รูปพวกนี้ปลอมไหม',
          choices: ['Is', 'Are'],
          correct: 'Are',
          why: 'เพราะ photos คือหลายรูป จึงใช้ Are ถ้ามีรูปเดียวใช้ Is เช่น Is the photo fake?',
          retry: {
            id: '6-05r',
            rule: 'ask-be',
            text: '___ the post true?',
            thai: 'โพสต์นี้จริงไหม',
            choices: ['Is', 'Are'],
            correct: 'Is',
            why: 'เพราะ post มีโพสต์เดียว จึงใช้ Is ถ้ามีหลายโพสต์ใช้ Are เช่น Are the posts true?'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'คำถามที่อยากได้ข้อมูล',
          text: 'ใส่คำถามไว้หน้าสุด แล้วตามด้วย do, does, is หรือ are กดที่คำด้านล่างเพื่อฟังเสียง',
          points: [
            '*Where* do you work? (คุณทำงานที่ไหน)',
            '*What* is the source? (แหล่งที่มาคืออะไร)'
          ],
          form: [
            'มีกริยาหลัก: Wh + do, does + ประธาน + V1?',
            'ไม่มีกริยาหลัก: Wh + is, are + ประธาน ...?'
          ]
        }
      ],
      vocab: [
        { word: 'what', meaning: 'อะไร' },
        { word: 'who', meaning: 'ใคร' },
        { word: 'where', meaning: 'ที่ไหน' },
        { word: 'when', meaning: 'เมื่อไร' },
        { word: 'why', meaning: 'ทำไม' }
      ],
      questions: [
        {
          id: '6-06',
          rule: 'ask-word',
          text: 'ถามสถานที่: ___ do you read the news?',
          thai: 'คุณอ่านข่าวที่ไหน',
          choices: ['Where', 'When'],
          correct: 'Where',
          why: 'เพราะถามสถานที่ใช้ where ถ้าถามเวลาใช้ when เช่น When do you read the news?',
          retry: {
            id: '6-06r',
            rule: 'ask-word',
            text: 'ถามเวลา: ___ do they work?',
            thai: 'พวกเขาทำงานเมื่อไร',
            choices: ['When', 'Where'],
            correct: 'When',
            why: 'เพราะถามเวลาใช้ when ถ้าถามสถานที่ใช้ where เช่น Where do they work?'
          }
        },
        {
          id: '6-07',
          rule: 'ask-word',
          text: 'ถามเหตุผล: ___ do they share fake news?',
          thai: 'ทำไมพวกเขาแชร์ข่าวปลอม',
          choices: ['Who', 'Why'],
          correct: 'Why',
          why: 'เพราะถามเหตุผลใช้ why ส่วน who ใช้ถามว่าใคร เช่น Who is the writer?',
          retry: {
            id: '6-07r',
            rule: 'ask-word',
            text: 'ถามว่าอะไร: ___ do you read?',
            thai: 'คุณอ่านอะไร',
            choices: ['What', 'Why'],
            correct: 'What',
            why: 'เพราะถามว่าอะไรใช้ what ถ้าถามเหตุผลใช้ why เช่น Why do you read?'
          }
        },
        {
          id: '6-08',
          rule: 'ask-order',
          text: 'ประโยคไหนถูก',
          thai: 'คุณทำงานที่ไหน',
          choices: ['Where you work?', 'Where do you work?'],
          correct: 'Where do you work?',
          why: 'เพราะเป็นคำถามและมีกริยาหลัก หลัง where จึงต้องมี do ก่อน you ต่างจากประโยคบอกเล่า เช่น You work at a bank.',
          retry: {
            id: '6-08r',
            rule: 'ask-order',
            text: 'ประโยคไหนถูก',
            thai: 'เขารู้อะไร',
            choices: ['What does he know?', 'What he knows?'],
            correct: 'What does he know?',
            why: 'เพราะเป็นคำถามและมีกริยาหลัก หลัง what จึงต้องมี does ก่อน he ต่างจากประโยคบอกเล่า เช่น He knows the source.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ตอบสั้น ๆ',
          text: 'ถามด้วยคำไหน ก็ตอบด้วยคำนั้น',
          points: [
            "*Do* you know? ตอบ Yes, I *do*. หรือ No, I *don't*.",
            "*Does* he know? ตอบ Yes, he *does*. หรือ No, he *doesn't*.",
            "*Is* it true? ตอบ Yes, it *is*. หรือ No, it *isn't*. (isn't ย่อมาจาก is not)"
          ]
        }
      ],
      questions: [
        {
          id: '6-09',
          rule: 'answer-short',
          text: 'Does he share the post? No, he ___.',
          thai: 'เขาแชร์โพสต์ไหม ไม่แชร์',
          choices: ["doesn't", "isn't"],
          correct: "doesn't",
          why: "เพราะถามด้วย Does จึงตอบด้วย doesn't ถ้าถามด้วย Is จึงตอบ isn't เช่น Is he busy? No, he isn't.",
          retry: {
            id: '6-09r',
            rule: 'answer-short',
            text: 'Do they check the news? Yes, they ___.',
            thai: 'พวกเขาตรวจสอบข่าวไหม ตรวจ',
            choices: ['are', 'do'],
            correct: 'do',
            why: 'เพราะถามด้วย Do จึงตอบด้วย do ถ้าถามด้วย Are จึงตอบ are เช่น Are they busy? Yes, they are.'
          }
        },
        {
          id: '6-10',
          rule: 'answer-short',
          text: 'Is the story true? Yes, it ___.',
          thai: 'เรื่องนี้จริงไหม จริง',
          choices: ['is', 'does'],
          correct: 'is',
          why: 'เพราะถามด้วย Is จึงตอบด้วย is ถ้าถามด้วย Does จึงตอบ does เช่น Does he know? Yes, he does.',
          retry: {
            id: '6-10r',
            rule: 'answer-short',
            text: 'Is the link safe? No, it ___.',
            thai: 'ลิงก์นี้ปลอดภัยไหม ไม่ปลอดภัย',
            choices: ["doesn't", "isn't"],
            correct: "isn't",
            why: "เพราะถามด้วย Is จึงตอบด้วย isn't ถ้าถามด้วย Does จึงตอบ doesn't เช่น Does the link work? No, it doesn't."
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านบทสนทนา',
          text: 'แนน (Nan) คุยกับเบน (Ben) อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `Nan: I see a post. It says, "Rice is free today!" Is it true?
Ben: I don't know. Who is the writer?
Nan: A stranger. I don't see a source.
Ben: Don't share the post. Check the shop's website.
Nan: The website says a bag of rice is 40 baht. The post is fake!`,
      passageThai: `แนน: ฉันเห็นโพสต์หนึ่ง บอกว่า "วันนี้ข้าวฟรี!" จริงไหม
เบน: ไม่รู้สิ ใครเป็นคนเขียน
แนน: คนแปลกหน้า ฉันไม่เห็นแหล่งที่มา
เบน: อย่าแชร์โพสต์นั้น ตรวจดูที่เว็บไซต์ของร้าน
แนน: เว็บไซต์บอกว่าข้าวหนึ่งถุง 40 บาท โพสต์นั้นปลอม!`,
      questions: [
        {
          id: '6-11',
          rule: 'read-detail',
          text: 'ใครเขียนโพสต์นี้',
          choices: ['เบน', 'คนแปลกหน้า'],
          correct: 'คนแปลกหน้า',
          why: 'เพราะเบนถามว่า Who is the writer? แล้วแนนตอบว่า A stranger. ส่วนเบนเป็นคนที่คุยกับแนน',
          retry: {
            id: '6-11r',
            rule: 'read-detail',
            text: 'แนนเห็นแหล่งที่มาของโพสต์ไหม',
            choices: ['เห็น', 'ไม่เห็น'],
            correct: 'ไม่เห็น',
            why: "เพราะแนนบอกว่า I don't see a source. ถ้าเห็นจะเป็น I see a source."
          }
        },
        {
          id: '6-12',
          rule: 'read-detail',
          text: 'เรื่องในโพสต์เป็นอย่างไร',
          choices: ['จริง', 'ปลอม'],
          correct: 'ปลอม',
          why: 'เพราะแนนบอกว่า The post is fake! เว็บไซต์ของร้านบอกว่าข้าวไม่ฟรี ถ้าจริงจะเป็น The post is true.',
          retry: {
            id: '6-12r',
            rule: 'read-detail',
            text: 'จริง ๆ แล้วข้าวหนึ่งถุงราคาเท่าไร',
            choices: ['ฟรี', '40 บาท'],
            correct: '40 บาท',
            why: 'เพราะเว็บไซต์ของร้านบอกว่า a bag of rice is 40 baht ส่วนคำว่าฟรีมาจากโพสต์ปลอม'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังคำแรกของคำถาม',
          points: []
        }
      ],
      questions: [
        {
          id: '6-13',
          rule: 'listen-question',
          text: 'คนพูดถามเรื่องอะไร',
          say: 'Where does he work?',
          thai: 'เขาทำงานที่ไหน',
          choices: ['สถานที่', 'เวลา'],
          correct: 'สถานที่',
          why: 'เพราะประโยคคือ Where does he work? คำว่า where ถามสถานที่ ถ้าถามเวลาจะเป็น When does he work?',
          retry: {
            id: '6-13r',
            rule: 'listen-question',
            text: 'คนพูดถามเรื่องอะไร',
            say: 'Why do you share the post?',
            thai: 'ทำไมคุณแชร์โพสต์นี้',
            choices: ['เหตุผล', 'สถานที่'],
            correct: 'เหตุผล',
            why: 'เพราะประโยคคือ Why do you share the post? คำว่า why ถามเหตุผล ถ้าถามสถานที่จะเป็น Where do you share the post?'
          }
        },
        {
          id: '6-14',
          rule: 'listen-answer',
          text: 'ฟังคำถาม แล้วเลือกคำตอบที่เข้ากัน',
          say: 'Do you believe the post?',
          thai: 'คุณเชื่อโพสต์นี้ไหม ไม่เชื่อ',
          choices: ["No, I don't.", "No, it isn't."],
          correct: "No, I don't.",
          why: "เพราะคำถามคือ Do you believe the post? ถามด้วย Do you จึงตอบ I don't ส่วน it isn't ใช้ตอบคำถามที่ขึ้นต้นด้วย Is เช่น Is it true?",
          retry: {
            id: '6-14r',
            rule: 'listen-answer',
            text: 'ฟังคำถาม แล้วเลือกคำตอบที่เข้ากัน',
            say: 'Is the news fake?',
            thai: 'ข่าวนี้ปลอมไหม ใช่ ปลอม',
            choices: ['Yes, it is.', 'Yes, I do.'],
            correct: 'Yes, it is.',
            why: 'เพราะคำถามคือ Is the news fake? ถามด้วย Is จึงตอบ it is ส่วน I do ใช้ตอบคำถามที่ขึ้นต้นด้วย Do you เช่น Do you know?'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 5, 4 และ 2',
          points: []
        }
      ],
      questions: [
        {
          id: '6-t01',
          rule: 'ask-do',
          text: '___ they believe the story?',
          thai: 'พวกเขาเชื่อเรื่องนี้ไหม',
          choices: ['Do', 'Does', 'Are'],
          correct: 'Do',
          why: 'เพราะ they ใช้ Do และ believe เป็นกริยาหลัก จึงไม่ใช้ Are ต่างจาก Are they busy? ที่ไม่มีกริยาหลัก'
        },
        {
          id: '6-t02',
          rule: 'ask-do',
          text: '___ your brother check the news?',
          thai: 'พี่ชายหรือน้องชายของคุณตรวจสอบข่าวไหม',
          choices: ['Do', 'Does', 'Is'],
          correct: 'Does',
          why: 'เพราะ your brother คือคนเดียว และ check เป็นกริยาหลัก จึงใช้ Does ถ้าถามถึงคุณเองใช้ Do เช่น Do you check the news?'
        },
        {
          id: '6-t03',
          rule: 'ask-base',
          text: 'Does she ___ the posts?',
          thai: 'เธอแชร์โพสต์พวกนี้ไหม',
          choices: ['share', 'shares', 'sharing'],
          correct: 'share',
          why: 'เพราะมี Does แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Does จึงเติม s เช่น She shares the posts.'
        },
        {
          id: '6-t04',
          rule: 'ask-be',
          text: '___ this website safe?',
          thai: 'เว็บไซต์นี้ปลอดภัยไหม',
          choices: ['Is', 'Are', 'Does'],
          correct: 'Is',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก และมีเว็บไซต์เดียว จึงใช้ Is ถ้ามีหลายเว็บไซต์ใช้ Are เช่น Are these websites safe?'
        },
        {
          id: '6-t05',
          rule: 'ask-word',
          text: 'ถามเวลา: ___ does she read the news?',
          thai: 'เธออ่านข่าวเมื่อไร',
          choices: ['When', 'Where', 'Who'],
          correct: 'When',
          why: 'เพราะถามเวลาใช้ when ถ้าถามสถานที่ใช้ where เช่น Where does she read the news?'
        },
        {
          id: '6-t06',
          rule: 'ask-order',
          text: 'ประโยคไหนถูก',
          thai: 'เธออ่านอะไร',
          choices: ['What does she read?', 'What does she reads?', 'What she reads?'],
          correct: 'What does she read?',
          why: 'เพราะหลัง what ต้องมี does ก่อน she แล้วกริยาหลักเป็นรูปเดิม ต่างจากประโยคบอกเล่า เช่น She reads the news.'
        },
        {
          id: '6-t07',
          rule: 'answer-short',
          text: 'Do you know the source? No, I ___.',
          thai: 'คุณรู้แหล่งที่มาไหม ไม่รู้',
          choices: ["don't", "doesn't", 'am not'],
          correct: "don't",
          why: "เพราะถามด้วย Do you จึงตอบ I don't ถ้าถามด้วย Are you จึงตอบ I am not เช่น Are you busy? No, I am not."
        },
        {
          id: '6-t08',
          rule: 'dont-doesnt',
          text: 'He ___ trust the website.',
          thai: 'เขาไม่ไว้ใจเว็บไซต์นี้',
          choices: ["don't", "doesn't", 'is not'],
          correct: "doesn't",
          why: "เพราะ He คือคนเดียว และ trust เป็นกริยาหลัก จึงใช้ doesn't ส่วน I ใช้ don't เช่น I don't trust the website."
        },
        {
          id: '6-t09',
          rule: 'plural-s',
          text: 'I read 3 ___.',
          thai: 'ฉันอ่าน 3 โพสต์',
          choices: ['post', 'posts', 'a post'],
          correct: 'posts',
          why: 'เพราะมี 3 โพสต์ จึงเติม s และไม่ใช้ a ถ้ามีโพสต์เดียวจะเป็น I read a post.'
        },
        {
          id: '6-t10',
          rule: 'be-news',
          text: 'The news ___ fake.',
          thai: 'ข่าวนี้ปลอม',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ news มี s ท้ายคำ แต่ใช้ is เสมอ ต่างจาก The posts are fake. ที่เป็นหลายโพสต์'
        }
      ]
    }
  ]
};
