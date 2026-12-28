# สร้างรุ่นด้วย PowerShell

เวลาสร้างรุ่นใหม่ ถ้าต้องเปิดหน้าต่าง แก้ชื่อไฟล์ กด Compile แล้วค้นหาผลลัพธ์ทุกครั้ง เราอาจเผลอหยิบรุ่นเมื่อวานมาแจกได้ ให้ PowerShell ส่งเลขรุ่นและตรวจผลรอบเดียวกัน

## ลองสั่งสร้างครั้งเดียว

ใช้ `installer\MyApp.iss` ที่ [กำหนดตัวแปรเวอร์ชัน](./setup.md) แล้ว และเปิด PowerShell ที่ [โฟลเดอร์ฝึก](./preparation.md) ชุดนี้ใช้ ISCC ซึ่งเป็นตัวคอมไพล์ของ Inno Setup แบบรับคำสั่ง

`Read-Host` ให้พิมพ์ตำแหน่งจริงของ `ISCC.exe` โดยไม่ครอบด้วยเครื่องหมายคำพูด เครื่องหมาย `&` เรียกโปรแกรมที่เก็บตำแหน่งไว้ในตัวแปร `/D` กำหนดค่าก่อนคอมไพล์ จึงข้ามค่าเริ่มต้นใน `#ifndef`

```powershell
$iscc = Read-Host 'Full path to ISCC.exe'
& $iscc '/DMyAppVersion=1.0.0' .\installer\MyApp.iss
$LASTEXITCODE
```

หลังเรียก ISCC สำเร็จ บรรทัดสุดท้ายแสดงรหัสจบงาน (exit code) ของคำสั่งภายนอกล่าสุด `0` คือสำเร็จ `1` คือพารามิเตอร์ผิดหรือมีข้อผิดพลาดร้ายแรง ส่วน `2` คือคอมไพล์ไม่ผ่าน ให้ดูรหัสทันที ก่อนเรียกโปรแกรมอื่น

## รวมเป็นสคริปต์สำหรับออกรุ่น

สร้าง `installer\build.ps1` ข้าง `MyApp.iss` ตัวอย่างนี้ปฏิเสธการเขียนทับไฟล์ที่มีอยู่เพื่อไม่ให้รายงานผลของรอบเก่า

อ่านตัวเลือกก่อนใช้

| ตัวเลือกหรือสัญลักษณ์ | หน้าที่ในสคริปต์ |
| --- | --- |
| `-Version` และ `-IsccPath` | ส่งเลขรุ่นสามส่วนและตำแหน่ง Compiler ทั้งคู่จำเป็น |
| `-Parent` | หาโฟลเดอร์แม่ของตำแหน่งสคริปต์ `$PSScriptRoot` |
| `-LiteralPath` และ `-PathType Leaf` | ตรวจชื่อไฟล์ตามตัวอักษรและยืนยันว่าเป็นไฟล์ |
| `-not`, `-ne`, `-eq` | กลับค่าจริงเท็จ เปรียบเทียบว่าไม่เท่ากัน หรือเท่ากัน ตามลำดับ |

```powershell
param(
    [Parameter(Mandatory)]
    [ValidatePattern('^[0-9]+\.[0-9]+\.[0-9]+$')]
    [string]$Version,

    [Parameter(Mandatory)]
    [string]$IsccPath
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$iss = Join-Path $PSScriptRoot 'MyApp.iss'
$exe = Join-Path $root 'publish\MyApp.exe'
$out = Join-Path $root "releases\Setup-$Version.exe"

foreach ($path in @($IsccPath, $iss, $exe)) {
    if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
        throw "File missing: $path"
    }
}
if (Test-Path -LiteralPath $out) {
    throw "Output already exists: $out"
}

& $IsccPath "/DMyAppVersion=$Version" $iss
if ($LASTEXITCODE -ne 0) {
    throw "ISCC failed: $LASTEXITCODE"
}
$file = Get-Item -LiteralPath $out
if ($file.Length -eq 0) {
    throw "Empty installer: $out"
}
$file.FullName
```

1. `param` รับค่าจากผู้เรียก `ValidatePattern` ตรวจรูปแบบเช่น `1.0.1` แต่ไม่ได้อ่านเวอร์ชันจากโปรแกรม
2. `Stop` ให้หยุดเมื่อคำสั่ง PowerShell ผิดพลาด `Join-Path` ต่อชื่อโฟลเดอร์จากที่อยู่สคริปต์ จึงไม่ขึ้นกับโฟลเดอร์ที่เปิดอยู่
3. `foreach` ไล่ไฟล์ที่ขาดไม่ได้ `throw` แจ้งชื่อแล้วหยุด เงื่อนไขถัดมาป้องกันการเขียนทับชุดเดิม
4. เรียก ISCC แล้วตรวจรหัสจบงานแยก เพราะ `Stop` อย่างเดียวไม่ครอบคลุมรหัสล้มเหลวของโปรแกรมภายนอกในทุกสภาพแวดล้อม
5. `Get-Item` ต้องพบผลลัพธ์ตรงชื่อ `Length` คือจำนวนไบต์ ถ้าไม่ว่างให้พิมพ์ตำแหน่งเต็มด้วย `FullName`

## ลองทำเอง

ใช้ `publish` รุ่น 1.0.0 และ `$iscc` จากด้านบนในหน้าต่างเดิม ลองเรียกสคริปต์ขณะที่ `releases\Setup-1.0.0.exe` จากการฝึกยังอยู่

```powershell
.\installer\build.ps1 -Version 1.0.0 -IsccPath $iscc
```

ครั้งแรกควรหยุดที่ `Output already exists` ให้เก็บผลเก่าของแบบฝึกหัดแยกไว้นอก `publish` แล้วลองคำสั่งเดิมอีกครั้ง ควรได้เส้นทางที่ลงท้ายด้วย `releases\Setup-1.0.0.exe` เก็บไฟล์นี้ไว้สำหรับ [ทดสอบอัปเกรด](./upgrade.md) ค่อยส่งค่า 1.0.1 เมื่อเตรียมไฟล์รุ่นนั้นแล้ว

หากเปลี่ยนชื่อโปรแกรม ให้ปรับ `$iss`, `$exe` และ `$out` ในสคริปต์ให้ตรงกับ [รายการไฟล์](./files.md) และชื่อผลลัพธ์ใน `[Setup]` เสมอ

## เช็กตัวเอง

ได้รหัส `0` แต่สคริปต์หาไฟล์ปลายทางไม่เจอ ควรเปรียบเทียบอะไร

::: details ดูคำตอบ
เทียบ `OutputDir` และ `OutputBaseFilename` ใน `.iss` กับ `$out` และตรวจว่ารับ `MyAppVersion` จริง
:::

อ้างอิงเพิ่มเติมจาก [ISCC](https://jrsoftware.org/ishelp/topic_compilercmdline.htm) และ [การส่งค่าด้วย Preprocessor](https://jrsoftware.org/ishelp/topic_isppcc.htm)

## จำสั้น ๆ

ส่งเลขรุ่น ตรวจรหัสจบงาน แล้วตรวจไฟล์รอบนี้อีกครั้ง
