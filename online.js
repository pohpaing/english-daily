// ต่อกับ Supabase ซึ่งเก็บบัญชีและประวัติออนไลน์
// กุญแจ publishable เปิดเผยได้ เพราะกฎใน database/setup.sql ป้องกันข้อมูลไว้
// ห้ามใส่กุญแจที่ขึ้นต้นด้วย sb_secret_ ในโฟลเดอร์นี้

const onlineUrl = 'https://jufbujiuyxrdrvgifykr.supabase.co';
const onlineKey = 'sb_publishable_E5ZMB7logVIUxRetIn7yjA_2ix0jhQs';

let online = null;
let connecting = null;

// โหลดเครื่องมือของ Supabase เมื่อต้องใช้เท่านั้น คนที่ไม่ล็อกอินไม่ต้องโหลด
// integrity ให้เบราว์เซอร์ตรวจว่าไฟล์ไม่ถูกแก้ ถ้าเปลี่ยนรุ่นต้องเปลี่ยนค่านี้ด้วย
function connect() {
  if (!connecting) {
    connecting = new Promise((done, failed) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js';
      script.integrity = 'sha384-8iyj9fdzaHyaEbnrpV+/XO7DfQDpyCLUCXjvf8ZUSCdo2V6Tl2aFEkgp+PKsaN+p';
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        online = window.supabase.createClient(onlineUrl, onlineKey);
        done(online);
      };
      script.onerror = () => {
        connecting = null; // ให้ลองใหม่ได้
        failed(new Error('โหลดเครื่องมือของ Supabase ไม่ได้'));
      };
      document.body.append(script);
    });
  }
  return connecting;
}
