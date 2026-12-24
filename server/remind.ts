// โปรแกรมส่งอีเมลเตือน ทำงานบน Supabase (Edge Functions ชื่อ remind) ไม่ได้ทำงานบนหน้าเว็บ
// ความลับ 3 อย่างเก็บใน Supabase > Edge Functions > Secrets ห้ามพิมพ์ลงไฟล์นี้
//   GMAIL_USER      อีเมลของเว็บที่ใช้ส่ง
//   GMAIL_PASSWORD  รหัสผ่านสำหรับแอปของอีเมลนั้น
//   REMIND_KEY      รหัสที่ต้องแนบมาจึงจะสั่งส่งได้

import nodemailer from 'npm:nodemailer@9.1.1';

const site = 'https://pohpaing.github.io/english-daily/';

// ข้อความในอีเมล แก้ได้ตามใจ
const subject = 'วันนี้ยังไม่ได้เรียน ทำ 1 ข้อก็นับแล้ว';
const buttonText = 'ทำ Daily Quiz 1 ข้อ';

type Person = { user_id: string; email: string; stop_code: string; streak: number; waiting: number };

function secret(name: string) {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error('ยังไม่ได้ตั้งค่า ' + name);
  }
  return value.trim();
}

// กุญแจของฐานข้อมูล Supabase ใส่ให้เอง
function databaseKey() {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  return (keys && JSON.parse(keys).default) || secret('SUPABASE_SERVICE_ROLE_KEY');
}

// เรียกคำสั่งใน database/reminder-email.sql
async function database(name: string, values: object) {
  const key = databaseKey();
  const headers: Record<string, string> = { apikey: key, 'Content-Type': 'application/json' };
  if (!key.startsWith('sb_')) {
    headers.Authorization = 'Bearer ' + key; // กุญแจแบบเก่าต้องแนบแบบนี้ด้วย
  }
  const reply = await fetch(secret('SUPABASE_URL') + '/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: headers,
    body: JSON.stringify(values)
  });
  if (!reply.ok) {
    throw new Error('ฐานข้อมูลตอบ ' + reply.status + ' ' + (await reply.text()).slice(0, 200));
  }
  return await reply.json();
}

function makeEmail(person: Person) {
  const stopLink = site + 'stop.html#' + person.stop_code;
  const lines = [
    person.streak >= 2
      ? 'คุณเรียนต่อเนื่องมา ' + person.streak + ' วันแล้ว ทำวันนี้อีก 1 ข้อเพื่อนับต่อ'
      : 'วันนี้ทำแค่ 1 ข้อก็นับเป็นวันเรียนแล้ว'
  ];
  if (person.waiting > 0) {
    lines.push('มี ' + person.waiting + ' เรื่องที่เคยพลาดรอให้ทบทวน');
  }
  const why = 'คุณได้รับอีเมลนี้เพราะเปิดการเตือนไว้';

  return {
    to: person.email,
    subject: subject,
    list: { unsubscribe: stopLink },
    text: [...lines, '', buttonText + ': ' + site, '', why, 'ปิดการเตือน: ' + stopLink].join('\n'),
    html: '<div style="max-width:480px;margin:0 auto;padding:16px;font-family:sans-serif;font-size:18px;line-height:1.6;color:#17323F">'
      + lines.map(line => '<p style="margin:0 0 12px">' + line + '</p>').join('')
      + '<p style="margin:24px 0"><a href="' + site + '" style="display:inline-block;padding:14px 28px;border-radius:999px;font-weight:bold;text-decoration:none;color:#FFFFFF;background:#14435C">' + buttonText + '</a></p>'
      + '<p style="margin:0;font-size:15px">' + why + ' <a href="' + stopLink + '" style="color:#7A3B69">ปิดการเตือน</a></p>'
      + '</div>'
  };
}

async function sendAll(testEmail: string | null) {
  const user = secret('GMAIL_USER');
  const password = secret('GMAIL_PASSWORD').replace(/\s/g, ''); // Google แสดงแบบเว้นวรรค
  const people: Person[] = await database('reminders_due', { test_email: testEmail });

  const mail = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465, // Supabase ปิดพอร์ต 25 และ 587
    secure: true,
    connectionTimeout: 15000,
    auth: { user: user, pass: password }
  });

  let sent = 0;
  const errors: string[] = [];
  for (const person of people) {
    try {
      // จดก่อนส่ง ถ้าโปรแกรมทำงานซ้อนกัน จะไม่มีใครได้ 2 ฉบับ การทดสอบไม่ต้องจด
      if (!testEmail && !(await database('reminder_claim', { person: person.user_id }))) {
        continue;
      }
      await mail.sendMail({ from: { name: 'อังกฤษวันละนิด', address: user }, ...makeEmail(person) });
      sent = sent + 1;
    } catch (error) {
      console.error('ส่งไม่สำเร็จ', error);
      errors.push(String((error as Error).message).replaceAll(person.email, '(อีเมล)').slice(0, 200));
      if ((error as { code?: string }).code === 'EAUTH') {
        break; // รหัสผ่านผิด คนถัดไปก็ส่งไม่ได้
      }
    }
  }
  mail.close();
  return { found: people.length, sent: sent, errors: errors };
}

Deno.serve(async request => {
  try {
    if (request.method !== 'POST' || request.headers.get('x-remind-key') !== secret('REMIND_KEY')) {
      return Response.json({ error: 'ไม่ได้รับอนุญาต' }, { status: 401 });
    }
    // { "test": "อีเมล" } ส่งหาอีเมลนั้นคนเดียว ไม่ใส่คือส่งตามเงื่อนไขปกติ
    const body = await request.json().catch(() => ({}));
    if ('test' in body && !(typeof body.test === 'string' && body.test.includes('@'))) {
      return Response.json({ error: 'test ต้องเป็นอีเมล' }, { status: 400 });
    }
    return Response.json(await sendAll(body.test ?? null));
  } catch (error) {
    console.error(error);
    return Response.json({ error: String((error as Error).message) }, { status: 500 });
  }
});
