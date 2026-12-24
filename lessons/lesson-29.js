// เนื้อหาบทที่ 29 บทความสั้นรอบตัว เรื่อง คน และตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[29] = {
  title: 'หาใจความสำคัญ',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'คำที่มักเจอในคำถามข้อสอบอ่าน กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'article', meaning: 'บทความ' },
        { word: 'topic', meaning: 'หัวข้อ เรื่องที่พูดถึง' },
        { word: 'main idea', meaning: 'ใจความสำคัญ' },
        { word: 'detail', meaning: 'รายละเอียด' },
        { word: 'example', meaning: 'ตัวอย่าง' },
        { word: 'title', meaning: 'ชื่อเรื่อง' },
        { word: 'sentence', meaning: 'ประโยค' },
        { word: 'reason', meaning: 'เหตุผล' },
        { word: 'habit', meaning: 'นิสัย สิ่งที่ทำประจำ' },
        { word: 'business', meaning: 'ธุรกิจ การค้า' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'เรื่องนี้เกี่ยวกับอะไร',
          text: 'หัวข้อคือสิ่งที่ผู้เขียนพูดถึงตลอดทั้งเรื่อง ให้หาคำที่พูดซ้ำบ่อยที่สุด',
          points: [
            'Cats *sleep* 15 hours a day. A young cat *sleeps* more. When a cat *sleeps*, it saves energy.',
            'คำว่า cat กับ sleep ซ้ำทุกประโยค หัวข้อจึงเป็น "การนอนของแมว"',
            'ตอบว่า "แมว" กว้างเกินไป เพราะเรื่องไม่ได้พูดถึงอาหารหรือสีของแมว'
          ]
        },
        {
          heading: 'เคล็ดลับ: อ่านคำถามก่อนอ่านเรื่อง',
          text: 'จะได้รู้ว่าต้องหาอะไร ถ้าถามเรื่องหัวข้อ ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'popular', meaning: 'เป็นที่นิยม' },
        { word: 'fewer', meaning: 'น้อยกว่า ใช้กับสิ่งที่นับได้' },
        { word: 'summer', meaning: 'หน้าร้อน' }
      ],
      questions: [
        {
          id: '29-01',
          rule: 'main-topic',
          text: 'เรื่องนี้เกี่ยวกับอะไร',
          passage: 'Coffee is popular in many countries. Some people drink coffee in the morning because it helps them to start work. Some people drink coffee with friends in the afternoon. In Thailand, farmers grow coffee in the mountains, and small coffee shops open every year.',
          thai: 'กาแฟเป็นที่นิยมในหลายประเทศ บางคนดื่มกาแฟตอนเช้าเพราะช่วยให้เริ่มงานได้ บางคนดื่มกาแฟกับเพื่อนตอนบ่าย ที่ประเทศไทย ชาวนาปลูกกาแฟบนภูเขา และมีร้านกาแฟเล็ก ๆ เปิดใหม่ทุกปี',
          choices: ['กาแฟ', 'ภูเขา'],
          correct: 'กาแฟ',
          why: 'เพราะคำว่า coffee ซ้ำทุกประโยค ส่วน mountains พูดถึงครั้งเดียว เป็นแค่ที่ปลูกกาแฟ',
          retry: {
            id: '29-01r',
            rule: 'main-topic',
            text: 'เรื่องนี้เกี่ยวกับอะไร',
            passage: 'Many cities now use electric buses. An electric bus is quiet and does not pollute the air. It does not need petrol, so it is cheaper to use. But an electric bus is expensive to buy, and a city needs many places to charge its electric buses.',
            thai: 'หลายเมืองใช้รถเมล์ไฟฟ้าแล้ว รถเมล์ไฟฟ้าเงียบและไม่ทำให้อากาศเป็นมลพิษ มันไม่ใช้น้ำมัน จึงประหยัดกว่าเวลาใช้ แต่รถเมล์ไฟฟ้ามีราคาแพง และเมืองต้องมีที่ชาร์จหลายแห่ง',
            choices: ['ราคาน้ำมัน', 'รถเมล์ไฟฟ้า'],
            correct: 'รถเมล์ไฟฟ้า',
            why: 'เพราะคำว่า electric bus ซ้ำเกือบทุกประโยค ส่วน petrol พูดถึงครั้งเดียว เป็นแค่เหตุผลว่าทำไมประหยัด'
          }
        },
        {
          id: '29-02',
          rule: 'main-topic',
          text: 'เรื่องนี้เกี่ยวกับอะไร',
          passage: 'Good sleep is important for students. Students who sleep 8 hours remember more lessons, and they make fewer mistakes in tests. But students who sleep only 4 or 5 hours are usually tired, and they cannot think clearly. So go to bed early before a test.',
          thai: 'การนอนที่ดีสำคัญต่อนักเรียน นักเรียนที่นอน 8 ชั่วโมงจำบทเรียนได้มากกว่า และทำข้อสอบผิดน้อยกว่า แต่นักเรียนที่นอนแค่ 4 หรือ 5 ชั่วโมงมักจะเหนื่อย และคิดได้ไม่ชัดเจน ดังนั้นเข้านอนเร็วก่อนวันสอบ',
          choices: ['การสอบของนักเรียน', 'การนอนของนักเรียน'],
          correct: 'การนอนของนักเรียน',
          why: 'เพราะคำว่า sleep ซ้ำทุกประโยคที่เป็นเนื้อหาหลัก ส่วน tests พูดถึงครั้งเดียว เป็นตัวอย่างผลของการนอนดี',
          retry: {
            id: '29-02r',
            rule: 'main-topic',
            text: 'เรื่องนี้เกี่ยวกับอะไร',
            passage: 'Water is a problem on this small island. There is no river, and it rains for only 3 months a year. People keep rain water at home. In the summer, a ship brings water every week, but this water is very expensive.',
            thai: 'น้ำเป็นปัญหาบนเกาะเล็ก ๆ แห่งนี้ ที่นี่ไม่มีแม่น้ำ และฝนตกแค่ปีละ 3 เดือน ผู้คนจึงเก็บน้ำฝนไว้ที่บ้าน ตอนหน้าร้อนมีเรือนำน้ำมาทุกสัปดาห์ แต่น้ำนี้แพงมาก',
            choices: ['ปัญหาน้ำบนเกาะ', 'เรือในหน้าร้อน'],
            correct: 'ปัญหาน้ำบนเกาะ',
            why: 'เพราะคำว่า water ซ้ำเกือบทุกประโยค ส่วน ship พูดถึงครั้งเดียว เป็นแค่วิธีนำน้ำมา'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ประโยคไหนคือใจความสำคัญ',
          text: 'ใจความสำคัญคือสิ่งที่ผู้เขียนอยากบอกมากที่สุด มักอยู่ *ประโยคแรก* หรือ *ประโยคสุดท้าย*',
          points: [
            'อยู่ประโยคแรก: ประโยคถัดไปจะเป็นเหตุผลหรือตัวอย่าง',
            'อยู่ประโยคสุดท้าย: มักขึ้นต้นด้วย So, That is why หรือ In short'
          ]
        },
        {
          heading: 'เคล็ดลับ: ลองปิดประโยคนั้นดู',
          text: 'ถ้าปิดแล้วไม่รู้ว่าเรื่องนี้อยากบอกอะไร แปลว่าประโยคนั้นคือใจความสำคัญ',
          points: []
        }
      ],
      vocab: [
        { word: 'that is why', meaning: 'นั่นคือเหตุผลที่' },
        { word: 'in short', meaning: 'สรุปสั้น ๆ' },
        { word: 'stranger', meaning: 'คนแปลกหน้า' },
        { word: 'owner', meaning: 'เจ้าของ' },
        { word: 'language', meaning: 'ภาษา' }
      ],
      questions: [
        {
          id: '29-03',
          rule: 'main-sentence',
          text: 'ประโยคไหนคือใจความสำคัญ',
          passage: "Walking is one of the best exercises. You don't need money. You can walk in a park, on a road or at home. Walking for 30 minutes every day makes you strong and helps you to sleep. Older people can do it too.",
          thai: 'การเดินเป็นการออกกำลังกายที่ดีที่สุดอย่างหนึ่ง คุณไม่ต้องใช้เงิน คุณเดินในสวน บนถนน หรือที่บ้านก็ได้ การเดินวันละ 30 นาทีทำให้คุณแข็งแรงและช่วยให้นอนหลับ คนอายุมากก็ทำได้เหมือนกัน',
          choices: ['Walking is one of the best exercises.', 'You can walk in a park, on a road or at home.'],
          correct: 'Walking is one of the best exercises.',
          why: 'เพราะเป็นประโยคแรกที่บอกว่าการเดินดี ประโยคที่เหลือเป็นเหตุผลว่าดีอย่างไร ส่วนเรื่องเดินที่ไหนก็ได้เป็นแค่เหตุผลหนึ่ง',
          retry: {
            id: '29-03r',
            rule: 'main-sentence',
            text: 'ประโยคไหนคือใจความสำคัญ',
            passage: "Learning a new language takes time. In the first month, you know only 100 words. After one year, you can talk to people. But you still make mistakes. Many people need 3 or 4 years to speak well, so don't stop too early.",
            thai: 'การเรียนภาษาใหม่ต้องใช้เวลา ในเดือนแรกคุณอาจรู้แค่ 100 คำ หลังจาก 1 ปี คุณคุยกับคนอื่นได้ แต่ยังพูดผิดอยู่ หลายคนต้องใช้เวลา 3 หรือ 4 ปีจึงจะพูดได้ดี ดังนั้นอย่าเลิกเร็วเกินไป',
            choices: ['After one year, you can talk to people.', 'Learning a new language takes time.'],
            correct: 'Learning a new language takes time.',
            why: 'เพราะเป็นประโยคแรกที่บอกว่าต้องใช้เวลา ประโยคที่เหลือบอกว่าแต่ละช่วงทำอะไรได้ ส่วนเรื่องหลังจาก 1 ปีเป็นแค่ช่วงหนึ่ง'
          }
        },
        {
          id: '29-04',
          rule: 'main-sentence',
          text: 'ประโยคไหนคือใจความสำคัญ',
          passage: 'A man called Mai at night. He said that he worked at her bank. He asked for her password. Mai did not tell him, and she called the bank the next day. The bank did not know the man. That is why you must never tell a stranger your password.',
          thai: 'มีผู้ชายโทรหา Mai ตอนกลางคืน เขาบอกว่าทำงานที่ธนาคาร เขาขอรหัสผ่านของเธอ Mai ไม่บอกเขา และวันถัดมาเธอโทรหาธนาคาร ธนาคารบอกว่าไม่รู้จักผู้ชายคนนั้น นั่นคือเหตุผลที่คุณต้องไม่บอกรหัสผ่านกับคนแปลกหน้า',
          choices: ['He asked for her password.', 'That is why you must never tell a stranger your password.'],
          correct: 'That is why you must never tell a stranger your password.',
          why: 'เพราะเป็นประโยคสุดท้ายที่ขึ้นต้นด้วย That is why คือข้อสรุป เรื่องของ Mai ก่อนหน้านั้นเป็นแค่ตัวอย่าง',
          retry: {
            id: '29-04r',
            rule: 'main-sentence',
            text: 'ประโยคไหนคือใจความสำคัญ',
            passage: 'Visitors left waste on the beach in this town. The beach was not clean, so people stopped coming. The shops had no customers. Last year the shop owners cleaned the beach every Sunday, and the visitors returned. So a clean beach is good for business.',
            thai: 'ผู้มาเยือนทิ้งขยะไว้บนชายหาดของเมืองนี้ ชายหาดสกปรก คนจึงเลิกมา ร้านค้าไม่มีลูกค้า ปีที่แล้วเจ้าของร้านทำความสะอาดชายหาดทุกวันอาทิตย์ และผู้มาเยือนก็กลับมา ดังนั้นชายหาดที่สะอาดจึงดีต่อธุรกิจ',
            choices: ['So a clean beach is good for business.', 'The shops had no customers.'],
            correct: 'So a clean beach is good for business.',
            why: 'เพราะเป็นประโยคสุดท้ายที่ขึ้นต้นด้วย So คือข้อสรุป ส่วนร้านไม่มีลูกค้าเป็นแค่สิ่งที่เกิดขึ้นช่วงหนึ่ง'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ใจความหลักหรือแค่รายละเอียด',
          text: 'ข้อสอบชอบเอารายละเอียดที่ *ถูกต้องตามเรื่อง* มาเป็นตัวเลือกหลอก จริงแต่ไม่ใช่คำตอบ',
          points: [
            'รายละเอียดมักเป็นตัวเลข ชื่อคน ชื่อสถานที่ หรืออยู่หลัง For example',
            'ใจความหลักต้องครอบคลุมทั้งเรื่อง ไม่ใช่แค่ประโยคเดียว'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถาม 2 ข้อก่อนเลือก',
          text: 'ต้องตอบว่า "ใช่" ทั้ง 2 ข้อ',
          points: [
            'เรื่องนี้พูดแบบนั้นจริงไหม',
            'ประโยคส่วนใหญ่ในเรื่องช่วยอธิบายข้อนี้ไหม'
          ]
        }
      ],
      vocab: [
        { word: 'for example', meaning: 'ตัวอย่างเช่น' },
        { word: 'die', meaning: 'ตาย' }
      ],
      questions: [
        {
          id: '29-05',
          rule: 'main-or-detail',
          text: 'ข้อไหนคือใจความสำคัญ',
          passage: 'Working at home saves time and money. For example, Nok worked in a city far from her house. She was on the bus for 3 hours a day, and she paid 2,000 baht a month. Now she works at home, and she uses that time to exercise.',
          thai: 'การทำงานที่บ้านช่วยประหยัดเวลาและเงิน ตัวอย่างเช่น Nok เคยทำงานในเมืองที่ไกลบ้าน เธออยู่บนรถเมล์วันละ 3 ชั่วโมง และจ่ายเดือนละ 2,000 บาท ตอนนี้เธอทำงานที่บ้าน และใช้เวลานั้นออกกำลังกาย',
          choices: ['ทำงานที่บ้านประหยัดเวลาและเงิน', 'Nok จ่ายค่ารถเดือนละ 2,000 บาท'],
          correct: 'ทำงานที่บ้านประหยัดเวลาและเงิน',
          why: 'เพราะทุกประโยคช่วยอธิบายเรื่องประหยัดเวลาและเงิน ส่วน 2,000 บาทเป็นตัวเลขหลัง For example จริงตามเรื่องแต่เป็นแค่รายละเอียด',
          retry: {
            id: '29-05r',
            rule: 'main-or-detail',
            text: 'ข้อไหนคือใจความสำคัญ',
            passage: 'Plastic is dangerous for sea animals. Scientists found plastic in 50 of 60 fish near one island. The fish eat small plastic because it looks like food. Many big animals are sick every year because they eat plastic bags. Some of them die.',
            thai: 'พลาสติกเป็นอันตรายต่อสัตว์ทะเล นักวิทยาศาสตร์พบพลาสติกในปลา 50 จาก 60 ตัวใกล้เกาะแห่งหนึ่ง ปลากินพลาสติกชิ้นเล็กเพราะมันดูเหมือนอาหาร สัตว์ใหญ่หลายตัวป่วยทุกปีเพราะกินถุงพลาสติก บางตัวตาย',
            choices: ['พบพลาสติกในปลา 50 ตัว', 'พลาสติกเป็นอันตรายต่อสัตว์ทะเล'],
            correct: 'พลาสติกเป็นอันตรายต่อสัตว์ทะเล',
            why: 'เพราะทุกประโยคช่วยอธิบายว่าพลาสติกอันตรายอย่างไร ส่วนปลา 50 ตัวเป็นตัวเลข จริงตามเรื่องแต่เป็นแค่รายละเอียด'
          }
        },
        {
          id: '29-06',
          rule: 'main-or-detail',
          text: 'ข้อไหนคือใจความสำคัญ',
          passage: 'Small farms can use technology too. Somchai has a farm with 200 orange trees. He uses a drone to check the trees and an app to control the water. The app was only 300 baht. Last year he saved water and sold more oranges.',
          thai: 'ฟาร์มเล็กก็ใช้เทคโนโลยีได้ Somchai มีฟาร์มที่มีต้นส้ม 200 ต้น เขาใช้โดรนดูต้นไม้ และใช้แอปควบคุมน้ำ แอปราคาแค่ 300 บาท ปีที่แล้วเขาประหยัดน้ำและขายส้มได้มากขึ้น',
          choices: ['แอปราคา 300 บาท', 'ฟาร์มเล็กก็ใช้เทคโนโลยีได้'],
          correct: 'ฟาร์มเล็กก็ใช้เทคโนโลยีได้',
          why: 'เพราะเรื่องโดรน แอป และผลที่ได้ ล้วนเป็นตัวอย่างของข้อนี้ ส่วน 300 บาทเป็นตัวเลข จริงตามเรื่องแต่เป็นแค่รายละเอียด',
          retry: {
            id: '29-06r',
            rule: 'main-or-detail',
            text: 'ข้อไหนคือใจความสำคัญ',
            passage: 'Older people can learn new skills. Grandmother Noi is 72. Last year she studied computers with 10 other students. The first week was difficult, but now she sells food online and talks to her son in Japan every day. Her friends want to learn too.',
            thai: 'คนอายุมากก็เรียนทักษะใหม่ได้ ยาย Noi อายุ 72 ปี ปีที่แล้วเธอเรียนคอมพิวเตอร์กับนักเรียนอีก 10 คน สัปดาห์แรกยาก แต่ตอนนี้เธอขายอาหารออนไลน์ และคุยกับลูกชายที่ญี่ปุ่นทุกวัน เพื่อน ๆ ของเธอก็อยากเรียนด้วย',
            choices: ['คนอายุมากก็เรียนทักษะใหม่ได้', 'ลูกชายของยาย Noi อยู่ที่ญี่ปุ่น'],
            correct: 'คนอายุมากก็เรียนทักษะใหม่ได้',
            why: 'เพราะเรื่องของยาย Noi ทั้งหมดเป็นตัวอย่างของข้อนี้ ส่วนลูกชายอยู่ญี่ปุ่นพูดถึงครั้งเดียว จริงตามเรื่องแต่เป็นแค่รายละเอียด'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'เลือกชื่อเรื่องที่เหมาะที่สุด',
          text: 'ข้อสอบมักถามว่า What is the best title? ชื่อเรื่องที่ดีต้องพอดีกับเรื่อง เหมือนเลือกเสื้อให้พอดีตัว',
          points: [
            '*กว้างไป*: พูดถึงเรื่องใหญ่กว่าที่เขียน เช่น Animals ทั้งที่เรื่องพูดแค่การนอนของแมว',
            '*แคบไป*: พูดถึงแค่ประโยคเดียวในเรื่อง',
            '*ไม่ได้พูดถึง*: มีคำที่คุ้นตา แต่ในเรื่องไม่มี'
          ]
        }
      ],
      vocab: [
        { word: 'What is the best title?', meaning: 'ชื่อเรื่องที่เหมาะที่สุดคืออะไร' },
        { word: 'how to', meaning: 'วิธี' },
        { word: 'hungry', meaning: 'หิว' },
        { word: 'bee', meaning: 'ผึ้ง' },
        { word: 'degree', meaning: 'องศา' },
        { word: 'chemical', meaning: 'สารเคมี' },
        { word: 'flower', meaning: 'ดอกไม้' }
      ],
      questions: [
        {
          id: '29-07',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: "Do you want to save money on food? First, write what you need before you go to the market. Second, don't go when you are hungry, because you will buy too much. Third, make food at home and take it to work.",
          thai: 'อยากประหยัดเงินค่าอาหารไหม อย่างแรก เขียนสิ่งที่ต้องซื้อก่อนไปตลาด อย่างที่สอง อย่าไปตลาดตอนหิว เพราะจะซื้อมากเกินไป อย่างที่สาม ทำอาหารที่บ้านและนำไปกินที่ทำงาน',
          choices: ['How to Save Money on Food', 'How to Find a Market'],
          correct: 'How to Save Money on Food',
          why: 'เพราะทั้งเรื่องบอกวิธีประหยัดค่าอาหาร 3 ข้อ ส่วน How to Find a Market มีคำว่า market ที่คุ้นตา แต่เรื่องไม่ได้บอกวิธีหาตลาด',
          retry: {
            id: '29-07r',
            rule: 'main-title',
            text: 'What is the best title?',
            passage: "The night market in this town opens every Friday. You can eat food from 10 countries, listen to music and buy old books. The market is near the train station. Go at 5 o'clock, because it is full after 7 o'clock. The food is not expensive.",
            thai: 'ตลาดกลางคืนในเมืองนี้เปิดทุกวันศุกร์ คุณกินอาหารจาก 10 ประเทศ ฟังเพลง และซื้อหนังสือเก่าได้ ตลาดอยู่ใกล้สถานีรถไฟ ให้ไปตอน 5 โมงเย็น เพราะหลัง 1 ทุ่มคนจะเต็ม อาหารราคาไม่แพง',
            choices: ['Food from 10 Countries', 'A Friday Night Market'],
            correct: 'A Friday Night Market',
            why: 'เพราะทุกประโยคพูดถึงตลาดกลางคืนวันศุกร์ ส่วน Food from 10 Countries แคบไป เพราะเป็นแค่สิ่งหนึ่งในตลาด'
          }
        },
        {
          id: '29-08',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: 'Bees are small, but we need them. When bees visit flowers, they help plants to make fruit. Without bees, we would have less fruit. Today there are fewer bees than before, because farms use dangerous chemicals. We can help bees when we grow flowers at home.',
          thai: 'ผึ้งตัวเล็ก แต่พวกเราต้องการมัน เวลาผึ้งไปที่ดอกไม้ มันช่วยให้พืชออกผล ถ้าไม่มีผึ้ง พวกเราจะมีผลไม้น้อยลง ทุกวันนี้มีผึ้งน้อยกว่าเมื่อก่อน เพราะฟาร์มใช้สารเคมีที่อันตราย พวกเราช่วยผึ้งได้ด้วยการปลูกดอกไม้',
          choices: ['Animals of the World', 'Why We Need Bees'],
          correct: 'Why We Need Bees',
          why: 'เพราะเรื่องบอกว่าผึ้งช่วยเราอย่างไร และถ้าไม่มีผึ้งจะเป็นอย่างไร ส่วน Animals of the World กว้างไป เพราะเรื่องพูดถึงสัตว์ชนิดเดียว',
          retry: {
            id: '29-08r',
            rule: 'main-title',
            text: 'What is the best title?',
            passage: 'Many offices are too cold. When people are cold, they work slowly and make more mistakes. One company changed from 18 to 25 degrees. The workers were happier, and the electricity bill was smaller. Now other companies want to do the same.',
            thai: 'หลายบริษัทเปิดแอร์เย็นเกินไป ตอนที่หนาว คนทำงานช้าลงและทำผิดมากขึ้น บริษัทหนึ่งเปลี่ยนจาก 18 เป็น 25 องศา คนทำงานมีความสุขขึ้น และค่าไฟก็ถูกลง ตอนนี้บริษัทอื่นก็อยากทำแบบเดียวกัน',
            choices: ['Cold Offices Are Bad for Work', 'Companies and Workers'],
            correct: 'Cold Offices Are Bad for Work',
            why: 'เพราะทั้งเรื่องบอกว่าที่ทำงานเย็นเกินไปไม่ดีอย่างไร ส่วน Companies and Workers กว้างไป เพราะไม่ได้บอกว่าพูดเรื่องอะไรของบริษัท'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'เรื่องยาวเรื่องแรก',
          text: 'เรื่องนี้ยาวราว 125 คำ และแต่งขึ้นทั้งหมด ไม่ต้องรีบ อ่านทีละย่อหน้า แล้วถามตัวเองว่าย่อหน้านี้พูดเรื่องอะไร (different แปลว่า แตกต่าง, day off แปลว่า วันหยุด, same แปลว่า เท่าเดิม, cost แปลว่า มีค่าใช้จ่าย)',
          points: []
        }
      ],
      passage: `Most people work 5 days a week, but some companies do something different. They give their workers one more day off and pay the same salary.

Dao works at one of these companies. Last year she worked from Monday to Friday, and she was always tired. Now she works 4 days. On Fridays she takes care of her mother and exercises in the park.

The company is pleased too. The workers are healthier, and they finish the same work in 4 days.

But a four-day week is not easy for every job. Hospitals must open every day, so they need more doctors and nurses, and that costs money.

In short, a four-day week can be good for workers and companies, but it is not right for every job.`,
      passageThai: `คนส่วนใหญ่ทำงานสัปดาห์ละ 5 วัน แต่บางบริษัททำต่างออกไป พวกเขาให้พนักงานหยุดเพิ่มอีก 1 วัน และจ่ายเงินเดือนเท่าเดิม

Dao ทำงานที่บริษัทแบบนี้ ปีที่แล้วเธอทำงานวันจันทร์ถึงวันศุกร์ และเหนื่อยเสมอ ตอนนี้เธอทำงาน 4 วัน วันศุกร์เธอดูแลแม่และออกกำลังกายในสวน

บริษัทก็พอใจเหมือนกัน พนักงานสุขภาพดีขึ้น และทำงานเท่าเดิมเสร็จใน 4 วัน

แต่การทำงานสัปดาห์ละ 4 วันไม่ง่ายสำหรับทุกงาน โรงพยาบาลต้องเปิดทุกวัน จึงต้องมีหมอและพยาบาลมากขึ้น และต้องใช้เงิน

สรุปสั้น ๆ การทำงานสัปดาห์ละ 4 วันดีต่อพนักงานและบริษัทได้ แต่ไม่เหมาะกับทุกงาน`,
      questions: [
        {
          id: '29-09',
          rule: 'main-topic',
          text: 'เรื่องนี้เกี่ยวกับอะไร',
          choices: ['การดูแลแม่', 'การทำงานสัปดาห์ละ 4 วัน'],
          correct: 'การทำงานสัปดาห์ละ 4 วัน',
          why: 'เพราะทุกย่อหน้าพูดถึงการทำงาน 4 วัน ส่วนการดูแลแม่พูดถึงประโยคเดียว เป็นสิ่งที่ Dao ทำในวันหยุด',
          retry: {
            id: '29-09r',
            rule: 'read-detail',
            text: 'วันศุกร์ Dao ทำอะไร',
            choices: ['ดูแลแม่และออกกำลังกาย', 'ไปทำงาน'],
            correct: 'ดูแลแม่และออกกำลังกาย',
            why: 'เพราะย่อหน้าที่ 2 บอกว่า On Fridays she takes care of her mother and exercises in the park. ส่วนไปทำงานวันศุกร์คือปีที่แล้ว'
          }
        },
        {
          id: '29-10',
          rule: 'main-or-detail',
          text: 'ข้อไหนคือใจความสำคัญ',
          choices: ['ทำงาน 4 วันดีได้ แต่ไม่เหมาะกับทุกงาน', 'พนักงานสุขภาพดีขึ้น'],
          correct: 'ทำงาน 4 วันดีได้ แต่ไม่เหมาะกับทุกงาน',
          why: 'เพราะย่อหน้าสุดท้ายขึ้นต้นด้วย In short คือข้อสรุปของทั้งเรื่อง ส่วนสุขภาพดีขึ้นจริงตามเรื่อง แต่เป็นรายละเอียดของย่อหน้าที่ 3',
          retry: {
            id: '29-10r',
            rule: 'read-detail',
            text: 'ทำไมโรงพยาบาลทำแบบนี้ได้ยาก',
            choices: ['หมอไม่อยากหยุด', 'ต้องเปิดทุกวัน'],
            correct: 'ต้องเปิดทุกวัน',
            why: 'เพราะย่อหน้าที่ 4 บอกว่า Hospitals must open every day, so they need more doctors and nurses เรื่องไม่ได้บอกว่าหมอไม่อยากหยุด'
          }
        },
        {
          id: '29-11',
          rule: 'main-title',
          text: 'What is the best title?',
          choices: ['Is a Four-Day Week Good for Everyone?', 'Why Hospitals Need Nurses'],
          correct: 'Is a Four-Day Week Good for Everyone?',
          why: 'เพราะเรื่องบอกทั้งข้อดีและข้อจำกัดของการทำงาน 4 วัน ส่วน Why Hospitals Need Nurses แคบไป เพราะพูดถึงแค่ย่อหน้าเดียว',
          retry: {
            id: '29-11r',
            rule: 'main-title',
            text: 'What is the best title?',
            choices: ['Dao and Her Mother', 'Working 4 Days a Week'],
            correct: 'Working 4 Days a Week',
            why: 'เพราะทุกย่อหน้าพูดถึงการทำงาน 4 วัน ส่วน Dao and Her Mother แคบไป เพราะ Dao เป็นแค่ตัวอย่าง'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วจับเรื่อง',
          text: 'กดฟังกี่ครั้งก็ได้ ไม่ต้องจำทุกคำ ฟังว่าคำไหนพูดซ้ำบ่อย',
          points: []
        }
      ],
      questions: [
        {
          id: '29-12',
          rule: 'listen-topic',
          text: 'เรื่องนี้เกี่ยวกับอะไร',
          say: "The buses will be free on Saturday. You don't need a ticket. The free buses start at 6 o'clock.",
          thai: 'วันเสาร์นี้รถเมล์จะฟรี คุณไม่ต้องใช้ตั๋ว รถเมล์ฟรีเริ่มตอน 6 โมง',
          choices: ['รถเมล์ฟรี', 'ราคาตั๋วรถไฟ'],
          correct: 'รถเมล์ฟรี',
          why: "เพราะบทพูดคือ The buses will be free on Saturday. You don't need a ticket. The free buses start at 6 o'clock. ได้ยิน buses และ free ซ้ำ 2 ครั้ง ไม่ได้พูดถึงรถไฟ",
          retry: {
            id: '29-12r',
            rule: 'listen-topic',
            text: 'เรื่องนี้เกี่ยวกับอะไร',
            say: 'This phone is very old. The battery is bad, and the phone does not work well. I need to buy a new phone.',
            thai: 'โทรศัพท์เครื่องนี้เก่ามาก แบตเตอรี่ไม่ดี และโทรศัพท์ใช้งานได้ไม่ดี ฉันต้องซื้อโทรศัพท์เครื่องใหม่',
            choices: ['ราคาแบตเตอรี่', 'โทรศัพท์เก่า'],
            correct: 'โทรศัพท์เก่า',
            why: 'เพราะบทพูดคือ This phone is very old. The battery is bad, and the phone does not work well. I need to buy a new phone. ได้ยิน phone ซ้ำ 3 ครั้ง ไม่ได้พูดถึงราคา'
          }
        },
        {
          id: '29-13',
          rule: 'listen-topic',
          text: 'เรื่องนี้เกี่ยวกับอะไร',
          say: 'The school will close for one month. Workers will change the doors of the school. The school will open again in May.',
          thai: 'โรงเรียนจะปิดหนึ่งเดือน คนงานจะเปลี่ยนประตูของโรงเรียน โรงเรียนจะเปิดอีกครั้งในเดือนพฤษภาคม',
          choices: ['วันสอบ', 'โรงเรียนปิดซ่อม'],
          correct: 'โรงเรียนปิดซ่อม',
          why: 'เพราะบทพูดคือ The school will close for one month. Workers will change the doors of the school. The school will open again in May. ได้ยิน school ซ้ำ 3 ครั้ง ไม่ได้พูดถึงการสอบ',
          retry: {
            id: '29-13r',
            rule: 'listen-topic',
            text: 'เรื่องนี้เกี่ยวกับอะไร',
            say: 'My brother wants to be a doctor. He studies every night. Next year he will study in Japan to be a doctor.',
            thai: 'พี่ชายของฉันอยากเป็นหมอ เขาอ่านหนังสือทุกคืน ปีหน้าเขาจะเรียนเป็นหมอที่ญี่ปุ่น',
            choices: ['แผนอนาคตของพี่ชาย', 'การเที่ยวญี่ปุ่น'],
            correct: 'แผนอนาคตของพี่ชาย',
            why: 'เพราะบทพูดคือ My brother wants to be a doctor. He studies every night. Next year he will study in Japan to be a doctor. ทุกประโยคพูดถึงสิ่งที่พี่ชายอยากเป็น ไม่ได้พูดถึงการเที่ยว'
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
          text: 'มี 10 ข้อ 7 ข้อแรกเป็นเรื่องอ่านสั้น ๆ 3 เรื่อง คำถามเป็นภาษาอังกฤษแบบข้อสอบ 3 ข้อสุดท้ายทบทวนบทที่ 28, 27 และ 26 (surprising แปลว่า น่าประหลาดใจ, way แปลว่า วิธี)',
          points: []
        }
      ],
      questions: [
        {
          id: '29-t01',
          rule: 'main-topic',
          text: 'What is this about?',
          passage: "Many people read the news on their phones, but not all of it is true. Fake news usually has a surprising title, because the writer wants you to click. It does not say where the story came from. Before you share a story, check the date and look for the same news on other websites. If you cannot find it, don't share it.",
          thai: 'เรื่องนี้เกี่ยวกับอะไร: ข่าวปลอม',
          choices: ['New phones', 'Fake news', 'Famous writers', 'Website prices'],
          correct: 'Fake news',
          why: 'เพราะทุกประโยคพูดถึงข่าวที่ไม่จริงและวิธีเช็ก คำว่า news กับ story ซ้ำบ่อยที่สุด ส่วน phones พูดถึงครั้งเดียว'
        },
        {
          id: '29-t02',
          rule: 'main-or-detail',
          text: 'What is the main idea?',
          passage: "Many people read the news on their phones, but not all of it is true. Fake news usually has a surprising title, because the writer wants you to click. It does not say where the story came from. Before you share a story, check the date and look for the same news on other websites. If you cannot find it, don't share it.",
          thai: 'ใจความสำคัญคืออะไร: พวกเราต้องเช็กข่าวก่อนแชร์',
          choices: ['Fake news usually has a surprising title.', 'Many people read the news on their phones.', 'We must check the news before we share it.', 'All the news on phones and websites is fake.'],
          correct: 'We must check the news before we share it.',
          why: 'เพราะครึ่งหลังของเรื่องบอกวิธีเช็กก่อนแชร์ ส่วนชื่อเรื่องน่าตกใจเป็นแค่รายละเอียด และเรื่องบอกว่า not all of it is true ไม่ได้บอกว่าปลอมทั้งหมด'
        },
        {
          id: '29-t03',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: "Many people read the news on their phones, but not all of it is true. Fake news usually has a surprising title, because the writer wants you to click. It does not say where the story came from. Before you share a story, check the date and look for the same news on other websites. If you cannot find it, don't share it.",
          thai: 'ชื่อเรื่องที่เหมาะที่สุด: วิธีเช็กข่าว',
          choices: ['How to Check the News', 'How to Write a Story', 'The Best Phones This Year', 'Websites of the World'],
          correct: 'How to Check the News',
          why: 'เพราะเรื่องบอกว่าข่าวปลอมเป็นอย่างไรและต้องเช็กอะไร ส่วน Websites of the World กว้างไป และเรื่องไม่ได้สอนเขียน'
        },
        {
          id: '29-t04',
          rule: 'main-sentence',
          text: 'Which sentence is the main idea?',
          passage: 'Big cities are hotter than small towns. Roads and buildings are hot all day, and there are not many trees. In 2015, one city planted 5,000 trees near its roads. Now these roads are cooler, and more people walk there. So trees are a simple way to make a city cooler.',
          thai: 'ประโยคไหนคือใจความสำคัญ: ต้นไม้เป็นวิธีง่าย ๆ ที่ทำให้เมืองเย็นลง',
          choices: ['Roads and buildings are hot all day, and there are not many trees.', 'Now these roads are cooler, and more people walk there.', 'In 2015, one city planted 5,000 trees near its roads.', 'So trees are a simple way to make a city cooler.'],
          correct: 'So trees are a simple way to make a city cooler.',
          why: 'เพราะเป็นประโยคสุดท้ายที่ขึ้นต้นด้วย So คือข้อสรุป ส่วนต้นไม้ 5,000 ต้นเป็นตัวเลขในตัวอย่าง'
        },
        {
          id: '29-t05',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: 'Big cities are hotter than small towns. Roads and buildings are hot all day, and there are not many trees. In 2015, one city planted 5,000 trees near its roads. Now these roads are cooler, and more people walk there. So trees are a simple way to make a city cooler.',
          thai: 'ชื่อเรื่องที่เหมาะที่สุด: ต้นไม้เพื่อเมืองที่เย็นลง',
          choices: ['A Quiet Life in Small Towns', 'Trees for Cooler Cities', 'How to Build a Road', "The World's Weather"],
          correct: 'Trees for Cooler Cities',
          why: "เพราะเรื่องบอกว่าต้นไม้ช่วยให้เมืองเย็นลง ส่วน The World's Weather กว้างไป และเรื่องไม่ได้สอนสร้างถนน"
        },
        {
          id: '29-t06',
          rule: 'main-topic',
          text: 'What is this about?',
          passage: 'Some hospitals now use robots. The robots take food and medicine to the rooms, so nurses have more time to talk to sick people. The robots are never tired, and they can work all night. But robots cannot understand people well, so hospitals still need nurses.',
          thai: 'เรื่องนี้เกี่ยวกับอะไร: หุ่นยนต์ในโรงพยาบาล',
          choices: ['Robots in hospitals', 'Food for tired nurses', 'Sick robots', 'Night shops'],
          correct: 'Robots in hospitals',
          why: 'เพราะคำว่า robots กับ hospitals ซ้ำบ่อยที่สุด ส่วน food พูดถึงครั้งเดียว เป็นแค่สิ่งที่หุ่นยนต์นำไปส่ง'
        },
        {
          id: '29-t07',
          rule: 'main-or-detail',
          text: 'What is the main idea?',
          passage: 'Some hospitals now use robots. The robots take food and medicine to the rooms, so nurses have more time to talk to sick people. The robots are never tired, and they can work all night. But robots cannot understand people well, so hospitals still need nurses.',
          thai: 'ใจความสำคัญคืออะไร: หุ่นยนต์ช่วยพยาบาลได้ แต่เรายังต้องมีพยาบาล',
          choices: ['Robots take food and medicine to the rooms.', 'Nurses do not like working with robots.', 'Robots help nurses, but we still need nurses.', 'Hospitals have robots, so they do not need nurses.'],
          correct: 'Robots help nurses, but we still need nurses.',
          why: 'เพราะครึ่งแรกบอกว่าหุ่นยนต์ช่วยอะไร และหลัง But บอกว่ายังต้องมีพยาบาล ข้อนี้จึงครอบคลุมทั้งเรื่อง ส่วนการส่งอาหารเป็นแค่รายละเอียด'
        },
        {
          id: '29-t08',
          rule: 'prefix-not',
          text: 'This article is not correct. It is ___.',
          thai: 'บทความนี้ไม่ถูกต้อง',
          choices: ['incorrect', 'correct', 'correctly', 'correction'],
          correct: 'incorrect',
          why: 'เพราะ not correct แปลว่าไม่ถูกต้อง จึงเติม in ข้างหน้า ถ้าถูกต้องใช้ correct เช่น The answer is correct.'
        },
        {
          id: '29-t09',
          rule: 'word-pair',
          text: 'Everyone ___ mistakes.',
          thai: 'ทุกคนทำผิดพลาดได้',
          choices: ['does', 'takes', 'gives', 'makes'],
          correct: 'makes',
          why: 'เพราะ mistakes คู่กับ make และ everyone นับเป็นหนึ่งจึงเติม s ส่วน do คู่กับ research, work เช่น Everyone does the work.'
        },
        {
          id: '29-t10',
          rule: 'ed-ing-adj',
          text: 'The article was very ___.',
          thai: 'บทความน่าสนใจมาก',
          choices: ['interest', 'interested', 'interesting', 'interests'],
          correct: 'interesting',
          why: 'เพราะบทความรู้สึกเองไม่ได้ แต่ทำให้คนสนใจ จึงใช้คำเติม ing ส่วนคนที่รู้สึกใช้คำเติม ed เช่น I was interested in the article.'
        }
      ]
    }
  ]
};
