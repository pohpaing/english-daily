// เนื้อหาบทที่ 32 บทสนทนาที่ร้าน สถานี และที่ทำงาน บทพูดและคนทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[32] = {
  title: 'ฟังบทสนทนา',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'คำที่มักได้ยินเวลาคน 2 คนคุยกัน กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'conversation', meaning: 'บทสนทนา' },
        { word: 'appointment', meaning: 'การนัดหมาย' },
        { word: 'order', meaning: 'สั่ง เช่น สั่งอาหาร' },
        { word: 'cancel', meaning: 'ยกเลิก' },
        { word: 'busy', meaning: 'ยุ่ง ไม่ว่าง' },
        { word: 'ready', meaning: 'พร้อม' },
        { word: 'bring', meaning: 'นำมา' },
        { word: 'free', meaning: 'ว่าง หรือ ฟรี' },
        { word: 'size', meaning: 'ขนาด' },
        { word: 'front desk', meaning: 'เคาน์เตอร์ต้อนรับ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ใครคุยกัน และอยู่ที่ไหน',
          text: 'ผู้ชายเสียงต่ำ ผู้หญิงเสียงสูง คนพูดมักไม่บอกว่าอยู่ที่ไหน ให้จับคำใบ้ 2 อย่าง',
          points: [
            'ได้ยิน order, menu, drink น่าจะอยู่ร้านอาหาร',
            'ได้ยิน train, ticket, station น่าจะอยู่สถานีรถไฟ',
            'ได้ยิน headache, medicine, sleep น่าจะคุยกับหมอ'
          ]
        },
        {
          heading: 'เคล็ดลับ: ฟังประโยคแรกให้ดี',
          text: 'ประโยคแรกของพนักงานมักเฉลยสถานที่ เช่น Are you ready to order? แปลว่า พร้อมสั่งหรือยัง',
          points: []
        }
      ],
      vocab: [
        { word: 'Excuse me.', meaning: 'ขอโทษ ใช้ก่อนเรียกหรือถามคนอื่น' },
        { word: "I'd like...", meaning: 'ฉันอยากได้... ฟังสุภาพกว่า I want' },
        { word: 'Would you like...?', meaning: 'อยากได้...ไหม' }
      ],
      questions: [
        {
          id: '32-01',
          rule: 'dlg-who',
          text: 'Where are they?',
          say: `Man: Good evening. Are you ready to order?
Woman: Yes. I'd like the chicken with rice, please.
Man: Would you like something to drink?
Woman: Just water, thank you.`,
          thai: `ถามว่า: พวกเขาอยู่ที่ไหน
ชาย: สวัสดีตอนเย็นครับ พร้อมสั่งหรือยังครับ
หญิง: ค่ะ ขอข้าวกับไก่ค่ะ
ชาย: รับเครื่องดื่มอะไรไหมครับ
หญิง: ขอแค่น้ำค่ะ ขอบคุณ`,
          choices: ['At a restaurant', 'At a farm'],
          correct: 'At a restaurant',
          why: 'เพราะได้ยินว่า Are you ready to order? และถามเรื่องเครื่องดื่ม ส่วนที่ฟาร์มมีไก่ แต่ไม่มีคนถามว่าจะสั่งอะไร',
          retry: {
            id: '32-01r',
            rule: 'dlg-who',
            text: 'Where are they?',
            say: `Woman: Excuse me. Which train goes to the airport?
Man: The next one, at ten o'clock.
Woman: Great. How much is a ticket?
Man: It's forty baht. You can pay here.`,
            thai: `ถามว่า: พวกเขาอยู่ที่ไหน
หญิง: ขอโทษค่ะ รถไฟขบวนไหนไปสนามบินคะ
ชาย: ขบวนถัดไปครับ 10 โมง
หญิง: ดีเลย ตั๋วราคาเท่าไรคะ
ชาย: 40 บาทครับ จ่ายที่นี่ได้เลย`,
            choices: ['At an airport', 'At a train station'],
            correct: 'At a train station',
            why: 'เพราะถามว่ารถไฟขบวนไหน และซื้อตั๋วที่นั่น ส่วนสนามบินเป็นที่ที่ผู้หญิงกำลังจะไป'
          }
        },
        {
          id: '32-02',
          rule: 'dlg-who',
          text: 'Who is the woman?',
          say: `Woman: Good morning. What's the problem?
Man: I have a headache, and I can't sleep.
Woman: How long have you had the headache?
Man: For about a week.`,
          thai: `ถามว่า: ผู้หญิงเป็นใคร
หญิง: อรุณสวัสดิ์ค่ะ เป็นอะไรมาคะ
ชาย: ผมปวดหัว และนอนไม่หลับครับ
หญิง: เป็นมานานเท่าไรแล้วคะ
ชาย: ประมาณ 1 สัปดาห์ครับ`,
          choices: ['A teacher', 'A doctor'],
          correct: 'A doctor',
          why: 'เพราะเธอถามว่าเป็นอะไรมา และเป็นมานานเท่าไร ส่วนผู้ชายบอกว่าปวดหัวและนอนไม่หลับ',
          retry: {
            id: '32-02r',
            rule: 'dlg-who',
            text: 'Who is the man?',
            say: `Woman: I'm sorry I'm late, Mr Lee.
Man: That's all right. Please sit down and open your book.
Woman: Which page?
Man: Page twenty. We are reading the story about the sea.`,
            thai: `ถามว่า: ผู้ชายเป็นใคร
หญิง: ขอโทษที่มาสายค่ะ คุณ Lee
ชาย: ไม่เป็นไรครับ นั่งลงแล้วเปิดหนังสือนะ
หญิง: หน้าไหนคะ
ชาย: หน้า 20 พวกเรากำลังอ่านเรื่องทะเล`,
            choices: ['A teacher', 'A bus driver'],
            correct: 'A teacher',
            why: 'เพราะเขาบอกให้เปิดหนังสือ และกำลังอ่านเรื่องด้วยกันในชั้นเรียน ส่วนคนขับรถไม่ได้บอกให้เปิดหนังสือ'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'เขาต้องการอะไร',
          text: "คำหลัง I'd like หรือ I need มักเป็นคำตอบ (I'd ย่อมาจาก I would เสียง d เบามาก)",
          points: [],
          form: [
            "I'd like + สิ่งของ = ฉันอยากได้...",
            "I'd like to + V1 = ฉันอยากจะ...",
            'Could you + V1? = ช่วย...ได้ไหม'
          ]
        },
        {
          heading: 'เคล็ดลับ: อย่าเลือกคำแรกที่ได้ยิน',
          text: 'อีกคนอาจเสนออย่างหนึ่ง แต่คำตอบคือ No, thank you ให้รอฟังว่าเขาอยากได้อะไรจริง ๆ',
          points: []
        }
      ],
      vocab: [
        { word: 'No, thank you.', meaning: 'ไม่เป็นไร ขอบคุณ' },
        { word: 'broken', meaning: 'เสีย พัง' },
        { word: "Don't worry.", meaning: 'ไม่ต้องกังวล' }
      ],
      questions: [
        {
          id: '32-03',
          rule: 'dlg-want',
          text: 'What does the woman want?',
          say: `Man: Hello. Can I help you?
Woman: Yes. I bought this shirt yesterday, but it's too small.
Man: Would you like your money back?
Woman: No, thank you. I'd like a bigger one.`,
          thai: `ถามว่า: ผู้หญิงต้องการอะไร
ชาย: สวัสดีครับ ให้ช่วยอะไรไหมครับ
หญิง: ค่ะ ฉันซื้อเสื้อตัวนี้เมื่อวาน แต่มันเล็กเกินไป
ชาย: อยากได้เงินคืนไหมครับ
หญิง: ไม่เป็นไรค่ะ ฉันอยากได้ตัวที่ใหญ่กว่านี้`,
          choices: ['Her money back', 'A bigger shirt'],
          correct: 'A bigger shirt',
          why: "เพราะเธอพูดว่า I'd like a bigger one ส่วนเงินคืนเป็นสิ่งที่ผู้ชายเสนอ แต่เธอตอบว่า No, thank you",
          retry: {
            id: '32-03r',
            rule: 'dlg-want',
            text: 'What does the man want?',
            say: `Woman: City Hotel. Can I help you?
Man: Yes. I have a room for tonight, but I'd like to stay one more night.
Woman: Let me check. Yes, you can keep the same room.
Man: Thank you very much.`,
            thai: `ถามว่า: ผู้ชายต้องการอะไร
หญิง: โรงแรม City ค่ะ ให้ช่วยอะไรไหมคะ
ชาย: ครับ คืนนี้ผมมีห้องแล้ว แต่ผมอยากพักต่ออีก 1 คืน
หญิง: ขอเช็กก่อนนะคะ ได้ค่ะ พักห้องเดิมได้เลย
ชาย: ขอบคุณมากครับ`,
            choices: ['To stay one more night', 'To change his room'],
            correct: 'To stay one more night',
            why: "เพราะเขาพูดว่า I'd like to stay one more night ส่วนห้องยังเป็นห้องเดิม (the same room)"
          }
        },
        {
          id: '32-04',
          rule: 'dlg-want',
          text: "What is the man's problem?",
          say: `Man: Could you help me? I can't find my phone.
Woman: Where did you see it last?
Man: On my desk, next to the computer.
Woman: I'll call your number, and we can listen for it.`,
          thai: `ถามว่า: ผู้ชายมีปัญหาอะไร
ชาย: ช่วยผมหน่อยได้ไหม ผมหาโทรศัพท์ไม่เจอ
หญิง: เห็นครั้งสุดท้ายที่ไหนคะ
ชาย: บนโต๊ะของผม ข้างคอมพิวเตอร์
หญิง: เดี๋ยวฉันโทรเข้าเบอร์คุณ แล้วเราฟังเสียงกัน`,
          choices: ["He can't find his phone.", 'His computer is broken.'],
          correct: "He can't find his phone.",
          why: "เพราะเขาพูดว่า I can't find my phone ส่วนคอมพิวเตอร์พูดถึงแค่ว่าโทรศัพท์เคยอยู่ข้าง ๆ",
          retry: {
            id: '32-04r',
            rule: 'dlg-want',
            text: "What is the woman's problem?",
            say: `Woman: Hello. My bus is late, and we have a meeting at nine.
Man: Can you take a taxi?
Woman: There aren't any taxis here.
Man: Don't worry. We'll wait for you.`,
            thai: `ถามว่า: ผู้หญิงมีปัญหาอะไร
หญิง: สวัสดีค่ะ รถเมล์ของฉันมาช้า และเรามีประชุมตอน 9 โมง
ชาย: นั่งแท็กซี่มาได้ไหมครับ
หญิง: แถวนี้ไม่มีแท็กซี่เลยค่ะ
ชาย: ไม่ต้องกังวล พวกเราจะรอคุณ`,
            choices: ['She has no ticket.', 'She will be late.'],
            correct: 'She will be late.',
            why: 'เพราะรถเมล์มาช้าและไม่มีแท็กซี่ เธอจึงไปประชุมไม่ทัน ส่วนเรื่องตั๋วไม่มีใครพูดถึง'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'จะทำอะไรต่อ',
          text: "ข้อสอบชอบถามว่า What will the man do next? คำตอบมักอยู่ 2 ประโยคสุดท้าย หลัง I'll หรือ Let's",
          points: [],
          form: [
            "I'll + V1 = เดี๋ยวฉันจะ...",
            "Let's + V1 = ...กันเถอะ"
          ]
        },
        {
          heading: 'เคล็ดลับ: ความคิดแรกมักถูกเปลี่ยน',
          text: 'คนหนึ่งเสนอ อีกคนไม่เห็นด้วย แล้วจึงเสนอใหม่ ให้รอฟังคำว่า Good idea หรือ OK',
          points: []
        }
      ],
      vocab: [
        { word: 'Good idea.', meaning: 'ความคิดดี' },
        { word: 'chair', meaning: 'เก้าอี้' },
        { word: 'Sure.', meaning: 'ได้เลย' },
        { word: 'almost', meaning: 'เกือบ' },
        { word: "doctor's office", meaning: 'คลินิก' }
      ],
      questions: [
        {
          id: '32-05',
          rule: 'dlg-next',
          text: 'What will they do?',
          say: `Woman: Are you hungry? Let's go to the new restaurant.
Man: It's very crowded now.
Woman: Then let's cook at home.
Man: Good idea. I'll buy some eggs.`,
          thai: `ถามว่า: พวกเขาจะทำอะไร
หญิง: หิวไหม ไปร้านอาหารใหม่กันเถอะ
ชาย: ตอนนี้คนแน่นมาก
หญิง: งั้นทำอาหารที่บ้านกันเถอะ
ชาย: ความคิดดี เดี๋ยวผมซื้อไข่ให้`,
          choices: ['Go to the new restaurant', 'Cook at home'],
          correct: 'Cook at home',
          why: "เพราะตกลงกันว่า let's cook at home แล้วผู้ชายตอบว่า Good idea ส่วนร้านอาหารเป็นความคิดแรกที่ถูกเปลี่ยน เพราะคนแน่น",
          retry: {
            id: '32-05r',
            rule: 'dlg-next',
            text: 'How will they go to the beach?',
            say: `Man: Let's drive to the beach on Saturday.
Woman: It's hard to park there. Let's take the train.
Man: OK. I'll buy the tickets tonight.
Woman: Great. I'll make some food for the trip.`,
            thai: `ถามว่า: พวกเขาจะไปชายหาดอย่างไร
ชาย: วันเสาร์ขับรถไปชายหาดกันเถอะ
หญิง: ที่นั่นหาที่จอดรถยาก นั่งรถไฟกันเถอะ
ชาย: ตกลง เดี๋ยวคืนนี้ผมซื้อตั๋ว
หญิง: ดีเลย เดี๋ยวฉันทำอาหารไว้กินระหว่างทาง`,
            choices: ['By train', 'By car'],
            correct: 'By train',
            why: "เพราะผู้หญิงเสนอว่า Let's take the train แล้วผู้ชายตอบ OK ส่วนขับรถเป็นความคิดแรกที่ถูกเปลี่ยน เพราะหาที่จอดยาก"
          }
        },
        {
          id: '32-06',
          rule: 'dlg-next',
          text: 'What will the man do next?',
          say: `Woman: The meeting starts in ten minutes. Is everything ready?
Man: Almost. The room is very hot, and we don't have enough chairs.
Woman: I'll open the windows. Could you bring more chairs?
Man: Sure. I'll get them now.`,
          thai: `ถามว่า: ผู้ชายจะทำอะไรต่อ
หญิง: อีก 10 นาทีประชุมจะเริ่ม ทุกอย่างพร้อมไหม
ชาย: เกือบแล้วครับ ห้องร้อนมาก และเก้าอี้ก็ไม่พอ
หญิง: เดี๋ยวฉันเปิดหน้าต่าง ช่วยไปเอาเก้าอี้มาเพิ่มได้ไหม
ชาย: ได้ครับ เดี๋ยวผมไปเอามาตอนนี้เลย`,
          choices: ['Bring some chairs', 'Open the windows'],
          correct: 'Bring some chairs',
          why: 'เพราะผู้หญิงขอให้เอาเก้าอี้มาเพิ่ม และเขาตอบว่า Sure ส่วนการเปิดหน้าต่าง ผู้หญิงจะทำเอง',
          retry: {
            id: '32-06r',
            rule: 'dlg-next',
            text: 'What will the woman do next?',
            say: `Man: Hello, this is Doctor Tan's office.
Woman: I have an appointment today, but I'm still at work.
Man: We can change it to Friday at ten.
Woman: Friday is good. I'll write down the time now.`,
            thai: `ถามว่า: ผู้หญิงจะทำอะไรต่อ
ชาย: สวัสดีครับ คลินิกของหมอ Tan ครับ
หญิง: วันนี้ฉันมีนัด แต่ฉันยังอยู่ที่ทำงานค่ะ
ชาย: เปลี่ยนเป็นวันศุกร์ 10 โมงได้ครับ
หญิง: วันศุกร์ได้ค่ะ เดี๋ยวฉันจดเวลาไว้ตอนนี้เลย`,
            choices: ['Go to the doctor', 'Write down the new time'],
            correct: 'Write down the new time',
            why: "เพราะเธอพูดว่า I'll write down the time now ส่วนไปหาหมอคือวันศุกร์ ไม่ใช่สิ่งที่จะทำต่อจากนี้"
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ตอบรับหรือปฏิเสธ',
          text: 'คนมักไม่พูดว่า no ตรง ๆ เพราะฟังดูไม่สุภาพ ให้จำเป็นประโยค',
          points: [
            "ตอบรับ: *Sure.* / *That sounds good.* / *I'd love to.*",
            "ปฏิเสธ: *I'd love to, but...* / *I'm afraid I can't.* / *Maybe next time.*"
          ]
        },
        {
          heading: 'เคล็ดลับ: ได้ยิน but ให้รอฟังข้างหลัง',
          text: "I'd love to แปลว่า อยากไปมาก แต่ถ้ามี but ตามมา แปลว่าไปไม่ได้",
          points: []
        }
      ],
      vocab: [
        { word: 'That sounds good.', meaning: 'ฟังดูดี' },
        { word: "I'm afraid I can't.", meaning: 'เกรงว่าจะไม่ได้' },
        { word: 'Maybe next time.', meaning: 'ไว้คราวหน้านะ' }
      ],
      questions: [
        {
          id: '32-07',
          rule: 'dlg-answer',
          text: 'Will the woman go to the concert?',
          say: `Man: I have two tickets for the concert tonight. Would you like to come?
Woman: I'd love to, but I have a lot of work.
Man: That's OK. Maybe next time.
Woman: Yes. Please tell me about it tomorrow.`,
          thai: `ถามว่า: ผู้หญิงจะไปคอนเสิร์ตไหม
ชาย: ผมมีตั๋วคอนเสิร์ตคืนนี้ 2 ใบ อยากไปด้วยกันไหม
หญิง: อยากไปมากเลย แต่ฉันมีงานต้องทำเยอะ
ชาย: ไม่เป็นไร ไว้คราวหน้านะ
หญิง: ได้ พรุ่งนี้เล่าให้ฟังด้วยนะ`,
          choices: ['Yes, she will.', "No, she won't."],
          correct: "No, she won't.",
          why: "เพราะหลัง I'd love to มี but บอกว่างานเยอะ และผู้ชายตอบว่า Maybe next time จึงแปลว่าไม่ไป",
          retry: {
            id: '32-07r',
            rule: 'dlg-answer',
            text: 'Will the man help on Sunday?',
            say: `Woman: We're going to clean the beach on Sunday. Can you help us?
Man: Sunday? I usually get up late on Sundays.
Woman: We start at ten, and there will be free coffee.
Man: That sounds good. See you there.`,
            thai: `ถามว่า: วันอาทิตย์ผู้ชายจะช่วยไหม
หญิง: วันอาทิตย์พวกเราจะทำความสะอาดชายหาด ช่วยพวกเราได้ไหม
ชาย: วันอาทิตย์เหรอ ปกติผมตื่นสาย
หญิง: พวกเราเริ่ม 10 โมง และมีกาแฟฟรีด้วย
ชาย: ฟังดูดีนะ แล้วเจอกัน`,
            choices: ['Yes, he will.', "No, he won't."],
            correct: 'Yes, he will.',
            why: 'เพราะตอนท้ายเขาพูดว่า That sounds good คือตอบรับ ส่วนเรื่องตื่นสายเป็นแค่สิ่งที่พูดตอนแรก'
          }
        },
        {
          id: '32-08',
          rule: 'dlg-answer',
          text: 'Can they buy an electric fan now?',
          say: `Woman: The office is too hot. Let's buy a new electric fan.
Man: I'm afraid we can't. We don't have enough money this month.
Woman: Then let's open the windows.
Man: Sure. That's free!`,
          thai: `ถามว่า: ตอนนี้พวกเขาซื้อพัดลมได้ไหม
หญิง: ที่ทำงานร้อนเกินไป ซื้อพัดลมใหม่กันเถอะ
ชาย: เกรงว่าจะไม่ได้ เดือนนี้พวกเรามีเงินไม่พอ
หญิง: งั้นเปิดหน้าต่างกันเถอะ
ชาย: ได้เลย อันนั้นฟรี`,
          choices: ["No, they can't.", 'Yes, they can.'],
          correct: "No, they can't.",
          why: "เพราะผู้ชายพูดว่า I'm afraid we can't คือปฏิเสธ ส่วน Sure ตอนท้ายตอบรับเรื่องเปิดหน้าต่าง ไม่ใช่เรื่องพัดลม",
          retry: {
            id: '32-08r',
            rule: 'dlg-answer',
            text: 'Can the woman borrow the book?',
            say: `Woman: Is this your book? It looks interesting.
Man: Yes. I finished it last night.
Woman: Could I borrow it for a week?
Man: Sure. You can take it now.`,
            thai: `ถามว่า: ผู้หญิงยืมหนังสือได้ไหม
หญิง: นี่หนังสือของคุณหรือเปล่า ดูน่าสนใจ
ชาย: ใช่ครับ ผมอ่านจบเมื่อคืน
หญิง: ขอยืมสัก 1 สัปดาห์ได้ไหม
ชาย: ได้เลย เอาไปได้`,
            choices: ["No, she can't.", 'Yes, she can.'],
            correct: 'Yes, she can.',
            why: 'เพราะผู้ชายตอบว่า Sure. You can take it now. คือให้ยืม'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'บทสนทนายาวขึ้น: สั่งเค้ก',
          text: 'บทนี้ยาว 9 ประโยค ใช้บทพูดเดิมทั้ง 3 ข้อ อ่านคำถามก่อนกดฟัง ฟังรอบแรกให้รู้ว่าคุยเรื่องอะไร รอบสองค่อยหาคำตอบ',
          points: []
        }
      ],
      vocab: [
        { word: 'cake', meaning: 'เค้ก' },
        { word: 'birthday', meaning: 'วันเกิด' }
      ],
      questions: [
        {
          id: '32-09',
          rule: 'dlg-want',
          text: 'What size cake does the man want?',
          say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
          thai: 'ถามว่า: ผู้ชายอยากได้เค้กขนาดไหน',
          choices: ['A big cake', 'A small cake'],
          correct: 'A small cake',
          why: 'เพราะเขาพูดว่า a big one ก่อน แล้วเปลี่ยนใจด้วยคำว่า No, wait เพราะมาแค่ 6 คน จึงเอาก้อนเล็ก',
          retry: {
            id: '32-09r',
            rule: 'dlg-who',
            text: 'Who is the cake for?',
            say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
            thai: 'ถามว่า: เค้กนี้ให้ใคร',
            choices: ["The man's mother", 'The driver'],
            correct: "The man's mother",
            why: "เพราะเขาพูดว่า for my mother's birthday ส่วนคนขับรถเป็นคนของร้านที่ไม่ทำงานวันเสาร์"
          }
        },
        {
          id: '32-10',
          rule: 'dlg-answer',
          text: "Why can't the shop bring the cake to his house?",
          say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
          thai: 'ถามว่า: ทำไมร้านไปส่งเค้กที่บ้านไม่ได้',
          choices: ["The driver doesn't work that day.", 'His house is too far.'],
          correct: "The driver doesn't work that day.",
          why: "เพราะผู้หญิงพูดว่า I'm afraid we can't แล้วบอกเหตุผลว่าคนขับรถไม่ทำงานวันเสาร์ ไม่มีใครพูดเรื่องบ้านไกล",
          retry: {
            id: '32-10r',
            rule: 'dlg-answer',
            text: 'Can the shop bring the cake to his house?',
            say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
            thai: 'ถามว่า: ร้านไปส่งเค้กที่บ้านได้ไหม',
            choices: ['Yes, it can.', "No, it can't."],
            correct: "No, it can't.",
            why: "เพราะผู้หญิงพูดว่า I'm afraid we can't เป็นการปฏิเสธแบบสุภาพ"
          }
        },
        {
          id: '32-11',
          rule: 'dlg-next',
          text: 'What will the man do on Saturday?',
          say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
          thai: `ถามว่า: วันเสาร์ผู้ชายจะทำอะไร
หญิง: สวัสดีค่ะ ร้าน Sweet Home Cakes ค่ะ ให้ช่วยอะไรไหมคะ
ชาย: ครับ ผมอยากสั่งเค้กวันเกิดให้แม่
หญิง: ได้ค่ะ อยากได้ขนาดไหนคะ
ชาย: ก้อนใหญ่ครับ เดี๋ยวก่อนครับ มีคนมาแค่ 6 คน ก้อนเล็กก็พอ
หญิง: ได้ค่ะ ต้องการวันไหนคะ
ชาย: วันเสาร์ครับ ช่วยมาส่งที่บ้านได้ไหม
หญิง: เกรงว่าจะไม่ได้ค่ะ คนขับรถของเราไม่ทำงานวันเสาร์
ชาย: ไม่เป็นไรครับ เดี๋ยวผมไปที่ร้าน 10 โมง
หญิง: ดีเลยค่ะ จ่ายวันเสาร์ได้เลย`,
          choices: ['Wait at home', 'Go to the shop'],
          correct: 'Go to the shop',
          why: "เพราะเขาพูดว่า I'll come to the shop at ten หลังจากรู้ว่าร้านไปส่งไม่ได้",
          retry: {
            id: '32-11r',
            rule: 'dlg-next',
            text: 'When will the man pay?',
            say: `Woman: Hello. Sweet Home Cakes. Can I help you?
Man: Yes. I'd like to order a cake for my mother's birthday.
Woman: Sure. What size would you like?
Man: A big one, please. No, wait. Only six people are coming, so a small one is enough.
Woman: OK. When do you need it?
Man: On Saturday. Could you bring it to my house?
Woman: I'm afraid we can't. Our driver doesn't work on Saturdays.
Man: No problem. I'll come to the shop at ten.
Woman: Great. You can pay on Saturday.`,
            thai: `ถามว่า: ผู้ชายจะจ่ายเงินเมื่อไร
หญิง: สวัสดีค่ะ ร้าน Sweet Home Cakes ค่ะ ให้ช่วยอะไรไหมคะ
ชาย: ครับ ผมอยากสั่งเค้กวันเกิดให้แม่
หญิง: ได้ค่ะ อยากได้ขนาดไหนคะ
ชาย: ก้อนใหญ่ครับ เดี๋ยวก่อนครับ มีคนมาแค่ 6 คน ก้อนเล็กก็พอ
หญิง: ได้ค่ะ ต้องการวันไหนคะ
ชาย: วันเสาร์ครับ ช่วยมาส่งที่บ้านได้ไหม
หญิง: เกรงว่าจะไม่ได้ค่ะ คนขับรถของเราไม่ทำงานวันเสาร์
ชาย: ไม่เป็นไรครับ เดี๋ยวผมไปที่ร้าน 10 โมง
หญิง: ดีเลยค่ะ จ่ายวันเสาร์ได้เลย`,
            choices: ['On Saturday', 'Today'],
            correct: 'On Saturday',
            why: 'เพราะผู้หญิงพูดประโยคสุดท้ายว่า You can pay on Saturday'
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
          text: 'มี 10 ข้อ 7 ข้อแรกฟังบทสนทนา 3 เรื่อง 3 ข้อสุดท้ายเป็นข้ออ่าน ทบทวนบทที่ 31, 30 และ 29',
          points: []
        }
      ],
      questions: [
        {
          id: '32-t01',
          rule: 'dlg-who',
          text: 'Who is the man?',
          say: `Woman: Excuse me. I left my bag on the train.
Man: Which train were you on?
Woman: The nine o'clock train from the airport.
Man: What is in the bag?
Woman: A blue umbrella and my passport.
Man: OK. I'll call the next station now. Please wait here.`,
          thai: 'ถามว่า: ผู้ชายเป็นใคร',
          choices: ['A tourist', 'A taxi driver', 'A station worker', 'A shop owner'],
          correct: 'A station worker',
          why: 'เพราะเขาถามเรื่องขบวนรถ และจะโทรหาอีกสถานีให้ ส่วนผู้หญิงคือคนที่เพิ่งมาจากสนามบิน'
        },
        {
          id: '32-t02',
          rule: 'dlg-want',
          text: "What is the woman's problem?",
          say: `Woman: Excuse me. I left my bag on the train.
Man: Which train were you on?
Woman: The nine o'clock train from the airport.
Man: What is in the bag?
Woman: A blue umbrella and my passport.
Man: OK. I'll call the next station now. Please wait here.`,
          thai: 'ถามว่า: ผู้หญิงมีปัญหาอะไร',
          choices: ['She left her bag on the train.', 'She is on the wrong train.', 'She lost her umbrella at the airport.', 'Her train is late.'],
          correct: 'She left her bag on the train.',
          why: 'เพราะประโยคแรกบอกว่า I left my bag on the train ส่วนร่มอยู่ในกระเป๋าที่ลืมไว้บนรถไฟ ไม่ได้หายที่สนามบิน'
        },
        {
          id: '32-t03',
          rule: 'dlg-next',
          text: 'What will the man do next?',
          say: `Woman: Excuse me. I left my bag on the train.
Man: Which train were you on?
Woman: The nine o'clock train from the airport.
Man: What is in the bag?
Woman: A blue umbrella and my passport.
Man: OK. I'll call the next station now. Please wait here.`,
          thai: `ถามว่า: ผู้ชายจะทำอะไรต่อ
หญิง: ขอโทษค่ะ ฉันลืมกระเป๋าไว้บนรถไฟ
ชาย: คุณนั่งขบวนไหนมาครับ
หญิง: ขบวน 9 โมงจากสนามบินค่ะ
ชาย: ในกระเป๋ามีอะไรครับ
หญิง: ร่มสีฟ้าและหนังสือเดินทางค่ะ
ชาย: ได้ครับ เดี๋ยวผมโทรหาสถานีถัดไปตอนนี้เลย โปรดรอตรงนี้`,
          choices: ['Take a train', 'Buy an umbrella', 'Open the bag', 'Make a call'],
          correct: 'Make a call',
          why: "เพราะประโยคสุดท้ายบอกว่า I'll call the next station ซึ่งแปลเหมือนกับ make a call"
        },
        {
          id: '32-t04',
          rule: 'dlg-answer',
          text: "Why can't the woman come on Friday?",
          say: `Man: Are you free on Friday evening? Some friends are coming for dinner.
Woman: I'd love to, but I'm working late on Friday.
Man: What about Saturday? We can change the day.
Woman: Saturday is good. I'll bring some fruit.
Man: You don't need to bring anything. Just come at seven.`,
          thai: 'ถามว่า: ทำไมวันศุกร์ผู้หญิงมาไม่ได้',
          choices: ['She is sick.', 'She has to work.', 'She has no car.', 'She has a birthday party.'],
          correct: 'She has to work.',
          why: "เพราะหลัง I'd love to มี but แล้วบอกว่า I'm working late on Friday ส่วนข้ออื่นไม่มีใครพูดถึง"
        },
        {
          id: '32-t05',
          rule: 'dlg-next',
          text: 'What will they do on Saturday?',
          say: `Man: Are you free on Friday evening? Some friends are coming for dinner.
Woman: I'd love to, but I'm working late on Friday.
Man: What about Saturday? We can change the day.
Woman: Saturday is good. I'll bring some fruit.
Man: You don't need to bring anything. Just come at seven.`,
          thai: `ถามว่า: วันเสาร์พวกเขาจะทำอะไร
ชาย: เย็นวันศุกร์ว่างไหม เพื่อน ๆ จะมากินข้าวเย็น
หญิง: อยากไปมากเลย แต่วันศุกร์ฉันทำงานดึก
ชาย: แล้ววันเสาร์ล่ะ พวกเราเปลี่ยนวันได้
หญิง: วันเสาร์ได้ เดี๋ยวฉันเอาผลไม้ไป
ชาย: ไม่ต้องเอาอะไรมาหรอก แค่มาตอน 1 ทุ่มนะ`,
          choices: ['Have dinner', 'Work late', 'Go to the market', 'See a film'],
          correct: 'Have dinner',
          why: 'เพราะชวนมากินข้าวเย็น แล้วเปลี่ยนจากวันศุกร์เป็นวันเสาร์ ส่วนทำงานดึกคือวันศุกร์'
        },
        {
          id: '32-t06',
          rule: 'dlg-want',
          text: 'What does the man want to do today?',
          say: `Woman: Good morning. What's the problem with your computer?
Man: The screen is black, and I have an online class at two.
Woman: I can fix it, but I need three days.
Man: Oh no. Could I borrow a computer for today?
Woman: Sure. Please write your name here.`,
          thai: 'ถามว่า: วันนี้ผู้ชายอยากทำอะไร',
          choices: ['Buy a new screen', 'Cancel his class', 'Borrow a computer', 'Learn to fix a computer'],
          correct: 'Borrow a computer',
          why: 'เพราะเขาพูดว่า Could I borrow a computer for today? ส่วน screen กับ class พูดถึง แต่ไม่ใช่สิ่งที่เขาขอ'
        },
        {
          id: '32-t07',
          rule: 'dlg-who',
          text: 'Where are they?',
          say: `Woman: Good morning. What's the problem with your computer?
Man: The screen is black, and I have an online class at two.
Woman: I can fix it, but I need three days.
Man: Oh no. Could I borrow a computer for today?
Woman: Sure. Please write your name here.`,
          thai: `ถามว่า: พวกเขาอยู่ที่ไหน
หญิง: อรุณสวัสดิ์ค่ะ คอมพิวเตอร์มีปัญหาอะไรคะ
ชาย: จอดำครับ และผมมีเรียนออนไลน์บ่าย 2 โมง
หญิง: ฉันซ่อมได้ค่ะ แต่ต้องใช้เวลา 3 วัน
ชาย: แย่แล้ว วันนี้ผมขอยืมคอมพิวเตอร์สักเครื่องได้ไหม
หญิง: ได้ค่ะ เขียนชื่อตรงนี้นะคะ`,
          choices: ['In a classroom', 'At a computer shop', 'At a bank', 'At a hospital'],
          correct: 'At a computer shop',
          why: 'เพราะผู้หญิงถามเรื่องปัญหาของคอมพิวเตอร์และรับซ่อม ส่วนชั้นเรียนของผู้ชายเป็นแบบออนไลน์'
        },
        {
          id: '32-t08',
          rule: 'infer-feeling',
          text: 'How does Mek feel?',
          passage: 'Mek read the email again and again. Then he jumped and called his family. "They want me to start on Monday!" he said.',
          thai: 'Mek รู้สึกอย่างไร: มีความสุขมาก',
          choices: ['Bored', 'Angry', 'Lonely', 'Very happy'],
          correct: 'Very happy',
          why: 'เพราะเขาได้งาน กระโดด และรีบโทรบอกครอบครัว ส่วนอีก 3 คำไม่เข้ากับการกระทำ'
        },
        {
          id: '32-t09',
          rule: 'detail-synonym',
          text: 'What is true about the museum?',
          passage: "The museum is open every day from 9 to 5. You don't need to buy a ticket, but please register online first.",
          thai: 'ข้อไหนจริงเกี่ยวกับพิพิธภัณฑ์: เข้าฟรี',
          choices: ['It is closed on Mondays.', 'It is free.', 'It is expensive.', 'It is always crowded.'],
          correct: 'It is free.',
          why: "เพราะเรื่องบอกว่า You don't need to buy a ticket ซึ่งแปลเหมือนกับ free และเปิดทุกวัน จึงไม่ได้ปิดวันจันทร์"
        },
        {
          id: '32-t10',
          rule: 'main-sentence',
          text: 'Which sentence is the main idea?',
          passage: 'My town is quieter now. Ten shops closed last year. Many young people moved to the city. There is only one school.',
          thai: 'ประโยคไหนคือใจความสำคัญ: เมืองของฉันเงียบลง',
          choices: ['My town is quieter now.', 'Ten shops closed last year.', 'Many young people moved to the city.', 'There is only one school.'],
          correct: 'My town is quieter now.',
          why: 'เพราะเป็นประโยคแรก และประโยคที่เหลือเป็นเหตุผลว่าทำไมเมืองเงียบลง'
        }
      ]
    }
  ]
};
