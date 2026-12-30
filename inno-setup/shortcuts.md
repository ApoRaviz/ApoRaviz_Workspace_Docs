---
title: ติดตั้งแล้วไม่มีไอคอนบน Desktop ยังเปิดโปรแกรมได้ไหม
description: ค้นทางลัดจาก Start Menu และเทียบตัวเลือก Desktop กับการเปิดตอนเข้าสู่ระบบ Windows
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Inno Setup](./index.md) <span> / </span> ทางลัดและการเปิดอัตโนมัติ

</div>

# ติดตั้งแล้วไม่มีไอคอนบน Desktop ยังเปิดโปรแกรมได้ไหม {#start-menu-desktop-และ-startup}

> **สรุปใน 1 นาที**<br>
> สมชายไม่ได้เลือกสร้างทางลัดบน Desktop ตอนติดตั้ง MyApp แต่ยังค้นจาก Start Menu ได้ เพราะทั้งสองตำแหน่งเปิดไฟล์โปรแกรมเดียวกัน ส่วนการเปิดตอนเข้า Windows เป็นตัวเลือกอีกข้อหนึ่ง

## ทางลัดแต่ละอันเปิดเมื่อไร {#shortcut-target}

ในรอบทดสอบแรก สมชายใช้ Windows จำลองที่ยังไม่เคยลง MyApp ทางลัดหรือ **Shortcut** เป็นไฟล์ `.lnk` ที่ชี้ไปหาโปรแกรมจริง ให้คลิกขวาที่ทางลัดและเปิด **Properties → Target** เพื่อดูปลายทางโดยยังไม่เปิดโปรแกรม

| อยากให้เกิดอะไร | วางทางลัดไว้ที่ | คนหรือระบบที่เรียก |
| --- | --- | --- |
| ค้นจาก Start Menu | `{userprograms}` | ผู้ใช้เลือกจากเมนู |
| ดับเบิลคลิกบน Desktop | `{userdesktop}` | ผู้ใช้เปิดจากหน้าจอ |
| เริ่มเมื่อเข้าสู่ Windows | `{userstartup}` | Windows เมื่อบัญชีนี้ลงชื่อเข้าใช้และอนุญาตให้เริ่ม |

ตัวอย่างนี้ใช้ [โหมดเฉพาะผู้ใช้](./setup.md) และมี `{app}\MyApp.exe` จาก [รายการไฟล์](./files.md) แล้ว

## สร้างตัวเลือกก่อน

เพิ่มส่วนนี้ท้าย `installer\MyApp.iss` หนึ่งบรรทัดต่อหนึ่งตัวเลือก งานที่ผู้ใช้เลือกเปิดหรือปิดได้เรียกว่า **Task**

```ini
[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"
Name: "startup"; Description: "Start MyApp when I sign in"; Flags: unchecked
```

- `Name` เป็นชื่อภายในที่สคริปต์ใช้อ้างอิง ส่วน `Description` เป็นข้อความที่คนติดตั้งอ่าน
- ครั้งแรก Desktop จะถูกเลือกไว้ ส่วน `unchecked` ให้เว้นช่อง Startup ว่างเพื่อให้ผู้ใช้ตัดสินใจเอง
- แค่มีช่องให้เลือกยังไม่เกิดทางลัด ต้องนำชื่อไปผูกกับงานจริง

## เชื่อมตัวเลือกเข้ากับทางลัด

เพิ่ม `[Icons]` ต่อจาก `[Tasks]` โดยเก็บแต่ละรายการไว้บรรทัดเดียว

```ini
[Icons]
Name: "{userprograms}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"
Name: "{userdesktop}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; Tasks: desktopicon
Name: "{userstartup}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; Tasks: startup
```

1. `Name` ในส่วนนี้คือที่วางและชื่อทางลัด ไม่ต้องใส่ `.lnk` บรรทัดแรกไม่มี `Tasks` จึงสร้าง Start Menu เสมอ
2. `Filename` คือไฟล์ปลายทาง ส่วน `WorkingDir` คือโฟลเดอร์ที่โปรแกรมเริ่มทำงาน ทั้งสามรายการใช้โปรแกรมเดียวกัน
3. `Tasks: desktopicon` เชื่อมบรรทัดที่สองกับชื่อใน `[Tasks]` ส่วน `Tasks: startup` ให้บรรทัดสุดท้ายทำงานเมื่อเลือก Startup เท่านั้น

## เทียบผลเมื่อเลือกเฉพาะ Startup {#ลองทําเอง}

คอมไพล์อีกครั้ง ใน [เครื่องจำลอง](./clean-install.md) เลือกเฉพาะ Startup บนการติดตั้งใหม่ ควรพบ Start Menu กับทางลัดใน Startup และไม่พบทางลัดบน Desktop กด **Win + R** แล้วพิมพ์ `shell:startup` เพื่อดูโฟลเดอร์ของบัญชีปัจจุบัน

การเริ่มเมื่อเข้าสู่ระบบต่างจาก [เปิดทันทีที่ติดตั้งเสร็จ](./icons-and-launch.md) และยังไม่เกิดก่อนผู้ใช้ลงชื่อเข้าใช้ หากกำลังทดสอบซ้ำหลังอัปเกรด ให้ดู [การจดจำตัวเลือกเดิม](./upgrade.md) ด้วย

## คำถามจากหน้างาน {#เช็กตัวเอง}

**เอา Desktop ออกแล้วทำไม Start Menu หายด้วย** ตรวจว่าบรรทัด `{userprograms}` เผลอใส่ `Tasks: desktopicon` ด้วยหรือเปล่า ตัวอย่างผูกเงื่อนไขนี้เฉพาะบรรทัด `{userdesktop}`

**เมย์เข้าบัญชี Windows ของเธอบนเครื่องเดียวกัน ทำไมไม่พบทางลัดของสมชาย** ชุดนี้สร้างไว้เฉพาะบัญชีที่ติดตั้ง ถ้าต้องการใช้งานทั้งเครื่องให้ตรวจ [ขอบเขตสิทธิ์และตำแหน่ง](./setup.md) กับทีมก่อนเปลี่ยนค่าหรือคัดลอกไฟล์

## จำสั้น ๆ

`[Tasks]` ถามผู้ใช้ ส่วน `[Icons]` ระบุว่าจะสร้างทางลัดใดตามคำตอบ

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจการเลือกงาน การสร้างทางลัด และ Startup ของบัญชี Windows เมื่อ 30 ธันวาคม 2026 สำหรับตัวอย่าง Inno Setup 6 ตั้งแต่ 6.3 ขึ้นไปในสาย 6 ผลบน Windows เป็นผลคาดหมาย ยังไม่ได้ติดตั้งจริงในเครื่องจำลอง

[Tasks](https://jrsoftware.org/ishelp/topic_taskssection.htm), [Icons](https://jrsoftware.org/ishelp/topic_iconssection.htm) และ [Startup ใน Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Inno Setup 6 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
