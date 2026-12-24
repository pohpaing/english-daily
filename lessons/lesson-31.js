// เนื้อหาบทที่ 31 เรื่องเล่าในชีวิตประจำวัน เรื่องและคนทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[31] = {
  title: 'สรุปสิ่งที่ผู้เขียนไม่ได้บอกตรง ๆ',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'คำที่มักเจอในเรื่องเล่าและคำถาม กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'clue', meaning: 'คำใบ้' },
        { word: 'guess', meaning: 'เดา' },
        { word: 'probably', meaning: 'น่าจะ' },
        { word: 'umbrella', meaning: 'ร่ม' },
        { word: 'smile', meaning: 'ยิ้ม' },
        { word: 'nervous', meaning: 'ตื่นเต้น กังวล' },
        { word: 'angry', meaning: 'โกรธ' },
        { word: 'empty', meaning: 'ว่างเปล่า' },
        { word: 'forget', meaning: 'ลืม' },
        { word: 'purpose', meaning: 'จุดประสงค์' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'รวมคำใบ้แล้วสรุป',
          text: 'บางครั้งผู้เขียนไม่บอกคำตอบตรง ๆ แต่ทิ้งคำใบ้ไว้ให้เราคิดต่อ',
          points: [
            'The road was *wet*, and everyone had an *umbrella*.',
            'เรื่องไม่ได้บอกว่าฝนตก แต่ถนนเปียกและทุกคนมีร่ม จึงสรุปได้ว่าฝนน่าจะตก'
          ]
        },
        {
          heading: 'เคล็ดลับ: หาคำใบ้ให้ได้ 2 อย่าง',
          text: 'คำใบ้อย่างเดียวอาจพาไปผิดทาง ถ้ามี 2 อย่างที่บอกตรงกัน คำตอบมักจะถูก',
          points: []
        }
      ],
      vocab: [
        { word: 'wet', meaning: 'เปียก' },
        { word: 'menu', meaning: 'รายการอาหาร' },
        { word: 'plane', meaning: 'เครื่องบิน' },
        { word: 'cloud', meaning: 'เมฆ' },
        { word: 'screen', meaning: 'หน้าจอ' },
        { word: 'turn off', meaning: 'ปิด เช่น ปิดไฟ ปิดโทรศัพท์' }
      ],
      questions: [
        {
          id: '31-01',
          rule: 'infer-clue',
          text: 'Where is Nam?',
          passage: 'Nam sat down and looked at the menu. A man came to her table and asked, "Are you ready?" Nam asked for chicken with rice and a glass of water. Ten minutes later the man came back with a hot plate. Nam took a photo before she ate. Then she asked for the bill.',
          thai: 'ถามว่า: Nam อยู่ที่ไหน เรื่อง: Nam นั่งลงและดูรายการอาหาร มีผู้ชายเดินมาถามว่า "พร้อมหรือยังครับ" Nam ขอข้าวกับไก่และน้ำ 1 แก้ว 10 นาทีต่อมาผู้ชายคนนั้นกลับมาพร้อมจานร้อน ๆ Nam ถ่ายรูปก่อนกิน แล้วขอใบเรียกเก็บเงิน',
          choices: ['At a restaurant', 'At home'],
          correct: 'At a restaurant',
          why: 'เพราะมีคำใบ้คือ menu, มีคนนำอาหารมาให้ และขอ the bill ส่วนที่บ้านไม่ต้องดูรายการอาหารหรือจ่ายเงิน',
          retry: {
            id: '31-01r',
            rule: 'infer-clue',
            text: 'Where is Boon?',
            passage: 'Boon found his seat, 14A. He put his bag above the seat and sat down next to the window. A woman asked everyone to turn off their phones. Soon the cars and houses below him looked very small. Then Boon could see only clouds. He closed his eyes and slept for two hours.',
            thai: 'ถามว่า: Boon อยู่ที่ไหน เรื่อง: Boon หาที่นั่งของเขาเจอ คือ 14A เขาวางกระเป๋าไว้เหนือที่นั่งและนั่งลงข้างหน้าต่าง ผู้หญิงคนหนึ่งขอให้ทุกคนปิดโทรศัพท์ ไม่นานรถและบ้านข้างล่างก็ดูเล็กมาก แล้ว Boon ก็เห็นแต่เมฆ',
            choices: ['On a train', 'On a plane'],
            correct: 'On a plane',
            why: 'เพราะมีคำใบ้คือ รถและบ้านข้างล่างดูเล็กมาก และเห็นแต่เมฆ ส่วนรถไฟก็มีที่นั่งและหน้าต่าง แต่ไม่ได้อยู่สูงเหนือเมฆ'
          }
        },
        {
          id: '31-02',
          rule: 'infer-clue',
          text: "What is Lin's job?",
          passage: 'Every evening Lin reads the work of 40 children. She writes a short message to each child. Some of them make many mistakes, so she explains the lesson again the next day. In April the building is quiet, and she has a long holiday. But she always thinks about the children then.',
          thai: 'ถามว่า: Lin ทำงานอะไร เรื่อง: ทุกเย็น Lin อ่านงานของเด็ก 40 คน เธอเขียนข้อความสั้น ๆ ให้แต่ละคน บางคนทำผิดหลายที่ เธอจึงอธิบายบทเรียนอีกครั้งในวันถัดไป เดือนเมษายนอาคารเงียบ และเธอมีวันหยุดยาว แต่ตอนนั้นเธอคิดถึงเด็ก ๆ',
          choices: ['She is a writer.', 'She is a teacher.'],
          correct: 'She is a teacher.',
          why: 'เพราะมีคำใบ้คือ อ่านงานของเด็ก 40 คน และ explains the lesson ส่วนนักเขียนก็เขียนเหมือนกัน แต่ไม่ได้อธิบายบทเรียนให้เด็ก',
          retry: {
            id: '31-02r',
            rule: 'infer-clue',
            text: 'What does Kai do at work?',
            passage: 'Kai sits in front of three screens. Someone sends him a message: "The website does not open." Kai looks at the code for an hour and finds one small mistake. He changes two words, and the website works again. He smiles and goes to buy his third coffee of the day.',
            thai: 'ถามว่า: Kai ทำงานอะไร เรื่อง: Kai นั่งหน้าจอ 3 จอ มีคนส่งข้อความมาว่า "เว็บไซต์เปิดไม่ได้" Kai ดูโค้ดอยู่ 1 ชั่วโมงและเจอที่ผิดเล็ก ๆ 1 จุด เขาแก้ 2 คำ แล้วเว็บไซต์ก็ใช้งานได้อีกครั้ง เขายิ้มและไปซื้อกาแฟแก้วที่สามของวันนี้',
            choices: ['He takes care of websites.', 'He sells coffee.'],
            correct: 'He takes care of websites.',
            why: 'เพราะมีคำใบ้คือ มีคนแจ้งว่าเว็บเปิดไม่ได้ และเขาแก้โค้ดจนใช้ได้ ส่วนกาแฟเป็นแค่สิ่งที่เขาซื้อดื่ม'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ดูการกระทำแล้วรู้ความรู้สึก',
          text: 'ผู้เขียนมักไม่บอกว่าใครรู้สึกอย่างไร แต่บอกว่าเขา *ทำอะไร* แทน',
          points: [
            'นอนไม่หลับ เช็กของซ้ำหลายรอบ มักแปลว่า *nervous*',
            'ยิ้ม กระโดด รีบโทรบอกคนอื่น มักแปลว่า *happy*',
            'ไม่ทักใคร พูดเสียงดัง มักแปลว่า *angry*',
            'อยู่คนเดียว รอให้มีคนมาหา มักแปลว่า *lonely*'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถามตัวเองว่า ถ้าเราทำแบบนั้น เรารู้สึกอย่างไร',
          text: 'แล้วเช็กกับเหตุการณ์ในเรื่องอีกครั้งว่าเข้ากันไหม',
          points: []
        }
      ],
      vocab: [
        { word: 'already', meaning: 'แล้ว เช่น จบไปแล้ว' }
      ],
      questions: [
        {
          id: '31-03',
          rule: 'infer-feeling',
          text: 'How does Ploy feel?',
          passage: `Tomorrow Ploy has her first job interview. She went to bed at 9, but she could not sleep. At 12 she got up and read the company's website again. Then she checked her shirt, her bag and the bus times for the third time. Her mother said, "Go to sleep. You are ready."`,
          thai: 'ถามว่า: Ploy รู้สึกอย่างไร เรื่อง: พรุ่งนี้ Ploy มีสัมภาษณ์งานครั้งแรก เธอเข้านอน 3 ทุ่ม แต่เที่ยงคืนแล้วยังไม่หลับ เธอลุกขึ้นมาอ่านเว็บไซต์ของบริษัทอีกรอบ แล้วเช็กเสื้อ กระเป๋า และเวลารถเมล์เป็นครั้งที่สาม แม่บอกว่า "ไปนอนเถอะ ลูกพร้อมแล้ว"',
          choices: ['Bored', 'Nervous'],
          correct: 'Nervous',
          why: 'เพราะเธอนอนไม่หลับและเช็กของเป็นครั้งที่สามก่อนวันสัมภาษณ์งาน ส่วนคนที่เบื่อ (bored) จะไม่ตั้งใจเตรียมตัวขนาดนี้',
          retry: {
            id: '31-03r',
            rule: 'infer-feeling',
            text: 'How does Arm feel?',
            passage: 'Arm opened the email from the university with his sister. He read the first line and stood up. Then he read it again slowly. "They said yes!" his sister said, and she jumped. Arm called his grandmother first, and then he called all his friends. He could not stop smiling that evening.',
            thai: 'ถามว่า: Arm รู้สึกอย่างไร เรื่อง: Arm เปิดอีเมลจากมหาวิทยาลัยพร้อมน้องสาว เขาอ่านบรรทัดแรกแล้วลุกขึ้นยืน แล้วอ่านอีกรอบช้า ๆ น้องสาวพูดว่า "เขารับพี่แล้ว!" แล้วกระโดด Arm โทรหายายเป็นคนแรก แล้วโทรหาเพื่อนทุกคน เย็นนั้นเขายิ้มไม่หยุด',
            choices: ['Very happy', 'Very sad'],
            correct: 'Very happy',
            why: 'เพราะมหาวิทยาลัยรับเขา เขารีบโทรบอกทุกคนและยิ้มไม่หยุด ส่วนคนที่เศร้าจะไม่ทำแบบนี้'
          }
        },
        {
          id: '31-04',
          rule: 'infer-feeling',
          text: 'How did Wit feel at work?',
          passage: 'Wit waited for the bus in the rain. The first bus was full and did not stop. The second bus was 40 minutes late. When he arrived at work, the meeting was already finished. He put his wet bag down hard on the table. His friend said, "Good morning," but Wit did not answer.',
          thai: 'ถามว่า: Wit รู้สึกอย่างไรตอนถึงที่ทำงาน เรื่อง: Wit รอรถเมล์กลางฝน คันแรกเต็มและไม่จอด คันที่สองมาช้า 40 นาที ตอนถึงที่ทำงาน ประชุมก็จบแล้ว เขาวางกระเป๋าเปียก ๆ ลงบนโต๊ะเสียงดัง เพื่อนพูดว่า "อรุณสวัสดิ์" แต่ Wit ไม่ตอบ',
          choices: ['Angry', 'Pleased'],
          correct: 'Angry',
          why: 'เพราะเจอเรื่องไม่ดีหลายอย่าง วางกระเป๋าเสียงดัง และไม่ตอบเพื่อน ส่วน pleased แปลว่า พอใจ ซึ่งไม่เข้ากับเหตุการณ์',
          retry: {
            id: '31-04r',
            rule: 'infer-feeling',
            text: 'How does Mr Sak feel?',
            passage: 'Mr Sak lives in his house without his family now. His children work in other cities. Every evening he puts two plates on the table, but he uses only one. When someone calls, he answers the phone very fast. On Sundays he sits near the door and looks at the road for hours.',
            thai: 'ถามว่า: คุณ Sak รู้สึกอย่างไร เรื่อง: ตอนนี้คุณ Sak อยู่บ้านคนเดียว ลูก ๆ ทำงานที่เมืองอื่น ทุกเย็นเขาวางจาน 2 ใบบนโต๊ะ แต่ใช้แค่ใบเดียว เวลาโทรศัพท์ดัง เขารับเร็วมาก วันอาทิตย์เขานั่งใกล้ประตูและมองถนนอยู่หลายชั่วโมง',
            choices: ['Busy', 'Lonely'],
            correct: 'Lonely',
            why: 'เพราะเขาอยู่คนเดียว รับโทรศัพท์เร็วมาก และนั่งมองถนนหลายชั่วโมงเหมือนรอใคร ส่วนคนที่ยุ่ง (busy) จะไม่มีเวลานั่งมองถนน'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'สรุปได้ แต่อย่าเดาเกินเรื่อง',
          text: 'คำถามแบบ What can we guess from the text? ต้องเลือกข้อที่ *มีคำใบ้ในเรื่อง* ข้อที่แค่ "อาจจะจริง" แต่ไม่มีคำใบ้ ไม่ใช่คำตอบ',
          points: [
            'ระวังตัวเลือกที่พูดแรงเกินเรื่อง มักมีคำว่า all, never, always, no one หรือ the best'
          ]
        },
        {
          heading: 'เคล็ดลับ: ชี้นิ้วไปที่ประโยคที่บอก',
          text: 'ก่อนยืนยัน ลองชี้ว่าประโยคไหนในเรื่องทำให้คิดแบบนั้น ถ้าชี้ไม่ได้ แปลว่าเราเดาเอง',
          points: []
        }
      ],
      vocab: [
        { word: 'What can we guess?', meaning: 'เราสรุปอะไรได้' },
        { word: 'cinema', meaning: 'โรงหนัง' },
        { word: 'film', meaning: 'หนัง ภาพยนตร์' }
      ],
      questions: [
        {
          id: '31-05',
          rule: 'infer-limit',
          text: 'What can we guess about the coffee shop?',
          passage: 'A coffee shop opened near the station in May. In June people waited for 20 minutes every morning. In July the owner rented the empty shop next to it and put ten more tables there. Now she needs three more workers. Next week the shop will close for two days, because she must teach them the job.',
          thai: 'ถามว่า: เราสรุปอะไรเกี่ยวกับร้านกาแฟได้ เรื่อง: ร้านกาแฟเปิดใหม่ใกล้สถานีในเดือนพฤษภาคม เดือนมิถุนายนคนรอ 20 นาทีทุกเช้า เดือนกรกฎาคมเจ้าของเช่าร้านว่างที่อยู่ข้าง ๆ และวางโต๊ะเพิ่ม 10 ตัว ตอนนี้เธอต้องการพนักงานเพิ่ม 3 คน สัปดาห์หน้าร้านจะปิด 2 วันเพื่อสอนงาน',
          choices: ['It has the best coffee in the city.', 'It has many customers.'],
          correct: 'It has many customers.',
          why: 'เพราะมีคำใบ้คือ คนรอ 20 นาที เพิ่มโต๊ะ และหาพนักงานเพิ่ม ส่วน the best in the city แรงเกินเรื่อง เพราะเรื่องไม่ได้เทียบกับร้านอื่น',
          retry: {
            id: '31-05r',
            rule: 'infer-limit',
            text: 'What can we guess about the test?',
            passage: 'Only 4 of the 30 students finished the test. Many of them looked at the clock again and again. After the test the teacher said, "Next time I will give you fewer questions." The students were pleased to hear that. The next test is in two weeks, and they will start to study today.',
            thai: 'ถามว่า: เราสรุปอะไรเกี่ยวกับข้อสอบได้ เรื่อง: มีนักเรียนแค่ 4 จาก 30 คนที่ทำข้อสอบเสร็จ หลายคนมองนาฬิกาซ้ำ ๆ หลังสอบครูพูดว่า "ครั้งหน้าครูจะให้โจทย์น้อยลง" นักเรียนพอใจที่ได้ยินแบบนั้น สอบครั้งต่อไปคืออีก 2 สัปดาห์',
            choices: ['It had too many questions.', 'The students did not study.'],
            correct: 'It had too many questions.',
            why: 'เพราะมีคำใบ้คือ ทำทันแค่ 4 คน และครูจะให้โจทย์น้อยลง ส่วนเรื่องไม่อ่านหนังสือไม่มีคำใบ้ในเรื่องเลย'
          }
        },
        {
          id: '31-06',
          rule: 'infer-limit',
          text: 'What can we guess about Win?',
          passage: 'Win paid 40 baht a day for the bus to work. In January he bought an old bicycle. Now he leaves home at 7, not at 6, but he still arrives before his friends. His doctor says that he is stronger too. Win wants his brother to buy a bicycle this month.',
          thai: 'ถามว่า: เราสรุปอะไรเกี่ยวกับ Win ได้ เรื่อง: Win เคยจ่ายค่ารถเมล์วันละ 40 บาท เดือนมกราคมเขาซื้อจักรยานเก่ามาคันหนึ่ง ตอนนี้เขาออกจากบ้าน 7 โมง ไม่ใช่ 6 โมง แต่ก็ถึงที่ทำงานก่อนเพื่อน หมอบอกว่าเขาแข็งแรงขึ้นด้วย Win อยากให้พี่ชายซื้อจักรยานเหมือนกัน',
          choices: ['He is pleased with his bicycle.', 'He will never take a bus again.'],
          correct: 'He is pleased with his bicycle.',
          why: 'เพราะมีคำใบ้คือ เขาแข็งแรงขึ้นและอยากให้พี่ชายซื้อด้วย ส่วน never แรงเกินเรื่อง เพราะวันที่ฝนตกเขาอาจนั่งรถเมล์ก็ได้',
          retry: {
            id: '31-06r',
            rule: 'infer-limit',
            text: 'What can we guess about the cinema?',
            passage: 'The old cinema in our town had 300 seats, but last year only about 20 people came each night. The owner said that most people watched films at home. In December he closed the cinema and sold the building. Now there is a market in the building, and it is crowded every day.',
            thai: 'ถามว่า: เราสรุปอะไรเกี่ยวกับโรงหนังได้ เรื่อง: โรงหนังเก่าในเมืองของเรามี 300 ที่นั่ง แต่ปีที่แล้วแต่ละคืนมีคนมาแค่ราว 20 คน เจ้าของบอกว่าคนส่วนใหญ่ดูหนังที่บ้าน เดือนธันวาคมเขาปิดโรงหนังและขายอาคาร ตอนนี้ที่นั่นเป็นตลาด และคนแน่นทุกวัน',
            choices: ['No one in the town likes films.', 'It did not make enough money.'],
            correct: 'It did not make enough money.',
            why: 'เพราะมีคำใบ้คือ มีคนมาแค่ 20 จาก 300 ที่นั่ง แล้วเจ้าของก็ปิดและขาย ส่วน No one ผิด เพราะคนยังดูหนังที่บ้าน'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ผู้เขียนเขียนเรื่องนี้เพื่ออะไร',
          text: 'ข้อสอบมักถามว่า Why did the writer write this? ให้ดูว่าผู้เขียนอยากให้คนอ่าน *ทำอะไร*',
          points: [
            '*to warn* เตือน: เจอ be careful, do not',
            '*to sell* ขายของ: เจอราคา ส่วนลด หรือ buy now',
            '*to thank* ขอบคุณ: เจอสิ่งดี ๆ ที่คนอ่านเคยทำให้',
            '*to invite* เชิญ: เจอวัน เวลา สถานที่ และ please come'
          ]
        },
        {
          heading: 'เคล็ดลับ: ดูประโยคแรกกับประโยคสุดท้าย',
          text: 'ผู้เขียนมักบอกสิ่งที่อยากได้ไว้ตรงนั้น',
          points: []
        }
      ],
      vocab: [
        { word: 'warn', meaning: 'เตือน' },
        { word: 'thank', meaning: 'ขอบคุณ' },
        { word: 'invite', meaning: 'เชิญ' },
        { word: 'electric fan', meaning: 'พัดลม' },
        { word: 'anything', meaning: 'อะไรก็ตาม ใช้ในประโยคปฏิเสธหรือคำถาม' }
      ],
      questions: [
        {
          id: '31-07',
          rule: 'infer-purpose',
          text: 'Why did the writer write this?',
          passage: 'Please be careful this week. Some people are sending fake messages with the name of our bank. The message says that your card is closed, and it asks you to click a link. Do not click it. Our bank never asks for your password. If you get this message, delete it and call us.',
          thai: 'ถามว่า: ผู้เขียนเขียนเพื่ออะไร เรื่อง: สัปดาห์นี้โปรดระวัง มีคนส่งข้อความปลอมโดยใช้ชื่อธนาคารของเรา ข้อความบอกว่าบัตรของคุณถูกปิด และขอให้คลิกลิงก์ อย่าคลิก ธนาคารของเราไม่เคยขอรหัสผ่านของคุณ ถ้าได้ข้อความนี้ ให้ลบและโทรหาเรา',
          choices: ['To sell a bank card', 'To warn customers'],
          correct: 'To warn customers',
          why: 'เพราะขึ้นต้นด้วย Please be careful และบอกว่า Do not click it คืออยากให้ระวัง ส่วนคำว่า card มีในเรื่อง แต่ไม่ได้ขายบัตร',
          retry: {
            id: '31-07r',
            rule: 'infer-purpose',
            text: 'Why did the writer write this?',
            passage: 'Is your house hot all day? Our new electric fan uses very little electricity, and it is very quiet. If you buy it before 31 May, you will get a discount of 200 baht. We can bring it to your home in one day. More than 5,000 people already use it. Buy one on our website today!',
            thai: 'ถามว่า: ผู้เขียนเขียนเพื่ออะไร เรื่อง: บ้านของคุณร้อนทั้งวันไหม พัดลมรุ่นใหม่ของเราใช้ไฟฟ้าน้อยมาก และเงียบมาก ซื้อก่อนวันที่ 31 พฤษภาคม ได้ส่วนลด 200 บาท เราส่งถึงบ้านได้ใน 1 วัน มีคนใช้แล้วมากกว่า 5,000 คน ซื้อที่เว็บไซต์ของเราวันนี้',
            choices: ['To sell an electric fan', 'To explain electricity'],
            correct: 'To sell an electric fan',
            why: 'เพราะมีส่วนลดและลงท้ายว่า Buy one on our website today ส่วนเรื่องไฟฟ้าพูดถึงแค่ว่าพัดลมใช้ไฟน้อย'
          }
        },
        {
          id: '31-08',
          rule: 'infer-purpose',
          text: 'Why did Fah write this?',
          passage: 'Dear Dr Nan, My mother came home from the hospital yesterday. She can walk again, and she is eating well. You talked to us every day, and you answered all our questions. We will never forget your help. We are sending you some fruit from our farm. From Fah',
          thai: 'ถามว่า: Fah เขียนเพื่ออะไร เรื่อง: ถึงคุณหมอ Nan เมื่อวานแม่ของฉันกลับบ้านจากโรงพยาบาลแล้ว เธอเดินได้อีกครั้งและกินได้ดี คุณหมอคุยกับเราทุกวันและตอบทุกคำถามของเรา เราจะไม่ลืมความช่วยเหลือของคุณหมอ เราส่งผลไม้จากฟาร์มของเรามาให้ จาก Fah',
          choices: ['To thank a doctor', 'To ask for medicine'],
          correct: 'To thank a doctor',
          why: 'เพราะบอกสิ่งดี ๆ ที่หมอทำให้ และบอกว่า We will never forget your help ส่วนแม่หายแล้วและไม่มีการขอยา',
          retry: {
            id: '31-08r',
            rule: 'infer-purpose',
            text: 'Why did the writer write this?',
            passage: "Hi everyone, Next Saturday my grandmother will be 80. We will have a small party at our house at 6 in the evening. There will be a lot of food and music. You don't need to bring anything, but please come hungry! Please tell me before Wednesday if you can come.",
            thai: 'ถามว่า: ผู้เขียนเขียนเพื่ออะไร เรื่อง: สวัสดีทุกคน วันเสาร์หน้ายายของฉันจะอายุ 80 ปี เราจะจัดงานเลี้ยงเล็ก ๆ ที่บ้าน ตอน 6 โมงเย็น จะมีอาหารและเพลงมากมาย ไม่ต้องนำอะไรมา ขอแค่มาตอนหิว ช่วยบอกฉันก่อนวันพุธว่ามาได้ไหม',
            choices: ['To sell food', 'To invite people to a party'],
            correct: 'To invite people to a party',
            why: 'เพราะบอกวัน เวลา สถานที่ และถามว่ามาได้ไหม ส่วนอาหารมีให้กินในงาน ไม่ได้ขาย'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'ร้านหนังสือของคุณ Orn',
          text: 'เรื่องนี้ยาวราว 135 คำ และแต่งขึ้นทั้งหมด ผู้เขียนไม่บอกทุกอย่างตรง ๆ ลองคิดต่อว่าเกิดอะไรขึ้นระหว่างวันอังคารกับวันเสาร์ (bookshop แปลว่า ร้านหนังสือ, street แปลว่า ถนน, daughter แปลว่า ลูกสาว, light แปลว่า ไฟ, turn on แปลว่า เปิด)',
          points: []
        }
      ],
      passage: `Every evening at six, Mrs Orn closed her small bookshop and looked at the empty street. Ten years ago students came every day. Now they read on their phones.

One Tuesday a young man came in from the rain. He stayed for two hours, took a photo of the shop and bought three books. "My mother took me here when I was five," he said.

On Saturday Mrs Orn came to open the shop at nine. More than thirty people were waiting at the door. Many of them had the same photo on their phones.

"Did you put it online?" she asked the young man. He only smiled.

That evening Mrs Orn did not close at six. She turned on all the lights and called her daughter. "I will not sell the shop now," she said.`,
      passageThai: `ทุกเย็นตอน 6 โมง คุณ Orn ปิดร้านหนังสือเล็ก ๆ ของเธอและมองถนนที่ว่างเปล่า 10 ปีก่อนนักเรียนมาทุกวัน ตอนนี้พวกเขาอ่านในโทรศัพท์

วันอังคารวันหนึ่ง มีชายหนุ่มเดินฝ่าฝนเข้ามา เขาอยู่ 2 ชั่วโมง ถ่ายรูปร้าน และซื้อหนังสือ 3 เล่ม เขาพูดว่า "แม่พาผมมาที่นี่ตอนผม 5 ขวบ"

วันเสาร์คุณ Orn มาเปิดร้านตอน 9 โมง มีคนมากกว่า 30 คนรออยู่ที่ประตู หลายคนมีรูปเดียวกันในโทรศัพท์

เธอถามชายหนุ่มว่า "คุณเอารูปลงออนไลน์หรือเปล่า" เขาแค่ยิ้ม

เย็นนั้นคุณ Orn ไม่ได้ปิดร้านตอน 6 โมง เธอเปิดไฟทุกดวงและโทรหาลูกสาว เธอพูดว่า "ตอนนี้แม่จะไม่ขายร้านแล้ว"`,
      questions: [
        {
          id: '31-09',
          rule: 'infer-clue',
          text: 'Why did many people come on Saturday?',
          thai: 'ถามว่า: ทำไมวันเสาร์มีคนมามาก',
          choices: ['The books were free.', 'They saw the photo online.'],
          correct: 'They saw the photo online.',
          why: 'เพราะมีคำใบ้คือ ชายหนุ่มถ่ายรูปร้าน และวันเสาร์หลายคนมีรูปเดียวกันในโทรศัพท์ ส่วนหนังสือฟรีไม่มีในเรื่อง',
          retry: {
            id: '31-09r',
            rule: 'infer-clue',
            text: 'What did the young man probably do after Tuesday?',
            thai: 'ถามว่า: หลังวันอังคารชายหนุ่มน่าจะทำอะไร',
            choices: ['He put a photo online.', 'He opened a bookshop.'],
            correct: 'He put a photo online.',
            why: 'เพราะมีคำใบ้คือ คนที่มามีรูปเดียวกัน และพอถูกถามเรื่องนี้เขาก็ยิ้ม ส่วนการเปิดร้านหนังสือไม่มีในเรื่อง'
          }
        },
        {
          id: '31-10',
          rule: 'infer-feeling',
          text: 'How did Mrs Orn feel on Saturday evening?',
          thai: 'ถามว่า: เย็นวันเสาร์คุณ Orn รู้สึกอย่างไร',
          choices: ['Happy', 'Angry'],
          correct: 'Happy',
          why: 'เพราะเธอเปิดร้านต่อ เปิดไฟทุกดวง และบอกลูกสาวว่าจะไม่ขายร้าน ส่วนความโกรธไม่มีคำใบ้ในเรื่อง',
          retry: {
            id: '31-10r',
            rule: 'infer-feeling',
            text: 'How did Mrs Orn probably feel before that Tuesday?',
            thai: 'ถามว่า: ก่อนวันอังคารนั้นคุณ Orn น่าจะรู้สึกอย่างไร',
            choices: ['Pleased with her business', 'Worried about her shop'],
            correct: 'Worried about her shop',
            why: 'เพราะเธอมองถนนที่ว่างเปล่าทุกเย็น และนักเรียนไม่มาเหมือนเมื่อก่อน จึงไม่น่าจะพอใจกับธุรกิจ'
          }
        },
        {
          id: '31-11',
          rule: 'infer-limit',
          text: 'What can we guess from the text?',
          thai: 'ถามว่า: เราสรุปอะไรจากเรื่องได้',
          choices: ['The young man is a famous writer.', 'Mrs Orn wanted to sell the shop before.'],
          correct: 'Mrs Orn wanted to sell the shop before.',
          why: 'เพราะเธอพูดว่า I will not sell the shop now แปลว่าก่อนหน้านี้เคยคิดจะขาย ส่วนเรื่องชายหนุ่มเป็นนักเขียนไม่มีคำใบ้เลย',
          retry: {
            id: '31-11r',
            rule: 'infer-limit',
            text: 'What can we guess about the young man?',
            thai: 'ถามว่า: เราสรุปอะไรเกี่ยวกับชายหนุ่มได้',
            choices: ['He remembers the shop from many years ago.', 'He buys books there every week.'],
            correct: 'He remembers the shop from many years ago.',
            why: 'เพราะเขาพูดว่าแม่พามาที่นี่ตอน 5 ขวบ ส่วน every week ไม่มีคำใบ้ เรื่องบอกแค่ว่าเขาซื้อหนังสือวันอังคารนั้น'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วคิดต่อ',
          text: 'คนพูดจะไม่บอกคำตอบตรง ๆ ให้จับคำใบ้ 2 อย่าง กดฟังกี่ครั้งก็ได้',
          points: []
        }
      ],
      vocab: [
        { word: 'weather', meaning: 'อากาศ' },
        { word: 'wear', meaning: 'ใส่ สวม' }
      ],
      questions: [
        {
          id: '31-12',
          rule: 'listen-infer',
          text: 'Where are they?',
          say: "Can I see your passport, please? Your plane leaves at nine o'clock. Have a good trip.",
          thai: 'ถามว่า: พวกเขาอยู่ที่ไหน เสียง: ขอดูหนังสือเดินทางหน่อยครับ เครื่องบินของคุณออกตอน 9 โมง ขอให้เดินทางดี ๆ',
          choices: ['At an airport', 'At a school'],
          correct: 'At an airport',
          why: "เพราะบทพูดคือ Can I see your passport, please? Your plane leaves at nine o'clock. Have a good trip. คำใบ้คือ passport กับ plane",
          retry: {
            id: '31-12r',
            rule: 'listen-infer',
            text: 'Who is speaking?',
            say: 'Take this medicine after food, and sleep a lot. Come back next week if you still have a headache.',
            thai: 'ถามว่า: ใครกำลังพูด เสียง: กินยานี้หลังอาหาร และนอนเยอะ ๆ ถ้ายังปวดหัว ให้กลับมาสัปดาห์หน้า',
            choices: ['A reporter', 'A doctor'],
            correct: 'A doctor',
            why: 'เพราะบทพูดคือ Take this medicine after food, and sleep a lot. Come back next week if you still have a headache. คำใบ้คือ medicine กับ headache'
          }
        },
        {
          id: '31-13',
          rule: 'listen-infer',
          text: 'What is the weather like?',
          say: "Take your umbrella, and don't wear your new shoes. The road is full of water.",
          thai: 'ถามว่า: อากาศเป็นอย่างไร เสียง: เอาร่มไปด้วย และอย่าใส่รองเท้าใหม่ ถนนมีน้ำเต็มไปหมด',
          choices: ['It is sunny.', 'It is raining.'],
          correct: 'It is raining.',
          why: "เพราะบทพูดคือ Take your umbrella, and don't wear your new shoes. The road is full of water. คำใบ้คือ umbrella กับน้ำเต็มถนน",
          retry: {
            id: '31-13r',
            rule: 'listen-infer',
            text: 'How does the woman feel?',
            say: 'I waited for one hour, and no one answered me. I will never buy anything from this shop again.',
            thai: 'ถามว่า: ผู้หญิงรู้สึกอย่างไร เสียง: ฉันรอมา 1 ชั่วโมงแล้ว ไม่มีใครตอบฉันเลย ฉันจะไม่ซื้ออะไรจากร้านนี้อีก',
            choices: ['Angry', 'Pleased'],
            correct: 'Angry',
            why: 'เพราะบทพูดคือ I waited for one hour, and no one answered me. I will never buy anything from this shop again. คำใบ้คือ รอนานและจะไม่ซื้ออีก'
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
          text: 'มี 10 ข้อ 7 ข้อแรกเป็นเรื่องอ่านสั้น ๆ 3 เรื่อง 3 ข้อสุดท้ายทบทวนบทที่ 30, 29 และ 28',
          points: []
        }
      ],
      questions: [
        {
          id: '31-t01',
          rule: 'infer-clue',
          text: 'Why was the bus not moving?',
          passage: 'Nat looked at the time. It was 8.55, and the test began at 9. The bus was not moving, and there were cars everywhere. He got off the bus and started to run. When he opened the door of the classroom, everyone was already writing. The teacher looked at the clock, but she gave him a test paper.',
          thai: 'ทำไมรถเมล์ไม่ขยับ: รถบนถนนมากเกินไป',
          choices: ['It had no petrol.', 'There were too many cars.', 'The driver was sick.', 'It was at the last station.'],
          correct: 'There were too many cars.',
          why: 'เพราะคำใบ้คือ there were cars everywhere แปลว่ามีรถเต็มไปหมด ส่วนข้ออื่นไม่มีคำใบ้ในเรื่อง'
        },
        {
          id: '31-t02',
          rule: 'infer-feeling',
          text: 'How did Nat feel on the bus?',
          passage: 'Nat looked at the time. It was 8.55, and the test began at 9. The bus was not moving, and there were cars everywhere. He got off the bus and started to run. When he opened the door of the classroom, everyone was already writing. The teacher looked at the clock, but she gave him a test paper.',
          thai: 'Nat รู้สึกอย่างไรบนรถเมล์: กังวล',
          choices: ['Bored', 'Pleased', 'Lonely', 'Worried'],
          correct: 'Worried',
          why: 'เพราะเขาดูเวลา ใกล้ถึงเวลาสอบแล้ว และลงจากรถไปวิ่ง คนที่เบื่อหรือพอใจจะไม่รีบแบบนี้'
        },
        {
          id: '31-t03',
          rule: 'infer-limit',
          text: 'What can we guess from the text?',
          passage: 'Nat looked at the time. It was 8.55, and the test began at 9. The bus was not moving, and there were cars everywhere. He got off the bus and started to run. When he opened the door of the classroom, everyone was already writing. The teacher looked at the clock, but she gave him a test paper.',
          thai: 'เราสรุปอะไรจากเรื่องได้: Nat มาสอบสาย',
          choices: ['Nat was late for the test.', 'Nat is always late.', 'The teacher never helps students.', 'Nat had the best result.'],
          correct: 'Nat was late for the test.',
          why: 'เพราะตอนเขาเปิดประตู ทุกคนกำลังเขียนอยู่แล้ว ส่วน always, never และ the best แรงเกินเรื่องและไม่มีคำใบ้'
        },
        {
          id: '31-t04',
          rule: 'infer-purpose',
          text: 'Why did the writer write this?',
          passage: 'Dear customers, Our restaurant is moving! From 1 July you can find us next to the new hospital on River Road. The old place had only eight tables, and many of you waited outside in the hot sun. The new place has thirty tables and a big car park. Come in the first week, and your drink is free.',
          thai: 'ผู้เขียนเขียนเพื่ออะไร: บอกลูกค้าเรื่องที่ตั้งใหม่',
          choices: ['To thank the new hospital on River Road', 'To find new workers for the restaurant', 'To tell customers about the new place', 'To warn people about the sun'],
          correct: 'To tell customers about the new place',
          why: 'เพราะขึ้นต้นว่า Our restaurant is moving แล้วบอกที่ตั้งใหม่และชวนให้มา ส่วน hospital และ sun เป็นแค่รายละเอียด'
        },
        {
          id: '31-t05',
          rule: 'infer-clue',
          text: 'Why is the restaurant probably moving?',
          passage: 'Dear customers, Our restaurant is moving! From 1 July you can find us next to the new hospital on River Road. The old place had only eight tables, and many of you waited outside in the hot sun. The new place has thirty tables and a big car park. Come in the first week, and your drink is free.',
          thai: 'ทำไมร้านน่าจะย้าย: ที่เก่าเล็กเกินไป',
          choices: ['The food was bad.', 'The old place was too small.', 'There was a flood at the old place.', 'The customers were angry.'],
          correct: 'The old place was too small.',
          why: 'เพราะคำใบ้คือ ที่เก่ามีแค่ 8 โต๊ะ และลูกค้าต้องรอข้างนอก ส่วนข้ออื่นไม่มีคำใบ้ในเรื่อง'
        },
        {
          id: '31-t06',
          rule: 'infer-clue',
          text: 'Where did Jane probably take Lucky?',
          passage: "Jane's dog, Lucky, usually runs to the door when she comes home. Yesterday he did not get up, and all his food was still there. Jane called a taxi and took Lucky with her. She came home without him at 10 and could not sleep. But in the morning the doctor called her with good news.",
          thai: 'Jane น่าจะพา Lucky ไปที่ไหน: โรงพยาบาลสัตว์',
          choices: ['To an animal hospital', 'To the airport', 'To a park near her home', 'To a hotel'],
          correct: 'To an animal hospital',
          why: 'เพราะคำใบ้คือ Lucky ไม่กินและไม่ลุก แล้วหมอก็โทรมา จึงน่าจะเป็นโรงพยาบาลสัตว์'
        },
        {
          id: '31-t07',
          rule: 'infer-limit',
          text: 'What can we guess about Lucky now?',
          passage: "Jane's dog, Lucky, usually runs to the door when she comes home. Yesterday he did not get up, and all his food was still there. Jane called a taxi and took Lucky with her. She came home without him at 10 and could not sleep. But in the morning the doctor called her with good news.",
          thai: 'ตอนนี้เราสรุปอะไรเกี่ยวกับ Lucky ได้: น่าจะดีขึ้นแล้ว',
          choices: ['He is very old.', 'He never eats his food.', 'He does not like Jane.', 'He is probably better.'],
          correct: 'He is probably better.',
          why: 'เพราะคำใบ้คือ หมอโทรมาบอก good news ส่วนเรื่องอายุไม่มีในเรื่อง และ never แรงเกินเรื่อง'
        },
        {
          id: '31-t08',
          rule: 'ref-word',
          text: 'What does "one" mean in "a new one"?',
          passage: 'Ann left her umbrella on the train yesterday. It was raining, so she went to the market and bought a new one.',
          thai: 'one ใน "อันใหม่" หมายถึงอะไร: ร่ม',
          choices: ['a train', 'a market', 'an umbrella', 'a bag'],
          correct: 'an umbrella',
          why: 'เพราะ one แทนของชนิดเดียวกับที่เพิ่งพูด คือ umbrella ที่หายไป ใส่กลับเข้าไปได้ว่า a new umbrella'
        },
        {
          id: '31-t09',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: 'First, turn off the lights when you leave a room. Second, charge your phone only when you need to. Third, use the sun to dry your clothes. Your electricity bill will be smaller next month.',
          thai: 'ชื่อเรื่องที่เหมาะที่สุด: วิธีใช้ไฟฟ้าน้อยลง',
          choices: ['How to Clean Your House Quickly', "The World's Energy", 'Why We Need the Sun', 'How to Use Less Electricity'],
          correct: 'How to Use Less Electricity',
          why: "เพราะทั้ง 3 ข้อเป็นวิธีใช้ไฟน้อยลง ส่วน The World's Energy กว้างไป และเรื่องไม่ได้สอนทำความสะอาดบ้าน"
        },
        {
          id: '31-t10',
          rule: 'prefix-other',
          text: 'I ___ the notice, so I went on the wrong day.',
          thai: 'ฉันอ่านประกาศผิด เลยไปผิดวัน',
          choices: ['misread', 'reread', 'reader', 'reading'],
          correct: 'misread',
          why: 'เพราะ mis แปลว่าผิด misread จึงแปลว่าอ่านผิด ส่วน re แปลว่าอีกครั้ง เช่น I reread the notice and saw my mistake.'
        }
      ]
    }
  ]
};
