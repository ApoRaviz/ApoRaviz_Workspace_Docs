---
title: ทำไมเปลี่ยนรูปบนตัวติดตั้งแล้วไอคอนทางลัดยังเหมือนเดิม
description: ตามไฟล์ ICO จากเครื่องสร้างไปยัง Desktop แยกการเปิดหลัง Finish จากการเปิดเมื่อเข้าสู่ Windows
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Inno Setup](./index.md) <span> / </span> ไอคอนและการเปิดหลังติดตั้ง

</div>

# ทำไมเปลี่ยนรูปบนตัวติดตั้งแล้วไอคอนทางลัดยังเหมือนเดิม {#ไอคอนและการเปิดหลังติดตั้ง}

> **สรุปใน 1 นาที**<br>
> นิดเปลี่ยนภาพบนไฟล์ติดตั้งแล้ว แต่สมชายยังเห็นรูปเดิมที่ทางลัด เพราะ Windows อาจอ่านไอคอนจากไฟล์คนละตัว ให้ตรวจตำแหน่งที่แสดงรูปก่อนเปลี่ยนสคริปต์

## จากอาการไปยังไฟล์ที่ต้องตรวจ {#icon-source}

สมชายอยู่ใน Windows จำลองที่ลง MyApp แล้ว ให้เปิด **Properties** ของทางลัด ดู **Target** ว่าเปิดโปรแกรมใด แล้วดู **Change Icon** ว่ารับภาพจากไฟล์ใด ปิดด้วย Cancel โดยไม่ต้องแก้ค่า

ถ้าปลายทางชี้โปรแกรมเดิมคนละตำแหน่ง ตรวจ [ชุดที่ติดตั้งกับทางลัด](./clean-install.md#installed-state) ก่อน หากปลายทางถูกแต่ภาพเก่า ค่อยเทียบไฟล์ในตาราง

## เลือกรูปตามจุดที่แสดง

| ตำแหน่ง | คำสั่ง | รูปต้องอยู่ที่ไหน |
| --- | --- | --- |
| ไฟล์ Setup และตัวถอน | `SetupIconFile` | เครื่องสร้าง ขณะ Compile |
| รายการถอนโปรแกรมใน Windows | `UninstallDisplayIcon` | เครื่องผู้ใช้ หลังติดตั้ง |
| ทางลัด | `IconFilename` | เครื่องผู้ใช้ ทุกครั้งที่ Windows ต้องอ่านรูป |

หากยังไม่มีรูป ให้ข้ามขั้นตอนเปลี่ยนรูปทั้งสามข้อและไปส่วนเปิดหลังติดตั้งได้ [ทางลัดเดิม](./shortcuts.md) ใช้รูปจาก `MyApp.exe` ได้ ส่วน Setup มีรูปมาตรฐานให้

## ใช้ไฟล์ ICO เดียวกันสามจุด

เตรียม `installer\assets\MyApp.ico` เป็นไฟล์ไอคอน Windows จริงที่มีสิทธิ์ใช้ การเปลี่ยนนามสกุล PNG ไม่ได้แปลงรูป แนะนำให้มีภาพ 16, 32, 48, 64 และ 256 พิกเซลในไฟล์เดียว เลือกชื่อที่ไม่ซ้ำกับไฟล์ใน `publish`

**ก.** ใน `installer\MyApp.iss` เพิ่มสองบรรทัดใน `[Setup]` ก่อนหัวข้อถัดไป

```ini
SetupIconFile=assets\MyApp.ico
UninstallDisplayIcon={app}\MyApp.ico
```

บรรทัดแรกอ่านรูปข้างสคริปต์เพื่อฝังลงตัวติดตั้ง บรรทัดที่สองบอก Windows ให้หาไฟล์ในโฟลเดอร์ปลายทาง จึงต้องส่งไฟล์รูปไปด้วย

**ข.** เพิ่มบรรทัดนี้ใต้รายการ `Source` เดิมใน `[Files]` เก็บบรรทัดที่รวม `publish` ไว้

```ini
Source: "assets\MyApp.ico"; DestDir: "{app}"; Flags: ignoreversion
```

**ค.** แทนที่สามรายการใน `[Icons]` ของ [บททางลัด](./shortcuts.md) ด้วยรายการด้านล่าง คง `[Tasks]` เดิมไว้

```ini
Name: "{userprograms}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; IconFilename: "{app}\MyApp.ico"
Name: "{userdesktop}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; IconFilename: "{app}\MyApp.ico"; Tasks: desktopicon
Name: "{userstartup}\MyApp"; Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; IconFilename: "{app}\MyApp.ico"; Tasks: startup
```

ทั้งสามรายการยังเปิด `MyApp.exe` เหมือนเดิม เปลี่ยนแค่ที่อ่านรูป ไม่ได้แก้รูปที่ฝังอยู่ในตัวโปรแกรม

## เสนอให้เปิดโปรแกรมเมื่อกด Finish

เพิ่มส่วนนี้ท้ายไฟล์ได้โดยไม่ขึ้นกับการตั้งค่ารูป

```ini
[Run]
Filename: "{app}\MyApp.exe"; WorkingDir: "{app}"; Description: "Launch MyApp"; Flags: postinstall unchecked nowait skipifsilent
```

- `postinstall` ให้หน้าสุดท้ายแสดงตัวเลือกตาม `Description` ส่วน `unchecked` เว้นช่องไว้ก่อน เหมาะกับการตรวจไฟล์อย่างเดียว
- `nowait` ให้ตัวติดตั้งปิดได้โดยไม่ต้องรอโปรแกรมจบ
- `skipifsilent` ข้ามขั้นตอนนี้หากติดตั้งแบบซ่อนหน้าต่างโต้ตอบ (silent install)

## ตรวจรูปโดยยังไม่เปิดโปรแกรม {#ลองทําเอง}

คอมไพล์ใหม่แล้วดูรูป Setup ใน Explorer เมื่อนำไป [ทดสอบใน VM](./clean-install.md) ให้เลือกสร้าง Desktop แต่เว้น Launch ว่าง ควรเห็นทางลัดที่มีรูปตามกำหนดโดยที่ตัวติดตั้งไม่เปิดโปรแกรม ถ้ารูปผิดให้ตรวจ **Properties → Change Icon** ของทางลัดก่อนสรุปว่าเป็นรูปเก่าที่ Windows จำไว้

## คำถามจากหน้างาน {#เช็กตัวเอง}

**มีรูปบนตัวติดตั้ง แต่ไม่มี MyApp.ico ในเครื่องผู้ใช้** ตรวจบรรทัด `Source` ที่ส่งรูปไปยัง `{app}` การฝังรูปด้วย `SetupIconFile` อย่างเดียวไม่ได้วางไฟล์รูปแยกที่ปลายทาง

**เลือก Launch แล้ววันถัดไปโปรแกรมจะเปิดเองไหม** ตัวเลือกนี้มีผลตอนกด Finish เท่านั้น ดู [Startup](./shortcuts.md#shortcut-target) สำหรับการเปิดเมื่อบัญชีผู้ใช้เข้าสู่ Windows

## จำสั้น ๆ

รูปบน Setup ใช้ตอนสร้าง รูปของทางลัดต้องหาเจอหลังติดตั้ง

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจการฝังภาพ การอ้างตำแหน่งภาพและตัวเลือกหลังติดตั้ง เมื่อ 30 ธันวาคม 2026 สำหรับตัวอย่าง Inno Setup 6 ตั้งแต่ 6.3 ขึ้นไปในสาย 6 ผลบน Windows เป็นผลคาดหมาย ยังไม่ได้ติดตั้งจริงในเครื่องจำลอง

[SetupIconFile](https://jrsoftware.org/ishelp/topic_setup_setupiconfile.htm), [UninstallDisplayIcon](https://jrsoftware.org/ishelp/topic_setup_uninstalldisplayicon.htm) และ [Run](https://jrsoftware.org/ishelp/topic_runsection.htm) · [การเลือกไอคอนของทางลัด](https://jrsoftware.org/ishelp/topic_iconssection.htm)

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
