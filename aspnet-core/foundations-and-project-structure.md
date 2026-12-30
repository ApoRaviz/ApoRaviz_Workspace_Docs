---
title: จากหน้าสถานะถึงโค้ด C# และโครงสร้าง ASP.NET Core
description: ตามคำขอ GET /health ไปที่ Program.cs และ Controller ก่อนดูว่า SDK, Runtime และไฟล์ต่าง ๆ เกี่ยวข้องกันอย่างไร
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[ASP.NET Core](index.md) <span> / </span> พื้นฐานและโครงสร้าง API

</div>

# เปิดหน้าสถานะแล้วโค้ด C# ส่วนไหนทำงาน {#c-net-และ-asp-net-core-foundations-project-structure}

> **สรุปใน 1 นาที**<br>
> `Program.cs` เตรียมโปรแกรมและกำหนดว่าจะรับคำขอที่ไหน เมื่อเบราว์เซอร์ขอสถานะที่ `/health` โปรแกรมจึงเรียกโค้ดที่รับผิดชอบเส้นทางนี้ แล้วแปลงคำตอบเป็นข้อมูลที่เบราว์เซอร์อ่านได้

## จากหน้าจอของนิดไปถึงคำตอบ {#follow-health}

นิดดูแลเว็บห้องสมุด ทีมส่งที่อยู่สำหรับตรวจว่าโปรแกรมทดสอบเปิดอยู่ให้เธอ เมื่อเปิดที่อยู่นั้น เธอเห็นข้อความ `{"status":"ok"}` แทนหน้าหนังสือ ที่อยู่ที่เธอเปิดคือ [API](../backend/concepts/web-service-and-web-api.md) ช่องทางที่โปรแกรมใช้รับคำขอและตอบข้อมูลโดยตรง

```text
นิดเปิดที่อยู่ที่ลงท้ายด้วย /health
  ↓
เบราว์เซอร์ขออ่านสถานะด้วย GET /health
  ↓
ASP.NET Core หาเส้นทางที่ลงทะเบียนไว้
  ↓
HealthController เรียก Get() แล้วคืนข้อมูลสถานะ
  ↓
เบราว์เซอร์ได้รับรหัส 200 และข้อความ {"status":"ok"}
```

ตัวอย่างนี้กำหนดให้โปรแกรมตอบคำว่า `ok` เอง ยังไม่มีการเปิดฐานข้อมูล ถ้านิดอยากรู้ว่าจะยืมหนังสือได้หรือยัง ต้องดู [การตรวจที่เรียกฐานข้อมูลด้วย](health-checks.md#health-flow) และตรวจงานยืมตามสิทธิ์ของบัญชีอีกขั้น

**เปิดแค่สองจุดก็พอตามคำขอนี้ได้** ดู [การเตรียมระบบใน Program.cs](#อ่าน-program-cs) แล้วเปิด [โค้ด HealthController](#controller-และ-attributes) ถ้ามีข้อสงสัยเรื่องชื่อไฟล์หรือเวอร์ชันค่อยกลับมาอ่านส่วนต่อไป

## ภาพจำก่อน

นึกถึงสามจังหวะของการทำงาน

| จังหวะ | ใครทำอะไร |
| --- | --- |
| ทีมเตรียมโปรแกรม | เขียนด้วยภาษา C# แล้วใช้เครื่องมือ .NET สร้างโปรแกรมจากไฟล์ที่เขียน |
| เปิดโปรแกรมทดสอบ | ส่วนที่ใช้รันโปรแกรมเริ่มทำงาน โค้ดใน `Program.cs` เตรียมทางรับคำขอ |
| นิดเปิดหน้าสถานะ | ASP.NET Core ส่งคำขอให้ตัวรับที่ชื่อ Controller เลือกโค้ดตามเส้นทางและวิธีขอ จากนั้นจัดรูปคำตอบ |

## C#, .NET และ ASP.NET Core ต่างกันอย่างไร

| คำ | ความหมาย | ตัวอย่างที่เห็น |
| --- | --- | --- |
| C# | ภาษาที่ใช้เขียนโปรแกรม | คำสั่งในไฟล์ `.cs` เช่น `return` |
| .NET | แพลตฟอร์มสำหรับพัฒนาและรันโปรแกรม | ชุดเครื่องมือสำหรับสร้างโปรแกรมและไลบรารีที่นำมาใช้ได้ |
| ASP.NET Core | ชุดเครื่องมือบน .NET สำหรับเว็บและ API | เลือกโค้ดรับคำขอและจัดรูปคำตอบ |
| `dotnet` | เครื่องมือรับคำสั่งผ่านข้อความ หรือ CLI | `new`, `restore`, `build`, `test` และ `run` |

การเลือก `.NET 10.0` ในช่อง Framework ของ Visual Studio กำหนดให้โครงการใช้ `net10.0` เป็นรุ่นเป้าหมาย เครื่องพัฒนาต้องมีเครื่องมือที่รองรับรุ่นนั้นด้วย

## SDK, Runtime และ Target Framework

| คำ | ใช้ตอบคำถาม | เปิดดูจากที่ไหน |
| --- | --- | --- |
| SDK | เครื่องมือที่เลือกใช้สร้างและทดสอบโปรแกรมคือรุ่นไหน | `dotnet --version` จากโฟลเดอร์งาน |
| Runtime | เครื่องนี้มีส่วนที่ใช้รันโปรแกรมรุ่นไหนบ้าง | `dotnet --list-runtimes` |
| Target Framework | โครงการเลือกใช้ความสามารถของรุ่นไหน | ค่า `<TargetFramework>` ในไฟล์โครงการ `.csproj` |

ตัวอย่างเช่น SDK `10.0.302` ใช้สร้างโครงการที่ตั้งเป้า `net10.0` ได้ ตัวเลขสองชุดนี้ระบุคนละสิ่ง เครื่องปลายทางต้องมี Runtime ที่เข้ากันได้หากทีมส่งเฉพาะแอป หรือทีมอาจเลือกส่งแอปพร้อม Runtime ซึ่งเรียกว่า self-contained

## `global.json` ทำหน้าที่อะไร

`global.json` เป็นไฟล์ที่ทีมใช้กำหนดกติกาเลือกรุ่น SDK ให้โฟลเดอร์งานนี้และโฟลเดอร์ย่อย ตัวอย่างไฟล์

```json
{
  "sdk": {
    "version": "10.0.302",
    "rollForward": "latestPatch"
  }
}
```

เมื่อพิมพ์คำสั่ง `dotnet` ระบบเริ่มหา `global.json` จากโฟลเดอร์ที่ยืนอยู่แล้วย้อนขึ้นไปหาโฟลเดอร์แม่ ส่วน MSBuild ที่รับหน้าที่สร้างโปรแกรมจะค้นจากโฟลเดอร์ของชุดโครงการ (solution) หรือโครงการตามสิ่งที่กำลังสร้าง

**ถ้าสองเครื่องเห็นคนละรุ่น** ให้เทียบตำแหน่งที่พิมพ์คำสั่งก่อน ชี้ไปที่ `.csproj` ด้วยเส้นทางเต็มจากอีกโฟลเดอร์อาจเลือก SDK ต่างจากตอนยืนในโฟลเดอร์งาน ลอง [อ่านผลคำสั่งตรวจรุ่น](commands.md#cli-first-look) ก่อนติดตั้งอะไรเพิ่ม

`latestPatch` เลือกรุ่นย่อยสูงสุดที่ติดตั้งไว้ในกลุ่มเดียวกันและไม่ต่ำกว่าที่ขอ ตัวอย่างนี้ยอมรับ `10.0.3xx` ตั้งแต่ `10.0.302` ขึ้นไป แต่จะไม่ขยับไปกลุ่ม `10.0.4xx` เอง ถ้าไม่มีรุ่นที่ใช้ได้จะเลือก SDK ไม่สำเร็จ

## NuGet restore ไม่ได้แปลว่าย้อนโค้ด

NuGet คือระบบจัดการแพ็กเกจของ .NET ส่วนการ restore คือการเตรียมสิ่งที่โครงการต้องใช้ก่อนสร้างโปรแกรม

```text
อ่าน project และ package references
-> คำนวณ dependency graph
-> ใช้ package cache หรือดาวน์โหลด package ที่ขาด
-> สร้างข้อมูลใน obj/ ที่ build ต้องใช้
```

จึงคล้ายส่วนหนึ่งของ `npm install` มากกว่าคำสั่ง Git restore และไม่ได้ย้อน source code ไปยังเวอร์ชันก่อนหน้า

แม้ `.csproj` จะไม่มี `<PackageReference>` ที่เขียนเอง Web SDK ก็ยังต้อง resolve framework references และสร้าง restore artifacts ให้พร้อม build

## Request flow ของ controller-based Web API

เมื่อนิดเปิดที่อยู่ ตัวอย่างนี้ใช้ Kestrel ซึ่งเป็นโปรแกรมที่รับการเชื่อมต่อเว็บ จากนั้นคำขอจะผ่านตัวประมวลผลระหว่างทางที่เรียกว่า **Middleware** เช่น ตัวที่พาเบราว์เซอร์ไปยังที่อยู่ HTTPS การเลือกทางตามที่อยู่และวิธีขอเรียกว่า **Routing** ปลายทางที่รับคำขอได้เรียกว่า **Endpoint**

```text
GET /health → Kestrel → ขั้นตรวจระหว่างทาง
                         ├─ ส่งกลับให้เปลี่ยนที่อยู่ → ยังไม่เรียก Get()
                         └─ พบปลายทางที่ตรง        → เรียก Get()
                                                       ↓
                                                ตอบข้อมูลเป็น JSON
```

คำว่า **Controller** หมายถึงคลาสที่รวมวิธีรับคำขอ แต่ละเมธอดที่รับคำขอเรียกว่า **Action** ในตัวอย่างนี้คือ `Get()` โค้ดคืนข้อมูลแบบ C# แล้ว ASP.NET Core แปลงข้อมูลเป็นข้อความ JSON เพื่อส่งกลับ กระบวนการแปลงนี้เรียกว่า serialize

## อ่าน `Program.cs`

ในตัวอย่างนี้ทีมเลือกใช้ Controller และเตรียมเส้นทางตอนเปิดโปรแกรม โครงแบบย่อของไฟล์เริ่มทำงานเป็นดังนี้

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

| บรรทัด | ความหมาย |
|---|---|
| `CreateBuilder(args)` | เตรียมค่าตั้งต้น ระบบบันทึกเหตุการณ์ และที่ลงทะเบียนบริการที่โค้ดต้องใช้ |
| `AddControllers()` | ลงทะเบียนบริการที่ทำให้ Controller ทำงานได้ |
| `Build()` | ประกอบแอปจากการตั้งค่าและบริการที่เตรียมไว้ |
| `UseHttpsRedirection()` | บอกให้เปลี่ยนจาก HTTP เป็น HTTPS เมื่อทราบพอร์ตปลายทาง |
| `UseAuthorization()` | ให้ระบบตรวจสิทธิ์ตามกติกาที่กำหนด ปลายทางต้องกำหนดสิทธิ์ที่ต้องการเอง |
| `MapControllers()` | ใช้ข้อมูลกำกับใน Controller เพื่อเปิดปลายทางตามเส้นทางที่ระบุ |
| `Run()` | เปิดบริการรอรับคำขอจนมีคำสั่งปิด |

ลำดับมีผลเพราะตัวประมวลผลหนึ่งอาจตอบทันที หรือเรียก `next` เพื่อส่งงานไปขั้นต่อไป คำตอบจะผ่านขั้นที่ส่งต่อย้อนกลับออกมา

## Controller และ attributes

เปิดไฟล์ `src/MyApi/Controllers/HealthController.cs` ในตัวอย่างห้องสมุด อ่านจากบรรทัดที่มีเครื่องหมาย `[ ]` ก่อน เครื่องหมายนี้ใช้กำกับข้อมูลเพิ่มเติมให้คลาสและเมธอด เรียกว่า **Attribute**

```csharp
using Microsoft.AspNetCore.Mvc;

namespace MyApi.Controllers;

[ApiController]
[Route("health")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "ok" });
}
```

1. `[Route("health")]` กำหนดเส้นทาง `/health` ส่วน `[HttpGet]` ระบุว่าจะรับเมื่อขออ่านด้วย GET
2. `ControllerBase` มีคำสั่งช่วยตอบกลับอย่าง `Ok(...)` ซึ่งระบุรหัสสำเร็จ 200 ส่วน `IActionResult` คือชนิดผลลัพธ์ของ Action
3. `new { status = "ok" }` คือตัวข้อมูลที่ส่งให้ระบบจัดรูป ในตัวอย่างที่ตอบ JSON นิดจึงเห็น `{"status":"ok"}`

`[ApiController]` เปิดพฤติกรรมที่ช่วยงาน API เช่น ตอบข้อผิดพลาดอัตโนมัติเมื่อข้อมูลที่รับไม่ผ่านกติกาตรวจสอบ ส่วนโครงการที่ใช้ `[Route("[controller]")]` จะนำชื่อคลาสมาตัดคำท้าย `Controller` เพื่อสร้างเส้นทาง เช่น `ProductsController` ได้ `/Products`

ถ้าเปิดแล้วเห็น 200 แต่ผลต่างจากที่คาด ให้ดูข้อมูลที่ส่งกลับจริงควบคู่กับรหัส [ดูตัวอย่างชุดทดสอบที่ตรวจแยกสองอย่าง](integration-testing-with-xunit.md#read-test)

## Generic แบบย่อ

<details>
<summary>เปิดดูเมื่อเจอเครื่องหมาย &lt; &gt; ในโค้ด เช่น IEnumerable&lt;Product&gt;</summary>

`IEnumerable<Product>` หมายถึงลำดับของข้อมูลที่แต่ละตัวเป็นชนิด `Product` การระบุชนิดที่จะใช้กับโครงเดียวกันในวงเล็บมุมเรียกว่า Generic เช่นโค้ดที่ต้องการคืนชนิดเดียวกับที่รับเข้ามา

```csharp
T Keep<T>(T value)
{
    return value;
}
```

เมื่อเรียก `Keep<int>(42)`, `T` ถูกแทนด้วย `int` สำหรับการเรียกนั้น จึงบังคับทั้ง parameter และ return type ให้สัมพันธ์กัน

Generic ไม่ควรถูกใช้เพียงเพื่อทำให้ code ดูยืดหยุ่น ข้อเสียเมื่อใช้เกินจำเป็นคือ signature อ่านยากขึ้น, error message ซับซ้อนขึ้น, constraint อาจต้องเพิ่ม และบางกรณี concrete type หรือ overload ธรรมดาสื่อ intent ได้ชัดกว่า

</details>

## Property, computed property, nullable และ LINQ

<details>
<summary>อ่านตัวอย่างข้อมูลอุณหภูมิจากโครงการสาธิต</summary>

```csharp
public DateOnly Date { get; set; }
public int TemperatureC { get; set; }
public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
public string? Summary { get; set; }
```

- `{ get; set; }` คือ property ที่อ่านและเขียนได้
- `=>` ตรง property คือค่าที่คำนวณตอนอ่าน ไม่มี storage แยกของตัวเอง
- `string?` ยอมให้ค่าเป็น `null` เมื่อ nullable reference types เปิดอยู่
- LINQ เช่น `.Select(...)` แปลงสมาชิกแต่ละตัวในลำดับข้อมูล ส่วน `.ToArray()` อ่านผลมาเก็บเป็นอาร์เรย์

</details>

## File Map

ในโครงการฝึกนี้ ทีมเก็บต้นฉบับไว้ใต้ `src/MyApi` และเปิดโปรแกรมจากโฟลเดอร์ `dotnet-workspace` แม่แบบที่สร้างจริงอาจให้ไฟล์ตัวอย่างคนละชื่อ

### ภาพรวมเป็นต้นไม้

```text
dotnet-workspace/
├─ global.json
└─ src/
   └─ MyApi/
      ├─ MyApi.csproj
      ├─ Program.cs
      ├─ Controllers/
      │  └─ HealthController.cs
      ├─ ExampleModel.cs
      ├─ appsettings.json
      ├─ appsettings.Development.json
      ├─ Properties/
      │  └─ launchSettings.json
      ├─ MyApi.http
      ├─ obj/
      └─ bin/
```

### ไฟล์/โฟลเดอร์ → หน้าที่

| ไฟล์/โฟลเดอร์ | หน้าที่ |
|---|---|
| `global.json` | เลือก SDK สำหรับพื้นที่ใต้ตำแหน่งที่วางไฟล์ |
| `.csproj` | นิยามว่า project สร้างอย่างไร ใช้ SDK ใดและ target Framework ใด |
| `Program.cs` | จุดเริ่มต้นและจุดประกอบ ASP.NET Core application |
| `Controllers/` | รับ HTTP request ผ่าน Controller/Action และ attribute routing |
| model `.cs` | class หรือ record ที่นิยามรูปร่างข้อมูล |
| `appsettings*.json` | configuration ของ application โดยไฟล์ตาม environment สามารถ override ค่าฐานได้ |
| `Properties/launchSettings.json` | local launch profiles สำหรับ tooling เช่น URL และ environment ตอน `dotnet run` |
| `.http` | คำขอตัวอย่างสำหรับโปรแกรมแก้โค้ด ไม่ถูกส่งตอนเปิดแอป |
| `obj/` | restore/build intermediate artifacts สร้างใหม่ได้ ไม่ใช่ source of truth |
| `bin/` | build output เช่น DLL สร้างใหม่ได้ ไม่ใช่ source of truth |

`.http` file ลบได้ถ้าไม่ใช้ แต่การลบต้องเป็นการตัดตัวอย่าง request ออก ไม่ได้เปลี่ยน route ใน application

## Configuration layering

ถ้าชื่อค่าซ้ำกัน ให้ดูลำดับแหล่งที่มา ค่าชื่อเดียวกันจากบรรทัดล่างจะแทนค่าก่อนหน้า นี่คือลำดับหลักของค่าตั้งต้นในแอปที่ใช้ `WebApplication.CreateBuilder(args)` และยังไม่ได้สลับแหล่งค่าเอง

```text
appsettings.json
-> appsettings.{Environment}.json override
-> User Secrets ในโหมด Development เมื่อกำหนดไว้
-> environment variables override
-> command-line arguments override
```

`launchSettings.json` ใช้กับ local tooling และไม่ได้ถูก publish เป็น production configuration source โดยตรง ส่วน `AllowedHosts` เกี่ยวกับ Host header filtering ไม่ใช่ CORS allow-list

## ตอน `dotnet run` เริ่มจากไฟล์ไหนก่อน

คำตอบสั้นคือ **เริ่มที่ `global.json`/`.csproj` ในชั้นเครื่องมือ แล้วเริ่ม code application ที่ `Program.cs`** แต่ระบบไม่ได้เปิด source files ตามลำดับตรง ๆ ทุกครั้ง ต้องแยกสองช่วง

### ช่วงที่ 1 · เตรียมเครื่องมือและเปิดโปรแกรม {#ช่วงที่-1-dotnet-เตรียม-project-และ-process}

```text
1. เลือก SDK โดยใช้กติกาใน global.json ถ้ามี
2. อ่าน .csproj เพื่อรู้ Web SDK, Target Framework และวิธี build/run project
3. อ่าน launchSettings.json ของ profile ที่เลือก เพื่อเตรียม URL/environment variables
4. ถ้าไม่ได้ใช้ --no-build: restore/build และ compile source .cs เป็น assembly
5. ถ้าใช้ --no-build: ข้าม build/restore แล้วใช้ assembly เดิมใน bin/
6. เปิด process ของ application
```

`launchSettings.json` จึงถูก tooling ใช้ **ก่อน** application เริ่ม แต่ไม่ใช่ entry point ของ C# code

### ช่วงที่ 2 · ประกอบแอป {#ช่วงที่-2-application-startup}

```text
1. runtime เข้า compiler-generated Main จาก top-level statements ใน Program.cs
2. CreateBuilder(args) เตรียม host, logging, DI และโหลด configuration
3. appsettings.json เป็นค่าฐาน
4. appsettings.{Environment}.json override ตาม environment
5. รวมค่า User Secrets ถ้ามี ตามด้วยค่าจากระบบและบรรทัดคำสั่ง
6. AddControllers() ลงทะเบียนความสามารถของ Controller ใน DI/services
7. Build() ประกอบ WebApplication
8. Use... และ MapControllers() ประกอบ request pipeline/endpoints ตามลำดับ code
9. Run() เริ่ม Kestrel และรอ request
```

template สมัยใหม่ไม่เขียน `static Main()` ให้เห็น เพราะ C# top-level statements ใน `Program.cs` ถูก compiler สร้างเป็น entry-point method ให้

## Top-level statements และ `public partial class Program`

รูปแบบ C# ดั้งเดิมเขียน entry point ไว้ใน class และ `Main()`:

```csharp
public class Program
{
    public static void Main(string[] args)
    {
        Console.WriteLine("Hello");
    }
}
```

top-level statements ย่อให้เขียนคำสั่งระดับบนสุดได้โดยไม่ต้องเขียน class/`Main()` เอง:

```csharp
Console.WriteLine("Hello");
```

compiler ยังคงสร้าง entry-point `Program` ให้อยู่เบื้องหลัง ดังนั้น `args` ใน `WebApplication.CreateBuilder(args)` ยังมาจาก entry point ไม่ใช่ global variable

เมื่อ integration test อยู่คนละ project และต้องใช้ `WebApplicationFactory<Program>`, test project ต้องเข้าถึง `Program` type ได้ วิธีหนึ่งคือประกาศใต้ top-level statements ทั้งหมด:

```csharp
public partial class Program
{
}
```

- `public` เปิด type ให้ project อื่นที่มี ProjectReference เข้าถึงได้
- `partial` รวม declaration หลายส่วนให้เป็น class เดียว
- การประกาศนี้ไม่ได้เปิดโปรแกรมเพิ่ม
- type declaration ที่อยู่ใต้ `app.Run()` ไม่ได้หมายความว่ามันทำงานหลังโปรแกรมปิด ตัวแปลภาษาจะอ่านต้นฉบับก่อนสร้างไฟล์โปรแกรม

อ่าน flow การใช้งานจริงต่อที่ [ASP.NET Core Integration Test ด้วย xUnit และ WebApplicationFactory](integration-testing-with-xunit.md)

## Namespace, using และ dependency

namespace คือชื่อที่รวมกลุ่มชนิดข้อมูลและคลาส ตัวอย่างด้านล่างย่อเฉพาะส่วนแสดงชื่อคลาส

```csharp
namespace MyApi.Controllers;

public class HealthController
{
}
```

ชื่อเต็มของ type คือ `MyApi.Controllers.HealthController` การวางไฟล์ใน `Controllers/` ให้ตรง namespace เป็น convention ที่ช่วยค้นหา แต่ compiler ไม่บังคับว่า folder กับ namespace ต้องตรงกัน

`using` ทำให้เรียกชื่อ type ได้สั้นลง:

```csharp
using Microsoft.AspNetCore.Mvc;
```

มันไม่ดาวน์โหลด package และไม่เพิ่ม project/assembly reference ถ้า dependency ยังไม่มี ต่อให้เขียน `using` ถูก namespace ก็ compile ไม่ผ่าน

dependency อาจมาจากหลายแหล่ง:

```text
.NET shared framework / SDK reference
NuGet PackageReference
ProjectReference
assembly reference อื่น
```

เมื่อ `.csproj` เปิด `<ImplicitUsings>enable</ImplicitUsings>`, SDK จะสร้างไฟล์ประมาณ `obj/<Configuration>/<TargetFramework>/*.GlobalUsings.g.cs` ซึ่งมี `global using` ชุดพื้นฐานให้ทุก source file ใน project ใช้ ชุดจริงขึ้นกับ SDK เช่น `Microsoft.NET.Sdk.Web` เพิ่ม namespace web พื้นฐานบางส่วน แต่ไม่ได้รับประกันว่าจะมีทุก namespace เช่น MVC

```text
dependency/reference = ทำให้ type มีอยู่ให้ compiler ใช้
using/global using    = ทำให้เรียกชื่อ type ที่มีอยู่แล้วได้สั้นลง
```

## `:` กับ class และ interface

เครื่องหมาย `:` หลังชื่อคลาสนี้บอกว่าคลาสสืบทอดจากอะไรหรือทำตามข้อกำหนดใด ตัวอย่างต่อไปนี้แสดงเฉพาะส่วนหัว

```csharp
public class Dog : Animal
```

เมื่อ `Animal` เป็นคลาส คำประกาศนี้บอกการสืบทอดคุณสมบัติจากคลาสนั้น ส่วนกรณีถัดไปใช้ชื่อข้อกำหนด

```csharp
public class FileService : IDisposable
```

ถ้า `IDisposable` เป็น interface หมายถึง class นี้ implement ข้อตกลงของ interface

C# class สืบทอด base class ได้หนึ่งตัว แต่ implement interface ได้หลายตัว:

```csharp
public class Dog : Animal, IDisposable, IComparable<Dog>
```

ชื่อ interface มักขึ้นต้นด้วย `I` ตาม convention แต่ compiler ตัดสินจากชนิดที่ประกาศจริง ไม่ได้ดูตัวอักษรแรกของชื่อ

## record, field และ instance

ในตัวอย่างภายในคลาสทดสอบ บรรทัดนี้ประกาศแบบข้อมูลใหม่ แต่ยังไม่ได้สร้างข้อมูลจริงตามแบบนั้น

```csharp
private record class HealthResponse(string Status);
```

`record` ที่ไม่เขียน `struct` คือ record class หรือ reference type รูปแบบ positional ด้านบนช่วยสร้าง constructor, property `Status`, value equality, `ToString()` และความสามารถด้านข้อมูลอื่นให้

ต่างจาก field declaration:

```csharp
private string _data = "ok";
```

ซึ่งใช้ type `string`, ประกาศ field `_data` และ assign ค่า ในอีกกรณีหนึ่ง เมื่อต้องการสร้างข้อมูลตามแบบ record จะเขียนได้ดังนี้

```csharp
var response = new HealthResponse("ok");
```

หรือให้ JSON deserializer สร้างให้:

```csharp
var response = await content.ReadFromJsonAsync<HealthResponse>();
```

record เหมาะกับข้อมูลที่สนใจค่าภายใน แต่ไม่ควรเลือกเพียงเพราะ syntax สั้น ต้องดู intent, mutability และ equality ที่ต้องการด้วย

### ตอน request แรกมาถึง

```text
Kestrel
-> middleware ตามลำดับใน Program.cs
-> routing/endpoint ที่ MapControllers() เตรียมไว้
-> สร้าง/resolve Controller และ dependency ที่ต้องใช้
-> เรียก Action ที่ route ตรงกัน
-> serialize ผลเป็น HTTP response เช่น JSON
```

ดังนั้นตอน server เริ่ม `AddControllers()` และ `MapControllers()` ยังไม่เรียก `Get()` เพราะต้องรอคำขอที่ตรงกับเส้นทางและวิธีขอก่อน

## จุดที่มักงง

- SDK ไม่ใช่ .NET ทั้งหมด แต่เป็นชุดเครื่องมือสำหรับพัฒนา
- Target Framework ไม่ใช่เลข SDK ที่บังคับให้ตรง patch ทุกหลัก
- NuGet restore ไม่ได้ย้อน source code
- โค้ดตัวอย่างคืนข้อมูลแบบ C# แล้วระบบจึงแปลงเป็น JSON
- `launchSettings.json` ไม่ใช่ configuration หลักของ production
- `bin/` และ `obj/` เป็น generated output ควร ignore ใน Git
- Middleware อาจตอบ response ก่อนถึง Controller ได้ เช่น HTTPS redirect

## เปิดแล้วได้ 404 ควรตรวจอะไร {#ลองทําเอง}

ใช้โค้ดตัวอย่างด้านบนตรวจได้โดยไม่ต้องเปิดบริการจริง ถ้าตรวจเว็บที่มีอยู่ ให้ใช้เฉพาะระบบทดสอบที่ได้รับอนุญาต

1. ดูในแท็บ Network ของเบราว์เซอร์ว่าเรียก API ตัวไหน ใช้ `GET` และลงท้ายด้วย `/health` ตรงกับตัวอย่างหรือไม่
2. ดู `[Route]` ที่คลาสกับ `[HttpGet]` ที่เมธอดร่วมกัน ถ้าโครงการจริงเติม `api/` ข้างหน้า ที่อยู่จะเปลี่ยนไป
3. ตรวจว่า `Program.cs` เปิดเส้นทางของ Controller ด้วย `MapControllers()` แล้ว ดูผลตอบกลับทั้ง 200 และ `status` ตามตัวอย่าง ถ้ายังเป็น 404 ให้เทียบรุ่นที่กำลังเปิดกับไฟล์ที่กำลังอ่านก่อนปรับโค้ด

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทีมถามว่าเพิ่ม `AddControllers()` แล้วทำไมเปิดไม่ได้**

คำสั่งนั้นเตรียมบริการให้ Controller ทำงาน ส่วน `MapControllers()` เชื่อมทางเข้ากับ Controller ที่มีข้อมูลกำกับเส้นทาง ตัวอย่างนี้ต้องมีทั้งสองจุด ถ้าเป็นโครงการที่ใช้ Minimal API ให้ดูวิธีประกาศทางเข้าของโครงการนั้น เช่น `MapGet`

**ผู้ใช้ถามว่าเห็นคำว่า ok แล้วจะยืมหนังสือได้เลยไหม**

ยืนยันได้ว่าปลายทางนี้ตอบตามคาด ส่วนข้อมูลหนังสือและสิทธิ์ของผู้ใช้ยังต้องตรวจเพิ่ม ลอง [เทียบผลเมื่อหยุดฐานทดสอบ](../backend/concepts/health-check.md#health-lab) ด้วยข้อมูลสมมติ

## สรุปจำสั้น ๆ

```text
SDK สร้าง -> Runtime รัน -> Target Framework กำหนด contract
Program.cs ประกอบ app -> middleware เดินตามลำดับ -> Controller คืน object -> framework แปลงเป็น JSON
source/config ต้องเก็บ -> bin/obj สร้างใหม่ได้
```

## อ้างอิงทางการ

ตรวจคำอธิบายการเลือกรุ่นและเส้นทางรับคำขอของ ASP.NET Core 10 กับเอกสารทางการเมื่อ 30 ธันวาคม 2026 ตัวอย่างผลจาก `/health` ใช้อธิบายการอ่านโค้ด ไม่ได้เปิดโปรแกรมหรือฐานข้อมูลจริง

- [การรับคำขอด้วย Controller](https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/routing?view=aspnetcore-10.0)
- [การสร้าง Web API](https://learn.microsoft.com/en-us/aspnet/core/web-api/?view=aspnetcore-10.0)
- [ลำดับแหล่งตั้งค่า](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0)
- [.NET `global.json` overview](https://learn.microsoft.com/dotnet/core/tools/global-json)
- [`dotnet restore`](https://learn.microsoft.com/dotnet/core/tools/dotnet-restore)
- [`dotnet run`](https://learn.microsoft.com/dotnet/core/tools/dotnet-run)
- [C# top-level statements](https://learn.microsoft.com/dotnet/csharp/fundamentals/program-structure/top-level-statements)
- [ASP.NET Core fundamentals](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง ASP.NET Core 10 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
