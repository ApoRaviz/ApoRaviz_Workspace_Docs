# ตั้งค่า [Setup] และสิทธิ์

หน้าซองเขียนว่า 1.0.1 แต่พอติดตั้งแล้ว Windows ยังแสดง 1.0.0 เหตุเกิดจากเราแก้ชื่อไฟล์เพียงที่เดียว ลองให้ทั้งสองตำแหน่งอ่านเลขรุ่นเดียวกัน

## เลือกก่อนว่าใครจะใช้โปรแกรม

เริ่มจาก `installer\MyApp.iss` ของ [ตัวติดตั้งแรก](./first-installer.md) ข้อกำหนดหนึ่งบรรทัดใน `[Setup]` เรียกว่า **directive** เช่น `PrivilegesRequired` กำหนดสิทธิ์ที่ Installer จะขอ ค่านี้ต้องเข้าคู่กับตำแหน่งที่จะเขียนไฟล์

| วิธีติดตั้ง | `PrivilegesRequired` | `DefaultDirName` | ใครเห็นทางลัด |
| --- | --- | --- | --- |
| เฉพาะบัญชีที่ติดตั้ง (per-user) | `lowest` | `{localappdata}\Programs\MyApp` | ใช้ `{userdesktop}` เฉพาะบัญชีนั้น |
| ทั้งเครื่อง (all-users) | `admin` | `{autopf}\MyApp` | ใช้ `{commondesktop}` เมื่ออยากให้ทุกบัญชีเห็น |

ชุดฝึกใช้แถวแรกตลอด การเลือกแถวหลังทำให้ Windows อาจขอยืนยันสิทธิ์ผู้ดูแล และในโหมด 64 บิต `{autopf}` จะชี้ไปยัง Program Files ที่เหมาะสม ถ้าจะย้ายโปรแกรมเดิมไปอีกโหมด ต้องวางแผน [อัปเกรด](./upgrade.md) แยกต่างหาก

## ให้เลขรุ่นมีที่มาเดียว

ที่ต้นไฟล์ **เหนือ** `[Setup]` เพิ่มสามบรรทัดต่อไปนี้ เพื่อให้ตัวประมวลผลก่อนคอมไพล์ (Preprocessor) รู้จักชื่อ `MyAppVersion` ก่อนนำไปใช้

```ini
#ifndef MyAppVersion
  #define MyAppVersion "1.0.0"
#endif
```

- `#ifndef` ตรวจว่ายังไม่มีใครกำหนดค่านี้ เช่น ยังไม่ได้ส่งจาก [คำสั่ง ISCC](./powershell.md)
- `#define` ให้ใช้ข้อความ `1.0.0` เป็นค่าเริ่มต้นหากเงื่อนไขเป็นจริง
- `#endif` สิ้นสุดเงื่อนไข ทำให้ส่วนที่เหลือทำงานเสมอ

แทนที่บรรทัด `AppVersion` และ `OutputBaseFilename` เดิมใน `[Setup]` ด้วยค่าต่อไปนี้ เก็บบรรทัดอื่นไว้ รวมถึง `OutputDir`

```ini
AppVersion={#MyAppVersion}
OutputBaseFilename=Setup-{#MyAppVersion}
```

`{#MyAppVersion}` ถูกแทนที่บนเครื่องสร้างทั้งสองจุด ส่วน `{localappdata}` เป็นค่าที่ Windows ของผู้รับกำหนดตอนติดตั้ง

## ให้ผู้ใช้เลือกตำแหน่งได้อีกครั้ง

เพิ่มบรรทัดต่อไปนี้ใน `[Setup]` ก่อน `[Files]`

```ini
DisableDirPage=no
UsePreviousAppDir=yes
WizardStyle=modern
```

- `DisableDirPage=no` ให้แสดงหน้าเลือกตำแหน่ง แม้ติดตั้งทับ
- `UsePreviousAppDir=yes` เสนอที่เดิมเมื่อพบข้อมูลโปรแกรมชุดเดียวกัน ผู้ใช้ยังแก้ได้
- `WizardStyle=modern` เลือกรูปแบบหน้าต่างนำทางทีละขั้น เรียกว่า Wizard

## ลองทำเอง

เปลี่ยนค่าเริ่มต้นที่ `#define` เป็น `1.0.1` ในสำเนาฝึก แล้วเลือก **Build → Compile** ควรได้ `Setup-1.0.1.exe` เปลี่ยนกลับเป็น `1.0.0` ก่อนทำบทถัดไป การทดลองนี้ไม่ได้เปลี่ยนรุ่นของ `publish\MyApp.exe` จึงยังใช้พิสูจน์การอัปเกรดจริงไม่ได้

## เช็กตัวเอง

ระหว่าง `AppId`, `AppName` และ `AppVersion` ตัวใดควรคงเดิมเมื่อออกรุ่นแก้บั๊ก

::: details ดูคำตอบ
คง `AppId` และโหมดติดตั้งเดิมไว้ เปลี่ยน `AppVersion` ให้ตรงกับไฟล์รุ่นใหม่ ส่วน `AppName` เป็นชื่อที่ใช้แสดง
:::

อ้างอิงเพิ่มเติมจาก [PrivilegesRequired](https://jrsoftware.org/ishelp/topic_setup_privilegesrequired.htm) และ [โหมด 64 บิต](https://jrsoftware.org/ishelp/topic_setup_architecturesinstallin64bitmode.htm)

## จำสั้น ๆ

รหัสบอกว่าโปรแกรมไหน เลขรุ่นบอกว่าครั้งใด สิทธิ์บอกว่าเขียนไฟล์ที่ใดได้
