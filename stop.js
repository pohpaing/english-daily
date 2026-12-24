// หน้าปิดการเตือน เปิดจากลิงก์ท้ายอีเมล รหัสอยู่หลัง # ในลิงก์
// ต้องกดปุ่มก่อน เพราะบางโปรแกรมอีเมลเปิดลิงก์ตรวจเองโดยที่เราไม่ได้กด

const stopCode = location.hash.slice(1);

if (!/^[0-9a-f-]{36}$/i.test(stopCode)) {
  find('info').textContent = 'ลิงก์นี้ไม่ครบ ลองกดลิงก์ในอีเมลอีกครั้ง หรือเข้าสู่ระบบแล้วปิดในหน้าบัญชี';
  find('stop').hidden = true;
}

find('stop').onclick = async () => {
  find('stop').disabled = true;
  find('message').textContent = 'กำลังปิด รอสักครู่';
  try {
    await connect();
    const result = await online.rpc('stop_reminder', { code: stopCode });
    if (result.error) {
      throw result.error;
    }
    find('info').textContent = '✓ ปิดการเตือนแล้ว เปิดใหม่ได้ในหน้าบัญชี';
    find('stop').hidden = true;
    find('message').textContent = '';
  } catch (error) {
    console.warn('ปิดการเตือนไม่ได้', error);
    find('stop').disabled = false;
    find('message').textContent = '✗ ยังปิดไม่ได้ ตรวจอินเทอร์เน็ตแล้วกดอีกครั้ง';
  }
};
