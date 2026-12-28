# Start Menu, Desktop และ Startup

ป้ายบอกทางสามป้ายพาไปหาประตูเดียวกันได้ บน Windows ทางลัด (Shortcut) คือไฟล์ `.lnk` ที่ชี้ไปยังโปรแกรมตัวจริง ส่วนตำแหน่งของป้ายกำหนดว่าใครจะเรียกใช้และเมื่อไร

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

## ลองทำเอง

คอมไพล์อีกครั้ง ใน [เครื่องจำลอง](./clean-install.md) เลือกเฉพาะ Startup บนการติดตั้งใหม่ ควรพบ Start Menu กับทางลัดใน Startup และไม่พบทางลัดบน Desktop กด **Win + R** แล้วพิมพ์ `shell:startup` เพื่อดูโฟลเดอร์ของบัญชีปัจจุบัน

การเริ่มเมื่อเข้าสู่ระบบต่างจาก [เปิดทันทีที่ติดตั้งเสร็จ](./icons-and-launch.md) และยังไม่เกิดก่อนผู้ใช้ลงชื่อเข้าใช้ หากกำลังทดสอบซ้ำหลังอัปเกรด ให้ดู [การจดจำตัวเลือกเดิม](./upgrade.md) ด้วย

## เช็กตัวเอง

อยากสร้าง Start Menu ทุกครั้ง แต่ให้เลือก Desktop ได้ บรรทัดใดต้องมี `Tasks: desktopicon`

::: details ดูคำตอบ
ใส่เฉพาะบรรทัดที่ `Name` ขึ้นต้นด้วย `{userdesktop}` ถ้าใส่ทั้งสองบรรทัด การเอาเครื่องหมายถูกออกจะข้ามทั้งสองทางลัด
:::

อ้างอิงเพิ่มเติมจาก [Tasks](https://jrsoftware.org/ishelp/topic_taskssection.htm), [Icons](https://jrsoftware.org/ishelp/topic_iconssection.htm) และ [Startup ใน Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows)

## จำสั้น ๆ

`[Tasks]` ถามผู้ใช้ ส่วน `[Icons]` ระบุว่าจะสร้างทางลัดใดตามคำตอบ
