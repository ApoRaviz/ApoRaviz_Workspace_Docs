# อัปเกรดโปรแกรม

ลองวางกล่องรุ่นใหม่ลงบนชั้นเดิม คนใช้ควรหาโปรแกรมได้ที่เดิม ของในกล่องเปลี่ยนเป็นรุ่นใหม่ และสมุดจดส่วนตัวของคนใช้ยังอยู่ครบ

การติดตั้งรุ่นใหม่ทับรุ่นเดิมเรียกว่า **upgrade** ต้องตรวจสามเรื่องแยกกันคือ Windows มีรายการโปรแกรมกี่รายการ ไฟล์ไหนถูกแทนที่ และข้อมูลอะไรต้องอยู่ต่อ

## จับคู่กับชุดเดิม

เปิด `installer\MyApp.iss` เทียบกับ [ค่าของรุ่นแรก](./setup.md) ตรวจว่าบรรทัดเหล่านี้สอดคล้องกัน ใช้รหัสเดิมของโปรแกรมจริงเสมอ ค่า `Example.MyApp` ใช้เฉพาะแบบฝึกหัด

```ini
AppId=Example.MyApp
PrivilegesRequired=lowest
ArchitecturesInstallIn64BitMode=x64compatible
UsePreviousAppDir=yes
UsePreviousTasks=yes
CloseApplications=yes
RestartApplications=no
```

- ใน `[Setup]` ตรวจสามบรรทัดแรกโดยไม่ใส่ซ้ำ ให้คงรหัส โหมดสิทธิ์ และโหมด 64 บิต ใช้บัญชี Windows เดิมทั้งสองครั้งสำหรับการติดตั้งแบบรายผู้ใช้
- `UsePreviousAppDir` เสนอตำแหน่งครั้งก่อน ส่วน `UsePreviousTasks` นำตัวเลือกเดิมมาเป็นค่าเริ่มต้นเมื่อพบข้อมูลที่ใช้ได้ ตรวจหรือเพิ่มบรรทัดที่ยังไม่มี
- `CloseApplications` ใช้ Windows Restart Manager ช่วยตรวจโปรแกรมที่กำลังใช้ไฟล์ ส่วน `RestartApplications=no` ไม่ขอให้กลไกนี้เปิดโปรแกรมเหล่านั้นกลับหลังติดตั้ง ตัวเลือก [Launch ในหน้าสุดท้าย](./icons-and-launch.md) แยกจากส่วนนี้

## เตรียมไฟล์รุ่นถัดไป

1. บนเครื่องสร้าง เก็บ `Setup-1.0.0.exe` เดิมไว้ เปลี่ยน `publish` เป็นชุดสะอาดของรุ่น 1.0.1 ให้ `help\readme.txt` มีข้อความ `Manual 1.0.1`
2. หากฝึกด้วยโปรแกรมเดิมและเปลี่ยนเฉพาะคู่มือ ให้บันทึกผลว่าได้ทดสอบการแทนที่ไฟล์ข้อความเท่านั้น การเปลี่ยนชื่อ Installer อย่างเดียวไม่พิสูจน์ว่าโปรแกรมเปลี่ยนรุ่น
3. ใช้ [สคริปต์สร้างรุ่น](./powershell.md) โดย `-Version` ส่งเลขรุ่นให้ ISCC และ `-IsccPath` รับตำแหน่ง Compiler ที่ผู้ใช้พิมพ์เอง

```powershell
$iscc = Read-Host 'Full path to ISCC.exe'
.\installer\build.ps1 -Version 1.0.1 -IsccPath $iscc
```

## ลองทำเองใน VM

เริ่มจาก [จุด Installed-1.0.0](./clean-install.md) ที่มีรุ่นแรกอยู่แล้ว ในบัญชีเดิม ให้สร้างไฟล์จำลองส่วนตัวหนึ่งไฟล์นอกโฟลเดอร์ติดตั้ง ใช้ `-ItemType File` เพื่อสร้างไฟล์และ `-Value` เพื่อเขียนข้อความ หากมีชื่อนี้แล้วให้เลือกชื่อใหม่ ห้ามเขียนทับข้อมูลเดิม

```powershell
$note = Join-Path $env:LOCALAPPDATA 'MyApp-Lab-Note.txt'
New-Item $note -ItemType File -Value 'keep me'
```

นำ Installer ใหม่เข้า VM แล้วเปิด PowerShell จากที่วางไฟล์ ปิดโปรแกรมเดิมก่อน ใช้ `/LOG` เก็บรายละเอียดการติดตั้งเพื่อเทียบภายหลัง

```powershell
.\Setup-1.0.1.exe /LOG
```

ตรวจว่า Wizard เสนอที่เดิมและจำตัวเลือกเดิมได้ คงตำแหน่งนั้นแล้วติดตั้งจนเสร็จ หากใช้ตำแหน่งเริ่มต้น คำสั่งต่อไปนี้ควรได้ `Manual 1.0.1` และ `keep me` ตามลำดับ

```powershell
Get-Content "$env:LOCALAPPDATA\Programs\MyApp\help\readme.txt"
Get-Content "$env:LOCALAPPDATA\MyApp-Lab-Note.txt"
```

ตรวจ Installed apps ว่ามี MyApp เพียงรายการเดียว รุ่น 1.0.1 และทางลัดชี้ไปตำแหน่งเดิม เก็บสถานะนี้ไว้ [ทดสอบถอน](./uninstall.md) ไฟล์จำลองยืนยันได้เฉพาะตำแหน่งนี้ โปรแกรมจริงต้องทดสอบพื้นที่ข้อมูลจริงด้วยข้อมูลสังเคราะห์แยกต่างหาก

## จุดที่มักงง

- รุ่นใหม่ไม่มีไฟล์เก่าบางตัวใน `[Files]` หรือเลิกเลือก Desktop ไม่ได้สั่งให้ลบสิ่งที่เหลือจากครั้งก่อนโดยอัตโนมัติ ทำรายการไฟล์ที่เลิกใช้และยืนยันเจ้าของก่อนวางแผนลบเจาะจง
- ถ้าไฟล์ถูกล็อก ให้บันทึกงาน ปิดโปรแกรมที่ใช้อยู่ แล้วดู [Log](./troubleshooting.md) อย่าบังคับปิดโดยเสี่ยงเสียงาน
- `AppVersion` แสดงเลขรุ่น การป้องกันการย้อนติดตั้งรุ่นเก่า (downgrade) ต้องกำหนดและทดสอบเงื่อนไขเพิ่มเติม

## เช็กตัวเอง

เห็นรุ่น 1.0.1 ใน Settings แต่คู่มือยังเป็น 1.0.0 จะตรวจอะไรก่อน

::: details ดูคำตอบ
ตรวจคู่มือใน `publish` ต้นทาง ตำแหน่งที่เลือกจริง และ Log ว่าไฟล์ถูกข้ามหรือไม่ ข้อมูลทะเบียนกับเนื้อไฟล์เป็นหลักฐานคนละอย่าง
:::

อ้างอิงเพิ่มเติมจาก [Same Application](https://jrsoftware.org/ishelp/topic_sameappnotes.htm), [UsePreviousTasks](https://jrsoftware.org/ishelp/topic_setup_useprevioustasks.htm) และ [CloseApplications](https://jrsoftware.org/ishelp/topic_setup_closeapplications.htm)

## จำสั้น ๆ

รุ่นใหม่ต้องแทนที่ไฟล์ที่ตั้งใจ เก็บสิ่งที่ผู้ใช้สร้าง และเหลือรายการโปรแกรมเดียว
