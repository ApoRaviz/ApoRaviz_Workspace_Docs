# สร้าง Setup.exe ตัวแรก

ถ้าเขียนใบสั่งให้คนช่วยจัดของ เราต้องบอกทั้งชื่อชุดและจะหยิบอะไรใส่กล่อง ไฟล์ `.iss` คือใบสั่งนั้น ส่วน `Setup.exe` คือของที่ส่งออกไป

**เป้าหมาย** จาก [โฟลเดอร์ที่เตรียมไว้](./preparation.md) สร้าง `releases\Setup-1.0.0.exe` โดยยังไม่ต้องมีไอคอน ใบรับรอง หรือทางลัด

## เขียนสคริปต์แรก

1. ใน Inno Setup Compiler เลือก **File → New** แล้วเลือกสร้างสคริปต์เปล่า หรือสร้างไฟล์ข้อความด้วยโปรแกรมแก้ไขโค้ด
2. บันทึกเป็น `installer\MyApp.iss` เปิดแสดงนามสกุลไฟล์ใน Windows เพื่อตรวจว่าไม่ได้ลงท้ายด้วย `.iss.txt`
3. วางตัวอย่างนี้ทั้งชุดแล้วบันทึก สองหัวข้อในวงเล็บเหลี่ยมเรียกว่า **Section** หรือส่วนของคำสั่งที่ทำงานเกี่ยวข้องกัน

```ini
[Setup]
AppId=Example.MyApp
AppName=MyApp
AppVersion=1.0.0
DefaultDirName={localappdata}\Programs\MyApp
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\releases
OutputBaseFilename=Setup-1.0.0

[Files]
Source: "..\publish\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
```

## อ่านคำสั่งตามเวลาที่ใช้

| บรรทัด | หน้าที่ |
| --- | --- |
| `[Setup]` | เริ่มส่วนตั้งค่าหลัก หนึ่งบรรทัดกำหนดหนึ่งค่า |
| `AppId` | รหัสที่ใช้จำโปรแกรมเดิม เลือกค่าเฉพาะของตนก่อนแจกจริง แล้วคงไว้เมื่อ [อัปเกรด](./upgrade.md) |
| `AppName` และ `AppVersion` | ชื่อและรุ่นที่ผู้ใช้เห็นในข้อมูลการติดตั้ง |
| `DefaultDirName` | เสนอตำแหน่งในพื้นที่ส่วนตัวของบัญชี Windows |
| `PrivilegesRequired=lowest` | ใช้โหมดติดตั้งเฉพาะผู้ใช้โดยไม่ร้องขอยกระดับสิทธิ์ |
| `ArchitecturesAllowed` | รับเฉพาะ Windows ที่รันโปรแกรม x64 ได้ |
| `ArchitecturesInstallIn64BitMode` | ใช้โหมดติดตั้ง 64 บิตกับระบบที่เข้าเงื่อนไข |
| `OutputDir` | จากโฟลเดอร์สคริปต์ `..` ย้อนขึ้นหนึ่งระดับไปหา `releases` |
| `OutputBaseFilename` | ชื่อไฟล์ผลลัพธ์ก่อน Compiler เติม `.exe` |
| `[Files]` | เริ่มรายการไฟล์ คั่นค่าของรายการเดียวกันด้วย `;` |
| `Source` → `DestDir` | อ่านไฟล์จาก `publish` บนเครื่องสร้าง แล้วแตกลง `{app}` ซึ่งหมายถึงโฟลเดอร์ที่เลือกตอนติดตั้ง |
| `Flags` | ให้แทนที่ไฟล์ส่วนตัวของแอปโดยไม่เทียบรุ่นไฟล์ รวมไฟล์ย่อยและโฟลเดอร์ว่าง [ดูผลของแต่ละคำ](./files.md) |

## คอมไพล์แล้วตรวจผล

เลือก **Build → Compile** เพื่อแปลงสคริปต์กับไฟล์ต้นทางเป็นตัวติดตั้ง รอให้หน้าต่างผลการสร้างรายงานว่าสำเร็จ ใช้คำสั่งด้านล่างจาก `InstallerLab` โดย `-PathType Leaf` ระบุให้ตรวจเฉพาะไฟล์

```powershell
Test-Path .\releases\Setup-1.0.0.exe -PathType Leaf
Get-Item .\releases\Setup-1.0.0.exe
```

บรรทัดแรกต้องได้ `True` บรรทัดที่สองแสดงขนาดและเวลาแก้ไข ตรวจว่าไฟล์มีขนาดมากกว่าศูนย์และเวลาเป็นของรอบนี้ ไฟล์เก่าที่ค้างอยู่ทำให้ `True` หลอกเราได้หาก Compiler เพิ่งรายงานข้อผิดพลาด

**จุดหยุดสำหรับการฝึก** ตอนนี้มีชุดติดตั้งแล้ว การกด Run หรือดับเบิลคลิกจะเริ่มติดตั้งจริง เก็บไปทดลองใน [เครื่องจำลอง](./clean-install.md) ภายหลัง

## ลองทำเอง

เปลี่ยนเฉพาะ `OutputBaseFilename` เป็น `MyApp-Test` แล้วคอมไพล์ ควรได้ `releases\MyApp-Test.exe` โดยข้อมูลรุ่นยังเป็น `1.0.0` คืนชื่อเดิมก่อน [ตั้งค่าเวอร์ชันจากจุดเดียว](./setup.md)

## เช็กตัวเอง

ส่งเฉพาะ `MyApp.iss` ให้ผู้ใช้ติดตั้งได้ไหม

::: details ดูคำตอบ
สคริปต์อ้างถึงไฟล์ที่อยู่บนเครื่องสร้าง ผู้ใช้ต้องได้ `Setup-1.0.0.exe` ที่คอมไพล์สำเร็จแล้ว
:::

อ้างอิงเพิ่มเติมจาก [OutputDir](https://jrsoftware.org/ishelp/topic_setup_outputdir.htm) และ [OutputBaseFilename](https://jrsoftware.org/ishelp/topic_setup_outputbasefilename.htm)

## จำสั้น ๆ

เขียน `.iss` บนเครื่องสร้าง ส่งไฟล์ใน `releases` ไปทดสอบ
