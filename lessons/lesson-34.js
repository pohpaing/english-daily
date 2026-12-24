// เนื้อหาบทที่ 34 ข้อสอบจำลอง 40 ข้อ เรื่อง คน และตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[34] = {
  title: 'ข้อสอบจำลอง 40 ข้อ',

  parts: [
    {
      name: 'Listening',
      isTest: true,
      questions: [
        {
          id: '34-t01',
          rule: 'dlg-who',
          text: 'Where are they?',
          say: `Man: Hello. I'd like to send this box to Japan.
Woman: Sure. It's nine hundred baht.
Man: When will it arrive?
Woman: In about a week. Please write the name and address here.`,
          thai: `ถามว่า: พวกเขาอยู่ที่ไหน
ชาย: สวัสดีครับ ผมอยากส่งกล่องนี้ไปญี่ปุ่น
หญิง: ได้ค่ะ ราคา 900 บาท
ชาย: จะถึงเมื่อไรครับ
หญิง: ประมาณ 1 สัปดาห์ค่ะ เขียนชื่อและที่อยู่ตรงนี้นะคะ`,
          choices: ['At an airport', 'At a bank', 'At a post office', 'At a hotel'],
          correct: 'At a post office',
          why: 'เพราะคำใบ้คือ send this box กับให้เขียนที่อยู่ จึงเป็นที่ทำการไปรษณีย์ ส่วน Japan เป็นที่ที่กล่องจะไป ไม่ได้แปลว่าอยู่สนามบิน'
        },
        {
          id: '34-t02',
          rule: 'dlg-answer',
          text: 'When will the woman go to the beach?',
          say: `Man: We're going to the beach this Sunday. Would you like to come?
Woman: I'd love to, but my parents are visiting me this weekend.
Man: Then let's go next Sunday.
Woman: That sounds good.`,
          thai: `ถามว่า: ผู้หญิงจะไปชายหาดเมื่อไร
ชาย: พวกเราจะไปชายหาดวันอาทิตย์นี้ อยากไปด้วยกันไหม
หญิง: อยากไปมากเลย แต่สุดสัปดาห์นี้พ่อแม่จะมาหาฉัน
ชาย: งั้นไปวันอาทิตย์หน้ากันเถอะ
หญิง: ฟังดูดีนะ`,
          choices: ['Next Sunday', 'This Sunday', 'Next Saturday', 'Tomorrow'],
          correct: 'Next Sunday',
          why: "เพราะเธอปฏิเสธวันอาทิตย์นี้ด้วย I'd love to, but... แล้วตอบรับวันอาทิตย์หน้าด้วย That sounds good"
        },
        {
          id: '34-t03',
          rule: 'dlg-want',
          text: "What is the man's problem?",
          say: `Woman: Front desk. Can I help you?
Man: Yes. The electric fan is broken, and my room is very hot.
Woman: I'm sorry. I'll send someone to your room now.
Man: Thank you. Could I have breakfast at six tomorrow? I have an early plane.
Woman: Breakfast starts at seven, but we can give you a breakfast box at six.
Man: That's great. Thank you.`,
          thai: `ถามว่า: ผู้ชายมีปัญหาอะไร
หญิง: เคาน์เตอร์ต้อนรับค่ะ ให้ช่วยอะไรไหมคะ
ชาย: ครับ พัดลมเสีย และห้องของผมร้อนมาก
หญิง: ขอโทษค่ะ เดี๋ยวฉันส่งคนไปที่ห้องตอนนี้เลย
ชาย: ขอบคุณครับ พรุ่งนี้ผมขออาหารเช้าตอน 6 โมงได้ไหม ผมต้องขึ้นเครื่องบินแต่เช้า
หญิง: อาหารเช้าเริ่ม 7 โมง แต่เราเตรียมอาหารเช้าใส่กล่องให้ตอน 6 โมงได้ค่ะ
ชาย: ดีเลยครับ ขอบคุณ`,
          choices: ["He can't find his room.", 'His bed is too small.', 'He is late for his plane.', 'His electric fan is broken.'],
          correct: 'His electric fan is broken.',
          why: 'เพราะเขาพูดว่า The electric fan is broken และห้องร้อนมาก ส่วนเครื่องบินพูดถึงตอนท้าย แต่เขาไม่ได้ไปสาย'
        },
        {
          id: '34-t04',
          rule: 'listen-detail',
          text: "What will the man get at six o'clock?",
          say: `Woman: Front desk. Can I help you?
Man: Yes. The electric fan is broken, and my room is very hot.
Woman: I'm sorry. I'll send someone to your room now.
Man: Thank you. Could I have breakfast at six tomorrow? I have an early plane.
Woman: Breakfast starts at seven, but we can give you a breakfast box at six.
Man: That's great. Thank you.`,
          thai: `ถามว่า: ผู้ชายจะได้อะไรตอน 6 โมงเช้า
หญิง: เคาน์เตอร์ต้อนรับค่ะ ให้ช่วยอะไรไหมคะ
ชาย: ครับ พัดลมเสีย และห้องของผมร้อนมาก
หญิง: ขอโทษค่ะ เดี๋ยวฉันส่งคนไปที่ห้องตอนนี้เลย
ชาย: ขอบคุณครับ พรุ่งนี้ผมขออาหารเช้าตอน 6 โมงได้ไหม ผมต้องขึ้นเครื่องบินแต่เช้า
หญิง: อาหารเช้าเริ่ม 7 โมง แต่เราเตรียมอาหารเช้าใส่กล่องให้ตอน 6 โมงได้ค่ะ
ชาย: ดีเลยครับ ขอบคุณ`,
          choices: ['A new fan', 'A breakfast box', 'A taxi', 'A bigger room'],
          correct: 'A breakfast box',
          why: 'เพราะผู้หญิงพูดว่า we can give you a breakfast box at six ส่วนพัดลมจะมีคนมาดูให้ตอนนี้เลย'
        },
        {
          id: '34-t05',
          rule: 'talk-change',
          text: 'What time will the shop close tonight?',
          say: "Attention, please. Our shop usually closes at nine o'clock, but tonight it will close at eight o'clock because of the storm. Tomorrow the shop will open at ten o'clock. Please drive home carefully.",
          thai: 'ถามว่า: คืนนี้ร้านปิดกี่โมง เสียง: โปรดทราบ ปกติร้านของเราปิด 3 ทุ่ม แต่คืนนี้จะปิด 2 ทุ่ม เพราะมีพายุ พรุ่งนี้ร้านจะเปิด 10 โมง โปรดขับรถกลับบ้านอย่างระวัง',
          choices: ["At seven o'clock", "At eight o'clock", "At nine o'clock", "At ten o'clock"],
          correct: "At eight o'clock",
          why: "เพราะหลัง but คือเวลาของคืนนี้ but tonight it will close at eight o'clock ส่วน nine คือเวลาปกติ และ ten คือเวลาเปิดพรุ่งนี้"
        },
        {
          id: '34-t06',
          rule: 'talk-start',
          text: 'Why is Nina calling?',
          say: "Hello. This is Nina from Green Office. You had an interview with us last week, and we were very pleased. We would like you to work with us. Could you start on the first of June? Please send us a photo of your card by email before Friday. You don't need to come to the office. Thank you.",
          thai: 'ถามว่า: Nina โทรมาทำไม เสียง: สวัสดีค่ะ นี่ Nina จาก Green Office นะคะ คุณมาสัมภาษณ์กับเราเมื่อสัปดาห์ที่แล้ว และเราพอใจมาก เราอยากให้คุณมาทำงานกับเรา คุณเริ่มงานวันที่ 1 มิถุนายนได้ไหมคะ โปรดส่งรูปบัตรของคุณทางอีเมลก่อนวันศุกร์ ไม่ต้องมาที่ทำงานค่ะ ขอบคุณค่ะ',
          choices: ['To give someone a job', 'To ask for a job', 'To cancel an interview', 'To sell a phone'],
          correct: 'To give someone a job',
          why: 'เพราะเธอพูดว่า We would like you to work with us คืออยากให้มาทำงานด้วย ส่วนการสัมภาษณ์ผ่านไปแล้วเมื่อสัปดาห์ก่อน'
        },
        {
          id: '34-t07',
          rule: 'listen-detail',
          text: 'What must the listener do before Friday?',
          say: "Hello. This is Nina from Green Office. You had an interview with us last week, and we were very pleased. We would like you to work with us. Could you start on the first of June? Please send us a photo of your card by email before Friday. You don't need to come to the office. Thank you.",
          thai: 'ถามว่า: คนฟังต้องทำอะไรก่อนวันศุกร์ เสียง: สวัสดีค่ะ นี่ Nina จาก Green Office นะคะ คุณมาสัมภาษณ์กับเราเมื่อสัปดาห์ที่แล้ว และเราพอใจมาก เราอยากให้คุณมาทำงานกับเรา คุณเริ่มงานวันที่ 1 มิถุนายนได้ไหมคะ โปรดส่งรูปบัตรของคุณทางอีเมลก่อนวันศุกร์ ไม่ต้องมาที่ทำงานค่ะ ขอบคุณค่ะ',
          choices: ['Go to the office', 'Start work', 'Send an email', 'Have an interview'],
          correct: 'Send an email',
          why: 'เพราะเธอขอให้ส่งรูปบัตรทางอีเมลก่อนวันศุกร์ และบอกว่าไม่ต้องมาที่ทำงาน ส่วนเริ่มงานคือวันที่ 1 มิถุนายน'
        },
        {
          id: '34-t08',
          rule: 'talk-why',
          text: "Why couldn't Mrs Sri read when she was young?",
          say: `When Mrs Sri was young, she could not read, because she had to work on her family's farm. Last year, her grandson started school. She asked him to teach her, and they read one page together every evening. At first, it was very difficult. Now she can read the news on her phone. Yesterday she wrote a letter to her grandson. It said, "Thank you, teacher."`,
          thai: 'ถามว่า: ทำไมตอนเด็กคุณ Sri อ่านหนังสือไม่ออก เสียง: ตอนคุณ Sri ยังเด็ก เธออ่านหนังสือไม่ออก เพราะต้องทำงานในฟาร์มของครอบครัว ปีที่แล้วหลานของเธอเริ่มไปโรงเรียน เธอขอให้หลานสอน และทั้งสองอ่านด้วยกันวันละ 1 หน้าทุกเย็น ตอนแรกยากมาก ตอนนี้เธออ่านข่าวในโทรศัพท์ได้แล้ว เมื่อวานเธอเขียนจดหมายถึงหลาน ในจดหมายเขียนว่า "ขอบคุณค่ะ คุณครู"',
          choices: ['She was often sick.', 'She did not like books.', 'There was no teacher.', 'She had to work.'],
          correct: 'She had to work.',
          why: 'เพราะหลัง because บอกว่าเธอต้องทำงานในฟาร์ม ส่วนข้ออื่นไม่มีใครพูดถึง'
        },
        {
          id: '34-t09',
          rule: 'story-order',
          text: 'What did Mrs Sri do after her grandson started school?',
          say: `When Mrs Sri was young, she could not read, because she had to work on her family's farm. Last year, her grandson started school. She asked him to teach her, and they read one page together every evening. At first, it was very difficult. Now she can read the news on her phone. Yesterday she wrote a letter to her grandson. It said, "Thank you, teacher."`,
          thai: 'ถามว่า: หลังหลานเริ่มไปโรงเรียน คุณ Sri ทำอะไร เสียง: ตอนคุณ Sri ยังเด็ก เธออ่านหนังสือไม่ออก เพราะต้องทำงานในฟาร์มของครอบครัว ปีที่แล้วหลานของเธอเริ่มไปโรงเรียน เธอขอให้หลานสอน และทั้งสองอ่านด้วยกันวันละ 1 หน้าทุกเย็น ตอนแรกยากมาก ตอนนี้เธออ่านข่าวในโทรศัพท์ได้แล้ว เมื่อวานเธอเขียนจดหมายถึงหลาน ในจดหมายเขียนว่า "ขอบคุณค่ะ คุณครู"',
          choices: ['She moved to a farm.', 'She worked at his school.', 'She learned to read.', 'She bought a new phone.'],
          correct: 'She learned to read.',
          why: 'เพราะพอหลานเริ่มเรียน เธอก็ขอให้หลานสอน แล้วอ่านด้วยกันทุกเย็น ส่วนการทำงานในฟาร์มเกิดตอนเธอยังเด็ก'
        },
        {
          id: '34-t10',
          rule: 'infer-clue',
          text: 'Who is the "teacher" in the letter?',
          say: `When Mrs Sri was young, she could not read, because she had to work on her family's farm. Last year, her grandson started school. She asked him to teach her, and they read one page together every evening. At first, it was very difficult. Now she can read the news on her phone. Yesterday she wrote a letter to her grandson. It said, "Thank you, teacher."`,
          thai: 'ถามว่า: "ครู" ในจดหมายคือใคร เสียง: ตอนคุณ Sri ยังเด็ก เธออ่านหนังสือไม่ออก เพราะต้องทำงานในฟาร์มของครอบครัว ปีที่แล้วหลานของเธอเริ่มไปโรงเรียน เธอขอให้หลานสอน และทั้งสองอ่านด้วยกันวันละ 1 หน้าทุกเย็น ตอนแรกยากมาก ตอนนี้เธออ่านข่าวในโทรศัพท์ได้แล้ว เมื่อวานเธอเขียนจดหมายถึงหลาน ในจดหมายเขียนว่า "ขอบคุณค่ะ คุณครู"',
          choices: ['Her mother', 'Her grandson', 'A farmer', 'A reporter'],
          correct: 'Her grandson',
          why: 'เพราะจดหมายเขียนถึงหลาน และหลานเป็นคนสอนเธออ่าน เธอจึงเรียกหลานว่าครู'
        }
      ]
    },

    {
      name: 'Grammar',
      isTest: true,
      questions: [
        {
          id: '34-t11',
          rule: 'subj-real',
          text: 'The prices of food in this city ___ higher this year.',
          thai: 'ปีนี้ราคาอาหารในเมืองนี้สูงขึ้น',
          choices: ['is', 'are', 'was', 'be'],
          correct: 'are',
          why: 'เพราะประธานตัวจริงคือ prices ซึ่งมีหลายอย่าง จึงใช้ are ส่วน city อยู่ใกล้ช่องว่าง แต่เป็นแค่ส่วนขยาย ถ้าประธานเป็นสิ่งเดียวใช้ is เช่น The price is higher.'
        },
        {
          id: '34-t12',
          rule: 'time-clue',
          text: 'My brother ___ an old car from his friend last month.',
          thai: 'เดือนที่แล้วพี่ชายของฉันซื้อรถเก่าจากเพื่อน',
          choices: ['buys', 'has bought', 'bought', 'will buy'],
          correct: 'bought',
          why: 'เพราะ last month บอกว่าจบไปแล้ว จึงใช้กริยาช่อง 2 คือ bought ส่วน has bought ใช้เมื่อไม่บอกเวลา เช่น He has bought a car.'
        },
        {
          id: '34-t13',
          rule: 'since-for',
          text: 'We have lived in this house ___ 2015.',
          thai: 'พวกเราอยู่บ้านหลังนี้มาตั้งแต่ปี 2015',
          choices: ['since', 'for', 'at', 'on'],
          correct: 'since',
          why: 'เพราะ 2015 เป็นจุดเริ่มต้น จึงใช้ since แปลว่าตั้งแต่ ส่วน for ใช้กับความนาน เช่น for ten years'
        },
        {
          id: '34-t14',
          rule: 'pass-form',
          text: 'These phones ___ in a small factory in Vietnam.',
          thai: 'โทรศัพท์เหล่านี้ถูกผลิตในโรงงานเล็ก ๆ ในเวียดนาม',
          choices: ['make', 'made', 'are making', 'are made'],
          correct: 'are made',
          why: 'เพราะโทรศัพท์ผลิตเองไม่ได้ แต่ถูกผลิต จึงใช้ are + กริยาช่อง 3 ส่วน make ใช้เมื่อประธานเป็นคนทำ เช่น They make phones.'
        },
        {
          id: '34-t15',
          rule: 'rel-who',
          text: 'The woman ___ lives next to my house is a nurse.',
          thai: 'ผู้หญิงที่อยู่ข้างบ้านฉันเป็นพยาบาล',
          choices: ['which', 'who', 'she', 'what'],
          correct: 'who',
          why: 'เพราะขยายคนคือ the woman จึงใช้ who ส่วน which ใช้กับสิ่งของหรือสัตว์ เช่น the house which is next to mine'
        },
        {
          id: '34-t16',
          rule: 'if-real',
          text: 'If it ___ tomorrow, we will stay at home.',
          thai: 'ถ้าพรุ่งนี้ฝนตก พวกเราจะอยู่บ้าน',
          choices: ['will rain', 'rained', 'rains', 'raining'],
          correct: 'rains',
          why: 'เพราะหลัง If ใช้กริยาช่อง 1 แม้พูดถึงพรุ่งนี้ และ it เป็นสิ่งเดียวจึงเติม s ส่วน will อยู่อีกครึ่งประโยคแล้ว'
        },
        {
          id: '34-t17',
          rule: 'verb-ing',
          text: 'My father enjoys ___ vegetables at home.',
          thai: 'พ่อของฉันชอบปลูกผักที่บ้าน',
          choices: ['grow', 'to grow', 'grows', 'growing'],
          correct: 'growing',
          why: 'เพราะหลัง enjoy ใช้กริยาเติม ing ส่วน to grow ใช้หลัง want หรือ plan เช่น He wants to grow vegetables.'
        },
        {
          id: '34-t18',
          rule: 'er-than',
          text: 'The new buses are ___ than the old buses.',
          thai: 'รถเมล์ใหม่เงียบกว่ารถเมล์เก่า',
          choices: ['quieter', 'quiet', 'the quietest', 'quietly'],
          correct: 'quieter',
          why: 'เพราะมี than คือเทียบ 2 สิ่ง จึงเติม er ส่วน the quietest ใช้เมื่อเทียบตั้งแต่ 3 สิ่งขึ้นไป เช่น This is the quietest bus in the city.'
        },
        {
          id: '34-t19',
          rule: 'parallel',
          text: 'The new manager is kind, careful and ___.',
          thai: 'ผู้จัดการคนใหม่ใจดี รอบคอบ และช่วยเหลือคนอื่น',
          choices: ['help', 'helps', 'helpful', 'helpfully'],
          correct: 'helpful',
          why: 'เพราะ kind และ careful เป็นคำบอกลักษณะ คำที่สามจึงต้องเป็นแบบเดียวกันคือ helpful ส่วน helps เป็นกริยา เช่น She helps everyone.'
        },
        {
          id: '34-t20',
          rule: 'conj-although',
          text: '___ the test was difficult, most students passed.',
          thai: 'แม้ข้อสอบจะยาก แต่นักเรียนส่วนใหญ่สอบผ่าน',
          choices: ['Because', 'So', 'But', 'Although'],
          correct: 'Although',
          why: 'เพราะข้อสอบยากกับสอบผ่านเป็นเรื่องที่ขัดกัน จึงใช้ Although ไว้หน้าประโยค ส่วน But ต้องอยู่ตรงกลาง เช่น The test was difficult, but most students passed.'
        }
      ]
    },

    {
      name: 'Vocabulary',
      isTest: true,
      questions: [
        {
          id: '34-t21',
          rule: 'ctx-explain',
          text: 'There was a drought last year. It did not rain for eight months, and the rivers were empty. What does "drought" mean?',
          thai: 'ปีที่แล้วเกิดภัยแล้ง ฝนไม่ตก 8 เดือน และแม่น้ำไม่มีน้ำ ถามว่า drought แปลว่าอะไร',
          choices: ['a big flood', 'a long time without rain', 'a very strong storm', 'a cold summer'],
          correct: 'a long time without rain',
          why: 'เพราะประโยคถัดไปอธิบายว่าไม่มีฝน 8 เดือนและแม่น้ำว่างเปล่า ส่วน flood แปลว่าน้ำท่วม ซึ่งตรงข้ามกัน'
        },
        {
          id: '34-t22',
          rule: 'ctx-contrast',
          text: 'My brother is generous, but my friend Joe never shares anything. What does "generous" mean?',
          thai: 'พี่ชายของฉันใจกว้าง แต่ Joe เพื่อนของฉันไม่เคยแบ่งอะไรให้ใคร ถามว่า generous แปลว่าอะไร',
          choices: ['He likes to share.', 'He likes to sleep.', 'He is often angry.', 'He is very busy.'],
          correct: 'He likes to share.',
          why: 'เพราะ but บอกว่าสองคนนี้ตรงข้ามกัน Joe ไม่เคยแบ่ง พี่ชายจึงชอบแบ่ง'
        },
        {
          id: '34-t23',
          rule: 'ctx-cause',
          text: 'No one could carry the box because it was too ___.',
          thai: 'ไม่มีใครยกกล่องได้ เพราะมันหนักเกินไป',
          choices: ['cheap', 'empty', 'clean', 'heavy'],
          correct: 'heavy',
          why: 'เพราะหลัง because คือเหตุผลที่ยกไม่ได้ จึงต้องเป็น heavy หนัก ส่วน empty ว่างเปล่า จะทำให้ยกง่าย'
        },
        {
          id: '34-t24',
          rule: 'ctx-tone',
          text: 'The hotel was awful. The room was dirty, and no one helped us. What does "awful" mean?',
          thai: 'โรงแรมแย่มาก ห้องสกปรก และไม่มีใครช่วยพวกเรา ถามว่า awful แปลว่าอะไร',
          choices: ['very quiet', 'very new', 'very bad', 'very cheap'],
          correct: 'very bad',
          why: 'เพราะประโยคถัดไปมีแต่เรื่องไม่ดี คือห้องสกปรกและไม่มีคนช่วย คำนี้จึงไปทางไม่ดี'
        },
        {
          id: '34-t25',
          rule: 'word-pair',
          text: 'Could you ___ a photo of us, please?',
          thai: 'ช่วยถ่ายรูปพวกเราหน่อยได้ไหม',
          choices: ['take', 'make', 'do', 'say'],
          correct: 'take',
          why: 'เพราะ photo คู่กับ take จำเป็นก้อนว่า take a photo ส่วน make คู่กับ mistake หรือ decision เช่น make a mistake'
        },
        {
          id: '34-t26',
          rule: 'fam-noun',
          text: 'The two governments reached an ___ on the new tax.',
          thai: 'รัฐบาล 2 ประเทศตกลงกันได้เรื่องภาษีใหม่',
          choices: ['agree', 'agreement', 'agreed', 'agrees'],
          correct: 'agreement',
          why: 'เพราะอยู่หลัง an จึงใช้คำนาม ท้ายคำ ment บอกว่าเป็นคำนาม ส่วน agree เป็นกริยา เช่น They agree on the tax.'
        },
        {
          id: '34-t27',
          rule: 'fam-adj',
          text: 'This island is ___ for its clean beaches.',
          thai: 'เกาะนี้มีชื่อเสียงเรื่องชายหาดที่สะอาด',
          choices: ['famous', 'fame', 'famously', 'fames'],
          correct: 'famous',
          why: 'เพราะอยู่หลัง is และบอกลักษณะของเกาะ ท้ายคำ ous บอกว่าเป็นคำบอกลักษณะ ส่วน fame เป็นคำนาม แปลว่าชื่อเสียง'
        },
        {
          id: '34-t28',
          rule: 'prefix-not',
          text: "Don't walk on the old roof. It is ___.",
          thai: 'อย่าเดินบนหลังคาเก่า มันไม่ปลอดภัย',
          choices: ['safe', 'safely', 'safety', 'unsafe'],
          correct: 'unsafe',
          why: 'เพราะห้ามเดิน แปลว่าไม่ปลอดภัย จึงเติม un ข้างหน้า safe ถ้าปลอดภัยใช้ safe เช่น The new roof is safe.'
        },
        {
          id: '34-t29',
          rule: 'prefix-other',
          text: 'The teacher asked us to rewrite the story. What does "rewrite" mean?',
          thai: 'ครูขอให้พวกเราเขียนเรื่องใหม่อีกครั้ง ถามว่า rewrite แปลว่าอะไร',
          choices: ['write too much', 'write the wrong word', 'write again', 'stop writing'],
          correct: 'write again',
          why: 'เพราะ re แปลว่าอีกครั้ง ส่วนมากเกินไปใช้ over และผิดใช้ mis เช่น misread อ่านผิด'
        },
        {
          id: '34-t30',
          rule: 'fam-person',
          text: 'My aunt studies animals in the sea. She is a ___.',
          thai: 'ป้าของฉันศึกษาสัตว์ในทะเล เธอเป็นนักวิทยาศาสตร์',
          choices: ['scientist', 'science', 'sciences', 'scientific'],
          correct: 'scientist',
          why: 'เพราะพูดถึงคนและมี a อยู่ข้างหน้า ท้ายคำ ist บอกว่าเป็นคน ส่วน science คือวิชาวิทยาศาสตร์'
        }
      ]
    },

    {
      name: 'Reading',
      isTest: true,
      questions: [
        {
          id: '34-t31',
          rule: 'detail-key',
          text: 'Why will there be no water on Thursday?',
          passage: 'Dear neighbours, The water in our building will be off on Thursday from 9 in the morning to 3 in the afternoon. Workers will put in new pipes under the car park. Please keep some water in your kitchen before that time. The car park will close on Wednesday evening, but you can park at the school for free. If you have a problem, please talk to Mr Tan at the front desk. He is not there on Sundays.',
          thai: `ถามว่า: ทำไมวันพฤหัสบดีจะไม่มีน้ำ
ถึงเพื่อนบ้านทุกคน น้ำในอาคารของเราจะหยุดไหลวันพฤหัสบดี ตั้งแต่ 9 โมงเช้าถึงบ่าย 3 โมง คนงานจะวางท่อน้ำใหม่ใต้ที่จอดรถ โปรดเก็บน้ำไว้ในครัวก่อนถึงเวลานั้น ที่จอดรถจะปิดเย็นวันพุธ แต่จอดที่โรงเรียนได้ฟรี ถ้ามีปัญหา โปรดคุยกับคุณ Tan ที่เคาน์เตอร์ วันอาทิตย์เขาไม่อยู่`,
          choices: ['There was a storm.', 'People did not pay the bill.', 'The school needs the water.', 'Workers will put in new pipes.'],
          correct: 'Workers will put in new pipes.',
          why: 'เพราะประโยคที่สองบอกว่าคนงานจะวางท่อน้ำใหม่ (pipe แปลว่า ท่อ) ส่วนโรงเรียนพูดถึงแค่เรื่องที่จอดรถ'
        },
        {
          id: '34-t32',
          rule: 'detail-synonym',
          text: 'What is true about parking at the school?',
          passage: 'Dear neighbours, The water in our building will be off on Thursday from 9 in the morning to 3 in the afternoon. Workers will put in new pipes under the car park. Please keep some water in your kitchen before that time. The car park will close on Wednesday evening, but you can park at the school for free. If you have a problem, please talk to Mr Tan at the front desk. He is not there on Sundays.',
          thai: `ถามว่า: ข้อไหนจริงเกี่ยวกับการจอดรถที่โรงเรียน
ถึงเพื่อนบ้านทุกคน น้ำในอาคารของเราจะหยุดไหลวันพฤหัสบดี ตั้งแต่ 9 โมงเช้าถึงบ่าย 3 โมง คนงานจะวางท่อน้ำใหม่ใต้ที่จอดรถ โปรดเก็บน้ำไว้ในครัวก่อนถึงเวลานั้น ที่จอดรถจะปิดเย็นวันพุธ แต่จอดที่โรงเรียนได้ฟรี ถ้ามีปัญหา โปรดคุยกับคุณ Tan ที่เคาน์เตอร์ วันอาทิตย์เขาไม่อยู่`,
          choices: ['It is only for teachers.', "You don't have to pay.", 'It is under the building.', 'It closes at 3.'],
          correct: "You don't have to pay.",
          why: 'เพราะเรื่องบอกว่า park at the school for free ซึ่งแปลเหมือนกับไม่ต้องจ่าย ส่วน 3 คือเวลาที่น้ำจะกลับมา'
        },
        {
          id: '34-t33',
          rule: 'detail-not',
          text: 'Which is NOT true?',
          passage: 'Dear neighbours, The water in our building will be off on Thursday from 9 in the morning to 3 in the afternoon. Workers will put in new pipes under the car park. Please keep some water in your kitchen before that time. The car park will close on Wednesday evening, but you can park at the school for free. If you have a problem, please talk to Mr Tan at the front desk. He is not there on Sundays.',
          thai: `ถามว่า: ข้อไหนไม่จริง
ถึงเพื่อนบ้านทุกคน น้ำในอาคารของเราจะหยุดไหลวันพฤหัสบดี ตั้งแต่ 9 โมงเช้าถึงบ่าย 3 โมง คนงานจะวางท่อน้ำใหม่ใต้ที่จอดรถ โปรดเก็บน้ำไว้ในครัวก่อนถึงเวลานั้น ที่จอดรถจะปิดเย็นวันพุธ แต่จอดที่โรงเรียนได้ฟรี ถ้ามีปัญหา โปรดคุยกับคุณ Tan ที่เคาน์เตอร์ วันอาทิตย์เขาไม่อยู่`,
          choices: ['Mr Tan works every day of the week.', 'The water will be back in the afternoon.', 'The car park will close on Wednesday evening.', 'People should keep some water.'],
          correct: 'Mr Tan works every day of the week.',
          why: 'เพราะเรื่องบอกว่า He is not there on Sundays คุณ Tan จึงไม่ได้ทำงานทุกวัน ส่วนอีก 3 ข้อมีในเรื่อง'
        },
        {
          id: '34-t34',
          rule: 'main-or-detail',
          text: 'What is the main idea?',
          passage: 'In some cities, children go to school on a "walking bus". It is not a real bus. One adult walks in front, one adult walks at the back, and the children walk between them. The group stops at the same places every morning, and more children join it. Parents like it because there are fewer cars near the school. Children like it because they can talk to their friends. Teachers say that these students are not sleepy in class. The only problem is rain. On those days, everyone needs an umbrella and more time.',
          thai: `ถามว่า: ใจความสำคัญคืออะไร
ในบางเมือง เด็ก ๆ ไปโรงเรียนด้วย "รถเมล์เดิน" มันไม่ใช่รถเมล์จริง ผู้ใหญ่คนหนึ่งเดินข้างหน้า อีกคนเดินข้างหลัง และเด็ก ๆ เดินอยู่ตรงกลาง กลุ่มหยุดที่เดิมทุกเช้า และมีเด็กเข้ามาเพิ่ม พ่อแม่ชอบเพราะรถใกล้โรงเรียนน้อยลง เด็ก ๆ ชอบเพราะได้คุยกับเพื่อน ครูบอกว่านักเรียนกลุ่มนี้ไม่ง่วงในห้องเรียน ปัญหาเดียวคือฝน วันแบบนั้นทุกคนต้องใช้ร่มและใช้เวลามากขึ้น`,
          choices: ['Rain is a big problem in cities.', 'Children talk too much on the road.', 'Walking in a group is a good way to go to school.', 'Teachers walk at the back of the group.'],
          correct: 'Walking in a group is a good way to go to school.',
          why: 'เพราะเกือบทั้งเรื่องบอกข้อดีของการเดินไปโรงเรียนเป็นกลุ่ม ส่วนฝนเป็นแค่รายละเอียดตอนท้าย'
        },
        {
          id: '34-t35',
          rule: 'ref-word',
          text: 'What does "it" mean in "more children join it"?',
          passage: 'In some cities, children go to school on a "walking bus". It is not a real bus. One adult walks in front, one adult walks at the back, and the children walk between them. The group stops at the same places every morning, and more children join it. Parents like it because there are fewer cars near the school. Children like it because they can talk to their friends. Teachers say that these students are not sleepy in class. The only problem is rain. On those days, everyone needs an umbrella and more time.',
          thai: `ถามว่า: it ใน "เด็กเข้ามาเพิ่ม" หมายถึงอะไร
ในบางเมือง เด็ก ๆ ไปโรงเรียนด้วย "รถเมล์เดิน" มันไม่ใช่รถเมล์จริง ผู้ใหญ่คนหนึ่งเดินข้างหน้า อีกคนเดินข้างหลัง และเด็ก ๆ เดินอยู่ตรงกลาง กลุ่มหยุดที่เดิมทุกเช้า และมีเด็กเข้ามาเพิ่ม พ่อแม่ชอบเพราะรถใกล้โรงเรียนน้อยลง เด็ก ๆ ชอบเพราะได้คุยกับเพื่อน ครูบอกว่านักเรียนกลุ่มนี้ไม่ง่วงในห้องเรียน ปัญหาเดียวคือฝน วันแบบนั้นทุกคนต้องใช้ร่มและใช้เวลามากขึ้น`,
          choices: ['the school', 'the group', 'the car', 'the morning'],
          correct: 'the group',
          why: 'เพราะต้นประโยคพูดถึง The group ใส่กลับเข้าไปได้ว่า more children join the group'
        },
        {
          id: '34-t36',
          rule: 'main-title',
          text: 'What is the best title?',
          passage: 'In some cities, children go to school on a "walking bus". It is not a real bus. One adult walks in front, one adult walks at the back, and the children walk between them. The group stops at the same places every morning, and more children join it. Parents like it because there are fewer cars near the school. Children like it because they can talk to their friends. Teachers say that these students are not sleepy in class. The only problem is rain. On those days, everyone needs an umbrella and more time.',
          thai: `ถามว่า: ชื่อเรื่องที่เหมาะที่สุดคืออะไร
ในบางเมือง เด็ก ๆ ไปโรงเรียนด้วย "รถเมล์เดิน" มันไม่ใช่รถเมล์จริง ผู้ใหญ่คนหนึ่งเดินข้างหน้า อีกคนเดินข้างหลัง และเด็ก ๆ เดินอยู่ตรงกลาง กลุ่มหยุดที่เดิมทุกเช้า และมีเด็กเข้ามาเพิ่ม พ่อแม่ชอบเพราะรถใกล้โรงเรียนน้อยลง เด็ก ๆ ชอบเพราะได้คุยกับเพื่อน ครูบอกว่านักเรียนกลุ่มนี้ไม่ง่วงในห้องเรียน ปัญหาเดียวคือฝน วันแบบนั้นทุกคนต้องใช้ร่มและใช้เวลามากขึ้น`,
          choices: ['How to Drive a School Bus', 'Schools of the World', 'Why Parents Need Cars', 'The Walking Bus'],
          correct: 'The Walking Bus',
          why: 'เพราะทั้งเรื่องพูดถึงการเดินไปโรงเรียนแบบนี้ ส่วน Schools of the World กว้างไป และเรื่องไม่ได้สอนขับรถ'
        },
        {
          id: '34-t37',
          rule: 'detail-key',
          text: 'How many bowls did the man eat every Monday?',
          passage: `Every Monday a man came to Ann's small restaurant and ordered two bowls of noodles. He always sat at the same table, but he ate only one bowl. Ann never asked him why. One rainy Monday, the man did not have enough money. "Only one bowl today, please," he said. Ann brought two bowls. "The second one is free," she said. The man looked at the empty chair in front of him for a long time. "My wife and I came here every Monday for twenty years," he said. "She loved your noodles. Thank you."`,
          thai: `ถามว่า: ทุกวันจันทร์ผู้ชายกินกี่ชาม
ทุกวันจันทร์มีผู้ชายคนหนึ่งมาร้านอาหารเล็ก ๆ ของ Ann และสั่งก๋วยเตี๋ยว 2 ชาม เขานั่งโต๊ะเดิมเสมอ แต่กินแค่ชามเดียว Ann ไม่เคยถามว่าทำไม วันจันทร์ที่ฝนตกวันหนึ่ง เขามีเงินไม่พอ เขาพูดว่า "วันนี้ขอแค่ชามเดียวครับ" Ann นำมาให้ 2 ชาม เธอพูดว่า "ชามที่สองฟรีค่ะ" เขามองเก้าอี้ว่างข้างหน้าอยู่นาน แล้วพูดว่า "ผมกับภรรยามาที่นี่ทุกวันจันทร์นาน 20 ปี เธอชอบก๋วยเตี๋ยวของคุณมาก ขอบคุณครับ"`,
          choices: ['One', 'Two', 'Three', 'Four'],
          correct: 'One',
          why: 'เพราะเรื่องบอกว่าเขาสั่ง 2 ชาม แต่ ate only one ส่วน two คือจำนวนที่สั่ง'
        },
        {
          id: '34-t38',
          rule: 'infer-clue',
          text: 'Why did the man order two bowls?',
          passage: `Every Monday a man came to Ann's small restaurant and ordered two bowls of noodles. He always sat at the same table, but he ate only one bowl. Ann never asked him why. One rainy Monday, the man did not have enough money. "Only one bowl today, please," he said. Ann brought two bowls. "The second one is free," she said. The man looked at the empty chair in front of him for a long time. "My wife and I came here every Monday for twenty years," he said. "She loved your noodles. Thank you."`,
          thai: `ถามว่า: ทำไมผู้ชายสั่ง 2 ชาม
ทุกวันจันทร์มีผู้ชายคนหนึ่งมาร้านอาหารเล็ก ๆ ของ Ann และสั่งก๋วยเตี๋ยว 2 ชาม เขานั่งโต๊ะเดิมเสมอ แต่กินแค่ชามเดียว Ann ไม่เคยถามว่าทำไม วันจันทร์ที่ฝนตกวันหนึ่ง เขามีเงินไม่พอ เขาพูดว่า "วันนี้ขอแค่ชามเดียวครับ" Ann นำมาให้ 2 ชาม เธอพูดว่า "ชามที่สองฟรีค่ะ" เขามองเก้าอี้ว่างข้างหน้าอยู่นาน แล้วพูดว่า "ผมกับภรรยามาที่นี่ทุกวันจันทร์นาน 20 ปี เธอชอบก๋วยเตี๋ยวของคุณมาก ขอบคุณครับ"`,
          choices: ['He was very hungry.', 'The second bowl was always free.', 'He was thinking of his wife.', 'Ann asked him to buy more.'],
          correct: 'He was thinking of his wife.',
          why: 'เพราะเขามากับภรรยาทุกวันจันทร์นาน 20 ปี และมองเก้าอี้ว่างข้างหน้า ส่วนชามฟรีมีแค่วันที่ฝนตกวันเดียว'
        },
        {
          id: '34-t39',
          rule: 'infer-feeling',
          text: 'How did the man probably feel when he looked at the empty chair?',
          passage: `Every Monday a man came to Ann's small restaurant and ordered two bowls of noodles. He always sat at the same table, but he ate only one bowl. Ann never asked him why. One rainy Monday, the man did not have enough money. "Only one bowl today, please," he said. Ann brought two bowls. "The second one is free," she said. The man looked at the empty chair in front of him for a long time. "My wife and I came here every Monday for twenty years," he said. "She loved your noodles. Thank you."`,
          thai: `ถามว่า: ตอนมองเก้าอี้ว่าง ผู้ชายน่าจะรู้สึกอย่างไร
ทุกวันจันทร์มีผู้ชายคนหนึ่งมาร้านอาหารเล็ก ๆ ของ Ann และสั่งก๋วยเตี๋ยว 2 ชาม เขานั่งโต๊ะเดิมเสมอ แต่กินแค่ชามเดียว Ann ไม่เคยถามว่าทำไม วันจันทร์ที่ฝนตกวันหนึ่ง เขามีเงินไม่พอ เขาพูดว่า "วันนี้ขอแค่ชามเดียวครับ" Ann นำมาให้ 2 ชาม เธอพูดว่า "ชามที่สองฟรีค่ะ" เขามองเก้าอี้ว่างข้างหน้าอยู่นาน แล้วพูดว่า "ผมกับภรรยามาที่นี่ทุกวันจันทร์นาน 20 ปี เธอชอบก๋วยเตี๋ยวของคุณมาก ขอบคุณครับ"`,
          choices: ['Angry', 'Sad', 'Bored', 'Nervous'],
          correct: 'Sad',
          why: 'เพราะเขามองอยู่นานและพูดถึงภรรยาที่เคยมาด้วยกัน จึงน่าจะเศร้าเพราะคิดถึง ไม่มีคำใบ้ว่าโกรธหรือเบื่อ'
        },
        {
          id: '34-t40',
          rule: 'infer-limit',
          text: "What can we guess about the man's wife?",
          passage: `Every Monday a man came to Ann's small restaurant and ordered two bowls of noodles. He always sat at the same table, but he ate only one bowl. Ann never asked him why. One rainy Monday, the man did not have enough money. "Only one bowl today, please," he said. Ann brought two bowls. "The second one is free," she said. The man looked at the empty chair in front of him for a long time. "My wife and I came here every Monday for twenty years," he said. "She loved your noodles. Thank you."`,
          thai: `ถามว่า: เราสรุปอะไรเกี่ยวกับภรรยาของผู้ชายได้
ทุกวันจันทร์มีผู้ชายคนหนึ่งมาร้านอาหารเล็ก ๆ ของ Ann และสั่งก๋วยเตี๋ยว 2 ชาม เขานั่งโต๊ะเดิมเสมอ แต่กินแค่ชามเดียว Ann ไม่เคยถามว่าทำไม วันจันทร์ที่ฝนตกวันหนึ่ง เขามีเงินไม่พอ เขาพูดว่า "วันนี้ขอแค่ชามเดียวครับ" Ann นำมาให้ 2 ชาม เธอพูดว่า "ชามที่สองฟรีค่ะ" เขามองเก้าอี้ว่างข้างหน้าอยู่นาน แล้วพูดว่า "ผมกับภรรยามาที่นี่ทุกวันจันทร์นาน 20 ปี เธอชอบก๋วยเตี๋ยวของคุณมาก ขอบคุณครับ"`,
          choices: ['She works at the restaurant.', 'She never liked noodles.', "She is Ann's sister.", 'She does not come to the restaurant now.'],
          correct: 'She does not come to the restaurant now.',
          why: 'เพราะเก้าอี้ว่าง และเขาพูดถึงเธอเป็นอดีตว่า She loved your noodles ส่วน never ผิด เพราะเธอชอบก๋วยเตี๋ยวร้านนี้'
        }
      ]
    }
  ]
};
