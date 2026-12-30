---
title: คำสั่ง dotnet ตั้งแต่ตรวจรุ่นถึงเปิดและทดสอบ API
description: เลือกคำสั่งให้ตรงงาน รู้ว่าอะไรแค่อ่าน อะไรสร้างไฟล์ และอ่านผล 200, 404 กับผลทดสอบไม่ผ่านอย่างไร
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[ASP.NET Core](index.md) <span> / </span> dotnet CLI

</div>

# คำสั่ง dotnet สำหรับเปิดและทดสอบ API {#dotnet-cli-commands}

> **สรุปใน 1 นาที**<br>
> `dotnet` เป็นเครื่องมือที่รับคำสั่งผ่านข้อความ หรือ CLI ถ้าเพิ่งได้โครงการมา ให้ตรวจรุ่นก่อน งานที่มีไฟล์โครงการอยู่แล้วให้ข้ามคำสั่งสร้างใหม่ เลือกสร้างโปรแกรมด้วย `build` เปิดด้วย `run` หรือตรวจด้วย `test` ให้ตรงงาน

## เริ่มที่คำสั่งไหนถ้ามีโครงการอยู่แล้ว {#cli-first-look}

นิดต้องการตรวจว่าเครื่องทดสอบเปิด API ห้องสมุดได้หรือยัง เธอได้รับโฟลเดอร์ `dotnet-workspace` ที่มี `global.json` และ `src/MyApi/MyApi.csproj` อยู่แล้ว ให้เปิดเทอร์มินัลในโฟลเดอร์นี้ ชื่อเส้นทางทั้งหมดเป็นตัวอย่างสมมติ

| งาน | คำสั่งหรือจุดที่เปิดดู | ผลต่อเครื่อง |
| --- | --- | --- |
| ดูรุ่นที่ระบบเลือกใช้ | [ตรวจ SDK และ Runtime](#ตรวจ-sdk-และ-runtime) | อ่านข้อมูลรุ่น |
| ดูว่าจะสร้างไฟล์ใด | [ดูแผนด้วย --dry-run](#สร้าง-global-json-แบบตรวจแผนก่อน) | ยังไม่สร้างไฟล์โครงการตามแผน |
| ตรวจว่าแปลโค้ดผ่านไหม | [Build](#build) | อาจโหลดแพ็กเกจเพิ่มและสร้างไฟล์ผลลัพธ์ |
| เปิดโปรแกรมทดสอบ | [Run](#run-ด้วย-launch-profile) | โปรแกรมเริ่มทำงานและอาจเชื่อมต่อบริการที่ตั้งไว้ |
| ตรวจคำตอบของโปรแกรม | [curl](#ยิง-http-request-ด้วย-curl) | ส่งคำขอถึงที่อยู่ที่ระบุ |
| ดูว่าผ่านการตรวจแบบอัตโนมัติไหม | [Test](#รัน-xunit-tests) | สร้างและเรียกโค้ดทดสอบ |

ก่อนใช้ `build`, `run` หรือ `test` ต้องรู้ที่มาของโครงการและแน่ใจว่าทรัพยากรที่แอปเรียกเป็นชุดทดสอบที่ใช้ได้ หากยังไม่แน่ใจให้หยุดที่การอ่านไฟล์และตรวจรุ่น ตัวอย่างใช้ .NET SDK 10 และตัวรัน VSTest

## ตรวจ SDK และ Runtime

```powershell
dotnet --version
dotnet --list-sdks
dotnet --list-runtimes
```

- `--version` แสดง SDK ที่ CLI เลือกใช้ใน current directory
- `--list-sdks` แสดงรุ่นเครื่องมือพัฒนาที่คำสั่งนี้มองเห็น
- `--list-runtimes` แสดงรุ่นส่วนรันโปรแกรมที่คำสั่งนี้มองเห็น

**ตัวอย่างการอ่านผล** หาก `--list-sdks` แสดงหลายรุ่น แต่ `--version` แสดง `10.0.302` หนึ่งบรรทัด แปลว่าตำแหน่งนี้เลือกใช้รุ่นดังกล่าว ดู [หน้าที่ของ SDK และ Runtime](foundations-and-project-structure.md#sdk-runtime-และ-target-framework)

ผลของ `dotnet --version` อาจเปลี่ยนเมื่อย้าย directory เพราะ CLI ค้น `global.json` จาก current directory ย้อนขึ้นไปยัง parent

การส่ง `--project path/to/App.csproj` ไม่ได้รับประกันว่า `dotnet` entry point จะเลือก `global.json` ที่เป็น ancestor ของ project หาก current working directory อยู่นอก scope นั้น วิธีที่ปลอดภัยคือ `cd` เข้า directory tree ที่มี `global.json` ก่อน แล้วจึงตรวจ `dotnet --version` และรันคำสั่งอื่น

## สร้าง `global.json` แบบตรวจแผนก่อน

เฉพาะกรณีเริ่มโครงการฝึกใหม่ในพื้นที่ว่าง ให้เริ่มจากโฟลเดอร์แม่ที่ต้องการวาง `dotnet-workspace` ตรวจว่ามี SDK ตรงตามเงื่อนไขก่อนใช้ตัวเลขในตัวอย่าง

```powershell
dotnet new globaljson --output dotnet-workspace --sdk-version 10.0.302 --roll-forward latestPatch --dry-run
```

- `new globaljson` เลือก template สำหรับสร้าง `global.json`
- `--output dotnet-workspace` กำหนด directory ปลายทาง ตัวอย่างนี้ใช้ชื่อกลางซึ่งเปลี่ยนให้ตรง workspace จริงได้
- `--sdk-version 10.0.302` เขียน SDK version ตัวอย่างลงไฟล์ งานจริงต้องเลือก stable SDK ที่ติดตั้งและทีมรองรับ
- `--roll-forward latestPatch` เลือก patch สูงสุดที่ติดตั้งใน major/minor/feature band เดียวกันและไม่ต่ำกว่า version ที่ระบุ และ ถ้าไม่มี version ที่เข้าเงื่อนไขจะ fail
- `--dry-run` แสดง file actions แต่ยังไม่เขียนไฟล์

เมื่อตรวจแผนแล้วจึงเอา `--dry-run` ออกเพื่อสร้างจริง จากนั้นใช้ `Set-Location dotnet-workspace` แล้วตรวจ `dotnet --version` ก่อนใช้คำสั่งที่อ้าง `src/` หรือ `tests/` ต่อจากนี้

## สร้าง controller-based Web API

ดูแผนการสร้างไฟล์ด้วยคำสั่งนี้

```powershell
dotnet new webapi --output src/MyApi --name MyApi --framework net10.0 --use-controllers --auth None --no-openapi --dry-run
```

- `new webapi` เลือก ASP.NET Core Web API template
- `--output src/MyApi` กำหนด directory ที่จะสร้างไฟล์
- `--name MyApi` กำหนดชื่อ project/assembly และ namespace เริ่มต้น
- `--framework net10.0` กำหนด Target Framework ไม่ใช่ตัวกระตุ้น first-run setup
- `--use-controllers` เลือก controller-based API แทน Minimal API
- `--auth None` ไม่เพิ่ม authentication scaffold
- `--no-openapi` ไม่เพิ่ม OpenAPI/Swagger integration จาก template
- `--dry-run` แสดงแผนโดยไม่เขียนไฟล์

first-run banner, telemetry notice หรือ development certificate setup อาจปรากฏเมื่อใช้ `dotnet` CLI ครั้งแรกบนเครื่อง ไม่ได้เกิดจาก `--framework net10.0` โดยเฉพาะ

สร้างจริงด้วยคำสั่งเดิมโดยเอา `--dry-run` ออก หลังสร้างเสร็จเครื่องมือจะเตรียมแพ็กเกจที่ต้องใช้ผ่าน NuGet ตามปกติ ชุดฝึกนี้เลือก `--auth None` สำหรับทดลองในเครื่องเท่านั้น อย่าใส่ข้อมูลจริงหรือเปิดรับจากภายนอก

## สร้าง API Controller

ดูแผนการสร้างไฟล์ด้วยคำสั่งนี้

```powershell
dotnet new apicontroller --name HealthController --output src/MyApi/Controllers --project src/MyApi/MyApi.csproj --dry-run
```

- `new apicontroller` เลือก template สำหรับ API Controller
- `--name HealthController` กำหนดชื่อ class/ไฟล์
- `--output src/MyApi/Controllers` กำหนด directory ปลายทาง และสร้าง subfolder ที่ยังไม่มีให้ได้
- `--project src/MyApi/MyApi.csproj` ให้ template engine ใช้ project นี้เป็น context และ ไม่รับประกันว่า namespace ที่ generator เลือกจะตรงกับ project เสมอ จึงต้องเปิดไฟล์ตรวจ
- `--dry-run` แสดง file actions โดยยังไม่เขียนไฟล์

สร้างจริงด้วยคำสั่งเดิมโดยเอา `--dry-run` ออก แล้วตรวจอย่างน้อย:

```text
namespace ตรงกับ project หรือยัง
[Route(...)] ได้ path ที่ต้องการหรือยัง
มี [HttpGet]/[HttpPost] action จริงหรือยัง
using ที่ generator ใส่มามีตัวใดไม่ถูกใช้หรือ implicit อยู่แล้ว
```

คำสั่งสร้างไฟล์เปล่ายังไม่รับประกันว่าจะมี `GET /health` ให้ตรวจ [โค้ดรับคำขอของ HealthController](foundations-and-project-structure.md#controller-และ-attributes) และ [การเปิดเส้นทางใน Program.cs](foundations-and-project-structure.md#อ่าน-program-cs) ก่อนตรวจคำตอบ

## Build

```powershell
dotnet build src/MyApi/MyApi.csproj
```

`build` จะ restore โดยอัตโนมัติเมื่อจำเป็น, compile project และเขียนผลลัพธ์ลง `bin/<Configuration>/<TargetFramework>/`

ถ้าต้องการข้าม restore เพราะเพิ่ง restore และต้องการตรวจแยกขั้นจริง ๆ จึงค่อยใช้ `--no-restore` และ อย่าเติม option นี้โดยไม่รู้ว่า dependency พร้อมแล้ว

## Run ด้วย launch profile

```powershell
dotnet run --project src/MyApi/MyApi.csproj --launch-profile https --no-build
```

- `--project` ระบุ `.csproj` ที่จะรันเมื่อ current directory ไม่ใช่ project directory
- `--launch-profile https` เลือก profile ชื่อ `https` จาก `Properties/launchSettings.json`
- `--no-build` ข้าม build ก่อน run จึงควรใช้เมื่อ build ล่าสุดผ่านและ source ไม่เปลี่ยน

รอข้อความ `Now listening on` แล้วดูที่อยู่จริงของโปรแกรม เปิดเทอร์มินัลอีกหน้าสำหรับคำสั่งถัดไป รักษาหน้าต่างแรกไว้จนตรวจเสร็จแล้วหยุดด้วย `Ctrl+C`

## ยิง HTTP request ด้วย curl

ตัวอย่าง PowerShell บน Windows ใช้พอร์ตสมมติ ให้เปลี่ยนที่อยู่เป็น HTTPS ที่โปรแกรมทดสอบประกาศจริง ตัวอย่างนี้ต้องมี `GET /health` ตามบทพื้นฐานและใบรับรองที่เครื่องเชื่อถือแล้ว บน macOS หรือ Linux ใช้ `curl` แทน `curl.exe`

```powershell
curl.exe -i -H "Accept: application/json" https://localhost:7000/health
```

- `-i` แสดง response headers พร้อม body
- `-H "Accept: application/json"` เพิ่ม request header บอก media type ที่ client ต้องการรับ

ผลที่คาดคือ `200` และ `{"status":"ok"}` หากได้ `404` ให้ตรวจ [เส้นทางใน Controller](foundations-and-project-structure.md#ลองทําเอง) ถ้าต่อไม่ติดให้ตรวจว่าโปรแกรมยังทำงานและพอร์ตตรงกันก่อน

ถ้าระบบทดสอบประกาศทางเข้า HTTP ด้วย ให้ตรวจปลายทาง `Location` ว่าเป็นบริการทดสอบที่ต้องการ ก่อนเลือกให้ตามการเปลี่ยนที่อยู่หรือ redirect

```powershell
curl.exe -i -L -H "Accept: application/json" http://localhost:5000/health
```

- `-L` ให้ curl ตามค่า `Location` ของ redirect จึงอาจเห็นทั้ง 307 response และ 200 response ถัดไป

หากติดข้อผิดพลาดเรื่องใบรับรอง ให้หยุดตรวจชื่อปลายทางและความน่าเชื่อถือกับทีมก่อน หลีกเลี่ยง `-k` หรือ `--insecure` เพราะจะข้ามการตรวจใบรับรอง [อ่านเรื่อง HTTPS, TLS และ Certificate](../backend/concepts/https-tls-certificate.md)

## สร้าง xUnit test project

ดูแผนการสร้างไฟล์ด้วยคำสั่งนี้

```powershell
dotnet new xunit --output tests/MyApi.Tests --name MyApi.Tests --framework net10.0 --dry-run
```

- `new xunit` เลือก xUnit test project template
- `--output tests/MyApi.Tests` กำหนด directory ปลายทาง
- `--name MyApi.Tests` กำหนดชื่อ project/assembly และ namespace เริ่มต้น
- `--framework net10.0` กำหนด Target Framework ให้เข้ากับ application ที่ต้องทดสอบ
- `--dry-run` แสดงไฟล์และ post-creation actions ที่จะเกิดโดยยังไม่เขียนไฟล์

ตัวอย่างไฟล์เริ่มต้นที่อาจได้

```text
tests/MyApi.Tests/
├─ MyApi.Tests.csproj
└─ UnitTest1.cs
```

สร้างจริงด้วยคำสั่งเดิมโดยเอา `--dry-run` ออก template จะ restore test packages ให้ตามปกติ

## เพิ่ม ProjectReference จาก test ไป API

```powershell
dotnet reference add src/MyApi/MyApi.csproj --project tests/MyApi.Tests/MyApi.Tests.csproj
```

- `reference add` เพิ่ม project-to-project reference
- path แรกคือ project ที่ test ต้องการอ้างอิง หรือ API project
- `--project tests/MyApi.Tests/MyApi.Tests.csproj` ระบุ project ที่จะถูกแก้ หรือ test project

ทิศทางการอ้างอิงที่ต้องการ

```text
tests/MyApi.Tests -> src/MyApi
```

คำสั่งนี้ไม่มี `--dry-run` ให้เปิด test `.csproj` ตรวจ `<ProjectReference>` หลังรัน

## เพิ่ม ASP.NET Core testing package

ตัวอย่างสำหรับโครงการที่ตั้งเป้า `net10.0`

```powershell
dotnet package add Microsoft.AspNetCore.Mvc.Testing --version 10.0.10 --project tests/MyApi.Tests/MyApi.Tests.csproj
```

- `package add` เพิ่ม NuGet PackageReference
- `Microsoft.AspNetCore.Mvc.Testing` ให้ `WebApplicationFactory<TEntryPoint>` และ TestServer integration
- `--version 10.0.10` pin package version ตัวอย่างที่ target `net10.0` และ งานจริงต้องเลือก stable version ที่เข้ากับ Target Framework และ patch policy ของทีม
- `--project tests/MyApi.Tests/MyApi.Tests.csproj` ระบุ test project ที่จะถูกแก้

คำสั่งนี้ไม่มี `--dry-run` และ restore โดยปกติเพื่อตรวจ compatibility หากต้องการข้าม restore ต้องใช้ `--no-restore` แต่ไม่ควรใช้จนกว่าจะเข้าใจว่ากำลังข้าม compatibility/restore check อะไร

เมื่อกำหนดรุ่นไว้ในไฟล์โครงการโดยตรง ตัวอย่างสิ่งที่ควรเห็นในไฟล์ทดสอบ

```xml
<PackageReference Include="Microsoft.AspNetCore.Mvc.Testing" Version="10.0.10" />
```

## ดูตำแหน่ง NuGet global packages cache

```powershell
dotnet nuget locals global-packages --list
```

- `nuget locals` จัดการหรือแสดงตำแหน่ง local NuGet caches
- `global-packages` เลือก cache ที่เก็บ packages ใช้ร่วมกันบนเครื่อง
- `--list` แสดงตำแหน่งโดยไม่ลบ cache

source of truth ว่า project ต้องการ package ใดอยู่ใน `.csproj` ส่วนไฟล์ package จริงมักอยู่ใน global cache และ dependency graph ที่ restore คำนวณแล้วอยู่ใน `obj/project.assets.json`

## รัน xUnit tests

หลังสร้างโปรเจกต์ทดสอบ ต้องมี [ชุดตรวจคำตอบของ API](integration-testing-with-xunit.md#tiny-example) ด้วย การเห็นผลผ่านจากไฟล์ `UnitTest1.cs` ที่แม่แบบสร้างให้อย่างเดียวยังไม่ยืนยันว่าโค้ดของนิดถูกทดสอบแล้ว

```powershell
dotnet test tests/MyApi.Tests/MyApi.Tests.csproj
```

`test` จะ restore เมื่อจำเป็น, build referenced projects ตาม dependency graph, build test assembly, discover tests แล้วรัน test cases

แสดงชื่อ test ที่ผ่านด้วย detailed console logger:

```powershell
dotnet test tests/MyApi.Tests/MyApi.Tests.csproj --logger "console;verbosity=detailed"
```

- `--logger` เลือกตัวรายงานผล test
- `console` รายงานบน terminal
- `verbosity=detailed` แสดงรายละเอียดเพิ่ม เช่นชื่อ fully qualified test ที่ PASS

บางชุดของ SDK, test adapter และ detailed console logger อาจพิมพ์ infrastructure/host log ซ้ำในหน้าจอ ข้อความซ้ำอย่างเดียวไม่ได้แปลว่า test รันสองครั้ง ให้ยึดบรรทัด `Passed ...` และ `Total tests` เป็นหลัก

แสดงรายชื่อ test ที่ discover ได้โดยไม่รัน test body:

```powershell
dotnet test tests/MyApi.Tests/MyApi.Tests.csproj --list-tests
```

- `--list-tests` ให้ระบบสร้างโปรแกรมและค้นหารายการทดสอบ โดยไม่เรียกส่วนทดสอบ HTTP ที่เขียนไว้ในเมธอดนี้

เมื่อไม่ใส่ filter, xUnit จะรัน `[Fact]` และ test cases จาก `[Theory]` ที่ discover ได้ทั้งหมดใน test project เป้าหมาย ยกเว้นรายการที่ถูก skip

อ่าน flow ตั้งแต่ `global.json` ถึง assertion ที่ [ASP.NET Core Integration Test ด้วย xUnit และ WebApplicationFactory](integration-testing-with-xunit.md)

## คำถามจากหน้างาน

**แก้โค้ดแล้วทำไมคำตอบยังเหมือนเดิม** ตรวจว่าใช้ `--no-build` หลังแก้ต้นฉบับหรือไม่ ถ้าใช่ ให้หยุดเฉพาะโปรแกรมฝึกของตัวเอง สร้างใหม่แล้วตรวจว่าพอร์ตตรงกับโปรแกรมที่เพิ่งเปิด

**เห็นผลผ่านแต่ไม่เห็นชื่อการทดสอบที่เพิ่งเขียน** ใช้ `--list-tests` กับไฟล์โครงการทดสอบที่ตั้งใจ ตรวจว่ามีชื่อเมธอดที่ต้องการ แล้วค่อยดูผลของเมธอดนั้นในรายงานรอบที่รันจริง

<details>
<summary>แหล่งอ้างอิงและขอบเขตที่ตรวจ</summary>

ตรวจคำอธิบายคำสั่งใน .NET SDK 10 และ VSTest กับเอกสารทางการเมื่อ 30 ธันวาคม 2026 ตรวจรายการ SDK และ Runtime ด้วยคำสั่งแสดงรุ่น ส่วนลำดับการสร้างโครงการ เปิดบริการและทดสอบเป็นตัวอย่างสำหรับอ่าน ยังไม่ได้รันชุดตัวอย่างทั้งหมด

อ่าน [.NET CLI overview](https://learn.microsoft.com/dotnet/core/tools/), [`global.json`](https://learn.microsoft.com/dotnet/core/tools/global-json), [`dotnet restore`](https://learn.microsoft.com/dotnet/core/tools/dotnet-restore) · [แม่แบบและตัวเลือก](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-new-sdk-templates) · [เพิ่มโครงการอ้างอิง](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-reference-add) · [เพิ่มแพ็กเกจ](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-package-add) · [การเปิดแอป](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run) · [การทดสอบด้วย VSTest](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test-vstest) · [คู่มือ curl](https://curl.se/docs/manpage.html)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
