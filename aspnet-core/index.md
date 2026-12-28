# ASP.NET Core Learning Hub

หน้านี้รวมความรู้พื้นฐานสำหรับสร้าง HTTP API ด้วย C#, .NET และ ASP.NET Core

## เริ่มอ่านจากตรงไหน

ก่อนเริ่ม ถ้ายังไม่คุ้น HTTP อ่าน [Web Service, Web API และ REST](../backend/concepts/web-service-and-web-api.md) เพื่อดูภาพรวมก่อน

<!-- tutorial:start -->

1. [Foundations & Project Structure](foundations-and-project-structure.md) — แยก C#/.NET/ASP.NET Core, SDK/Runtime/Target Framework และตามทางเดินของคำขอ
2. [Integration Test ด้วย xUnit และ WebApplicationFactory](integration-testing-with-xunit.md) — ตรวจการตอบกลับของ API ตั้งแต่ตั้งค่าโปรเจกต์ถึงจุดที่ยืนยันผล

<!-- tutorial:end -->

เปิด [คำสั่ง dotnet CLI](commands.md) เมื่อต้องสร้างหรือรันโปรเจกต์ ถ้ายังไม่มีชุดทดสอบ ให้เริ่มที่ [สร้าง xUnit test project](commands.md#สร้าง-xunit-test-project) แล้วกลับไปบท Integration Test

อ่านประกอบเมื่อทดสอบผ่าน HTTPS: [HTTPS, TLS และ Certificate](../backend/concepts/https-tls-certificate.md) — ภาพรวมความเชื่อถือก่อน HTTP request ไปถึง Controller

## ภาพจำสั้น ๆ

```text
C#           = ภาษาที่เราใช้เขียน
.NET         = platform, runtime, libraries และเครื่องมือ
ASP.NET Core = web framework บน .NET
dotnet CLI   = command-line tool สำหรับสร้าง restore build test และ run
```

## ขอบเขตของชุดนี้

ชุดนี้ปูพื้นฐาน controller-based Web API และโครงสร้าง project ก่อน ยังไม่ลง database, authentication หรือ production deployment
