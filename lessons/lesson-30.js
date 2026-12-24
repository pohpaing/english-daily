// เนื้อหาบทที่ 30 ประกาศและกิจกรรม เรื่อง คน สถานที่ และตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[30] = {
  title: 'หารายละเอียดและคำที่ใช้แทน',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'คำที่มักเจอในประกาศและข่าวกิจกรรม กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'notice', meaning: 'ประกาศ' },
        { word: 'event', meaning: 'งาน กิจกรรม' },
        { word: 'register', meaning: 'ลงทะเบียน' },
        { word: 'member', meaning: 'สมาชิก' },
        { word: 'discount', meaning: 'ส่วนลด' },
        { word: 'begin', meaning: 'เริ่ม' },
        { word: 'end', meaning: 'จบ สิ้นสุด' },
        { word: 'during', meaning: 'ระหว่าง' },
        { word: 'crowded', meaning: 'คนแน่น' },
        { word: 'instead', meaning: 'แทน' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'หาคำสำคัญในคำถามก่อน',
          text: 'อ่านคำถามก่อน เลือกคำสำคัญ 1-2 คำ แล้วกวาดตาหาคำนั้นในเรื่อง ไม่ต้องอ่านละเอียดทุกบรรทัด',
          points: [
            'When ให้หาวันหรือเวลา',
            'Where ให้หาสถานที่',
            'Who ให้หาคน',
            'Why ให้หา because หรือ so',
            'How much ให้หาตัวเลขกับเงิน'
          ]
        },
        {
          heading: 'เคล็ดลับ: ตัวเลขมีหลายตัว ให้ดูคำข้าง ๆ',
          text: 'The shop *opens* at 9 and *closes* at 6. ถ้าถามว่าปิดกี่โมง ต้องหาคำว่า closes ก่อน แล้วค่อยดูตัวเลขข้างหลัง',
          points: []
        }
      ],
      vocab: [
        { word: 'evening', meaning: 'ตอนเย็น' },
        { word: 'adult', meaning: 'ผู้ใหญ่' },
        { word: 'enter', meaning: 'เข้า' },
        { word: 'dinner', meaning: 'อาหารเย็น' }
      ],
      questions: [
        {
          id: '30-01',
          rule: 'detail-key',
          text: 'When does the club meet?',
          passage: 'The library in our town has a new reading club. It meets every Wednesday from 5 to 7 in the evening. The club is free, but you must register by 30 June. Every member gets one free book. The library is closed on Mondays, so please do not come then.',
          thai: 'ถามว่า: ชมรมพบกันวันไหน เรื่อง: ห้องสมุดในเมืองของเรามีชมรมอ่านหนังสือใหม่ พบกันทุกวันพุธ 5 โมงเย็นถึง 1 ทุ่ม ชมรมนี้ฟรี แต่ต้องลงทะเบียนก่อนสิ้นวันที่ 30 มิถุนายน สมาชิกได้หนังสือฟรี 1 เล่ม ห้องสมุดปิดทุกวันจันทร์ จึงอย่ามาวันนั้น',
          choices: ['On Mondays', 'On Wednesdays'],
          correct: 'On Wednesdays',
          why: 'เพราะคำสำคัญคือ meet เรื่องบอกว่า It meets every Wednesday ส่วน Mondays คือวันที่ห้องสมุดปิด',
          retry: {
            id: '30-01r',
            rule: 'detail-key',
            text: 'How much does a child pay?',
            passage: 'Food Day is on Saturday at the park near the river. The event begins at 10 and ends at 4. A ticket for an adult is 50 baht, and children can enter for free. You cannot park your car there, so please take the bus. It leaves the train station every 20 minutes.',
            thai: 'ถามว่า: เด็กจ่ายเท่าไร เรื่อง: งานวันอาหารจัดวันเสาร์ที่สวนใกล้แม่น้ำ เริ่ม 10 โมงและจบบ่าย 4 โมง ตั๋วผู้ใหญ่ราคา 50 บาท และเด็กเข้าได้ฟรี ที่นั่นจอดรถไม่ได้ จึงขอให้นั่งรถเมล์ รถเมล์ออกจากสถานีรถไฟทุก 20 นาที',
            choices: ['Nothing', '50 baht'],
            correct: 'Nothing',
            why: 'เพราะคำสำคัญคือ child เรื่องบอกว่า children can enter for free คือไม่ต้องจ่าย (nothing แปลว่า ไม่มีอะไรเลย) ส่วน 50 บาทเป็นราคาของผู้ใหญ่'
          }
        },
        {
          id: '30-02',
          rule: 'detail-key',
          text: 'Why did people wait for a long time last year?',
          passage: 'Last year people waited for two hours at this small hospital because it had only one doctor. Now they can talk to the doctor by video. Only very sick people come to the hospital. The doctor is still very busy, but the waiting room is quiet.',
          thai: 'ถามว่า: ทำไมปีที่แล้วคนต้องรอนาน เรื่อง: ปีที่แล้วคนรอ 2 ชั่วโมงที่โรงพยาบาลเล็กแห่งนี้ เพราะมีหมอแค่คนเดียว ตอนนี้พวกเขาคุยกับหมอทางวิดีโอได้ มีแค่คนที่ป่วยหนักที่มาโรงพยาบาล หมอยังยุ่งมาก แต่ห้องรอเงียบแล้ว',
          choices: ['There was only one doctor.', 'They talked to the doctor by video.'],
          correct: 'There was only one doctor.',
          why: 'เพราะคำสำคัญคือ last year และ why เรื่องบอกว่า because it had only one doctor ส่วนการคุยทางวิดีโอเป็นเรื่องของตอนนี้ (Now)',
          retry: {
            id: '30-02r',
            rule: 'detail-key',
            text: 'Who grows the vegetables?',
            passage: 'Mali and her brother opened a small restaurant in March. Mali cooks the food, and her brother takes care of the money. Their mother grows the vegetables at home. On Sundays they close at 2, because they want to have dinner with her. The restaurant has only six tables, but it is always full.',
            thai: 'ถามว่า: ใครปลูกผัก เรื่อง: Mali กับพี่ชายเปิดร้านอาหารเล็ก ๆ ในเดือนมีนาคม Mali ทำอาหาร และพี่ชายดูแลเงิน แม่ของพวกเขาปลูกผักที่บ้าน วันอาทิตย์ร้านปิดบ่าย 2 โมง เพราะอยากกินข้าวเย็นกับแม่ ร้านมีแค่ 6 โต๊ะ แต่เต็มเสมอ',
            choices: ['Mali', "Mali's mother"],
            correct: "Mali's mother",
            why: 'เพราะคำสำคัญคือ grows the vegetables เรื่องบอกว่า Their mother grows the vegetables ส่วน Mali เป็นคนทำอาหาร'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'คำตอบมักใช้คำอื่นที่ความหมายเหมือนกัน',
          text: 'ข้อสอบไม่ค่อยลอกคำในเรื่องมาเป็นคำตอบ แต่เปลี่ยนเป็นคำอื่นที่แปลเหมือนกัน',
          points: [
            '*begin* เหมือนกับ *start*',
            '*not expensive* เหมือนกับ *cheap*',
            "*you don't pay* เหมือนกับ *free*",
            '*crowded* เหมือนกับ *too many people*'
          ]
        },
        {
          heading: 'เคล็ดลับ: คำเหมือนในเรื่อง ไม่ได้แปลว่าถูก',
          text: 'ตัวเลือกหลอกชอบลอกคำจากเรื่องมาตรง ๆ แต่ความหมายผิด ให้เทียบความหมายทั้งประโยค ไม่ใช่แค่คำที่คุ้นตา',
          points: []
        }
      ],
      vocab: [
        { word: 'delivery', meaning: 'การส่งของ' },
        { word: 'pool', meaning: 'สระน้ำ' },
        { word: 'fix', meaning: 'ซ่อม' }
      ],
      questions: [
        {
          id: '30-03',
          rule: 'detail-synonym',
          text: 'What is true about the ticket?',
          passage: 'The new night train to the north begins next month. It has beds, so you can sleep during the trip. A ticket is not expensive, but there are only 80 beds on each train. If you want one, buy your ticket early. The train leaves at 8 in the evening and arrives at 7 in the morning.',
          thai: 'ถามว่า: ข้อไหนจริงเกี่ยวกับตั๋ว เรื่อง: รถไฟกลางคืนสายใหม่ไปทางเหนือเริ่มเดือนหน้า มีเตียง คุณจึงนอนระหว่างเดินทางได้ ตั๋วไม่แพง แต่แต่ละเที่ยวมีแค่ 80 เตียง ถ้าอยากได้ ให้ซื้อเร็ว ๆ รถไฟออก 2 ทุ่ม และถึง 7 โมงเช้า',
          choices: ['It is cheap.', 'It is expensive.'],
          correct: 'It is cheap.',
          why: 'เพราะเรื่องบอกว่า A ticket is not expensive ซึ่งแปลเหมือนกับ cheap ส่วน expensive เป็นคำที่ลอกมาจากเรื่อง แต่ลืมคำว่า not',
          retry: {
            id: '30-03r',
            rule: 'detail-synonym',
            text: 'What do members get from 1 to 7 May?',
            passage: 'Our online shop has a special week for members. From 1 to 7 May, members do not pay for delivery. Other customers pay 40 baht. If a product is bad, send us a photo, and we will send you a new one. We are closed on 6 May, so we will answer your messages the next day.',
            thai: 'ถามว่า: สมาชิกได้อะไรช่วงวันที่ 1 ถึง 7 พฤษภาคม เรื่อง: ร้านออนไลน์ของเรามีสัปดาห์พิเศษสำหรับสมาชิก วันที่ 1 ถึง 7 พฤษภาคม สมาชิกไม่ต้องจ่ายค่าส่ง ลูกค้าคนอื่นจ่าย 40 บาท ถ้าสินค้าไม่ดี ส่งรูปมาให้เรา แล้วเราจะส่งชิ้นใหม่ให้ เราปิดวันที่ 6 จึงจะตอบข้อความในวันถัดไป',
            choices: ['Free photos', 'Free delivery'],
            correct: 'Free delivery',
            why: 'เพราะเรื่องบอกว่า members do not pay for delivery ซึ่งแปลเหมือนกับ free delivery ส่วน photo เป็นคำในเรื่อง แต่ลูกค้าต้องเป็นคนส่งรูป'
          }
        },
        {
          id: '30-04',
          rule: 'detail-synonym',
          text: 'What is the problem with the old pool in the summer?',
          passage: 'The old pool is very crowded in the summer, so the city built a second pool. It opened last Monday. It is smaller than the old pool, but the water is cleaner. Children must come with an adult. Both pools are open every day from 6 in the morning to 8 in the evening.',
          thai: 'ถามว่า: สระเก่ามีปัญหาอะไรในหน้าร้อน เรื่อง: สระว่ายน้ำเก่าคนแน่นมากในหน้าร้อน เมืองจึงสร้างสระที่สอง เปิดเมื่อวันจันทร์ที่แล้ว เล็กกว่าสระเก่า แต่น้ำสะอาดกว่า เด็กต้องมากับผู้ใหญ่ ทั้งสองสระเปิดทุกวันตั้งแต่ 6 โมงเช้าถึง 2 ทุ่ม',
          choices: ['It is not open.', 'Too many people go there.'],
          correct: 'Too many people go there.',
          why: 'เพราะเรื่องบอกว่า The old pool is very crowded ซึ่งแปลเหมือนกับ too many people ส่วน It is not open ผิด เพราะทั้งสองสระเปิดทุกวัน',
          retry: {
            id: '30-04r',
            rule: 'detail-synonym',
            text: 'Why do students go to Ken?',
            passage: "Ken has a phone shop near the university. He sells new phones, but he also fixes old phones. Many students don't have enough money for a new phone, so they bring their old phones to Ken. He usually finishes the work in one hour. He never takes money if the phone still does not work.",
            thai: 'ถามว่า: ทำไมนักเรียนไปหา Ken เรื่อง: Ken มีร้านโทรศัพท์ใกล้มหาวิทยาลัย เขาขายโทรศัพท์ใหม่ และซ่อมเครื่องเก่าด้วย นักศึกษาหลายคนไม่มีเงินพอซื้อเครื่องใหม่ จึงนำเครื่องเก่ามาให้ Ken เขามักทำเสร็จใน 1 ชั่วโมง ถ้าซ่อมไม่ได้ เขาไม่เคยเก็บเงิน',
            choices: ['He can fix their phones.', 'He gives them new phones.'],
            correct: 'He can fix their phones.',
            why: 'เพราะเรื่องบอกว่านักเรียนนำโทรศัพท์เก่ามาให้ Ken ที่รับซ่อม ส่วน new phones เป็นคำในเรื่อง แต่ Ken ขาย ไม่ได้ให้ฟรี'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'it, they, one, this หมายถึงอะไร',
          text: 'คำพวกนี้ใช้แทนสิ่งที่เพิ่งพูดไป จะได้ไม่ต้องพูดคำเดิมซ้ำ ข้อสอบชอบถามว่า What does "it" mean?',
          points: [
            '*it* แทนสิ่งเดียว ส่วน *they, them* แทนหลายคนหรือหลายสิ่ง',
            '*one, ones* แทนของชนิดเดียวกัน แต่คนละชิ้น: My phone is old. I want a new *one*. (one คือ phone)',
            '*this* แทนเรื่องทั้งประโยคที่เพิ่งพูดได้: Prices went up. *This* worried people. (this คือราคาขึ้น)'
          ]
        },
        {
          heading: 'เคล็ดลับ: ใส่คำเดิมกลับเข้าไป',
          text: 'เอาตัวเลือกไปแทนที่ it หรือ them แล้วอ่านทั้งประโยค ข้อที่ได้ความหมายดีคือคำตอบ มักอยู่ในประโยคเดียวกันหรือประโยคก่อนหน้า',
          points: []
        }
      ],
      vocab: [
        { word: 'kitchen', meaning: 'ครัว' },
        { word: 'village', meaning: 'หมู่บ้าน' },
        { word: 'clothes', meaning: 'เสื้อผ้า' },
        { word: 'What does "it" mean?', meaning: 'it หมายถึงอะไร' }
      ],
      questions: [
        {
          id: '30-05',
          rule: 'ref-word',
          text: 'What does "them" mean in "take them to the kitchen"?',
          passage: 'Some schools in the city now grow vegetables on the roof. Students take care of the plants before class. When the vegetables are big, the students wash them and take them to the kitchen. Teachers say that the children waste less food now, because they know that growing food is hard work.',
          thai: 'ถามว่า: them ใน "นำไปที่ครัว" หมายถึงอะไร เรื่อง: บางโรงเรียนในเมืองปลูกผักบนหลังคา นักเรียนดูแลต้นไม้ก่อนเข้าเรียน เมื่อผักโต พวกเขาล้างผักและนำไปที่ครัวของโรงเรียน ครูบอกว่าเด็ก ๆ ทิ้งอาหารน้อยลง เพราะรู้ว่าการปลูกอาหารเป็นงานหนัก',
          choices: ['the vegetables', 'the teachers'],
          correct: 'the vegetables',
          why: 'เพราะลองใส่กลับเข้าไปได้ว่า take the vegetables to the kitchen ซึ่งความหมายดี ส่วน the teachers เพิ่งพูดถึงทีหลัง และไม่มีใครนำครูไปที่ครัว',
          retry: {
            id: '30-05r',
            rule: 'ref-word',
            text: 'What does "them" mean in "built charging stations for them"?',
            passage: 'Small electric cars are popular in this city. They are easy to park and cheap to use. The city built charging stations for them near the markets. But some people still use petrol cars, because they often drive to other cities. They are worried that an electric car will stop on the road.',
            thai: 'ถามว่า: them ใน "สร้างที่ชาร์จให้" หมายถึงอะไร เรื่อง: รถไฟฟ้าคันเล็กเป็นที่นิยมในเมืองนี้ จอดง่ายและใช้แล้วประหยัด เมืองสร้างที่ชาร์จให้รถพวกนี้ใกล้ตลาด แต่บางคนยังใช้รถน้ำมัน เพราะขับไปเมืองอื่นบ่อย พวกเขากังวลว่ารถไฟฟ้าจะหยุดกลางทาง',
            choices: ['the markets', 'the electric cars'],
            correct: 'the electric cars',
            why: 'เพราะลองใส่กลับเข้าไปได้ว่า charging stations for the electric cars ซึ่งความหมายดี ส่วน the markets เป็นแค่สถานที่ที่อยู่ใกล้'
          }
        },
        {
          id: '30-06',
          rule: 'ref-word',
          text: 'What does "This" mean in "This makes the village happy"?',
          passage: 'Last year the river near our village was very dirty. Then a factory stopped putting waste in the water, and volunteers cleaned the river every week. Now the fish are back, and children swim there again. This makes the village happy. Next month the volunteers will plant trees near the river.',
          thai: 'ถามว่า: This ใน "เรื่องนี้ทำให้หมู่บ้านมีความสุข" หมายถึงอะไร เรื่อง: ปีที่แล้วแม่น้ำใกล้หมู่บ้านของเราสกปรกมาก โรงงานแห่งหนึ่งเลิกทิ้งขยะลงน้ำ และอาสาสมัครทำความสะอาดทุกสัปดาห์ ตอนนี้ปลากลับมาแล้ว และเด็ก ๆ ว่ายน้ำที่นั่นได้อีก เรื่องนี้ทำให้หมู่บ้านมีความสุข เดือนหน้าอาสาสมัครจะปลูกต้นไม้ใกล้แม่น้ำ',
          choices: ['A factory put waste in the river.', 'Fish and children are in the river again.'],
          correct: 'Fish and children are in the river again.',
          why: 'เพราะ This แทนเรื่องที่เพิ่งพูดในประโยคก่อนหน้า คือปลากลับมาและเด็กว่ายน้ำได้ ส่วนเรื่องโรงงานทิ้งขยะเป็นเรื่องไม่ดี จึงไม่ทำให้มีความสุข',
          retry: {
            id: '30-06r',
            rule: 'ref-word',
            text: 'What does "one" mean in "buy a new one"?',
            passage: "Nid's computer was ten years old, and it was very slow. She wanted to buy a new one, but it was too expensive. Her friend works at a shop that sells old computers. He found a good computer for her for 5,000 baht. It is not new, but it works well, and Nid uses it every day.",
            thai: 'ถามว่า: one ใน "ซื้อเครื่องใหม่" หมายถึงอะไร เรื่อง: คอมพิวเตอร์ของ Nid อายุ 10 ปีและช้ามาก เธออยากซื้อเครื่องใหม่ แต่ราคาแพงเกินไป เพื่อนของเธอทำงานที่ร้านขายคอมพิวเตอร์มือสอง เขาหาเครื่องดี ๆ ให้ได้ในราคา 5,000 บาท มันไม่ใหม่ แต่ใช้งานได้ดี และ Nid ใช้ทุกวัน',
            choices: ['a computer', 'a shop'],
            correct: 'a computer',
            why: 'เพราะ one แทนของชนิดเดียวกับที่เพิ่งพูด คือ computer ลองใส่กลับเข้าไปได้ว่า buy a new computer ส่วน shop เพิ่งพูดถึงทีหลัง'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'คำถามที่มี NOT',
          text: 'Which is NOT true? ถามว่าข้อไหน *ไม่จริง* คำตอบจึงเป็นข้อที่ผิดหรือไม่มีในเรื่อง',
          points: [
            'เช็กทีละข้อกับเรื่อง ข้อไหนเรื่องบอกไว้ ให้ตัดทิ้ง',
            'ข้อที่เหลืออยู่คือคำตอบ'
          ]
        },
        {
          heading: 'เคล็ดลับ: อย่าเลือกข้อแรกที่เห็นว่าจริง',
          text: 'คนพลาดข้อแบบนี้บ่อยเพราะลืมคำว่า NOT พูดกับตัวเองก่อนว่า "หาข้อที่ผิด" ตอนนี้จะมี 3 ตัวเลือกให้ฝึกตัด',
          points: []
        }
      ],
      vocab: [
        { word: 'Which is NOT true?', meaning: 'ข้อไหนไม่จริง' },
        { word: 'museum', meaning: 'พิพิธภัณฑ์' },
        { word: 'garden', meaning: 'สวน' },
        { word: 'centre', meaning: 'ศูนย์' },
        { word: 'half', meaning: 'ครึ่ง' }
      ],
      questions: [
        {
          id: '30-07',
          rule: 'detail-not',
          text: 'Which is NOT true?',
          passage: 'The city museum will open again on 5 August. It was closed for two years because of a flood. The new building has a coffee shop and a garden on the roof. Students can enter for free, but other visitors pay 100 baht. You cannot take photos in the museum, but you can take them in the garden.',
          thai: 'ถามว่า: ข้อไหนไม่จริง เรื่อง: พิพิธภัณฑ์ของเมืองจะเปิดอีกครั้งวันที่ 5 สิงหาคม ปิดไป 2 ปีเพราะน้ำท่วม อาคารใหม่มีร้านกาแฟและมีสวนบนหลังคา นักเรียนเข้าฟรี แต่ผู้เข้าชมคนอื่นจ่าย 100 บาท ในพิพิธภัณฑ์ถ่ายรูปไม่ได้ แต่ในสวนถ่ายได้',
          choices: ['Students pay 100 baht.', 'There is a garden on the roof.', 'There was a flood.'],
          correct: 'Students pay 100 baht.',
          why: 'เพราะเรื่องบอกว่า Students can enter for free คนที่จ่าย 100 บาทคือผู้เข้าชมคนอื่น ส่วนสวนบนหลังคาและน้ำท่วมมีในเรื่อง จึงตัดทิ้ง',
          retry: {
            id: '30-07r',
            rule: 'detail-not',
            text: 'Which is NOT true?',
            passage: 'Suda drives an electric bus in the city. She starts work at 5 in the morning and finishes at 1 in the afternoon. She likes the job because the bus is quiet and she meets many people. Before, she worked in a factory at night, and she never had dinner with her children. Now she cooks for them every evening.',
            thai: 'ถามว่า: ข้อไหนไม่จริง เรื่อง: Suda ขับรถเมล์ไฟฟ้าในเมือง เธอเริ่มงานตี 5 และเสร็จบ่ายโมง เธอชอบงานนี้เพราะรถเงียบและได้พบคนมากมาย เมื่อก่อนเธอทำงานในโรงงานตอนกลางคืน และไม่เคยกินข้าวเย็นกับลูก ตอนนี้เธอทำอาหารให้ลูกทุกเย็น',
            choices: ['Suda drives a bus.', 'Suda works at night now.', 'Suda likes her job.'],
            correct: 'Suda works at night now.',
            why: 'เพราะเรื่องบอกว่าตอนนี้เธอทำงานตี 5 ถึงบ่ายโมง งานกลางคืนคืองานเก่า (Before) ส่วนขับรถเมล์และชอบงานมีในเรื่อง จึงตัดทิ้ง'
          }
        },
        {
          id: '30-08',
          rule: 'detail-not',
          text: 'Which is NOT in the text?',
          passage: "Do you want to sleep better? Go to bed at the same time every night. Don't drink coffee after 2 in the afternoon. Keep your phone outside the bedroom, because its light stops you from sleeping. A short walk in the evening can help too. If you cannot sleep for a month, talk to a doctor.",
          thai: 'ถามว่า: ข้อไหนไม่มีในเรื่อง เรื่อง: อยากนอนหลับดีขึ้นไหม เข้านอนเวลาเดิมทุกคืน อย่าดื่มกาแฟหลังบ่าย 2 โมง เก็บโทรศัพท์ไว้นอกห้องนอน เพราะแสงของมันทำให้คุณไม่หลับ การเดินสั้น ๆ ตอนเย็นก็ช่วยได้ ถ้านอนไม่หลับนาน 1 เดือน ให้คุยกับหมอ',
          choices: ['Walk in the evening.', 'Put your phone in another room.', 'Drink milk before bed.'],
          correct: 'Drink milk before bed.',
          why: 'เพราะเรื่องไม่ได้พูดถึงนมเลย แม้หลายคนจะเคยได้ยินว่าช่วยได้ ส่วนการเดินตอนเย็นและเก็บโทรศัพท์ไว้นอกห้องมีในเรื่อง จึงตัดทิ้ง',
          retry: {
            id: '30-08r',
            rule: 'detail-not',
            text: 'Which is NOT true?',
            passage: 'This app helps people to waste less food. In the evening, restaurants put the food that they did not sell on the app, and you can buy it for half the price. You must take the food before 9. The app is free, but it works only in big cities now. The company hopes to go to small towns next year.',
            thai: 'ถามว่า: ข้อไหนไม่จริง เรื่อง: แอปนี้ช่วยให้คนทิ้งอาหารน้อยลง ตอนเย็นร้านอาหารนำอาหารที่ขายไม่หมดมาลงในแอป และคุณซื้อได้ในราคาครึ่งเดียว ต้องไปรับอาหารก่อน 3 ทุ่ม แอปนี้ฟรี แต่ตอนนี้ใช้ได้เฉพาะในเมืองใหญ่ บริษัทหวังว่าปีหน้าจะไปเมืองเล็กด้วย',
            choices: ['The food is cheaper in the evening.', 'The app works in every town.', "You don't pay for the app."],
            correct: 'The app works in every town.',
            why: 'เพราะเรื่องบอกว่า it works only in big cities now ส่วนอาหารครึ่งราคาและแอปฟรีมีในเรื่อง จึงตัดทิ้ง'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'ห้องสมุดที่ไม่ได้ให้ยืมหนังสือ',
          text: 'เรื่องนี้ยาวราว 140 คำ และแต่งขึ้นทั้งหมด อ่านคำถามก่อน แล้วหาว่าคำตอบอยู่ย่อหน้าไหน (ago แปลว่า ที่แล้ว เช่น two years ago = 2 ปีที่แล้ว, once แปลว่า ครั้งเดียว, tool แปลว่า เครื่องมือ, neighbour แปลว่า เพื่อนบ้าน, return แปลว่า คืน, rice cooker แปลว่า หม้อหุงข้าว)',
          points: []
        }
      ],
      passage: `When people hear the word "library", they think of books. But a new library in Green Town is different. It lends tools, bicycles and cameras.

Mr Chai started it two years ago. He saw that his neighbours bought tools, used them once and then kept them at home for years. He thought that this was a waste of money.

The library is easy to use. You register online and pay 200 baht a year. Then you can borrow three things and keep them for one week. If you return something late, you pay 10 baht a day.

Now the library has 600 members. The most popular thing is not a tool. It is a very big rice cooker. People borrow it when they have a party.

Next year Mr Chai will open a second one near the train station.`,
      passageThai: `เมื่อได้ยินคำว่า "ห้องสมุด" คนมักนึกถึงหนังสือ แต่ห้องสมุดใหม่ในเมือง Green Town ต่างออกไป ที่นี่ให้ยืมเครื่องมือ จักรยาน และกล้อง

คุณ Chai เริ่มทำเมื่อ 2 ปีก่อน เขาเห็นว่าเพื่อนบ้านซื้อเครื่องมือ ใช้ครั้งเดียว แล้วเก็บไว้ที่บ้านหลายปี เขาคิดว่าเรื่องนี้สิ้นเปลืองเงิน

ห้องสมุดนี้ใช้ง่าย คุณลงทะเบียนออนไลน์และจ่ายปีละ 200 บาท แล้วยืมของได้ 3 ชิ้น เก็บไว้ได้ 1 สัปดาห์ ถ้าคืนช้า จ่ายวันละ 10 บาท

ตอนนี้ห้องสมุดมีสมาชิก 600 คน ของที่นิยมที่สุดไม่ใช่เครื่องมือ แต่เป็นหม้อหุงข้าวใบใหญ่มาก คนยืมไปใช้ตอนจัดงานเลี้ยง

ปีหน้าคุณ Chai จะเปิดแห่งที่สองใกล้สถานีรถไฟ`,
      questions: [
        {
          id: '30-09',
          rule: 'detail-key',
          text: 'How long can you keep the things?',
          thai: 'ถามว่า: เก็บของไว้ได้นานเท่าไร',
          choices: ['For one year', 'For one week'],
          correct: 'For one week',
          why: 'เพราะย่อหน้าที่ 3 บอกว่า keep them for one week ส่วน a year เป็นเรื่องค่าสมาชิกที่จ่ายปีละ 200 บาท',
          retry: {
            id: '30-09r',
            rule: 'detail-key',
            text: 'How much do members pay for one year?',
            thai: 'ถามว่า: สมาชิกจ่ายปีละเท่าไร',
            choices: ['200 baht', '10 baht'],
            correct: '200 baht',
            why: 'เพราะย่อหน้าที่ 3 บอกว่า pay 200 baht a year ส่วน 10 บาทคือเงินที่จ่ายต่อวันเมื่อคืนของช้า'
          }
        },
        {
          id: '30-10',
          rule: 'ref-word',
          text: 'What does "one" mean in "open a second one"?',
          thai: 'ถามว่า: one ใน "เปิดแห่งที่สอง" หมายถึงอะไร',
          choices: ['a library', 'a train station'],
          correct: 'a library',
          why: 'เพราะทั้งเรื่องพูดถึงห้องสมุดของคุณ Chai ใส่กลับเข้าไปได้ว่า open a second library ส่วนสถานีรถไฟเป็นแค่ที่ตั้ง',
          retry: {
            id: '30-10r',
            rule: 'ref-word',
            text: 'What does "them" mean in "used them once"?',
            thai: 'ถามว่า: them ใน "ใช้ครั้งเดียว" หมายถึงอะไร',
            choices: ['the neighbours', 'the tools'],
            correct: 'the tools',
            why: 'เพราะประโยคนี้บอกว่า bought tools, used them once ใส่กลับเข้าไปได้ว่า used the tools once ส่วนเพื่อนบ้านเป็นคนใช้ ไม่ใช่ของที่ถูกใช้'
          }
        },
        {
          id: '30-11',
          rule: 'detail-not',
          text: 'Which is NOT true?',
          thai: 'ถามว่า: ข้อไหนไม่จริง',
          choices: ['The library lends cameras.', 'The library has 600 members.', 'You can borrow ten things.'],
          correct: 'You can borrow ten things.',
          why: 'เพราะย่อหน้าที่ 3 บอกว่ายืมได้ 3 ชิ้น ส่วนให้ยืมกล้องและสมาชิก 600 คนมีในเรื่อง จึงตัดทิ้ง',
          retry: {
            id: '30-11r',
            rule: 'detail-not',
            text: 'Which is NOT true?',
            thai: 'ถามว่า: ข้อไหนไม่จริง',
            choices: ['Members register online.', 'The library lends only books.', 'People use the rice cooker for parties.'],
            correct: 'The library lends only books.',
            why: 'เพราะย่อหน้าแรกบอกว่าให้ยืมเครื่องมือ จักรยาน และกล้อง ส่วนลงทะเบียนออนไลน์และใช้หม้อหุงข้าวในงานเลี้ยงมีในเรื่อง จึงตัดทิ้ง'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังหารายละเอียด',
          text: 'อ่านคำถามก่อนกดฟัง จะได้รู้ว่าต้องรอฟังเวลา คน หรือสิ่งของ กดฟังกี่ครั้งก็ได้',
          points: []
        }
      ],
      vocab: [
        { word: 'taxi', meaning: 'แท็กซี่' }
      ],
      questions: [
        {
          id: '30-12',
          rule: 'listen-detail',
          text: 'When does the meeting end?',
          say: "The meeting is on Thursday. It begins at 2 o'clock and ends at 4 o'clock.",
          thai: 'ถามว่า: ประชุมจบกี่โมง เสียง: ประชุมวันพฤหัสบดี เริ่มบ่าย 2 โมงและจบบ่าย 4 โมง',
          choices: ["At 2 o'clock", "At 4 o'clock"],
          correct: "At 4 o'clock",
          why: "เพราะบทพูดคือ The meeting is on Thursday. It begins at 2 o'clock and ends at 4 o'clock. คำว่า ends อยู่คู่กับ 4 ส่วน 2 อยู่คู่กับ begins",
          retry: {
            id: '30-12r',
            rule: 'listen-detail',
            text: 'When does the shop close on Sundays?',
            say: "The shop usually closes at 6 o'clock, but on Sundays it closes at 3 o'clock.",
            thai: 'ถามว่า: วันอาทิตย์ร้านปิดกี่โมง เสียง: ปกติร้านปิด 6 โมงเย็น แต่วันอาทิตย์ปิดบ่าย 3 โมง',
            choices: ["At 3 o'clock", "At 6 o'clock"],
            correct: "At 3 o'clock",
            why: "เพราะบทพูดคือ The shop usually closes at 6 o'clock, but on Sundays it closes at 3 o'clock. หลัง but คือเวลาของวันอาทิตย์"
          }
        },
        {
          id: '30-13',
          rule: 'listen-detail',
          text: 'What will Dao buy?',
          say: 'Dao has enough rice at home. She needs fruit, so she will go to the market after work.',
          thai: 'ถามว่า: Dao จะซื้ออะไร เสียง: Dao มีข้าวที่บ้านพอแล้ว เธอต้องการผลไม้ จึงจะไปตลาดหลังเลิกงาน',
          choices: ['Fruit', 'Rice'],
          correct: 'Fruit',
          why: 'เพราะบทพูดคือ Dao has enough rice at home. She needs fruit, so she will go to the market after work. ข้าวมีพอแล้ว จึงไม่ต้องซื้อ',
          retry: {
            id: '30-13r',
            rule: 'listen-detail',
            text: 'How will Tom go to the airport?',
            say: 'The train is crowded in the morning, so Tom will take a taxi to the airport instead.',
            thai: 'ถามว่า: Tom จะไปสนามบินอย่างไร เสียง: ตอนเช้ารถไฟคนแน่น Tom จึงจะนั่งแท็กซี่ไปสนามบินแทน',
            choices: ['By train', 'By taxi'],
            correct: 'By taxi',
            why: 'เพราะบทพูดคือ The train is crowded in the morning, so Tom will take a taxi to the airport instead. คำว่า instead บอกว่าเขาเปลี่ยนไปนั่งแท็กซี่แทนรถไฟ'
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
          text: 'มี 10 ข้อ 7 ข้อแรกเป็นเรื่องอ่านสั้น ๆ 3 เรื่อง 3 ข้อสุดท้ายทบทวนบทที่ 29, 28 และ 27',
          points: []
        }
      ],
      questions: [
        {
          id: '30-t01',
          rule: 'detail-key',
          text: 'Why will the sports centre be closed?',
          passage: "NOTICE: The sports centre will be closed from 3 to 10 April, because workers will fix the roof. During that week, members can use the centre on Park Road instead. Show your member card there, and you don't need to pay. The yoga class will not move to Park Road. It will be online, and we will send you the link by email.",
          thai: 'ทำไมศูนย์กีฬาจะปิด: จะมีการซ่อมหลังคา',
          choices: ['There are no members.', 'The road is closed.', 'Workers will fix the roof.', 'The yoga class is full.'],
          correct: 'Workers will fix the roof.',
          why: 'เพราะคำสำคัญคือ why กับ closed เรื่องบอกว่า because workers will fix the roof ส่วนข้ออื่นใช้คำที่มีในเรื่อง แต่เรื่องไม่ได้บอกแบบนั้น'
        },
        {
          id: '30-t02',
          rule: 'detail-synonym',
          text: 'What is true about the centre on Park Road?',
          passage: "NOTICE: The sports centre will be closed from 3 to 10 April, because workers will fix the roof. During that week, members can use the centre on Park Road instead. Show your member card there, and you don't need to pay. The yoga class will not move to Park Road. It will be online, and we will send you the link by email.",
          thai: 'ข้อไหนจริงเกี่ยวกับศูนย์ที่ Park Road: สมาชิกใช้ได้ฟรี',
          choices: ['The yoga class will be there.', 'Members can use it for free.', 'It is closed in April.', 'Members must buy a new card.'],
          correct: 'Members can use it for free.',
          why: "เพราะเรื่องบอกว่า you don't need to pay ซึ่งแปลเหมือนกับ for free ส่วนโยคะจะเรียนออนไลน์ ไม่ได้ย้ายไปที่นั่น"
        },
        {
          id: '30-t03',
          rule: 'ref-word',
          text: 'What does "It" mean in "It will be online"?',
          passage: "NOTICE: The sports centre will be closed from 3 to 10 April, because workers will fix the roof. During that week, members can use the centre on Park Road instead. Show your member card there, and you don't need to pay. The yoga class will not move to Park Road. It will be online, and we will send you the link by email.",
          thai: 'It ใน "จะเรียนออนไลน์" หมายถึงอะไร: ชั้นเรียนโยคะ',
          choices: ['the yoga class', 'the member card', 'the roof', 'the sports centre'],
          correct: 'the yoga class',
          why: 'เพราะประโยคก่อนหน้าพูดถึง The yoga class ใส่กลับเข้าไปได้ว่า The yoga class will be online'
        },
        {
          id: '30-t04',
          rule: 'ref-word',
          text: 'What does "ones" mean in "new ones"?',
          passage: 'Many young people now buy old clothes. They are cheaper than new ones, and you can find a shirt that no one else has. Fon is a student. Last year she started to sell old clothes online. She sells about 30 shirts a month and gives some of the money to an animal hospital. Her friends help her to take photos.',
          thai: 'ones ใน "ของใหม่" หมายถึงอะไร: เสื้อผ้า',
          choices: ['people', 'friends', 'photos', 'clothes'],
          correct: 'clothes',
          why: 'เพราะ ones แทนของชนิดเดียวกับที่เพิ่งพูด คือ clothes ประโยคนี้เทียบเสื้อผ้าเก่ากับเสื้อผ้าใหม่'
        },
        {
          id: '30-t05',
          rule: 'detail-not',
          text: 'Which is NOT true about Fon?',
          passage: 'Many young people now buy old clothes. They are cheaper than new ones, and you can find a shirt that no one else has. Fon is a student. Last year she started to sell old clothes online. She sells about 30 shirts a month and gives some of the money to an animal hospital. Her friends help her to take photos.',
          thai: 'ข้อไหนไม่จริงเกี่ยวกับ Fon: เธอขายแต่เสื้อผ้าใหม่',
          choices: ['She is a student.', 'She works online.', 'She sells only new clothes.', 'Her friends help her.'],
          correct: 'She sells only new clothes.',
          why: 'เพราะเรื่องบอกว่า Fon ขาย old clothes ส่วนอีก 3 ข้อมีในเรื่อง จึงตัดทิ้ง'
        },
        {
          id: '30-t06',
          rule: 'detail-key',
          text: 'How many photos showed a tiger?',
          passage: 'Scientists put small cameras in a forest for one year. They wanted to know which animals live there. The cameras took 20,000 photos. Most of them showed small animals, but five photos showed a tiger. People last saw a tiger there 30 years ago, so the scientists were very surprised. Now the village near the forest wants to protect the forest.',
          thai: 'มีรูปเสือกี่รูป: 5 รูป',
          choices: ['5', '30', '100', '20,000'],
          correct: '5',
          why: 'เพราะคำสำคัญคือ tiger เรื่องบอกว่า five photos showed a tiger ส่วน 20,000 คือรูปทั้งหมด และ 30 คือจำนวนปี'
        },
        {
          id: '30-t07',
          rule: 'detail-synonym',
          text: 'What does the village want to do now?',
          passage: 'Scientists put small cameras in a forest for one year. They wanted to know which animals live there. The cameras took 20,000 photos. Most of them showed small animals, but five photos showed a tiger. People last saw a tiger there 30 years ago, so the scientists were very surprised. Now the village near the forest wants to protect the forest.',
          thai: 'ตอนนี้หมู่บ้านอยากทำอะไร: ดูแลป่า',
          choices: ['Sell the photos', 'Take care of the forest', 'Leave the forest', 'Buy more cameras'],
          correct: 'Take care of the forest',
          why: 'เพราะเรื่องบอกว่า wants to protect the forest ซึ่งความหมายใกล้กับ take care of ส่วนข้ออื่นใช้คำที่มีในเรื่อง แต่เรื่องไม่ได้บอกแบบนั้น'
        },
        {
          id: '30-t08',
          rule: 'main-topic',
          text: 'What is this about?',
          passage: 'Walking to work is good for you. You save money, and your body is stronger. You also see more of your city when you walk to work.',
          thai: 'เรื่องนี้เกี่ยวกับอะไร: การเดินไปทำงาน',
          choices: ['New jobs', 'City roads', 'Saving money', 'Walking to work'],
          correct: 'Walking to work',
          why: 'เพราะทุกประโยคพูดถึงการเดินไปทำงาน ส่วนการประหยัดเงินเป็นแค่ข้อดีข้อหนึ่ง'
        },
        {
          id: '30-t09',
          rule: 'fam-noun',
          text: 'The ___ of old buildings is important.',
          thai: 'การปกป้องอาคารเก่าเป็นเรื่องสำคัญ',
          choices: ['protect', 'protection', 'protects', 'protected'],
          correct: 'protection',
          why: 'เพราะอยู่หลัง the และหน้า of จึงใช้คำนาม protection ส่วน protect เป็นกริยา เช่น We protect the forest.'
        },
        {
          id: '30-t10',
          rule: 'word-pair',
          text: 'The students ___ an experiment last week.',
          thai: 'สัปดาห์ที่แล้วนักเรียนทำการทดลอง',
          choices: ['did', 'made', 'took', 'gave'],
          correct: 'did',
          why: 'เพราะ experiment คู่กับ do และเป็นอดีตจึงใช้ did ส่วน made คู่กับ decision หรือ mistake เช่น They made a mistake.'
        }
      ]
    }
  ]
};
