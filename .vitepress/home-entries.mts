export const collections = [
  {
    title: 'เรียนรู้จากงานจริง', icon: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    articles: [
      { path: '/git/concepts/branch', title: 'ลองแก้ปุ่มด้วย Git Branch', detail: 'ตามการแก้ชื่อปุ่มตั้งแต่แยกงาน จนถึงตอนรวมกลับ' },
      { path: '/backend/concepts/web-service-and-web-api', title: 'เว็บขอข้อมูลผ่าน API ได้อย่างไร', detail: 'แยกหน้าที่ของเว็บไซต์ บริการ และช่องทางรับส่งข้อมูล' },
      { path: '/postgresql/concepts/database-transaction', title: 'โอนเงินให้ครบทั้งสองบัญชี', detail: 'ดูว่า Transaction ช่วยได้อย่างไรเมื่องานหยุดกลางทาง' },
    ],
  },
  {
    title: 'แก้ปัญหาที่เจอ', icon: 'M14 7l3 3 5-5a7 7 0 0 1-9 9l-7 7a2.8 2.8 0 0 1-4-4l7-7a7 7 0 0 1 9-9z',
    articles: [
      { path: '/git/concepts/merge-conflict', title: 'แก้ไฟล์เดียวกันแล้ว Git รวมงานไม่ได้', detail: 'อ่านเครื่องหมายที่บอกว่าข้อความส่วนไหนขัดกัน' },
      { path: '/backend/concepts/cors', title: 'เรียก API ได้ แต่เปิดผ่านเว็บแล้วติด CORS', detail: 'ดูว่าเบราว์เซอร์ตรวจอะไรเมื่อเว็บกับ API อยู่คนละที่' },
      { path: '/postgresql/concepts/unique-constraint', title: 'ทำไมบันทึกอีเมลเดิมซ้ำไม่ได้', detail: 'ดูข้อกำหนดของฐานข้อมูลและกรณีตัวพิมพ์เล็กใหญ่' },
    ],
  },
  {
    title: 'เหตุผลในการออกแบบ', icon: 'M9 18h6m-5 4h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7z',
    articles: [
      { path: '/git/concepts/staging-area', title: 'ทำไม Git ต้องให้เลือกไฟล์ก่อนบันทึก', detail: 'แยกการแก้หลายเรื่องให้เป็นประวัติที่อ่านได้ทีละเรื่อง' },
      { path: '/backend/concepts/api-contract', title: 'ทำไมเว็บกับ API ต้องตกลงรูปแบบข้อมูล', detail: 'ดูสิ่งที่ทั้งสองฝั่งต้องเข้าใจตรงกันก่อนรับส่งข้อมูล' },
      { path: '/postgresql/concepts/database-index', title: 'ทำไมฐานข้อมูลต้องมีดัชนี', detail: 'เข้าใจการค้นจากสารบัญและต้นทุนของการเพิ่มดัชนี' },
    ],
  },
];
export const labs = [
  { title: 'สองคนจองเล่มสุดท้าย', path: '/backend/concepts/race-condition#race-lab', detail: 'ดูว่าใครจองได้เมื่อสองคนเห็นว่าว่างพร้อมกัน', icon: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14' },
  { title: 'ปุ่มที่แก้อยู่สาขาไหน', path: '/git/concepts/branch#branch-lab', detail: 'แยกงานด้วย Git แล้วลองรวมกลับเข้าทีม', icon: 'M5 8a3 3 0 1 0 0-6 3 3 0 1 0 0 6v8m0 0a3 3 0 1 0 0 6 3 3 0 1 0 0-6c0-5 13 0 13-8m0 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6' },
  { title: 'ทำไมมีสองวอลุ่ม', path: '/docker/docker-desktop-ui#volume-lab', detail: 'เพิ่มหนังสือแล้วลองหยุดระบบทดสอบ', icon: 'M3 5a9 3 0 1 0 18 0 9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0' },
  { title: 'API ยังตอบ แต่เว็บใช้ไม่ได้', path: '/backend/concepts/health-check#health-lab', detail: 'หยุดฐานข้อมูลแล้วเทียบ Live กับ Ready', icon: 'M2 12h5l3-9 4 18 3-9h5' },
  { title: 'หนึ่งบัญชี สองเครื่อง', path: '/backend/concepts/session-cookie#session-lab', detail: 'สมชายเปลี่ยนรหัสที่ A แล้ว B จะเห็นอะไร', icon: 'M2 4h15v4M2 4v13h8M7 17v3m-3 0h6M13 10h9v12h-9zM17 19h1' },
  { title: 'บันทึกสำเร็จไปครึ่งเดียวได้ไหม', path: '/postgresql/concepts/database-transaction#transaction-lab', detail: 'เลือกจุดผิดพลาดแล้วดูว่าข้อมูลใดถูกย้อนกลับ', icon: 'M3 12a9 9 0 1 1 3 7M3 5v7h7m-2 0 3 4 6-7' },
];
