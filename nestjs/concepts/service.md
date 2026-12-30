---
title: ใครเลือกรายการยืมของฉันใน NestJS
description: สมชายกดดูรายการยืม Controller รับคำขอแล้วส่งงานให้ Service หรือส่วนที่ดูแลกฎของงานนี้ ส่วน Repository รับเงื่อนไขไปอ่านจากฐานข้อมูล การแบ่งหน้าที่ช่วยให้รู้ว่าถ้าชื่อหนังสือผิดควรตรวจที่ไหน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Service

</div>

# ใครเลือกรายการยืมของฉันใน NestJS {#nestjs-service}

> **สรุปใน 1 นาที**<br>
> สมชายกดดูรายการยืม Controller รับคำขอแล้วส่งงานให้ **Service** หรือส่วนที่ดูแลกฎของงานนี้ ส่วน **Repository** รับเงื่อนไขไปอ่านจากฐานข้อมูล การแบ่งหน้าที่ช่วยให้รู้ว่าถ้าชื่อหนังสือผิดควรตรวจที่ไหน

## จากสมาชิกเลข 7 ไปถึงชื่อหนังสือ {#loan-service}

สมชายยังยืม “สวนในขวดแก้ว” อยู่หนึ่งเล่ม อีกเล่มคืนแล้ว ส่วนเมย์ใช้บัญชีสมาชิกเลข 8 [ขั้นตรวจบัญชีและสิทธิ์](middleware-and-request-pipeline.md#loan-pipeline) ยืนยันแล้วว่าคำขอนี้เป็นของสมาชิก 7

| ส่วนที่รับผิดชอบ | สิ่งที่ต้องทำ |
|---|---|
| Controller | รับ `GET /me/loans` ส่งเลข 7 ที่ตรวจแล้วให้ `getMine` |
| Service | กำหนดว่าขอเฉพาะใบยืมที่ยังไม่คืนของสมาชิกนี้ และเลือกส่งกลับเฉพาะชื่อ |
| Repository | รับเลข 7 ไปเป็นค่าของ `$1` ใน [คำสั่งอ่านรายการ](../../postgresql/teach/orm-and-database-access.md#loan-sql) |
| NestJS | เมื่อสำเร็จ ส่งผลเป็น `{"items":[{"title":"สวนในขวดแก้ว"}]}` |

<details>
<summary>เปิดโค้ด LoansService และดูวิธีแยกตัวช่วยอ่านข้อมูล</summary>

ตัวอย่างแยกสัญญาของส่วนอ่านข้อมูลออกจากวิธีเชื่อม PostgreSQL จริง ใช้ในส่วนที่ผ่านการตรวจสิทธิ์แล้ว

```ts
import { Injectable } from '@nestjs/common';

export abstract class LoansRepository {
  abstract findOpen(memberId: number): Promise<{ title: string }[]>;
}

@Injectable()
export class LoansService {
  constructor(private readonly loans: LoansRepository) {}

  async getMine(memberId: number) {
    const rows = await this.loans.findOpen(memberId);
    return { items: rows.map(row => ({ title: row.title })) };
  }
}
```

- `abstract class` บอกว่าจะขอใช้งานอะไร ในตัวอย่างใช้ชื่อคลาสเป็นตัวระบุเวลาขอให้ Nest หาตัวช่วยมาให้
- `findOpen` เป็นชื่อที่ทีมกำหนด หมายถึงค้นตามสมาชิกและเลือกเฉพาะใบที่ยังไม่คืน ต้องตรวจว่าฝั่งที่เขียน SQL ทำตามข้อตกลงนี้จริง
- `await` รอผล ส่วน `map` เลือกเฉพาะชื่อจากแต่ละแถว ถ้าไม่พบรายการจะได้ `{"items":[]}` กรณีอ่านไม่ได้ให้ส่งข้อผิดพลาดไปจัดการ อย่าแปลงเป็นรายการว่าง

ใน [ชุดตรวจ Service](unit-test.md#loan-unit) ใช้ตัวแทนที่ให้คำตอบตามที่กำหนด ส่วนระบบจริงเชื่อมตัวช่วยใน [Module](module.md#loan-module) กับตัวอ่านฐานจริง

</details>

## ภาพจำ

ลองนึกถึงร้านอาหาร:

```text
Controller = พนักงานรับออเดอร์
Service    = คนในครัวที่ทำงานตามสูตรและกติกาของร้าน
Repository = คนที่ไปหยิบหรือเก็บวัตถุดิบในคลังข้อมูล
```

พนักงานรับออเดอร์ไม่ควรทิ้งหน้าร้านไปทำอาหาร ตรวจคลัง และคิดราคาทั้งหมดเอง เช่นเดียวกับ Controller ที่ไม่ควรเก็บ business logic ยาว ๆ ไว้ใน route handler

## ความหมายแบบคนธรรมดา

Service คือ class ที่รวมงานหรือกฎของระบบซึ่งไม่ควรผูกติดกับการรับ HTTP request โดยตรง

ตัวอย่างงานที่เหมาะกับ Service:

- ตรวจเงื่อนไขทางธุรกิจ
- คำนวณหรือประกอบผลลัพธ์
- เรียก Repository หรือระบบภายนอก
- รวมหลายขั้นตอนให้ Controller เรียกด้วย method เดียว
- เปิดให้ Controller หรือ Provider อื่นนำ logic เดิมกลับมาใช้

## Technical Term

- **Service** คือ Provider ที่รวม application/business logic ของเรื่องหนึ่ง
- **business logic** คือกฎว่าระบบต้องตัดสินใจหรือทำงานอย่างไร
- **Provider** คือสิ่งที่ลงทะเบียนกับ Nest Dependency Injection container
- **Dependency Injection (DI)** คือการที่ class ขอ dependency แล้ว Nest สร้างและส่ง instance มาให้
- **thin Controller** คือ Controller ที่เน้นงานขอบ HTTP แล้วส่งงานหลักให้ Service

## ตัวอย่างเล็กที่สุด

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  getHealth(): { status: 'ok' } {
    return { status: 'ok' };
  }
}
```

```text
@Injectable()       = ให้ Nest จัดการ class นี้ผ่าน DI ได้
HealthService      = Service ของ feature
getHealth()        = method ที่ผู้ใช้ Service เรียก
return {...}       = logic ที่ย้ายออกจาก Controller
```

`@Injectable()` ไม่ได้ทำให้ Service ถูกโหลดเข้า application โดยลำพัง ยังต้องลงทะเบียนกับ Module

## ลงทะเบียน Service ใน Module

```ts
import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

@Module({
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule {}
```

ภาพจำ:

```text
providers: [HealthService]
= ลงทะเบียนของไว้ในคลัง DI ของ Module
```

ถ้า Service ใช้ภายใน Module เดียว ไม่จำเป็นต้องใส่ `exports` แต่ถ้า Module อื่นต้องใช้ จึงค่อยเปิดผ่าน `exports` ตามกติกา provider visibility

## Controller ขอ Service ผ่าน Constructor

```ts
import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  getHealth(): { status: 'ok' } {
    return this.healthService.getHealth();
  }
}
```

มีสองขั้นที่ต้องแยกให้ออก:

```text
Module providers = ลงทะเบียนว่า Nest สร้าง HealthService ได้
constructor      = Controller ขอ instance ของ HealthService
```

constructor ไม่ได้เรียก `getHealth()` อัตโนมัติ Controller ยังต้องเรียก method ที่ต้องการเอง:

```ts
return this.healthService.getHealth();
```

## Flow หลังแยก Service

```text
1. client ส่ง GET /health
2. HealthController รับ request
3. Controller เรียก HealthService.getHealth()
4. Service ทำ logic และคืน { status: 'ok' }
5. Controller คืนผลให้ Nest
6. Nest ส่ง HTTP 200 + JSON กลับ client
```

ก่อนและหลังแยก Service ควรได้ API behavior เดิม:

```text
ก่อน refactor: Controller -> result
หลัง refactor: Controller -> Service -> result
ภายนอก:        GET /health -> 200 {"status":"ok"}
```

การเปลี่ยนโครงสร้างภายในโดยรักษา behavior ภายนอกไว้เรียกว่า **refactor**

## Service ต่างจาก Controller อย่างไร

```text
Controller = HTTP method, path, request, response
Service    = กฎและขั้นตอนการทำงานของระบบ
```

ตัวอย่าง register:

```text
Controller
-> รับ email/password จาก request
-> เรียก RegistrationService
-> ส่งผลกลับ

Service
-> normalize email
-> ตรวจ email ซ้ำผ่าน Repository
-> hash password
-> สร้าง user
```

การตรวจรูปแบบ input เบื้องต้นอาจเกิดในชั้น validation ก่อนเข้า business logic ส่วนการตรวจ business rule เช่น email ซ้ำใน database เป็นงานที่ Service ประสานกับ Repository

Service โดยทั่วไปไม่ควรรับ Express `Request`/`Response` โดยตรง เพราะจะผูก business logic เข้ากับรายละเอียดของ HTTP framework และนำกลับไปใช้หรือทดสอบแยกได้ยากขึ้น

## ทำไม Test ของ Controller อาจพังหลังเพิ่ม Service

Nest Testing Module เป็น Module แยกขนาดเล็ก ไม่ได้นำ provider จาก application Module เข้ามาให้อัตโนมัติ

ถ้า Controller ขอ Service:

```ts
constructor(private readonly healthService: HealthService) {}
```

แต่ test ลงทะเบียนแค่ Controller:

```ts
Test.createTestingModule({
  controllers: [HealthController],
});
```

ตอน `.compile()` Nest จะรายงานประมาณนี้:

```text
Nest can't resolve dependencies of the HealthController (?).
HealthService at index [0] is not available in RootTestModule.
```

`index [0]` หมายถึง constructor parameter ตัวแรก

วิธีขั้นต่ำเพื่อให้ Testing Module รู้จัก dependency:

```ts
Test.createTestingModule({
  controllers: [HealthController],
  providers: [HealthService],
});
```

เมื่อเขียน Unit Test ให้ใช้ class ที่กำลังทดสอบเป็นของจริง และพิจารณาใช้ mock กับ dependency ของ class นั้นเพื่อแยกขอบเขต เช่น ทดสอบ Controller อาจใช้ Service mock แต่ทดสอบ Service ต้องใช้ Service จริง อ่านต่อที่ [Unit Test ด้วย Jest](unit-test.md)

## Service กับ Repository ต่างกันอย่างไร

```text
Service    = ตัดสินใจตามกฎและเรียงลำดับงาน
Repository = อ่าน/เขียนข้อมูลกับแหล่งเก็บข้อมูล
```

ตัวอย่าง:

```text
UsersService
-> ถาม UsersRepository ว่า email มีแล้วหรือยัง
-> ถ้ามี ตัดสินใจไม่ให้สมัคร
-> ถ้ายังไม่มี สั่งสร้าง user
```

การตรวจอีเมลก่อนบันทึกอย่างเดียวอาจพลาดกรณีสองคำขอมาถึงพร้อมกัน ถ้ากฎห้ามซ้ำจริง ให้ฐานบังคับ [ข้อกำหนดห้ามซ้ำ](../../postgresql/concepts/unique-constraint.md) ร่วมด้วย แล้วให้ Service จัดการผลที่ถูกปฏิเสธ

## จุดที่มักงง

- `@Injectable()` ทำให้ Nest จัดการ class ผ่าน DI ได้ แต่ยังต้องลงทะเบียนใน `providers`
- `providers` ไม่ได้เรียก method ของ Service อัตโนมัติ
- constructor injection คือการขอ instance ไม่ใช่การเรียก business method
- Service ไม่ใช่ที่รับ route จึงไม่อยู่ใน `controllers`
- Controller กับ Service อยู่ Module เดียวกัน ใช้กันได้โดยไม่ต้อง `exports`
- Testing Module แยกจาก application Module จึงต้องลงทะเบียน dependency ของ test เอง
- Service ไม่ใช่ Repository: Service ตัดสินใจ ส่วน Repository ติดต่อข้อมูล

## อ่านต่อ

- [Controller](controller.md)
- [Module](module.md)
- [Dependency Injection](dependency-injection.md)
- [Unit Test ด้วย Jest](unit-test.md)
- [NestJS Commands](../commands.md)
- [NestJS Providers — Official Documentation](https://docs.nestjs.com/providers)

## วิธีตรวจจากตัวอย่าง {#ลองทําเอง}

ใช้ข้อมูลสมมติของสมาชิก 7 ตรวจรหัสที่ส่งไปและชื่อที่ส่งกลับ จากนั้นคืนรายการว่างกับจำลองความผิดพลาดแยกกัน ดูว่า [หน้าจอแยกสองกรณี](../../angular/teach/data-binding-ui-state-and-component-testing.md#loan-screen) ได้หรือไม่

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ใส่ `@Injectable()` แล้วทำไมยังเริ่มโปรแกรมไม่ได้** ต้องลงทะเบียน Service และตัวช่วยที่มันขอใน Module ที่มองเห็นด้วย ดู [หมายเลขตำแหน่งที่แจ้งในข้อผิดพลาด](dependency-injection.md#dependency-error)

**ถ้าเห็นชื่อของเมย์ในหน้าสมชายต้องดูตรงไหน** หยุดใช้ข้อมูลนั้นก่อน แล้วตรวจด้วยข้อมูลจำลองว่าตัวตรวจบัญชีได้รหัสไหน Service ส่งเลขใดและคำสั่งค้นใช้เลขนั้นจริงไหม รวมถึงแยกข้อมูลชั่วคราวตามเจ้าของด้วย

## จำสั้น ๆ

```text
Controller  = รับ HTTP แล้วส่งงานต่อ
Service     = ทำกฎและขั้นตอนของระบบ
providers   = ลงทะเบียน Service กับ DI
constructor = ขอ instance มาใช้
refactor    = เปลี่ยนภายใน แต่ behavior ภายนอกเหมือนเดิม
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ การลงทะเบียนและขอตัวช่วยใน NestJS 11.2.3 โค้ดนี้ใช้ข้อมูลสมมติ ไม่ได้เชื่อม PostgreSQL จริง เมื่อ 30 ธันวาคม 2026

[Providers](https://docs.nestjs.com/providers) · [Custom providers](https://docs.nestjs.com/fundamentals/custom-providers)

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
