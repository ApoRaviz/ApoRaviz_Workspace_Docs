# ไอคอนและการเปิดหลังติดตั้ง

เปลี่ยนรูปบนกล่องแล้ว แต่ป้ายบนโต๊ะยังเป็นรูปเดิม เพราะตัวติดตั้งกับทางลัดอ่านรูปคนละเวลา ลองตามไฟล์ `MyApp.ico` จากโต๊ะคนสร้างไปถึง Desktop ของผู้รับ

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

## ลองทำเอง

คอมไพล์ใหม่แล้วดูรูป Setup ใน Explorer เมื่อนำไป [ทดสอบใน VM](./clean-install.md) ให้เลือกสร้าง Desktop แต่เว้น Launch ว่าง ควรเห็นทางลัดที่มีรูปตามกำหนดโดยที่ตัวติดตั้งไม่เปิดโปรแกรม ถ้ารูปผิดให้ตรวจ **Properties → Change Icon** ของทางลัดก่อนสรุปว่าเป็นรูปเก่าที่ Windows จำไว้

## เช็กตัวเอง

มีรูปบน Setup แล้ว แต่เครื่องผู้ใช้ไม่มี `{app}\MyApp.ico` ควรกลับไปดูที่ใด

::: details ดูคำตอบ
ตรวจบรรทัด `Source` ใน `[Files]` ที่ส่งไฟล์รูปไปยัง `{app}` การฝังรูปด้วย `SetupIconFile` อย่างเดียวไม่ได้วางไฟล์รูปแยกไว้ที่ปลายทาง
:::

อ้างอิงเพิ่มเติมจาก [SetupIconFile](https://jrsoftware.org/ishelp/topic_setup_setupiconfile.htm), [UninstallDisplayIcon](https://jrsoftware.org/ishelp/topic_setup_uninstalldisplayicon.htm) และ [Run](https://jrsoftware.org/ishelp/topic_runsection.htm)

## จำสั้น ๆ

รูปบน Setup ใช้ตอนสร้าง รูปของทางลัดต้องหาเจอหลังติดตั้ง
