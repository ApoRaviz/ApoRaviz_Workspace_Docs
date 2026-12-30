---
title: หลังจากกดปุ่ม NestJS ทำอะไรให้เว็บบ้าง
description: เมื่อสมชายกด “รายการยืมของฉัน” Angular ดูแลปุ่มและหน้าจอ ส่วน NestJS เป็นชุดเครื่องมือบน Node.js ที่ทีมใช้สร้างโปรแกรมหลังบ้าน โปรแกรมนี้รับคำขอ ตรวจบัญชี ทำงานตามกฎ และส่งผลกลับให้เว็บ
pageClass: workdocs-lesson
outline: 2
---

# หลังจากกดปุ่ม NestJS ทำอะไรให้เว็บบ้าง {#nestjs-learning-hub}

> **สรุปใน 1 นาที**<br>
> เมื่อสมชายกด “รายการยืมของฉัน” **Angular** ดูแลปุ่มและหน้าจอ ส่วน **NestJS** เป็นชุดเครื่องมือบน Node.js ที่ทีมใช้สร้างโปรแกรมหลังบ้าน โปรแกรมนี้รับคำขอ ตรวจบัญชี ทำงานตามกฎ และส่งผลกลับให้เว็บ

## ตามหนังสือหนึ่งเล่มจากหน้าเว็บ {#loan-map}

สมชายยังไม่คืน “สวนในขวดแก้ว” และเมย์ก็ยืมหนังสืออีกเล่มอยู่ ทำไมเว็บแสดงให้สมชายเห็นแค่เล่มของเขา

1. [หน้าเว็บส่งคำขอ](../angular/teach/http-client-and-http-testing.md#loan-request) เพื่ออ่านรายการของบัญชีปัจจุบัน
2. [NestJS รับเรื่องและตรวจสิทธิ์](concepts/middleware-and-request-pipeline.md#loan-pipeline) ก่อนส่งรหัสของสมาชิกที่ตรวจแล้วไปค้น
3. [ฐานข้อมูลเลือกใบยืมที่ยังเปิดอยู่](../postgresql/teach/orm-and-database-access.md#read-loans) โดยเทียบทั้งเจ้าของและการคืน
4. [หน้าเว็บแสดงผล](../angular/teach/data-binding-ui-state-and-component-testing.md#loan-screen) แยกกรณีพบหนังสือ ไม่พบรายการ และระบบขัดข้อง

## เลือกจากสิ่งที่ติดขัด {#symptoms}

| อาการ | จุดเริ่มตรวจ |
|---|---|
| โปรแกรมเริ่มไม่ได้ ขึ้นว่าแก้ dependency ไม่ได้ | [อ่านหมายเลขในข้อความของ Nest](concepts/dependency-injection.md#dependency-error) |
| เปิดเว็บได้แต่หาเส้นทางไม่เจอ | [ตาม HTTP 404 ไปที่ Controller](concepts/controller.md#loan-route) |
| API ตอบ 200 แต่หน้าอ่านผลไม่ได้ | [เทียบต้นทางกับ CORS](concepts/cors-configuration-and-testing.md#compare-origins) |
| ชุดทดสอบผ่านแต่หน้าเว็บยังผิด | [แยกสิ่งที่ตรวจในแต่ละระดับ](concepts/backend-e2e-test.md#loan-checks) |

## เริ่มเรียน

ถ้ายังไม่คุ้น runtime และคำสั่ง npm ให้เริ่มที่ [Node And npm Version Check](../nodejs/teach/06-node-npm-version-check.md) และทบทวน [Web Service, Web API และ REST](../backend/concepts/web-service-and-web-api.md) เพื่อรู้ว่า request/response ที่กำลังสร้างมีหน้าที่อะไร

<!-- tutorial:start -->

1. [สร้างโปรเจกต์ด้วย Nest CLI](nest-cli-project-structure.md) — เห็น File Map และจุดเริ่ม application
2. [Module](concepts/module.md) → [Controller](concepts/controller.md) → [Service](concepts/service.md) — ประกอบส่วนรับ request และส่วนทำงาน
3. [Dependency Injection](concepts/dependency-injection.md) — ตามว่า Nest สร้างและส่ง instance ให้ใคร
4. [ลำดับคำขอและ Middleware](concepts/middleware-and-request-pipeline.md) — ตามเส้นทาง request ก่อนเข้า route
5. [Exception Filter](concepts/exception-filter.md) และ [ตั้งค่าและทดสอบ CORS](concepts/cors-configuration-and-testing.md) — ต่อเติม behavior บน pipeline
6. [Unit Test ด้วย Jest](concepts/unit-test.md) → [ทดสอบระบบด้วย Jest และ Supertest](concepts/backend-e2e-test.md) — ตรวจจาก class ไปถึง HTTP flow

<!-- tutorial:end -->

เปิดอ้างอิงตามงานที่กำลังทำได้จาก [Commands](commands.md), [Concepts แยกตามหน้าที่](concepts/) และ [Monorepo และ Managed Monorepo](../backend/concepts/monorepo.md) เมื่อเริ่มจัดหลาย application ใน repo เดียว

## เมื่อไหร่เหมาะกับ NestJS {#ทําไม-aporaviz-ใช้-nestjs-เป็น-default}

ทีมที่ใช้ TypeScript มีหลายกลุ่มงาน และอยากแยกการรับคำขอออกจากการตรวจข้อมูลกับการเข้าถึงฐาน จะได้ประโยชน์จากการจัดบทบาทเหล่านี้ไว้ชัดเจน ต้นทุนคือการทำความเข้าใจวิธีลงทะเบียนและประกอบแต่ละส่วน ถ้ามีเพียงสคริปต์ประมวลผลไฟล์ตามครั้ง การเพิ่มเซิร์ฟเวอร์อาจเกินความจำเป็น

## NestJS File Mapping

```text
controller = รับ request จาก frontend
service    = ทำ business logic
module     = รวม controller/service เป็น feature
provider   = ตัวช่วยที่ลงทะเบียนไว้ให้ NestJS จัดหาเมื่อมีส่วนอื่นขอใช้
middleware = ทำงานระหว่างทางของ request แล้วเลือก next หรือ short-circuit
guard      = ตรวจสิทธิ์หรือเงื่อนไขก่อนเข้า route
pipe       = แปลงหรือตรวจข้อมูลเข้า route
filter     = จัดรูปแบบ response เมื่อเกิด exception ที่ตรงเงื่อนไข
```

## เมื่อเปลี่ยนจากคำสั่งแบ่งไฟล์เป็นเว็บ {#ตัวอย่างจาก-split-order-txt}

สมมตินิดมี[โปรแกรมแบ่งไฟล์ข้อความ](../nodejs/teach/01-cli-file-processing.md) ที่เปิดจากเครื่องตัวเอง หากต้องการให้เจ้าหน้าที่หลายคนใช้ผ่านเว็บ ทีมอาจนำเฉพาะกฎการแบ่งไฟล์เดิมมาใช้ร่วมกัน

```text
สั่งจากเครื่อง → อ่านค่าตัวเลือก → แบ่งข้อมูล → เก็บผล
ส่งผ่านเว็บ → ตรวจสิทธิ์และไฟล์ → แบ่งข้อมูล → ส่งผลให้เจ้าของงาน
```

กรณีเว็บ ควรแยกพื้นที่ทำงานแต่ละคำขอและให้เซิร์ฟเวอร์เลือกตำแหน่งไฟล์ หากทั้งสองคนใช้ชื่อไฟล์เหมือนกัน งานของคนหนึ่งก็ไม่ควรเขียนทับงานของอีกคน

## Fastify เกี่ยวอะไรกับ NestJS

ในตัวอย่างส่วนใหญ่ของชุดนี้ใช้ Express เป็นตัวรับส่งข้อมูลผ่านเว็บ อีกทางเลือกคือ [Fastify](../backend/fastify.md) ซึ่งใช้สร้าง API โดยตรงหรือเชื่อมกับ NestJS ผ่านตัวเชื่อมที่เรียกว่า Adapter ถ้าจะเปลี่ยนให้ตรวจส่วนที่ใช้คำสั่งเฉพาะของ Express เช่น ตัวจัดการข้อผิดพลาดและการรับไฟล์

## สิ่งที่ควร refactor ก่อนเอา CLI เข้า NestJS

- แยก parser/split decision ออกจาก file system ให้มากขึ้น
- ลด `console.log` ใน core function แล้วให้ caller เลือกว่าจะ log อย่างไร
- ทำ service ที่รับ `inputPath`, `outputDir`, `backupDir`
- เพิ่ม API-level error response เช่น 400 เมื่อไฟล์ format ผิด
- เตรียม ZIP output ถ้าจะให้ frontend download ทีเดียว

## คำถามจากหน้างาน {#จุดที่มักงง}

**ถ้าติดตั้ง NestJS แล้ว ข้อมูลถูกบันทึกหรือยัง** ต้องมีโค้ดอ่านเขียนและฐานข้อมูลที่ตั้งค่าไว้ การตอบว่าสำเร็จจากตัวอย่างที่คืนค่าคงที่ยังไม่ได้ทดสอบการบันทึก

**Angular กับ NestJS ต้องใช้คู่กันเสมอไหม** เว็บกับโปรแกรมหลังบ้านเลือกเครื่องมือต่างกันได้ ตราบใดที่ตกลงเรื่อง [วิธีเรียก รูปข้อมูล และรหัสตอบกลับ](../backend/concepts/api-contract.md#loan-contract) ตรงกัน ชื่อ NestJS และ Next.js หมายถึงเครื่องมือคนละตัว

## สรุปจำสั้น ๆ

หน้าเว็บแสดงผล โปรแกรมหลังบ้านตรวจและทำตามกฎ ฐานข้อมูลเก็บประวัติ ส่วน Node.js เป็นตัวรันโปรแกรม NestJS ในตัวอย่างนี้

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ บทบาทของส่วนรับคำขอและส่วนทำงานตามคู่มือ NestJS โดยอิงชุดตัวอย่าง NestJS 11.2.3 เมื่อ 30 ธันวาคม 2026

[Controllers](https://docs.nestjs.com/controllers) · [Providers](https://docs.nestjs.com/providers) · [ส่วนประกอบของระบบ](https://docs.nestjs.com/modules)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง NestJS 11.2.3 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
