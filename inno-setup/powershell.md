---
title: สร้างตัวติดตั้งด้วย PowerShell แล้วจะแยกไฟล์เก่าจากรุ่นใหม่อย่างไร
description: ตรวจ ISCC เลขรุ่น รหัสจบงาน และชื่อผลลัพธ์ ป้องกันการส่งไฟล์เดิมเมื่อสร้างไม่ผ่าน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Inno Setup](./index.md) <span> / </span> PowerShell และ ISCC

</div>

# สร้างตัวติดตั้งด้วย PowerShell แล้วจะแยกไฟล์เก่าจากรุ่นใหม่อย่างไร {#สร้างรุ่นด้วย-powershell}

> **สรุปใน 1 นาที**<br>
> นิดเห็นไฟล์ใน `releases` แม้ครั้งล่าสุดจะสร้างไม่ผ่าน เธอจึงตรวจรหัสที่เครื่องมือส่งกลับและตรวจไฟล์ของรอบนี้แยกกัน หากปลายทางมีไฟล์ชื่อเดียวกันอยู่แล้ว สคริปต์ตัวอย่างจะหยุดก่อนเริ่มสร้าง

## สี่จุดที่ต้องตรงกัน {#build-checks}

```text
เลขที่ขอสร้าง 1.0.1 → ค่าที่ .iss ได้รับ 1.0.1
ไฟล์ต้นทางของรุ่นนั้น → ผลลัพธ์ Setup-1.0.1.exe
```

**ISCC** คือเครื่องมือสร้างตัวติดตั้งด้วยคำสั่ง การส่งเลขรุ่นเข้าไปอย่างเดียวไม่ได้เปลี่ยนไฟล์ `MyApp.exe` ที่ทีมส่งให้ ตรวจ [ไฟล์พร้อมแจก](./files.md#file-owners) ก่อนทุกครั้ง และใช้ตำแหน่งของ ISCC ที่ทราบแหล่งที่มาเท่านั้น

## ลองสั่งสร้างครั้งเดียว

ใช้ `installer\MyApp.iss` ที่ [กำหนดตัวแปรเวอร์ชัน](./setup.md) แล้ว และเปิด PowerShell ที่ [โฟลเดอร์ฝึก](./preparation.md) ชุดนี้ใช้ ISCC ซึ่งเป็นตัวคอมไพล์ของ Inno Setup แบบรับคำสั่ง

ตัวอย่างแรกสั่งให้สร้างไฟล์จริง ถ้ามี `releases\Setup-1.0.0.exe` จากบทก่อน ให้ข้ามไปใช้สคริปต์ตรวจไฟล์เก่าด้านล่าง เก็บตำแหน่งของ `ISCC.exe` ไว้ใน `$iscc` ด้วยบรรทัดแรกเพียงบรรทัดเดียว

`Read-Host` ให้พิมพ์ตำแหน่งจริงของ `ISCC.exe` โดยไม่ครอบด้วยเครื่องหมายคำพูด เครื่องหมาย `&` เรียกโปรแกรมที่เก็บตำแหน่งไว้ในตัวแปร `/D` กำหนดค่าก่อนคอมไพล์ จึงข้ามค่าเริ่มต้นใน `#ifndef`

```powershell
$iscc = Read-Host 'Full path to ISCC.exe'
if (Test-Path -LiteralPath '.\releases\Setup-1.0.0.exe') {
    Write-Warning 'Output already exists'
} else {
    & $iscc '/DMyAppVersion=1.0.0' .\installer\MyApp.iss
    $LASTEXITCODE
}
```

กรณีที่ได้เรียก ISCC แล้วเท่านั้น ให้ดู `$LASTEXITCODE` ซึ่งแสดงรหัสจบงาน (exit code) ของคำสั่งภายนอกล่าสุด `0` คือสำเร็จ `1` คือพารามิเตอร์ผิดหรือมีข้อผิดพลาดร้ายแรง ส่วน `2` คือคอมไพล์ไม่ผ่าน ให้ดูรหัสทันที ก่อนเรียกโปรแกรมอื่น

## รวมเป็นสคริปต์สำหรับออกรุ่น

สร้าง `installer\build.ps1` ข้าง `MyApp.iss` ตัวอย่างตรวจว่าชื่อปลายทางยังว่างก่อนสั่งสร้าง ใช้รอบละหนึ่งงานในโฟลเดอร์ฝึกเฉพาะ เพราะถ้ามีงานอื่นสร้างไฟล์แทรกระหว่างตรวจและเริ่มคอมไพล์ ผลตรวจเดิมอาจใช้ไม่ได้แล้ว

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

## เมื่อเจอ Output already exists {#ลองทําเอง}

ใช้ `publish` รุ่น 1.0.0 และ `$iscc` จากด้านบนในหน้าต่างเดิม ลองเรียกสคริปต์ขณะที่ `releases\Setup-1.0.0.exe` จากการฝึกยังอยู่

```powershell
.\installer\build.ps1 -Version 1.0.0 -IsccPath $iscc
```

ครั้งแรกควรหยุดที่ `Output already exists` ให้เก็บผลเก่าของแบบฝึกหัดแยกไว้นอก `publish` แล้วลองคำสั่งเดิมอีกครั้ง ควรได้เส้นทางที่ลงท้ายด้วย `releases\Setup-1.0.0.exe` เก็บไฟล์นี้ไว้สำหรับ [ทดสอบอัปเกรด](./upgrade.md) ค่อยส่งค่า 1.0.1 เมื่อเตรียมไฟล์รุ่นนั้นแล้ว

หากเปลี่ยนชื่อโปรแกรม ให้ปรับ `$iss`, `$exe` และ `$out` ในสคริปต์ให้ตรงกับ [รายการไฟล์](./files.md) และชื่อผลลัพธ์ใน `[Setup]` เสมอ

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ได้รหัส 0 แต่หาไฟล์ใหม่ไม่เจอ** เทียบ `OutputDir` และ `OutputBaseFilename` ใน `.iss` กับ `$out` และตรวจว่ารับ `MyAppVersion` จริง งดแจกไฟล์เก่าระหว่างตรวจ

**ได้รหัส 2 แล้วมีไฟล์ชื่อที่ต้องการอยู่ จะใช้ต่อได้ไหม** หยุดก่อน เปิดข้อความผิดพลาดแรกใน Compiler แยกผลลัพธ์รอบที่ล้มเหลวออกจากชุดที่ผ่านการตรวจ แล้วจึงสร้างรอบใหม่

## จำสั้น ๆ

ส่งเลขรุ่น ตรวจรหัสจบงาน แล้วตรวจไฟล์รอบนี้อีกครั้ง

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจการส่งค่าให้ ISCC และการอ่านรหัสจบงานตามคู่มือ เมื่อ 30 ธันวาคม 2026 สำหรับตัวอย่าง Inno Setup 6 ตั้งแต่ 6.3 ขึ้นไปในสาย 6 ผลบน Windows เป็นผลคาดหมาย ยังไม่ได้ติดตั้งจริงในเครื่องจำลอง

[ISCC](https://jrsoftware.org/ishelp/topic_compilercmdline.htm) และ [การส่งค่าด้วย Preprocessor](https://jrsoftware.org/ishelp/topic_isppcc.htm) · [การอ่านรหัสใน PowerShell](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables) · [Test-Path](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-path)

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
