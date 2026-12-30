---
title: อ่านผลทดสอบ ASP.NET Core ด้วย xUnit
description: ทำไม HTTP 200 แต่ทดสอบไม่ผ่าน ดูการตรวจ JSON กับ WebApplicationFactory และข้อจำกัดของ TestServer
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[ASP.NET Core](index.md) <span> / </span> ทดสอบ API

</div>

# ทำไม API ตอบ 200 แต่ xUnit บอกว่าไม่ผ่าน {#asp-net-core-integration-test-ด้วย-xunit-และ-webapplicationfactory}

> **สรุปใน 1 นาที**<br>
> ถ้านิดเปิดหน้าสถานะแล้วเห็นรหัส 200 ทีมรู้ว่าโปรแกรมตอบกลับสำเร็จ แต่ถ้าเว็บรอคำว่า `ok` แล้วได้ `down` แทน เว็บอาจแสดงผลผิด การทดสอบที่ดีจึงตรวจทั้งรหัสและข้อมูลในคำตอบ

## อ่านผลทดสอบทีละจุด {#read-test}

ทีมของนิดอยากตรวจ [คำขอ GET /health](foundations-and-project-structure.md#follow-health) ทุกครั้งที่แก้โปรแกรมห้องสมุด จึงใช้ **xUnit** เครื่องมือที่เรียกโค้ดทดสอบและรายงานว่าผ่านหรือไม่ แต่ละจุดที่เปรียบเทียบคำตอบจริงกับสิ่งที่คาดเรียกว่า **Assertion**

ตัวอย่างต่อไปนี้เป็นผลสมมติจากสามรอบที่แยกกัน ทุกครั้งคาดหวังรหัส 200 และ `status` เท่ากับ `ok`

| คำตอบจาก API | ผลตรวจ | จุดที่ทีมควรดูต่อ |
| --- | --- | --- |
| 200 และ `{"status":"ok"}` | ผ่านทั้งคู่ | ตรวจตรงตามข้อตกลงของเส้นทางนี้ |
| 200 และ `{"status":"down"}` | ผ่านรหัส แต่ค่าผิด | เปิดโค้ดที่สร้างข้อมูลสถานะ |
| 404 | หยุดที่รหัสก่อนอ่านข้อมูล | ตรวจที่อยู่และการลงทะเบียนเส้นทาง |

**ถ้าทดสอบผ่านแต่ผู้ใช้เปิดไม่ได้** การทดสอบนี้ส่งคำขอในหน่วยความจำผ่านโปรแกรมรับคำขอสำหรับทดสอบที่เรียกว่า **TestServer** จึงยังไม่ได้ตรวจเครือข่ายจริง ใบรับรอง หรือหน้าจอของนิด ดู [การตรวจจากเบราว์เซอร์](health-checks.md#วิธีตรวจจากเบราว์เซอร์) เมื่อจำเป็นต้องแยกสาเหตุ

## ก่อนเริ่ม

ควรรู้จัก `Program.cs`, `.csproj` และ request flow จาก [Foundations & Project Structure](foundations-and-project-structure.md) ก่อน บทนี้อธิบายการทำงานของ test หลังมี API project แล้ว

ถ้ายังไม่มี test project ให้ทำตาม [สร้าง xUnit test project](commands.md#สร้าง-xunit-test-project), [เพิ่ม ProjectReference](commands.md#เพิ่ม-projectreference-จาก-test-ไป-api) และ [เพิ่ม testing package](commands.md#เพิ่ม-asp-net-core-testing-package) ตามลำดับ แล้วกลับมาอ่าน File Map และตัวอย่างด้านล่าง

## ทำไมทีมต้องตรวจซ้ำด้วยโปรแกรม {#เรียนเรื่องนี้เพื่อแก้อาการงงอะไร}

การเปิดเว็บหรือใช้คำสั่ง `curl` เหมาะกับการดูคำตอบหนึ่งครั้งที่ปลายทางจริง ถ้าต้องการตรวจซ้ำว่าหลายส่วนของโปรแกรมยังทำงานร่วมกันได้หลังแก้โค้ด ให้ใช้ **Integration test** โดยกำหนดสิ่งที่คาดไว้ล่วงหน้า

```text
เปิด application สำหรับทดสอบ
-> ส่ง HTTP request
-> รอ response
-> ตรวจ status code และ JSON body
-> ปิด application
```

บทนี้ใช้ xUnit ร่วมกับตัวรัน VSTest ใน .NET 10 ส่วนรายละเอียดของโปรเจกต์ที่ใช้ตัวรันอื่นอาจต่างกัน

- xUnit เป็น test framework
- `Microsoft.NET.Test.Sdk` เชื่อม test project กับระบบทดสอบของ .NET
- `Microsoft.AspNetCore.Mvc.Testing` ให้ `WebApplicationFactory<TEntryPoint>` และ TestServer
- `HttpClient` ส่ง request เข้า TestServer โดยไม่ต้องเปิด port จริง

## ภาพจำก่อน

เมื่อทีมกดรันทดสอบ โปรแกรมจะเปิดระบบห้องสมุดสำหรับงานนี้และอ่านคำตอบกลับโดยอัตโนมัติ

```text
xUnit เรียกชุดทดสอบ
   → WebApplicationFactory ประกอบแอปสำหรับทดสอบ
   → HttpClient ขออ่าน /health ผ่าน TestServer
   → HealthController ส่งสถานะกลับ
   → ชุดทดสอบตรวจรหัส 200 แล้วตรวจค่า status
```

**ก่อนรันโค้ดของโครงการจริง** ตรวจว่าบริการอื่นที่แอปเรียกระหว่างเริ่มต้นชี้ไปที่ระบบทดสอบหรือถูกแทนด้วยตัวจำลองแล้ว TestServer ดูแลเฉพาะการรับคำขอของแอปที่ทดสอบ หากยังไม่แน่ใจเรื่องปลายทางฐานข้อมูล ให้หยุดที่การอ่านตัวอย่าง

`ProjectReference` เพียงอย่างเดียวทำให้ test project อ้างอิง public type ของ API ได้ แต่ยังไม่สร้าง application, TestServer หรือ `HttpClient`

## Unit test, integration test และ E2E

| ระดับ | ตรวจอะไร | ตัวอย่าง |
|---|---|---|
| Unit test | หน่วยเล็กโดยแยกจากระบบรอบข้าง | เรียก service method แล้วตรวจค่าที่คืน |
| Integration test | หลายส่วนทำงานร่วมกัน | เปิด ASP.NET Core app ใน TestServer แล้วยิง Controller ผ่าน HTTP |
| Full E2E | ระบบจริงตั้งแต่ผู้ใช้ถึงบริการปลายทาง | browser เปิด frontend ซึ่งเรียก backend/database จริงตาม environment |

`WebApplicationFactory` test มักเรียกว่า integration test หรือ functional test แม้จะยิง HTTP เพราะมันรันใน process ของ test และไม่พิสูจน์ production port, reverse proxy, certificate หรือ deployment จริง

## File Map ของ test project

```text
dotnet-workspace/
├─ global.json
├─ src/
│  └─ MyApi/
│     ├─ MyApi.csproj
│     └─ Program.cs
└─ tests/
   └─ MyApi.Tests/
      ├─ MyApi.Tests.csproj
      ├─ HealthEndpointTests.cs
      ├─ obj/
      └─ bin/
```

| ไฟล์/โฟลเดอร์ | หน้าที่ |
|---|---|
| `global.json` | เลือก SDK เมื่อ current directory อยู่ใน scope |
| API `.csproj` | นิยาม application ที่ถูกทดสอบ หรือ System Under Test (SUT) |
| `Program.cs` | entry point และจุดประกอบ services/middleware/endpoints |
| Test `.csproj` | นิยาม test framework, testing packages และ ProjectReference |
| `*Tests.cs` | test source ที่มี `[Fact]` หรือ `[Theory]` |
| `obj/` | restore/build intermediate artifacts เช่น `project.assets.json` |
| `bin/` | assembly และ runtime files ที่พร้อมให้ test runner โหลด |

## Dependency สามชั้นที่ชื่อคล้ายกัน

```xml
<PackageReference Include="Microsoft.AspNetCore.Mvc.Testing" Version="10.0.10" />
<ProjectReference Include="../../src/MyApi/MyApi.csproj" />
```

```csharp
using Microsoft.AspNetCore.Mvc.Testing;
```

- `PackageReference` เพิ่ม external dependency จาก NuGet
- `ProjectReference` ทำให้ test project อ้างอิง API project และกำหนด build order `API -> Test`
- `using` ไม่ติดตั้ง dependency แต่ช่วยเรียกชื่อ type ใน namespace ได้สั้นลง

ทิศของ `ProjectReference` เป็นทางเดียว:

```text
Test project -> API project
API project  -X-> Test project
```

## ทำไม test ต้องเห็น `Program`

ASP.NET Core template สมัยใหม่ใช้ top-level statements จึงไม่เห็น `class Program` ใน source:

```csharp
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.Run();
```

C# compiler สร้าง entry-point `Program` ให้อยู่เบื้องหลัง แต่ test project ต้องเข้าถึง type นี้เพื่อใช้เป็นเครื่องหมายบอกว่า factory ต้องเปิด application ใด:

```csharp
WebApplicationFactory<Program>
```

วิธีหนึ่งที่เอกสาร ASP.NET Core แนะนำคือเพิ่มใต้ `app.Run()`:

```csharp
public partial class Program
{
}
```

`public` เปิดให้ test project เห็น ส่วน `partial` รวม declaration นี้กับ `Program` ที่เกิดจาก top-level statements ไม่ได้สร้าง application ตัวที่สอง

## xUnit fixture คืออะไร

fixture คือ object หรือสภาพแวดล้อมที่ต้องเตรียมให้ test ใช้ เช่น test server, database หรือ application factory

```csharp
public class HealthEndpointTests
    : IClassFixture<WebApplicationFactory<Program>>
```

เครื่องหมาย `:` ตามด้วย interface หมายถึง class นี้ implement interface นั้น ส่วน Generic type argument บอกว่า fixture คือ `WebApplicationFactory<Program>`

xUnit ใช้ constructor เป็นช่องทางส่ง fixture reference:

```csharp
private readonly WebApplicationFactory<Program> _factory;

public HealthEndpointTests(WebApplicationFactory<Program> factory)
{
    _factory = factory;
}
```

ก่อนเข้า constructor body parameter `factory` ได้รับ reference แล้ว บรรทัด `_factory = factory` เพียงเก็บ reference เดิมลง field เพื่อให้ test methods ใช้ได้ ไม่ได้สร้าง factory ใหม่

โดยทั่วไป xUnit สร้าง test class instance ใหม่สำหรับแต่ละ test แต่ `IClassFixture<T>` instance เดียวถูกใช้ร่วมกันระหว่าง tests ใน class แล้วถูก dispose เมื่อ tests ใน class เสร็จ

## ตรวจรหัสและข้อมูลด้วย C# {#tiny-example}

ตัวอย่างนี้อ้างถึง [HealthController ที่สร้างไว้](foundations-and-project-structure.md#controller-และ-attributes) ในแอปที่ทดสอบ ซึ่งมี `GET /health` ตอบ HTTP 200 พร้อม JSON `{"status":"ok"}` และโปรเจกต์ทดสอบเปิด implicit usings กับ global using สำหรับ xUnit ถ้าไม่ได้เปิด ให้เพิ่ม `using System;`, `using System.Threading.Tasks;` และ `using Xunit;` ตามที่ขาด ถ้า endpoint จริงส่งข้อความธรรมดา ให้ปรับการอ่าน body และ assertion ให้ตรงสัญญา

```csharp
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;

public class HealthEndpointTests
    : IClassFixture<WebApplicationFactory<Program>>
{
    private record class HealthResponse(string Status);

    private readonly WebApplicationFactory<Program> _factory;

    public HealthEndpointTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
    }

    [Fact]
    public async Task GetHealth_ReturnsOkResponse()
    {
        using var client = _factory.CreateClient(
            new WebApplicationFactoryClientOptions
            {
                BaseAddress = new Uri("https://localhost"),
                AllowAutoRedirect = false,
            });

        using var response = await client.GetAsync("/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var body = await response.Content.ReadFromJsonAsync<HealthResponse>();

        Assert.NotNull(body);
        Assert.Equal("ok", body.Status);
    }
}
```

1. `CreateClient()` สร้างตัวส่งคำขอ การส่งจริงเกิดที่ `GetAsync("/health")`
2. `AllowAutoRedirect = false` ทำให้เห็นคำตอบแรก เช่น 302 ที่ขอให้ไปหน้าอื่น แทนที่จะติดตามจนเห็น 200 ของหน้าปลายทาง
3. ถ้ารหัสตรงแล้ว `ReadFromJsonAsync` จะแปลงข้อมูล JSON เป็นวัตถุ C# จากนั้น `Assert.Equal("ok", body.Status)` ตรวจค่าที่เว็บต้องใช้ การตรวจนี้ยังไม่ได้ตรวจชื่อฟิลด์เล็กใหญ่ทุกตัวหรือโครงสร้าง JSON ทุกส่วน

`BaseAddress` เป็น HTTPS เพื่อไม่ให้ `UseHttpsRedirection()` พยายาม redirect หรือเตือนเรื่อง HTTPS port ระหว่าง test แต่ request ยังวิ่งผ่าน in-memory handler ไป TestServer ไม่ได้ตรวจ certificate หรือเปิด `localhost` ผ่าน network จริง

## ตอน `dotnet test` เริ่มอ่านจากไฟล์ไหน

คำตอบสั้นคือ **เริ่มจากชั้น tooling ก่อน แล้วจึงเข้า code ของ test และ application** ไม่ได้เปิด `.cs` ทุกไฟล์ตามลำดับชื่อ

### ช่วงที่ 1: เลือก SDK และอ่าน test project

สมมติรันจาก directory tree ของ `global.json`:

```powershell
dotnet test tests/MyApi.Tests/MyApi.Tests.csproj
```

ลำดับเชิงแนวคิดของตัวอย่าง

```text
1. dotnet entry point เริ่มจาก current working directory
2. ค้น global.json จาก current directory ย้อนขึ้น parent เพื่อเลือก SDK
3. อ่าน test .csproj ที่ระบุใน command
4. อ่าน TargetFramework, PackageReference, Using และ ProjectReference
5. restore dependency graph เมื่อจำเป็น แล้วบันทึกข้อมูลกลางไว้ใน obj/project.assets.json
```

test `.csproj` จึงเป็น project entry ของคำสั่งนี้ ส่วน `global.json` ถูกใช้ก่อนเพื่อเลือกเครื่องมือที่จะอ่านและ build project

### ช่วงที่ 2: Build ตาม dependency graph

```text
6. พบ ProjectReference จาก Test -> API
7. อ่าน API .csproj และ compile API source รวม Program.cs เป็น API assembly
8. compile test source เช่น HealthEndpointTests.cs เป็น test assembly
9. เขียน assemblies/dependency files ที่ต้องใช้ลง bin/<Configuration>/<TargetFramework>/
```

API ถูก build ก่อน test เพราะเป็น dependency ไม่ใช่เพราะชื่อโฟลเดอร์ `src` มาก่อน `tests`

### ช่วงที่ 3: Test platform และ xUnit discovery

```text
10. Microsoft.NET.Test.Sdk เริ่ม test platform
11. xunit.runner.visualstudio adapter โหลด test assembly
12. xUnit discover test metadata เช่น [Fact] และ [Theory]
13. test ที่ถูก skip/filter จะไม่เข้าสู่ test body
```

xUnit discover จาก compiled assembly ไม่ได้กลับมาอ่าน `HealthEndpointTests.cs` แบบ interpreter การเห็นชื่อ method ใน detailed logger มาจาก metadata ที่ compiler ใส่ไว้ใน assembly

### ช่วงที่ 4: สร้าง fixture และ test class

สำหรับ test ที่ใช้ `IClassFixture<WebApplicationFactory<Program>>`:

```text
14. xUnit เห็น fixture type WebApplicationFactory<Program>
15. xUnit สร้าง factory instance
16. xUnit สร้าง HealthEndpointTests instance
17. ส่ง factory reference เข้า constructor
18. constructor เก็บ reference ลง _factory
19. xUnit เรียก method ที่มี [Fact]
```

`Program` ใน Generic ไม่ใช่ runtime value แต่เป็น type ที่ช่วย factory หา entry-point assembly ของ SUT

### ช่วงที่ 5: เริ่ม ASP.NET Core application ใน TestServer

เมื่อ test เรียก:

```csharp
_factory.CreateClient(...)
```

จึงเกิด application startup:

```text
20. WebApplicationFactory bootstrap application จาก Program entry point
21. CreateBuilder(args) เตรียม host, configuration, logging และ DI
22. AddControllers() ลงทะเบียน controller services
23. Build() ประกอบ WebApplication
24. Use... และ MapControllers() ประกอบ pipeline/endpoints
25. TestServer พร้อมรับ request และ factory คืน HttpClient
```

ในตัวอย่างที่ใช้ TestServer นี้ `dotnet test` ไม่ใช้ `launchSettings.json` เพื่อเปิด Kestrel profile ตาม `dotnet run`, ไม่จอง port จาก `applicationUrl` และไม่ต้องใช้ development certificate

### ช่วงที่ 6: Request และ assertion

```text
26. GetAsync("/health") สร้างและส่ง HTTP request
27. HttpClient handler ส่ง request เข้า TestServer ใน process
28. middleware/routing หา Controller และ Action ที่ตรงกัน
29. Action คืน C# object
30. ASP.NET Core serialize object เป็น JSON response
31. await นำ HttpResponseMessage ที่เสร็จแล้วมาใส่ response
32. assertion ตรวจ status code
33. ReadFromJsonAsync<HealthResponse>() แปลง JSON เป็น record instance
34. assertion ตรวจ body.Status
35. Task ของ test เสร็จ แล้ว xUnit ตัดสิน PASS/FAIL
36. เมื่อ class fixture หมดอายุ factory ปิด application/TestServer และ dispose resource
```

สรุปเส้นทางไฟล์และ runtime:

```text
global.json
-> Test.csproj
-> API.csproj ผ่าน ProjectReference
-> compile API/Test assemblies
-> xUnit discover [Fact] จาก test assembly
-> fixture/constructor
-> Program entry point ผ่าน WebApplicationFactory
-> TestServer
-> Controller
-> response/assertion
```

## `async`, `Task` และ `await` ใน test

`HttpClient.GetAsync()` คืน `Task<HttpResponseMessage>` เพราะ response ยังไม่พร้อมทันที:

```csharp
var response = await client.GetAsync("/health");
```

`await` รอแบบไม่ block thread ตามรูปแบบ synchronous ตรง ๆ แล้วนำ `HttpResponseMessage` ที่เสร็จมาให้ตัวแปร `response` ส่วน test method คืน `Task` เพื่อให้ xUnit รอจน test และ assertions ทำงานเสร็จ

## record ไม่ใช่ field

```csharp
private record class HealthResponse(string Status);
```

บรรทัดนี้ประกาศ nested type แต่ยังไม่สร้าง instance ต่างจาก:

```csharp
private string _data = "ok";
```

ซึ่งประกาศ field และกำหนดค่า การสร้าง `HealthResponse` instance ใน test เกิดจาก JSON deserializer:

```csharp
ReadFromJsonAsync<HealthResponse>()
```

JSON web defaults จับ `status` กับ C# property `Status` แบบไม่สนตัวพิมพ์เล็ก/ใหญ่

## `[Fact]`, `[Theory]` และจำนวน test

- `[Fact]` ทำเครื่องหมาย method ที่เป็น test case เดี่ยว
- `[Theory]` ใช้ test logic เดียวกับข้อมูลหลายชุด แต่ละข้อมูลอาจกลายเป็นคนละ test case
- `dotnet test` ที่ไม่มี filter จะรันทุก test case ที่ discover ได้ใน project เป้าหมาย
- `[Fact(Skip = "เหตุผล")]` ถูก discover แต่รายงานเป็น skipped
- อย่าพึ่งลำดับระหว่าง test cases; แต่ละ test ควรเตรียมเงื่อนไขและตรวจผลของตัวเอง

## ทดสอบว่าจับคำตอบผิดได้จริงไหม {#negative-control}

การตรวจแบบ **Negative control** คือสร้างกรณีที่รู้ล่วงหน้าว่าต้องไม่ผ่าน เช่น ให้ API จำลองตอบ `status = "down"` ขณะที่ชุดทดสอบยังคาด `"ok"` ผลที่คาดคือรหัส 200 ผ่าน แต่ค่าที่สองผิด

```text
Expected: "ok"
Actual:   "down"
```

ถ้ากรณีนี้ผ่าน ให้ตรวจว่าชุดทดสอบที่รันมีชื่อเมธอดที่ต้องการจริงและถึงบรรทัดที่เปรียบเทียบแล้ว คำว่า Passed รวมทั้งโครงการยังบอกไม่ได้ว่าตรวจเรื่องนี้ครบ

## ทำไมรายงาน SQLite พังเฉพาะตอนยังไม่มีข้อมูล {#sqlite-dapper-empty-group}

ห้องสมุดต้องการดูจำนวนหนังสือรายชั้น ชั้น A มีสองรายการรวม 5 เล่ม ชั้น B มีรายการที่บันทึกไว้ 0 เล่ม ส่วนชั้น C ยังไม่มีรายการเลย ถ้าใช้ `GROUP BY` เพื่อรวมยอดตามชั้น ผลของ B จะมีหนึ่งแถวที่ยอดเป็นศูนย์ ส่วน C จะได้รายการว่าง

บางครั้ง C กลับเกิดข้อผิดพลาดเรื่อง constructor ก่อนถึง `Assert.Empty` เพราะ Dapper ตัวช่วยแปลงผล SQL เป็นออบเจ็กต์ C# ต้องเลือกวิธีสร้างออบเจ็กต์จากชื่อและชนิดคอลัมน์ที่ตัวอ่านรายงาน เมื่อผลว่าง นิพจน์อย่าง `SUM(...)` อาจถูกรายงานเป็น `System.Byte[]` ทำให้จับคู่กับ constructor ที่รับ `long` ไม่ได้ ข้อความนี้ยังสรุปไม่ได้ว่าตารางเก็บยอดเป็นข้อมูลไบนารี

ลองสร้างไฟล์ `ShelfTests.cs` ในโปรเจกต์ xUnit ที่มีแพ็กเกจ `Dapper` และ `Microsoft.Data.Sqlite` ตัวอย่างเปิดฐานในหน่วยความจำและใช้ข้อมูลสมมติในคำสั่งเดียว

```csharp
using Dapper;
using Microsoft.Data.Sqlite;
using Xunit;

public class ShelfTests
{
    public record ShelfTotal(string Shelf, long Books)
    {
        public ShelfTotal() : this("", 0) { }
    }

    [Fact]
    public void DistinguishMissingShelfFromZeroBooks()
    {
        using var db = new SqliteConnection("Data Source=:memory:");
        db.Open();
        const string sql = """
            WITH items(shelf, copies) AS (VALUES ('A', 2), ('A', 3), ('B', 0))
            SELECT shelf AS Shelf, SUM(copies) AS Books
            FROM items WHERE shelf = @shelf GROUP BY shelf
            """;

        Assert.Empty(db.Query<ShelfTotal>(sql, new { shelf = "C" }));
        Assert.Equal(new ShelfTotal("B", 0),
            Assert.Single(db.Query<ShelfTotal>(sql, new { shelf = "B" })));
        Assert.Equal(new ShelfTotal("A", 5),
            Assert.Single(db.Query<ShelfTotal>(sql, new { shelf = "A" })));
    }
}
```

`ShelfTotal()` เปิดทางให้ Dapper สร้างออบเจ็กต์โดยไม่ต้องส่งค่าเข้า constructor แล้วจับคู่ชื่อหลัง `AS` กับพร็อพเพอร์ตี `Shelf` และ `Books` ตรวจทั้งชื่อชั้นและยอด 5 ด้วย เพราะถ้าใส่ชื่อคอลัมน์ผิด ยอดเริ่มต้น 0 อาจทำให้กรณี B ผ่านโดยบังเอิญ การจับข้อผิดพลาดทั้งหมดแล้วคืนรายการว่างจะทำให้แยกฐานอ่านไม่ได้ออกจากชั้น C ไม่ได้

ตรวจพฤติกรรมการจับคู่กับผลทดสอบ xUnit ในเครื่องและคำอธิบาย `DefaultTypeMap.FindConstructor` ใน Dapper 2.1.100 กับ `SqliteDataReader.GetFieldType` ใน Microsoft.Data.Sqlite 10.0.16 เมื่อ 30 ธันวาคม 2026 ตัวอย่างชั้นหนังสือแสดงผลที่คาดไว้ ยังไม่ได้รันโค้ดชุดนี้แยกต่างหาก

## จุดที่มักงง

- `IClassFixture<T>` บอก xUnit ให้เตรียม fixture แต่ไม่ได้เติม field ให้อัตโนมัติ ต้องรับทาง constructor และ assign reference
- `WebApplicationFactory` มาจาก NuGet package `Microsoft.AspNetCore.Mvc.Testing` ไม่ได้มาจาก xUnit
- `using` ไม่ได้ติดตั้ง package
- `ProjectReference` เป็นทางเดียวจาก test ไป API
- `CreateClient()` ยังไม่ใช่ HTTP request; request เริ่มเมื่อเรียก `GetAsync()`, `PostAsync()` หรือ method ส่ง request อื่น
- Integration test ผ่านไม่ได้แปลว่า production port, reverse proxy, TLS certificate หรือ deployment ผ่าน
- test ที่ตรวจแค่ `200` ยังไม่รับประกันว่า JSON body ถูกต้อง

## วิธีตรวจผลในสำเนาฝึก {#ลองทําเอง}

ในสำเนาฝึก เปลี่ยนเฉพาะ `Assert.Equal("ok", body.Status)` ให้คาดค่า `"down"` ถ้า endpoint ส่ง `"ok"` การตรวจ HTTP 200 ควรผ่านแต่การตรวจ body ควรล้มเหลว คืนค่าเดิมแล้วใช้ [คำสั่งสำหรับ test project](commands.md) ตรวจซ้ำ ถ้าผ่านทั้งสองรอบให้ตรวจว่าตัวรันพบ test นี้จริง

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ลูกค้าถามว่าผลผ่านแปลว่าระบบห้องสมุดพร้อมให้ใช้แล้วหรือยัง**

ผ่านเฉพาะการตอบของ API ในระบบทดสอบนี้ ทีมยังต้องตรวจทางเข้าเว็บจริงในสภาพแวดล้อมที่ได้รับอนุญาตและ [การเชื่อมต่อฐานข้อมูล](health-checks.md#health-flow) แยกกัน

**ทีมมี ProjectReference แล้วทำไมยังต้องใช้ WebApplicationFactory**

ตัวแรกทำให้ชุดทดสอบรู้จักชนิดข้อมูลใน API ส่วนตัวหลังใช้ข้อมูลอย่าง `Program` เพื่อประกอบแอปสำหรับทดสอบ การประกาศ `public partial class Program` เป็นวิธีหนึ่งที่ช่วยให้ชุดทดสอบมองเห็นชนิดนี้ได้

**ถ้าชุดทดสอบเห็น 200 แล้วอ่านข้อมูลไม่ได้ ควรเริ่มดูตรงไหน**

เทียบรูปแบบคำตอบกับ [ข้อตกลงของ API](../backend/concepts/api-contract.md) ก่อน ข้อความธรรมดาอย่าง `Healthy` เป็นคนละรูปแบบกับ JSON ที่ตัวอย่างคาดไว้ หากเจอกรณีนี้ให้ดูว่ากำลังทดสอบเส้นทางที่ถูกต้องหรือไม่

**ทำไมสองเมธอดใช้ตัวเตรียมระบบเดียวกันได้**

xUnit สร้างตัวเตรียมสภาพแวดล้อมหรือ Fixture ของคลาส ส่งผ่านตัวสร้างให้แต่ละเมธอดทดสอบเข้าถึงผ่าน `_factory` ได้ แต่ละรอบจึงควรเตรียมข้อมูลของตัวเองเพื่อไม่ต้องพึ่งลำดับการทำงาน

## สรุปจำสั้น ๆ

```text
ProjectReference = Test รู้จัก API
Mvc.Testing       = Factory + TestServer
IClassFixture     = xUnit เตรียมของใช้ร่วมใน test class
constructor       = ช่องรับ fixture reference
CreateClient      = เปิด app สำหรับ test และสร้าง client
GetAsync          = ส่ง request
ReadFromJsonAsync = แปลง JSON เป็น C# object
dotnet test       = SDK/project/build -> discovery -> fixture -> Program -> request -> assertion
```

## อ้างอิงทางการ

ตรวจคำอธิบายการทดสอบ HTTP กับคู่มือ ASP.NET Core 10, xUnit และ VSTest เมื่อ 30 ธันวาคม 2026 ยังไม่ได้สร้างโครงการหรือรันชุดทดสอบ HTTP ตัวอย่างนี้แยกต่างหาก

- [ขอบเขตการใช้ Fixture ร่วมกันใน xUnit](https://xunit.net/docs/shared-context)
- [ตัวเลือกของ dotnet test เมื่อใช้ VSTest](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test-vstest)
- [Integration tests in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
- [Unit testing C# with xUnit and dotnet test](https://learn.microsoft.com/dotnet/core/testing/unit-testing-csharp-with-xunit)
- [dotnet test](https://learn.microsoft.com/dotnet/core/tools/dotnet-test)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| การทดสอบ HTTP กับ xUnit | 2026-12-30 | 6 | 2027-06-30 |
| Dapper กับ SQLite | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
