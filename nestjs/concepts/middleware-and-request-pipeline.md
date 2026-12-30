---
title: กดดูรายการยืมแล้ว คำขอผ่านใครบ้างใน NestJS
description: สมชายกดปุ่มครั้งเดียว ก่อนแสดงชื่อหนังสือ ระบบต้องรับคำขอ ตรวจว่าใครเข้าใช้และมีสิทธิ์อะไร แล้วเลือกเฉพาะใบยืมที่ยังเปิดอยู่ ถ้ารู้ว่าคำขอหยุดตรงไหน ทีมจะอธิบายได้ว่าทำไมบางครั้งรอไม่จบ บางครั้งต้องเข้าสู่ระบบใหม่
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Middleware และ Request Pipeline

</div>

# กดดูรายการยืมแล้ว คำขอผ่านใครบ้างใน NestJS {#nestjs-middleware-และ-request-pipeline}

> **สรุปใน 1 นาที**<br>
> สมชายกดปุ่มครั้งเดียว ก่อนแสดงชื่อหนังสือ ระบบต้องรับคำขอ ตรวจว่าใครเข้าใช้และมีสิทธิ์อะไร แล้วเลือกเฉพาะใบยืมที่ยังเปิดอยู่ ถ้ารู้ว่าคำขอหยุดตรงไหน ทีมจะอธิบายได้ว่าทำไมบางครั้งรอไม่จบ บางครั้งต้องเข้าสู่ระบบใหม่

## จากปุ่ม “รายการยืมของฉัน” ถึงคำตอบ {#loan-pipeline}

สมชายใช้งานจากบ้าน บัญชีของเขาคือสมาชิกเลข 7 ส่วนเมย์เป็นเลข 8 ทั้งสองคนยังมีหนังสือที่ต้องคืน เมื่อสมชายเปิด [หน้า Angular](../../angular/teach/http-client-and-http-testing.md#loan-request) แล้วกดปุ่ม เว็บส่ง `GET /me/loans` เพื่อขอรายการของบัญชีปัจจุบัน

| ลำดับ | ใครรับงาน | เกิดอะไรขึ้นกับคำขอของสมชาย |
|---|---|---|
| 1 | Middleware ส่วนที่ทำงานก่อนถึงจุดรับคำขอ | จับเวลาเริ่ม แล้วเรียก `next()` ให้ขั้นถัดไปรับช่วง |
| 2 | Guard ตัวตรวจการเข้าใช้ | ตรวจหลักฐานการเข้าสู่ระบบและสิทธิ์อ่านรายการตัวเอง ได้สมาชิกเลข 7 จากบัญชีที่ยืนยันแล้ว |
| 3 | [Controller](controller.md#loan-route) จุดรับคำขอ | รับงานตามวิธีเรียกและเส้นทาง ส่งเลขสมาชิกที่ตรวจแล้วให้ส่วนทำงาน |
| 4 | [Service](service.md#loan-service) ส่วนทำงานตามกฎ | ขอใบยืมที่ยังไม่คืนเฉพาะสมาชิก 7 จาก Repository หรือส่วนที่คุยกับฐานข้อมูล |
| 5 | [PostgreSQL](../../postgresql/teach/orm-and-database-access.md#read-loans) | ใบ 301 ตรงเงื่อนไข ใบ 302 คืนแล้ว ส่วนใบ 303 เป็นของเมย์ |
| 6 | NestJS ส่งผลกลับ | แปลงผลเป็น JSON แล้วตอบ 200 หน้าเว็บจึงนำชื่อหนังสือไปแสดง |

```json
{"items":[{"title":"สวนในขวดแก้ว"}]}
```

สมมติระบบนี้ตรวจบัญชีด้วย [คุกกี้และเซสชัน](../../backend/concepts/session-cookie.md) การใช้คำว่า `me` ใน URL เพียงอย่างเดียวยังระบุตัวตนไม่ได้ ทุกครั้งที่ขอข้อมูล ผู้ให้บริการต้องยืนยันบัญชีและจำกัดข้อมูลให้ตรงกับสิทธิ์

## ถ้าไม่มีชื่อหนังสือบนจอ {#loan-result}

| สิ่งที่พบในเว็บทดสอบ | เหตุที่เป็นไปได้ | ตรวจต่อ |
|---|---|---|
| รอคำตอบนานผิดปกติ | ขั้นหนึ่งยังไม่ส่งต่อหรือยังทำงานไม่เสร็จ | ตรวจว่ามีคำขอออกจากเว็บหรือยัง ดูเวลาของขั้นสุดท้ายที่ถึง |
| 401 | ตรวจบัญชีไม่ผ่าน เช่น รอบการเข้าใช้หมดอายุ | ดู [การเข้าใช้ระบบ](../../backend/concepts/authentication.md#login-flow) ก่อนตรวจตาราง |
| 403 | ยืนยันบัญชีแล้วแต่ไม่อนุญาตให้ทำงานนั้น | ตรวจนโยบายของบัญชีในชุดทดสอบ |
| 200 และ `{"items":[]}` | สำเร็จแต่ไม่มีใบที่ตรงเงื่อนไข | ใช้บัญชีจำลองที่รู้ข้อมูลเทียบ [เงื่อนไขใน SQL](../../postgresql/teach/orm-and-database-access.md#loan-sql) |
| 500 | เกิดปัญหาที่ระบบจัดการต่อไม่ได้ | ดู [การตอบข้อผิดพลาด](exception-filter.md) และบันทึกที่อนุญาตให้ดู |

รหัสในตารางเป็นข้อตกลงของตัวอย่าง ถ้าพบรายการของคนอื่นให้หยุดใช้ข้อมูลนั้นและแจ้งผู้ดูแลโดยไม่ส่งต่อรายละเอียดของเจ้าของบัญชี

## คำขอผ่านส่วนใดบ้าง {#ภาพจํา}

คำว่า **Request Pipeline** หมายถึงลำดับงานที่คำขอผ่าน บางระบบมีจุดเพิ่มที่ตารางแรกไม่ได้แสดง ตัวอย่างเส้นทางสำเร็จเมื่อใช้ส่วนประกอบเหล่านี้ครบ

```text
รับคำขอ → Middleware → Guard
  → Interceptor ก่อนทำงาน → Pipe → Controller → Service
  → Interceptor ขากลับ → ส่งคำตอบ
```

**Interceptor** ครอบงาน เช่น จับเวลาหรือจัดผลลัพธ์ ส่วน **Pipe** แปลงหรือตรวจค่าก่อนส่งให้ฟังก์ชันรับงาน เมื่อเกิดข้อผิดพลาดที่ยังไม่ถูกจัดการ Nest จะเลือกตัวกรองที่ตรงเงื่อนไข ดู [Exception Filter](exception-filter.md) ถ้าตัวตรวจบัญชีหยุดคำขอไว้ก่อนถึง Controller ก็ไม่ต้องเรียกงานค้นหนังสือ

## Request Pipeline คืออะไร

จากนี้ใช้ตัวอย่างย่อยบน NestJS 11 กับ Express เพื่อดูจังหวะของ Middleware ให้ชัด สมมติลงทะเบียนให้ครอบเส้นทางที่กำลังตรวจ

หาก Router หา route ไม่พบ Nest จะสร้าง `NotFoundException` แล้วส่งเข้าสู่ exception handling แทน Controller:

```text
HTTP request
-> Middleware
-> next()
-> Router หา route ไม่พบ
-> NotFoundException
-> Exception Filter ที่ตรงเงื่อนไข
-> 404 response
-> finish
```

Pipeline จริงอาจมีส่วนประกอบมากกว่านี้และลำดับละเอียดขึ้นอยู่กับ scope/configuration ภาพนี้ใช้เพื่อเห็นตำแหน่งหลักของ Middleware, Controller และ Exception Filter ก่อน

## Contract ของ Nest Middleware

ตัวอย่าง Middleware แบบ class:

```ts
import { Injectable, Logger, type NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(RequestLoggingMiddleware.name);

  use(request: Request, response: Response, next: NextFunction): void {
    // ทำงานก่อนส่ง request ต่อ
    next();
  }
}
```

ส่วนสำคัญ:

- `@Injectable()` ทำให้ class เข้าร่วมระบบ dependency injection ของ Nest ได้
- `implements NestMiddleware` ให้ TypeScript ตรวจว่า class มี method ตาม contract ของ Nest middleware
- `use(...)` คือ method ที่ Nest เรียกเมื่อ request ผ่าน Middleware นี้
- `Request` คือข้อมูล request ฝั่ง Express
- `Response` คือ response object ที่จะส่งกลับ
- `NextFunction` คือชนิดของ function `next`
- `next()` ส่ง control ไปยังขั้นถัดไปใน pipeline

`implements` ตรวจรูปทรงของ class ตอน compile แต่ไม่ได้เป็นคำสั่งเรียก `use()` ตอน runtime Nest เป็นผู้สร้าง Middleware และเรียก `use()` หลังมีการลงทะเบียนกับ Module แล้ว

## `next()` และ Short-circuit

กรณีส่งต่อ:

```ts
use(request: Request, response: Response, next: NextFunction): void {
  next();
}
```

เมื่อ `next()` ถูกเรียก Router หรือ Middleware ตัวถัดไปจึงทำงานต่อ

กรณีหยุดระหว่างปิดปรับปรุง ค่านี้กำหนดโดยผู้ดูแลระบบฝั่งเซิร์ฟเวอร์ คำขอจากหน้าเว็บกำหนดเองไม่ได้

```ts
use(request: Request, response: Response, next: NextFunction): void {
  if (process.env.MAINTENANCE_MODE === 'true') {
    response.status(503).json({ message: 'Service unavailable' });
    return;
  }

  next();
}
```

เส้นทางที่ตอบ `503` ไม่เรียก `next()` จึงไม่ไปถึง Controller การหยุด pipeline แบบนี้เรียกว่า short-circuit

อย่าลืมให้ทุกเส้นทางเลือกอย่างใดอย่างหนึ่งอย่างชัดเจน:

```text
ส่ง response ให้จบ
หรือ
เรียก next()
```

ถ้าไม่ทำทั้งสองอย่าง request อาจค้างเพราะไม่มีส่วนใดรับช่วงต่อหรือจบ response

## Before/After Flow ไม่ได้แปลว่าทุกอย่างรอแบบเดียวกัน

JavaScript เริ่มประมวลผลคำสั่งใน `use()` จากบนลงล่าง แต่ callback ที่ลงทะเบียนไว้จะยังไม่ทำงานจนกว่า event ของมันเกิดขึ้น

```ts
const startedAt = Date.now();

response.on('finish', () => {
  const durationMs = Date.now() - startedAt;
  // ทำงานหลัง response ส่งเสร็จ
});

next();
```

ลำดับจริงคือ:

```text
1. เก็บเวลาเริ่ม
2. ลงทะเบียน callback สำหรับ event finish
3. เรียก next() ส่ง request ต่อ
4. Controller หรือ error flow สร้าง response
5. response ส่งเสร็จ แล้ว Express เรียก callback ที่ลงทะเบียนไว้
```

บรรทัด `response.on(...)` ทำทันทีในความหมายว่า “ลงทะเบียนผู้ฟัง event” แต่ตัว callback ข้างในยังไม่ทำงานทันที

## Callback และ Closure

Callback คือ function ที่ส่งให้โค้ดอีกส่วนเก็บไว้และเรียกภายหลังเมื่อถึงเหตุการณ์ที่กำหนด

```ts
response.on('finish', () => {
  const durationMs = Date.now() - startedAt;
});
```

ในตัวอย่างนี้ Node.js แจ้งเหตุการณ์ `finish` เมื่อส่งข้อมูลส่วนท้ายให้ระบบปฏิบัติการแล้ว ยังยืนยันไม่ได้ว่าเครื่องผู้ใช้ได้รับหรือหน้าจอแสดงผลแล้ว การเชื่อมต่อที่ถูกตัดก่อนจบอาจไม่มี `finish` ส่วน `startedAt` ถูกสร้างก่อน `next()` แต่ callback ยังเข้าถึงค่านี้ได้ภายหลัง ความสามารถที่ function จำ environment รอบตัวได้เรียกว่า closure

เพราะ `startedAt` อยู่ภายใน `use()` จึงเกิดค่าใหม่แยกกันทุก request:

```text
request A -> startedAt A -> finish callback A
request B -> startedAt B -> finish callback B
```

แม้ Middleware instance อาจถูกใช้ซ้ำ แต่ local variable ภายใน `use()` ไม่ได้กลายเป็น state ร่วมระหว่าง request

## Safe Request Logging

ตัวอย่าง log ที่ตั้งใจเก็บเฉพาะข้อมูลพื้นฐาน:

```ts
@Injectable()
export class RequestLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(RequestLoggingMiddleware.name);

  use(request: Request, response: Response, next: NextFunction): void {
    const startedAt = Date.now();

    response.on('finish', () => {
      const durationMs = Date.now() - startedAt;

      this.logger.log(
        `${request.method} ${response.statusCode} ${durationMs}ms`,
      );
    });

    next();
  }
}
```

ข้อมูลในตัวอย่าง:

- `request.method` เช่น `GET` หรือ `POST`
- ละเส้นทางจริงออก แม้ `request.path` ของ Express จะไม่มีส่วนหลัง `?` แต่เส้นทางเองอาจมีรหัสสมาชิก หากต้องแยกตามงานให้ใช้ป้ายชื่อที่ทีมกำหนดไว้ล่วงหน้า
- `response.statusCode` คือ status สุดท้าย จึงอ่านใน `finish` callback
- `durationMs` คือเวลาตั้งแต่ Middleware เริ่มจน response จบ

ไม่ควร log ข้อมูลเหล่านี้โดยอัตโนมัติ:

- request/response body ทั้งก้อน
- `Authorization` header หรือ access token
- cookie และ session identifier
- password, secret, personal data
- query string ที่อาจมีข้อมูลสำคัญ

คำว่า safe logging ไม่ได้แปลว่า log ใดปลอดภัยเสมอ ต้องพิจารณาข้อมูล, สิทธิ์เข้าถึง log, retention และ environment ด้วย

## ลงทะเบียนกับ Module

การเขียน class อย่างเดียวยังไม่ทำให้ Middleware ถูกเรียก ต้องผูกเข้ากับ Module:

```ts
import {
  Module,
  type MiddlewareConsumer,
  type NestModule,
} from '@nestjs/common';
import { RequestLoggingMiddleware } from './common/middleware/request-logging.middleware';

@Module({})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestLoggingMiddleware).forRoutes('{*splat}');
  }
}
```

แยกหน้าที่ได้ดังนี้:

- `implements NestModule` ให้ TypeScript ตรวจว่า Module มี contract ที่ต้องการ
- `configure(...)` คือ lifecycle hook ที่ Nest ตรวจและเรียกตอนประกอบ Module
- `consumer` คือ object ที่ Nest ส่งมาให้ใช้กำหนด Middleware
- `apply(RequestLoggingMiddleware)` เลือก Middleware ที่จะผูก
- `forRoutes('{*splat}')` ใช้รูปแบบชื่อแทนเส้นทางของ Express 5 รวมจุดรากภายใต้การตั้งค่านี้ หากต้องการจำกัดงานให้เลือกเฉพาะ Controller หรือเส้นทางที่ต้องใช้

ลำดับสำคัญ:

```text
เริ่ม application
-> Nest สร้าง AppModule
-> Nest เรียก configure(consumer)
-> Middleware ถูกลงทะเบียน

มี request เข้ามาภายหลัง
-> Nest/Express เรียก middleware.use(...)
```

`configure()` ของ `NestModule` ไม่ใช่ function เดียวกับ helper ชื่อคล้ายกันที่ project อาจสร้างเอง เช่น `configureApp(app)` ชื่อที่คล้ายกันไม่ได้ทำให้ Nest ผูกความสัมพันธ์ให้เอง ต้องอ่านว่าใครเป็นผู้เรียกและ parameter เป็นชนิดใด

## Middleware เทียบกับ Exception Filter

| ประเด็น | Middleware | Exception Filter |
|---|---|---|
| ตำแหน่งหลัก | ช่วงต้นของ request pipeline | error/exception flow |
| ทำงานเมื่อใด | เมื่อ request ผ่านขอบเขตที่ลงทะเบียน | เมื่อเกิด exception ที่ Filter จับได้ |
| ส่ง flow ต่อ | เรียก `next()` | ไม่ใช้ `next()` เพื่อส่งเข้า Controller |
| หยุด flow | ตอบ response เองและไม่เรียก `next()` | สร้าง error response จาก exception |
| ตัวอย่างงาน | logging, timing, correlation ID | กำหนดรูปแบบ 404/400/500 ที่ควบคุมได้ |

ทั้งสองทำงานร่วมกันได้:

```text
GET /missing เมื่อ Middleware ครอบคลุมเส้นทางนี้
-> Middleware เก็บเวลาและลงทะเบียน finish callback
-> next()
-> Router หา route ไม่พบ
-> NotFoundException
-> Exception Filter สร้าง 404 response
-> response finish
-> Middleware log status 404 และเวลาที่ใช้
```

Middleware ไม่ได้แทน Exception Filter และ Exception Filter ไม่ได้ทำหน้าที่เดิน request ต่อด้วย `next()`

## E2E Test เทียบกับ Runtime Probe

Backend E2E test ช่วยพิสูจน์ HTTP behavior ที่มี assertion เช่น status และ response body แต่ต้องระวังว่าการเห็น test ผ่านไม่ได้พิสูจน์ทุก side effect โดยอัตโนมัติ

ใน Nest test application ที่สร้างผ่าน Testing Module, logger อาจใช้ `TestingLogger` ซึ่งซ่อน output ระดับ `log()` ดังนั้นกรณี request logging อาจเกิดสถานการณ์นี้:

```text
E2E request ผ่าน Middleware จริง
callback เรียก logger.log() จริง
แต่ console ของ test ไม่แสดง application log
```

จึงต้องแยกหลักฐาน:

- E2E assertion พิสูจน์เฉพาะ behavior ที่ assert ไว้
- runtime probe ผ่าน process/server จริงช่วยยืนยันว่ามี log ปรากฏใน runtime configuration
- negative control ช่วยพิสูจน์ว่า test หรือ probe จับสิ่งที่ตั้งใจได้จริง เช่น เปลี่ยนค่าที่คาดหวังหรือแทน logger ด้วย test double แล้วตรวจว่า test fail ตามคาด

ห้ามสรุปว่า request logging ทำงานเพียงเพราะ E2E test ได้ `200`/`404` เพราะ route และ response อาจผ่านแม้ไม่มี log ถ้าต้องการให้ automated test พิสูจน์ logging ต้องมี assertion ต่อ logger/test double หรือผลข้างเคียงที่ออกแบบไว้โดยตรง

Runtime probe ก็มีขอบเขตเช่นกัน การยิง request แล้วเห็น log หนึ่งครั้งยังไม่รับประกัน performance, concurrency, log transport หรือ production deployment ทั้งหมด

## Validation ตามผลกระทบ

เมื่อเพิ่มหรือเปลี่ยน Middleware ที่ครอบทุก route ควรตรวจอย่างน้อย:

```text
lint ไฟล์ Middleware และ Module ที่ลงทะเบียน
-> build
-> Backend E2E ของ success path และ error/not-found path
-> runtime probe ถ้าต้องพิสูจน์ output หรือ bootstrap จริง
```

ถ้าต้องพิสูจน์ logging แบบอัตโนมัติ ให้เพิ่ม assertion เฉพาะต่อ logger/test double ไม่ใช้ route test ที่ตรวจเฉพาะ HTTP response เป็นตัวแทน

## จุดที่มักงง

- `response.on('finish', callback)` ลงทะเบียน callback ทันที แต่ callback ทำงานหลัง response จบ
- `next()` ไม่ได้รอ callback `finish`; มันส่ง request ไปขั้นถัดไป
- status code สุดท้ายควรอ่านเมื่อ response จบ ไม่รีบสรุปก่อน Controller หรือ error flow ทำงาน
- local variable ใน `use()` เกิดใหม่ต่อ request แม้ Middleware instance ถูกใช้ซ้ำ
- class ที่มี `use()` แต่ไม่ได้ลงทะเบียนกับ Module จะไม่ทำงาน
- `forRoutes('{*splat}')` กำหนดขอบเขต route ไม่ใช่คำสั่งเรียก Middleware ณ ตอน bootstrap
- E2E PASS พิสูจน์เฉพาะ assertion ที่เขียนไว้ ไม่ได้พิสูจน์ console log โดยอัตโนมัติ

## อ่านต่อ

- [Module](module.md)
- [Exception Filter](exception-filter.md)
- [Backend E2E Test ด้วย Jest และ Supertest](backend-e2e-test.md)
- [Dependency Injection](dependency-injection.md)

## วิธีตรวจจากตัวอย่าง {#ลองทําเอง}

ในชุดทดสอบ ใช้ข้อมูลสมมติของสมาชิก 7 และ 8 พร้อมหลักฐานของแต่ละคนแยกกัน ตรวจว่าผลลัพธ์ไม่ปะปน จากนั้นจำลองกรณีหลักฐานหมดอายุ ควรได้ 401 และตัวช่วยอ่านรายการยืมไม่ถูกเรียก ตรวจทั้งผลตอบและจำนวนครั้งที่เรียกตัวช่วย ไม่ต้องเปิดข้อมูลลูกค้าจริง

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมเปิดหน้าแล้วหมุนค้าง แต่ไม่มีข้อผิดพลาด** ถ้า Middleware ไม่ตอบเองและลืม `next()` งานอาจหยุดที่จุดนั้น ดูทุกทางออกของเงื่อนไขและเทียบเวลาที่บันทึกไว้ก่อนสรุป

**สองคนกดพร้อมกัน เวลาจะเริ่มทับกันไหม** `startedAt` อยู่ในฟังก์ชันที่ถูกเรียกใหม่ต่อคำขอ ตัวรับเหตุการณ์แต่ละชุดจึงจำเวลาของตัวเองได้

**เจอ 200 แล้วทำไมไม่เห็นบันทึก** รหัสสำเร็จไม่ได้ยืนยันว่ามีการบันทึก ให้ตรวจการลงทะเบียน ขอบเขตของเส้นทางและระดับข้อความที่เปิดไว้ในชุดทดสอบ

## จำสั้น ๆ

```text
Middleware = จุดทำงานระหว่างทางของ request
next() = ส่ง control ไปขั้นถัดไป
short-circuit = ตอบเองและไม่ส่งต่อ
finish callback = ทำงานเมื่อ response ส่งเสร็จ
Exception Filter = จัดการ exception ที่ตรงเงื่อนไข
E2E PASS = พิสูจน์เฉพาะสิ่งที่มี assertion
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ ลำดับการทำงานและการลงทะเบียนเทียบกับคู่มือ NestJS และโค้ด NestJS 11.2.3 บน Express 5.2.1 ตัวอย่างรายการยืมเป็นเหตุการณ์สมมติ เมื่อ 30 ธันวาคม 2026

[ลำดับคำขอ](https://docs.nestjs.com/faq/request-lifecycle) · [Middleware](https://docs.nestjs.com/middleware) · [NestJS 11](https://docs.nestjs.com/migration-guide) · [Node.js 24 และ finish](https://nodejs.org/docs/latest-v24.x/api/http.html#event-finish_1) · [แนวทางบันทึกข้อมูล OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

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
