# NestJS Learning Hub

NestJS คือ backend framework สำหรับทำ API ด้วย TypeScript บน Node.js

ถ้า Angular คือระบบจัดบ้านฝั่งหน้าจอ NestJS ก็คล้ายระบบจัดบ้านฝั่งหลังบ้าน:

```text
Angular component/service/config
NestJS controller/service/module
```

แนวคิดหลายอย่างต่อยอดจาก Angular ได้ง่าย เพราะมี TypeScript, dependency injection และการแยก responsibility ชัด

## เริ่มเรียน

ถ้ายังไม่คุ้น runtime และคำสั่ง npm ให้เริ่มที่ [Node And npm Version Check](../nodejs/teach/06-node-npm-version-check.md) และทบทวน [Web Service, Web API และ REST](../backend/concepts/web-service-and-web-api.md) เพื่อรู้ว่า request/response ที่กำลังสร้างมีหน้าที่อะไร

<!-- tutorial:start -->

1. [Nest CLI และโครงสร้างโปรเจกต์ที่สร้างมา](nest-cli-project-structure.md) — เห็น File Map และจุดเริ่ม application
2. [Module](concepts/module.md) → [Controller](concepts/controller.md) → [Service](concepts/service.md) — ประกอบส่วนรับ request และส่วนทำงาน
3. [Dependency Injection](concepts/dependency-injection.md) — ตามว่า Nest สร้างและส่ง instance ให้ใคร
4. [Middleware และ Request Pipeline](concepts/middleware-and-request-pipeline.md) — ตามเส้นทาง request ก่อนเข้า route
5. [Exception Filter](concepts/exception-filter.md) และ [ตั้งค่าและทดสอบ CORS](concepts/cors-configuration-and-testing.md) — ต่อเติม behavior บน pipeline
6. [Unit Test ด้วย Jest](concepts/unit-test.md) → [Backend E2E Test ด้วย Jest และ Supertest](concepts/backend-e2e-test.md) — ตรวจจาก class ไปถึง HTTP flow

<!-- tutorial:end -->

เปิดอ้างอิงตามงาน: [Commands](commands.md), [Concepts แยกตามหน้าที่](concepts/) และ [Monorepo และ Managed Monorepo](../backend/concepts/monorepo.md) เมื่อเริ่มจัดหลาย application ใน repo เดียว

## ทำไม ApoRaviz ใช้ NestJS เป็น default

ใน workspace นี้ ถ้าโปรเจกต์ต้องมี backend ระยะยาว เราจะเริ่มจาก:

```text
Angular + NestJS + PostgreSQL/Supabase
```

เหตุผล:

- ใช้ TypeScript เหมือน Angular
- โครงสร้างชัด เช่น controller, service, module
- เหมาะกับ API, upload file, download file, auth, database
- รองรับการแยก business logic จาก CLI หรือ frontend ได้ดี
- สอนต่อยอดจาก Angular dependency injection ได้ง่าย

## NestJS File Mapping

```text
controller = รับ request จาก frontend
service    = ทำ business logic
module     = รวม controller/service เป็น feature
provider   = class ที่ NestJS สร้างและส่งให้ใช้ผ่าน dependency injection
middleware = ทำงานระหว่างทางของ request แล้วเลือก next หรือ short-circuit
guard      = ตรวจสิทธิ์หรือเงื่อนไขก่อนเข้า route
pipe       = แปลงหรือตรวจข้อมูลเข้า route
filter     = จัดรูปแบบ response เมื่อเกิด exception ที่ตรงเงื่อนไข
```

## ตัวอย่างจาก split-order-txt

ตอนนี้ `split-order-txt` เป็น CLI:

```text
terminal
-> index.ts
-> splitOrderTxt()
-> output files
```

ถ้าทำเป็น NestJS:

```text
Angular upload page
-> POST /orders/split
-> OrdersController
-> SplitOrderService
-> core split logic
-> download ZIP
```

ตัวอย่าง service แบบย่อ:

```ts
export class SplitOrderService {
  async splitUploadedFile(inputPath: string) {
    return splitOrderTxt({
      inputPath,
      outputDir: './output',
      backupDir: './backup',
      shouldBackup: true,
    });
  }
}
```

## Fastify เกี่ยวอะไรกับ NestJS

Fastify เป็น framework/server engine ฝั่ง Node.js ที่เบาและเร็ว

จำแบบง่ายก่อน:

```text
NestJS = default backend architecture ของ workspace
Fastify = option สำหรับ API/webhook เล็ก หรือใช้เป็น adapter ภายใต้ NestJS เมื่อมีเหตุผล
```

อ่านต่อ: [Fastify In ApoRaviz Workspace](../backend/fastify.md)

## สิ่งที่ควร refactor ก่อนเอา CLI เข้า NestJS

- แยก parser/split decision ออกจาก file system ให้มากขึ้น
- ลด `console.log` ใน core function แล้วให้ caller เลือกว่าจะ log อย่างไร
- ทำ service ที่รับ `inputPath`, `outputDir`, `backupDir`
- เพิ่ม API-level error response เช่น 400 เมื่อไฟล์ format ผิด
- เตรียม ZIP output ถ้าจะให้ frontend download ทีเดียว

## จุดที่มักงง

- NestJS ไม่ได้แทน Angular แต่ทำงานคู่กับ Angular
- NestJS ไม่ใช่ Next.js
- NestJS ไม่ใช่ database ต้องต่อ PostgreSQL/Supabase เอง
- Browser upload file มาให้ backend แล้ว backend ค่อยใช้ Node.js `fs`
- function ที่อ่าน CLI args ไม่ควรเป็น core logic ระยะยาว

## สรุปจำสั้น ๆ

```text
Angular = หน้าบ้าน
NestJS = หลังบ้าน
PostgreSQL/Supabase = ฐานข้อมูล
Node.js = runtime ที่ NestJS ใช้ทำงาน
```
