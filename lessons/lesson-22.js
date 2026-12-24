// เนื้อหาบทที่ 22 เรื่องและตัวเลขทั้งหมดแต่งขึ้น ไม่ใช่คำแนะนำทางการเงิน
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[22] = {
  title: 'if เรื่องสมมติ (would)',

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
        { word: 'bank', meaning: 'ธนาคาร' },
        { word: 'loan', meaning: 'เงินกู้' },
        { word: 'debt', meaning: 'หนี้' },
        { word: 'interest', meaning: 'ดอกเบี้ย' },
        { word: 'pay', meaning: 'จ่าย' },
        { word: 'spend', meaning: 'ใช้เงิน' },
        { word: 'borrow', meaning: 'ยืม' },
        { word: 'invest', meaning: 'ลงทุน' },
        { word: 'rich', meaning: 'รวย' },
        { word: 'enough', meaning: 'พอ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'if กับเรื่องสมมติ',
          text: 'บทที่ 18 ใช้ if กับเรื่องที่อาจเกิดจริง บทนี้ใช้กับเรื่องที่ไม่จริงในตอนนี้ แค่ลองคิดดู',
          points: [
            'If I *had* a car, I *would go* now. (ถ้าฉันมีรถ ฉันจะไปเลย แต่จริง ๆ ฉันไม่มีรถ)'
          ],
          form: [
            'If + ประธาน + V2, ประธาน + would + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: ไม่จริง ให้ถอยหนึ่งก้าว',
          text: 'ถอยจากรูปปัจจุบันเป็นรูปอดีต เหมือนถอยห่างจากความจริง แต่ยังหมายถึง *ตอนนี้* ไม่ใช่เมื่อวาน',
          points: [
            'have ถอยเป็น *had*',
            'will ถอยเป็น *would* แปลว่า "จะ" แบบสมมติ',
            'หลัง would ไม่ต้องถอยอีก ใช้กริยาช่อง 1 เหมือนหลัง will'
          ]
        }
      ],
      vocab: [
        { word: 'have, had, had', meaning: 'มี' },
        { word: 'would', meaning: 'จะ (เรื่องสมมติ)' },
        { word: 'near', meaning: 'ใกล้' }
      ],
      questions: [
        {
          id: '22-01',
          rule: 'if2-past',
          text: 'If I ___ more money, I would help them.',
          thai: 'ถ้าฉันมีเงินมากกว่านี้ ฉันจะช่วยพวกเขา',
          choices: ['have', 'had'],
          correct: 'had',
          why: 'เพราะอีกส่วนมี would คือถอยแล้ว หลัง if จึงถอยตาม have เป็น had ถ้าเป็นเรื่องที่อาจเกิดจริงไม่ต้องถอย เช่น If I have money, I will help them.',
          retry: {
            id: '22-01r',
            rule: 'if2-past',
            text: 'If she ___ near here, I would see her every day.',
            thai: 'ถ้าเธออยู่ใกล้ที่นี่ ฉันจะเจอเธอทุกวัน',
            choices: ['lived', 'lives'],
            correct: 'lived',
            why: 'เพราะอีกส่วนมี would คือถอยแล้ว หลัง if จึงใช้กริยาช่อง 2 คือ lived ถ้าบอกเรื่องจริงใช้ lives เช่น She lives near here.'
          }
        },
        {
          id: '22-02',
          rule: 'if2-would',
          text: 'If we had enough money, we ___ buy this house.',
          thai: 'ถ้าเรามีเงินพอ เราจะซื้อบ้านหลังนี้',
          choices: ['would', 'will'],
          correct: 'would',
          why: 'เพราะหลัง if เป็น had คือถอยแล้ว อีกส่วนจึงถอยตาม will เป็น would ถ้าเป็นเรื่องที่อาจเกิดจริงไม่ต้องถอย เช่น If we have enough money, we will buy it.',
          retry: {
            id: '22-02r',
            rule: 'if2-would',
            text: 'If he had the code, he ___ open the file.',
            thai: 'ถ้าเขามีรหัส เขาจะเปิดไฟล์',
            choices: ['will', 'would'],
            correct: 'would',
            why: 'เพราะหลัง if เป็น had คือถอยแล้ว อีกส่วนจึงถอยตาม will เป็น would ถ้าเป็นเรื่องที่อาจเกิดจริงไม่ต้องถอย เช่น If he has the code, he will open the file.'
          }
        },
        {
          id: '22-03',
          rule: 'if2-base',
          text: 'If I had a better job, I would ___ more money.',
          thai: 'ถ้าฉันมีงานที่ดีกว่านี้ ฉันจะเก็บเงินได้มากขึ้น',
          choices: ['saved', 'save'],
          correct: 'save',
          why: 'เพราะหลัง would ใช้กริยาช่อง 1 เสมอ เหมือนหลัง will และ can ส่วนกริยาช่อง 2 ใช้หลัง if เช่น If I saved more money, I would invest it.',
          retry: {
            id: '22-03r',
            rule: 'if2-base',
            text: 'If she had a debt, she would ___ the bank.',
            thai: 'ถ้าเธอมีหนี้ เธอจะโทรหาธนาคาร',
            choices: ['call', 'calls'],
            correct: 'call',
            why: 'เพราะหลัง would กริยาเป็นรูปเดิม ไม่เติม s แม้ประธานเป็น she ถ้าไม่มี would จึงเติม s เช่น She calls the bank every month.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'If I were you',
          text: 'เรื่องสมมติที่ไม่มีกริยาหลัก am, is, are ถอยเป็น were เหมือนกันทุกประธาน',
          points: [
            'If he *were* rich, he would help us. (ถ้าเขารวย เขาจะช่วยเรา)',
            '*If I were you* แปลว่า "ถ้าฉันเป็นคุณ" ใช้แนะนำคนอื่นอย่างสุภาพ'
          ],
          form: [
            'If + ประธาน + were ..., ประธาน + would + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: I were แปลกตา แปลว่าไม่จริง',
          text: 'ปกติ I ไม่ใช้กับ were เลย พอเห็น If I were จึงรู้ทันทีว่าสมมติ',
          points: [
            "won't ก็ถอยเป็น *wouldn't* (จะไม่ แบบสมมติ)",
            'ตอนพูดอาจได้ยิน If I was แต่ในข้อสอบและงานเขียนให้ใช้ were'
          ]
        }
      ],
      questions: [
        {
          id: '22-04',
          rule: 'if2-were',
          text: 'If I ___ you, I would pay the debt first.',
          thai: 'ถ้าฉันเป็นคุณ ฉันจะจ่ายหนี้ก่อน',
          choices: ['am', 'were'],
          correct: 'were',
          why: 'เพราะฉันไม่ได้เป็นคุณจริง ๆ จึงถอยจาก am เป็น were ให้เข้าคู่กับ would ถ้าเป็นเรื่องจริงใช้ am เช่น I am your friend.',
          retry: {
            id: '22-04r',
            rule: 'if2-were',
            text: 'If my father ___ here, he would help us.',
            thai: 'ถ้าพ่ออยู่ที่นี่ พ่อจะช่วยเรา',
            choices: ['were', 'is'],
            correct: 'were',
            why: 'เพราะพ่อไม่ได้อยู่ที่นี่จริง ๆ จึงถอยจาก is เป็น were ให้เข้าคู่กับ would ถ้าเป็นเรื่องจริงใช้ is เช่น My father is here.'
          }
        },
        {
          id: '22-05',
          rule: 'if2-would',
          text: 'If I were you, I ___ borrow money.',
          thai: 'ถ้าฉันเป็นคุณ ฉันจะไม่ยืมเงิน',
          choices: ["won't", "wouldn't"],
          correct: "wouldn't",
          why: "เพราะ If I were you คือถอยแล้ว won't จึงถอยตามเป็น wouldn't ถ้าเป็นเรื่องจริงใช้ won't เช่น I won't borrow money tomorrow.",
          retry: {
            id: '22-05r',
            rule: 'if2-would',
            text: 'If she were rich, she ___ work at night.',
            thai: 'ถ้าเธอรวย เธอจะไม่ทำงานตอนกลางคืน',
            choices: ["wouldn't", "doesn't"],
            correct: "wouldn't",
            why: `เพราะ If she were rich คือเรื่องสมมติ "จะไม่" จึงใช้ wouldn't ส่วน doesn't ใช้กับเรื่องจริง เช่น She doesn't work at night.`
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'อาจเกิดจริง หรือแค่สมมติ',
          text: 'สองแบบนี้ต่างกันแค่ถอยหรือไม่ถอย',
          points: [
            'เป็นไปได้จริง: If it *rains*, I *will* stay home.',
            'แค่สมมติ: If it *rained* now, I *would* stay home.'
          ],
          form: [
            'เป็นไปได้จริง: If + ประธาน + V1, ประธาน + will + V1',
            'แค่สมมติ: If + ประธาน + V2, ประธาน + would + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถอยทั้งคู่ หรือไม่ถอยทั้งคู่',
          text: 'มองอีกส่วนของประโยคก่อน แล้วทำให้เข้าคู่กัน',
          points: [
            'เห็น *will* แปลว่าไม่ถอย หลัง if ใช้กริยาช่อง 1 (he, she, it เติม s)',
            'เห็น *would* แปลว่าถอย หลัง if ใช้กริยาช่อง 2 หรือ were'
          ]
        }
      ],
      questions: [
        {
          id: '22-06',
          rule: 'if-real',
          text: 'ฉันไม่ใช่หมอ: If I were a doctor, I ___ work at this hospital.',
          thai: 'ถ้าฉันเป็นหมอ ฉันจะทำงานที่โรงพยาบาลนี้',
          choices: ['will', 'would'],
          correct: 'would',
          why: 'เพราะฉันไม่ใช่หมอ และหลัง if เป็น were คือถอยแล้ว อีกส่วนจึงใช้ would ถ้าเป็นไปได้จริงไม่ต้องถอย เช่น If I am late, I will call you.',
          retry: {
            id: '22-06r',
            rule: 'if-real',
            text: 'ฉันเก็บเงินได้ทุกเดือน: If I save money every month, I ___ buy a car next year.',
            thai: 'ถ้าฉันเก็บเงินทุกเดือน ปีหน้าฉันจะซื้อรถ',
            choices: ['will', 'would'],
            correct: 'will',
            why: 'เพราะเป็นไปได้จริง และหลัง if เป็น save คือไม่ถอย อีกส่วนจึงใช้ will ถ้าแค่สมมติต้องถอยทั้งคู่ เช่น If I were rich, I would buy a car.'
          }
        },
        {
          id: '22-07',
          rule: 'if-real',
          text: 'เธออาจโทรมาคืนนี้: If she ___ tonight, I will tell her.',
          thai: 'ถ้าคืนนี้เธอโทรมา ฉันจะบอกเธอ',
          choices: ['called', 'calls'],
          correct: 'calls',
          why: 'เพราะเป็นไปได้จริง และอีกส่วนเป็น will คือไม่ถอย หลัง if จึงใช้กริยาช่อง 1 และเติม s ถ้าแค่สมมติต้องถอยทั้งคู่ เช่น If she called me every day, I would be happy.',
          retry: {
            id: '22-07r',
            rule: 'if-real',
            text: 'พวกเราไม่มีรถ: If we ___ a car, we would drive to the beach.',
            thai: 'ถ้าพวกเรามีรถ พวกเราจะขับไปชายหาด',
            choices: ['had', 'have'],
            correct: 'had',
            why: 'เพราะพวกเราไม่มีรถ และอีกส่วนเป็น would คือถอยแล้ว หลัง if จึงใช้ had ถ้าเป็นไปได้จริงไม่ต้องถอย เช่น If we have time, we will go to the beach.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'borrow, lend และ enough',
          text: 'ภาษาไทยพูด "ยืม" กับ "ให้ยืม" แต่อังกฤษเป็นคนละคำ',
          points: [
            'เอาของเขามา ใช้ *borrow*: I *borrow* money *from* the bank. (ฉันยืมเงินจากธนาคาร)',
            'ให้คนอื่นยืม ใช้ *lend*: The bank *lends* me money. (ธนาคารให้ฉันยืมเงิน)',
            'หลัง lend บอกคนที่ได้รับก่อน แล้วจึงบอกของ: lend + *me* + *money*',
            'enough อยู่หน้าสิ่งของ เช่น *enough* time แต่อยู่หลังคำบอกลักษณะ เช่น big *enough* (ใหญ่พอ)'
          ]
        }
      ],
      vocab: [
        { word: 'lend, lent, lent', meaning: 'ให้ยืม' }
      ],
      questions: [
        {
          id: '22-08',
          rule: 'borrow-lend',
          text: 'Can I ___ your phone?',
          thai: 'ฉันขอยืมโทรศัพท์คุณได้ไหม',
          choices: ['lend', 'borrow'],
          correct: 'borrow',
          why: 'เพราะฉันเอาของคุณมาใช้ จึงใช้ borrow ถ้าขอให้คุณให้ยืมใช้ lend เช่น Can you lend me your phone?',
          retry: {
            id: '22-08r',
            rule: 'borrow-lend',
            text: 'I will ___ you my car.',
            thai: 'ฉันจะให้คุณยืมรถของฉัน',
            choices: ['lend', 'borrow'],
            correct: 'lend',
            why: 'เพราะฉันเป็นคนให้ยืม จึงใช้ lend ถ้าฉันเอาของคุณมาใช้ใช้ borrow เช่น I will borrow your car.'
          }
        },
        {
          id: '22-09',
          rule: 'enough-place',
          text: 'We have ___.',
          thai: 'เรามีเงินพอ',
          choices: ['enough money', 'money enough'],
          correct: 'enough money',
          why: 'เพราะ money เป็นสิ่งของ enough จึงอยู่ข้างหน้า ถ้าเป็นคำบอกลักษณะ enough อยู่ข้างหลัง เช่น The bag is big enough.',
          retry: {
            id: '22-09r',
            rule: 'enough-place',
            text: 'This phone is ___.',
            thai: 'โทรศัพท์เครื่องนี้ถูกพอแล้ว',
            choices: ['enough cheap', 'cheap enough'],
            correct: 'cheap enough',
            why: 'เพราะ cheap เป็นคำบอกลักษณะ enough จึงอยู่ข้างหลัง ถ้าเป็นสิ่งของ enough อยู่ข้างหน้า เช่น I have enough phones.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'ควร และอาจจะ',
          text: 'should แปลว่า "ควร" ใช้แนะนำ ส่วน might แปลว่า "อาจจะ" ใช้กับเรื่องที่ยังไม่แน่',
          points: [
            'You *should* rest. (คุณควรพัก)',
            "You *shouldn't* work today. (วันนี้คุณไม่ควรทำงาน)",
            'He *might* come tonight. (คืนนี้เขาอาจจะมา)',
            'ใช้เหมือนกันทุกประธาน และกริยาข้างหลังไม่เติม s เหมือน can กับ will'
          ],
          form: [
            "ควร: ประธาน + should, shouldn't + V1",
            'อาจจะ: ประธาน + might, might not + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถามว่า "แน่แค่ไหน"',
          text: 'แน่ใจว่าจะเกิดใช้ *will* ยังไม่แน่ใช้ *might* ถ้าอยากแนะนำใช้ *should*',
          points: [
            'may ก็แปลว่า "อาจจะ" เหมือน might เว็บนี้จึงไม่ให้เลือกระหว่างสองคำนี้'
          ]
        }
      ],
      vocab: [
        { word: 'should', meaning: 'ควร' },
        { word: 'might', meaning: 'อาจจะ' },
        { word: 'rest', meaning: 'พัก พักผ่อน' }
      ],
      questions: [
        {
          id: '22-14',
          rule: 'should-might',
          text: 'แนะนำเพื่อนที่ป่วย: You ___ see a doctor.',
          thai: 'คุณควรไปหาหมอ',
          choices: ['might', 'should'],
          correct: 'should',
          why: 'เพราะเป็นคำแนะนำ จึงใช้ should ถ้ายังไม่แน่ว่าจะไปใช้ might เช่น I might see a doctor tomorrow.',
          retry: {
            id: '22-14r',
            rule: 'should-might',
            text: 'แนะนำเพื่อนที่อยากซื้อบ้าน: You ___ save money every month.',
            thai: 'คุณควรเก็บเงินทุกเดือน',
            choices: ['should', 'might'],
            correct: 'should',
            why: 'เพราะเป็นคำแนะนำ จึงใช้ should ถ้ายังไม่แน่ใช้ might เช่น I might save money this month.'
          }
        },
        {
          id: '22-15',
          rule: 'should-might',
          text: 'ฝนอาจตกหรือไม่ตกก็ได้: It ___ rain tonight.',
          thai: 'คืนนี้ฝนอาจจะตก',
          choices: ['might', 'should'],
          correct: 'might',
          why: 'เพราะยังไม่แน่ จึงใช้ might ส่วน should ใช้แนะนำ เช่น You should stay home tonight.',
          retry: {
            id: '22-15r',
            rule: 'should-might',
            text: 'ฉันยังไม่ได้ตัดสินใจ: I ___ buy a new phone.',
            thai: 'ฉันอาจจะซื้อโทรศัพท์ใหม่',
            choices: ['will', 'might'],
            correct: 'might',
            why: 'เพราะยังไม่ได้ตัดสินใจ จึงใช้ might ถ้าแน่ใจแล้วใช้ will เช่น I will buy a new phone tomorrow.'
          }
        },
        {
          id: '22-16',
          rule: 'should-base',
          text: 'She should ___ more.',
          thai: 'เธอควรนอนให้มากขึ้น',
          choices: ['sleeps', 'sleep'],
          correct: 'sleep',
          why: 'เพราะหลัง should ใช้รูปเดิม ไม่เติม s ถ้าไม่มี should จึงเติม เช่น She sleeps well every night.',
          retry: {
            id: '22-16r',
            rule: 'should-base',
            text: 'He might ___ late.',
            thai: 'เขาอาจจะมาสาย',
            choices: ['be', 'is'],
            correct: 'be',
            why: 'เพราะหลัง might ใช้รูปเดิม และรูปเดิมของ is คือ be ถ้าไม่มี might ใช้ is เช่น He is late today.'
          }
        },
        {
          id: '22-17',
          rule: 'should-not',
          text: 'แนะนำเพื่อน: You ___ click this link. It is a scam.',
          thai: 'คุณไม่ควรกดลิงก์นี้ มันเป็นมิจฉาชีพ',
          choices: ["shouldn't", 'should'],
          correct: "shouldn't",
          why: 'เพราะเป็นมิจฉาชีพ จึงแนะนำว่าไม่ควร ถ้าควรทำใช้ should เช่น You should change your password.',
          retry: {
            id: '22-17r',
            rule: 'should-not',
            text: 'แนะนำเพื่อนที่มีหนี้เยอะ: You ___ borrow more money.',
            thai: 'คุณไม่ควรยืมเงินเพิ่ม',
            choices: ['should', "shouldn't"],
            correct: "shouldn't",
            why: 'เพราะมีหนี้เยอะแล้ว จึงแนะนำว่าไม่ควร ถ้าควรทำใช้ should เช่น You should pay the debt first.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องร้านของ Ton',
          text: 'เรื่องนี้แต่งขึ้น อ่านแล้วแยกว่าอะไรจริง อะไรแค่สมมติ (says แปลว่า พูดว่า)',
          points: []
        }
      ],
      passage: `Ton has a small shop. Last year he borrowed money from a bank. The interest is high, and he pays the bank every month.
"If I had enough money, I would open a new shop," he says.
His sister works at a bank. "If I were you, I would wait," she says. "You must pay the debt first."
Now Ton saves 2,000 baht a month.`,
      passageThai: `Ton มีร้านเล็ก ๆ ปีที่แล้วเขายืมเงินจากธนาคาร ดอกเบี้ยสูง และเขาจ่ายธนาคารทุกเดือน
เขาพูดว่า "ถ้าผมมีเงินพอ ผมจะเปิดร้านใหม่"
พี่สาวของเขาทำงานที่ธนาคาร เธอพูดว่า "ถ้าฉันเป็นเธอ ฉันจะรอ เธอต้องจ่ายหนี้ก่อน"
ตอนนี้ Ton เก็บเงินเดือนละ 2,000 บาท`,
      questions: [
        {
          id: '22-10',
          rule: 'read-detail',
          text: 'ตอนนี้ Ton มีเงินพอเปิดร้านใหม่ไหม',
          choices: ['มีพอ', 'ยังไม่พอ'],
          correct: 'ยังไม่พอ',
          why: 'เพราะเขาพูดว่า If I had enough money, I would open a new shop. ใช้ had กับ would คือเรื่องสมมติ จริง ๆ ตอนนี้ยังมีไม่พอ',
          retry: {
            id: '22-10r',
            rule: 'read-detail',
            text: 'Ton ยืมเงินจากใคร',
            choices: ['ธนาคาร', 'พี่สาว'],
            correct: 'ธนาคาร',
            why: 'เพราะในเรื่องบอกว่า he borrowed money from a bank ส่วนพี่สาวแค่ทำงานที่ธนาคาร'
          }
        },
        {
          id: '22-11',
          rule: 'read-detail',
          text: 'พี่สาวแนะนำให้ Ton ทำอะไร',
          choices: ['จ่ายหนี้ก่อน', 'เปิดร้านใหม่เลย'],
          correct: 'จ่ายหนี้ก่อน',
          why: 'เพราะพี่สาวพูดว่า If I were you, I would wait. แล้วบอกว่า You must pay the debt first. ส่วนการเปิดร้านเป็นความคิดของ Ton',
          retry: {
            id: '22-11r',
            rule: 'read-detail',
            text: 'ดอกเบี้ยของ Ton เป็นอย่างไร',
            choices: ['ต่ำ', 'สูง'],
            correct: 'สูง',
            why: 'เพราะในเรื่องบอกว่า The interest is high ถ้าต่ำจะเป็น The interest is low'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ได้ยิน would แปลว่าแค่สมมติ ความจริงจึงมักตรงข้าม',
          points: []
        }
      ],
      questions: [
        {
          id: '22-12',
          rule: 'listen-would',
          text: 'ตอนนี้ฉันรวยไหม',
          say: 'If I were rich, I would buy this hotel.',
          thai: 'ถ้าฉันรวย ฉันจะซื้อโรงแรมนี้',
          choices: ['รวย', 'ไม่รวย'],
          correct: 'ไม่รวย',
          why: 'เพราะประโยคคือ If I were rich, I would buy this hotel. ได้ยิน were กับ would คือสมมติ จริง ๆ ฉันไม่รวย ถ้ารวยจริงจะพูดว่า I am rich',
          retry: {
            id: '22-12r',
            rule: 'listen-would',
            text: 'ตอนนี้เธอมีรถไหม',
            say: 'If she had a car, she would come.',
            thai: 'ถ้าเธอมีรถ เธอจะมา',
            choices: ['ไม่มี', 'มี'],
            correct: 'ไม่มี',
            why: 'เพราะประโยคคือ If she had a car, she would come. ได้ยิน had กับ would คือสมมติ จริง ๆ เธอไม่มีรถ ถ้ามีจริงจะพูดว่า She has a car'
          }
        },
        {
          id: '22-13',
          rule: 'listen-lend',
          text: 'ใครเป็นคนให้ยืมเงิน',
          say: 'My brother lent me 500 baht.',
          thai: 'พี่ชายให้ฉันยืมเงิน 500 บาท',
          choices: ['พี่ชาย', 'ฉัน'],
          correct: 'พี่ชาย',
          why: 'เพราะประโยคคือ My brother lent me 500 baht. lent me คือให้ฉันยืม ถ้าฉันเป็นคนให้จะเป็น I lent my brother 500 baht.',
          retry: {
            id: '22-13r',
            rule: 'listen-lend',
            text: 'ใครเป็นคนยืมเงิน',
            say: 'I borrowed 100 baht from my friend.',
            thai: 'ฉันยืมเงิน 100 บาทจากเพื่อน',
            choices: ['เพื่อน', 'ฉัน'],
            correct: 'ฉัน',
            why: 'เพราะประโยคคือ I borrowed 100 baht from my friend. I borrowed คือฉันยืมมา ถ้าเพื่อนยืมจะเป็น My friend borrowed 100 baht from me.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 21, 20 และ 19',
          points: []
        }
      ],
      questions: [
        {
          id: '22-t01',
          rule: 'if2-past',
          text: 'If they ___ enough money, they would invest it.',
          thai: 'ถ้าพวกเขามีเงินพอ พวกเขาจะลงทุน',
          choices: ['have', 'has', 'had'],
          correct: 'had',
          why: 'เพราะอีกส่วนมี would คือถอยแล้ว หลัง if จึงใช้กริยาช่อง 2 คือ had ถ้าเป็นไปได้จริงไม่ต้องถอย เช่น If they have enough money, they will invest it.'
        },
        {
          id: '22-t02',
          rule: 'if2-would',
          text: 'If the interest were low, we ___ take the loan.',
          thai: 'ถ้าดอกเบี้ยต่ำ พวกเราจะกู้เงิน',
          choices: ['would', 'will', 'are'],
          correct: 'would',
          why: 'เพราะหลัง if เป็น were คือถอยแล้ว อีกส่วนจึงถอยตามเป็น would ถ้าเป็นไปได้จริงไม่ต้องถอย เช่น If the interest is low, we will take the loan.'
        },
        {
          id: '22-t03',
          rule: 'if2-base',
          text: 'If I were rich, I would ___ a big house.',
          thai: 'ถ้าฉันรวย ฉันจะซื้อบ้านหลังใหญ่',
          choices: ['bought', 'buy', 'buys'],
          correct: 'buy',
          why: 'เพราะหลัง would ใช้กริยาช่อง 1 เสมอ ส่วนกริยาช่อง 2 ใช้หลัง if เช่น If I bought a big house, I would need more money.'
        },
        {
          id: '22-t04',
          rule: 'if2-were',
          text: 'ประโยคไหนถูก',
          thai: 'ถ้าฉันเป็นคุณ ฉันจะไม่ใช้เงิน',
          choices: ["If I am you, I wouldn't spend money.", "If I were you, I won't spend money.", "If I were you, I wouldn't spend money."],
          correct: "If I were you, I wouldn't spend money.",
          why: "เพราะเรื่องสมมติต้องถอยทั้งคู่ คือ were กับ wouldn't ถ้าเป็นไปได้จริงไม่ถอยทั้งคู่ เช่น If I am late, I won't go."
        },
        {
          id: '22-t05',
          rule: 'if-real',
          text: 'พรุ่งนี้ธนาคารอาจปิด: If the bank ___ closed tomorrow, I will pay online.',
          thai: 'ถ้าพรุ่งนี้ธนาคารปิด ฉันจะจ่ายทางออนไลน์',
          choices: ['is', 'were', 'will be'],
          correct: 'is',
          why: 'เพราะเป็นไปได้จริง และอีกส่วนเป็น will คือไม่ถอย หลัง if จึงใช้ is ถ้าแค่สมมติต้องถอยทั้งคู่ เช่น If the bank were closed, I would pay online.'
        },
        {
          id: '22-t06',
          rule: 'borrow-lend',
          text: 'Can you ___ me 100 baht?',
          thai: 'คุณให้ฉันยืม 100 บาทได้ไหม',
          choices: ['borrow', 'lend', 'spend'],
          correct: 'lend',
          why: 'เพราะคุณเป็นคนให้ยืม จึงใช้ lend ถ้าฉันเป็นคนยืมใช้ borrow เช่น Can I borrow 100 baht?'
        },
        {
          id: '22-t07',
          rule: 'enough-place',
          text: 'Is there ___ for 10 people?',
          thai: 'มีอาหารพอสำหรับ 10 คนไหม',
          choices: ['food enough', 'enough foods', 'enough food'],
          correct: 'enough food',
          why: 'เพราะ food เป็นสิ่งของ enough จึงอยู่ข้างหน้า และ food นับไม่ได้จึงไม่เติม s ถ้าเป็นคำบอกลักษณะ enough อยู่ข้างหลัง เช่น The food is good enough.'
        },
        {
          id: '22-t08',
          rule: 'rel-who',
          text: 'The man ___ works at the bank is my brother.',
          thai: 'ผู้ชายที่ทำงานที่ธนาคารคือพี่ชายของฉัน',
          choices: ['who', 'which', 'what'],
          correct: 'who',
          why: 'เพราะ The man คือคน จึงใช้ who ส่วนสิ่งของใช้ which เช่น The bank which is near here is closed.'
        },
        {
          id: '22-t09',
          rule: 'pass-form',
          text: 'The door was ___ last night.',
          thai: 'เมื่อคืนประตูถูกล็อก',
          choices: ['lock', 'locks', 'locked'],
          correct: 'locked',
          why: 'เพราะประตูล็อกตัวเองไม่ได้ จึงถูกล็อก หลัง was ใช้กริยาช่อง 3 คือ locked ถ้าคนเป็นประธานไม่ใช้ was เช่น He locked the door last night.'
        },
        {
          id: '22-t10',
          rule: 'perf-not',
          text: 'We ___ moved to the new house.',
          thai: 'พวกเรายังไม่ได้ย้ายไปบ้านใหม่',
          choices: ["don't", "haven't", "didn't"],
          correct: "haven't",
          why: "เพราะ moved เป็นกริยาช่อง 3 จึงคู่กับ haven't ถ้าใช้ didn't กริยาต้องเป็นรูปเดิม เช่น We didn't move last week."
        }
      ]
    }
  ]
};
