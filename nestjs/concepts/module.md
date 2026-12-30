---
title: สร้างไฟล์แล้วทำไม NestJS ยังหา Service ไม่เจอ
description: นิดเขียนส่วนอ่านใบยืมไว้แล้ว แต่พอเริ่มแอปกลับขึ้นว่าหาตัวช่วยไม่เจอ Module คือกลุ่มงานที่บอก Nest ว่าต้องประกอบอะไรไว้ด้วยกัน ไฟล์อยู่ในโฟลเดอร์เดียวกันยังไม่พอ ต้องตรวจการลงทะเบียนด้วย
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Module

</div>

# สร้างไฟล์แล้วทำไม NestJS ยังหา Service ไม่เจอ {#nestjs-module}

> **สรุปใน 1 นาที**<br>
> นิดเขียนส่วนอ่านใบยืมไว้แล้ว แต่พอเริ่มแอปกลับขึ้นว่าหาตัวช่วยไม่เจอ **Module** คือกลุ่มงานที่บอก Nest ว่าต้องประกอบอะไรไว้ด้วยกัน ไฟล์อยู่ในโฟลเดอร์เดียวกันยังไม่พอ ต้องตรวจการลงทะเบียนด้วย

## เปิดแผนที่กลุ่มงานยืมหนังสือ {#loan-module}

สมมติเราต้องการตรวจเฉพาะ [ส่วนอ่านรายการยืม](service.md#loan-service) ทีมเก็บ `LoansService` และชื่อของตัวช่วยอ่านข้อมูลไว้ใน `loans.service.ts` แล้วใช้ Module เลือกว่าจะส่งตัวช่วยชุดไหนให้

```text
AppModule → นำเข้า LoansModule
             ├─ LoansService รับผิดชอบรายการยืม
             └─ LoansRepository ระบุว่าไปอ่านข้อมูลที่ใด
```

<details>
<summary>ดู Module สำหรับตรวจในหน่วยความจำ</summary>

```ts
import { Module } from '@nestjs/common';
import { LoansRepository, LoansService } from './loans.service';

@Module({
  providers: [
    LoansService,
    {
      provide: LoansRepository,
      useValue: {
        async findOpen(memberId: number) {
          return memberId === 7 ? [{ title: 'สวนในขวดแก้ว' }] : [];
        },
      },
    },
  ],
})
export class LoansModule {}
```

`provide` ระบุสิ่งที่ Service ขอ ส่วน `useValue` ให้ใช้ตัวแทนที่ตอบตามข้อมูลสมมติ มีเฉพาะรายการของสมาชิก 7 สำหรับทดสอบเท่านั้น ห้ามใช้ตัวแทนนี้เป็นระบบตรวจสิทธิ์หรือเชื่อมข้อมูลจริง

ตัวอย่างยังไม่ประกาศเส้นทาง HTTP หากต้องการเปิดรับคำขอต้องมี [Controller](controller.md#loan-route) และตรวจสิทธิ์ก่อนให้บริการ ส่วนตัวอย่างด้านล่างใช้การตรวจสถานะเพื่ออธิบายการต่อ Module แบบเต็มขึ้น

</details>

## ภาพจำ

ลองนึกว่า backend เป็นบริษัทที่แบ่งเป็นแผนก:

```text
AppModule          = สำนักงานใหญ่ที่ประกอบทุกแผนก
HealthModule       = แผนกตรวจสุขภาพระบบ
UsersModule        = แผนกผู้ใช้
TranslationsModule = แผนกแปลภาษา
```

แต่ละแผนกรวบรวมคนและหน้าที่ของ feature เดียวกันไว้ด้วยกัน สำนักงานใหญ่จึงไม่ต้องเก็บรายชื่อพนักงานทุกคนจากทุกแผนกไว้เอง

## ความหมายแบบคนธรรมดา

Module คือขอบเขตที่บอก Nest ว่า feature นี้มี Controller, Service/Provider และ Module ที่พึ่งพาอะไรบ้าง

Module ไม่ควรทำ business logic เอง หน้าที่หลักคือประกาศสมาชิกและความสัมพันธ์

## Technical Term

- **root module** คือ Module จุดเริ่มต้นที่ `NestFactory.create()` ใช้สร้าง application
- **feature module** คือ Module ที่จัดกลุ่ม code ของ feature หรือ domain เดียวกัน
- **metadata** คือข้อมูลกำกับใน `@Module()` ที่บอก Nest ว่าต้องประกอบอะไร
- **application graph** คือแผนที่ Module และ Provider ที่ Nest เดินตามเพื่อสร้าง application
- **provider** คือสิ่งที่ลงทะเบียนกับ Dependency Injection container เพื่อให้ Nest สร้างและฉีดให้ผู้ใช้

## ตัวอย่างเล็กที่สุด

```ts
import { Module } from '@nestjs/common';

@Module({})
export class HealthModule {}
```

Module เปล่ายังไม่มี route หรือ business behavior แต่สร้างขอบเขตของ feature ไว้แล้ว

เมื่อนำไปประกอบใน root module:

```ts
import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';

@Module({
  imports: [HealthModule],
})
export class AppModule {}
```

## สี่ช่องสำคัญของ `@Module()`

```ts
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class ExampleModule {}
```

```text
imports     = Module อื่นที่ Module นี้ต้องใช้
controllers = Controller ที่รับ HTTP request ในขอบเขตนี้
providers   = Service, custom Repository หรือ provider ที่ Nest DI จัดการ
exports     = Provider ที่เปิดให้ Module อื่นซึ่ง import Module นี้นำไปใช้
```

หนึ่ง Module มี Controller และ Provider ได้หลายตัว:

```ts
@Module({
  controllers: [UsersController, AdminUsersController],
  providers: [UsersService, UsersRepository],
})
export class UsersModule {}
```

แต่สมาชิกควรอยู่ใน feature/domain เดียวกัน ถ้าหน้าที่เริ่มแยกชัดควรแยก Module

## TypeScript `import` กับ Nest `imports`

```ts
import { HealthModule } from './health/health.module';
```

TypeScript import ทำให้ไฟล์ปัจจุบันอ้างอิงชื่อ `HealthModule` ได้

```ts
@Module({
  imports: [HealthModule],
})
```

Nest imports metadata เพิ่ม `HealthModule` เข้า application graph

ต้องมีทั้งสองส่วน:

```text
มี TypeScript import อย่างเดียว = code รู้จัก class แต่ Nest ยังไม่โหลด Module
มี imports metadata อย่างเดียว  = compile ไม่ผ่านเพราะชื่อ class ไม่ได้ถูกนำเข้ามา
```

## Provider และ Constructor Injection

```ts
@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
```

`providers: [UsersService]` ลงทะเบียนว่า Nest รู้วิธีสร้าง `UsersService`

Class ที่ต้องการใช้ยังต้องประกาศ dependency:

```ts
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
}
```

```text
providers   = ลงทะเบียน dependency
constructor = ขอให้ Nest inject dependency
```

การลงทะเบียนไม่ได้ทำให้ Nest เรียก method ของ Service อัตโนมัติ และไม่ได้ส่ง Service ให้ทุก class ที่ไม่ขอใช้

## ใช้ Provider ข้าม Module

Provider มองเห็นภายใน Module เจ้าของโดย default ถ้า Module อื่นต้องการใช้ ต้องทำสองฝั่ง:

```ts
@Module({
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

```ts
@Module({
  imports: [UsersModule],
  providers: [ReportsService],
})
export class ReportsModule {}
```

```text
UsersModule   exports UsersService
ReportsModule imports UsersModule
ReportsService จึง inject UsersService ได้
```

## TypeScript `export class` กับ Nest `exports`

```ts
export class UsersModule {}
```

TypeScript export เปิดให้ไฟล์อื่น import class `UsersModule` ได้ แต่ไม่ได้เปิด Provider ภายในให้ Module อื่นใช้

```ts
@Module({
  providers: [UsersService],
  exports: [UsersService],
})
```

Nest exports metadata เปิด `UsersService` ให้ Module ที่ import `UsersModule` ใช้ผ่าน DI

## Repository อยู่ช่องใด

Custom repository ที่เราเขียนเป็น provider เองอยู่ใน `providers`:

```ts
@Injectable()
export class UsersRepository {}

@Module({
  providers: [UsersRepository],
})
export class UsersModule {}
```

Repository ที่ ORM integration สร้างให้อาจลงทะเบียนผ่าน configured Module ตัวอย่าง TypeORM:

```ts
@Module({
  imports: [TypeOrmModule.forFeature([User])],
})
export class UsersModule {}
```

สิ่งที่อยู่ใน `imports` คือ configured `TypeOrmModule` ไม่ใช่การนำ `Repository<User>` ไปใส่ใน imports โดยตรง โดย Module นี้จะสร้าง repository provider ตาม Entity และ database connection ให้ภายใน scope

syntax ส่วนนี้ควรเรียนพร้อมบทเชื่อม database ไม่จำเป็นต้องจำในบท Module เบื้องต้น

## จุดที่มักงง

- Module ถูกโหลดแล้วไม่ได้แปลว่ามี endpoint ต้องมี Controller ที่ลงทะเบียน route ก่อน
- Controller ต้องอยู่ใน `controllers` ไม่ใช่ `providers`
- Service และ custom repository มักอยู่ใน `providers`
- `export class` ของ TypeScript ไม่ใช่ `exports` metadata ของ Nest
- Feature module ไม่ควร import root `AppModule` กลับเข้าไป
- `AppModule` ควรประกอบ feature modules ส่วน Controller/Service ของ feature ควรอยู่ใน Module เจ้าของ

## อ่านต่อ

- [Dependency Injection](dependency-injection.md)
- [NestJS Commands](../commands.md)
- [Nest CLI และโครงสร้างโปรเจกต์](../nest-cli-project-structure.md)
- [NestJS Modules — Official Documentation](https://docs.nestjs.com/modules)
- [NestJS Custom Providers — Official Documentation](https://docs.nestjs.com/fundamentals/custom-providers)

## วิธีตรวจจากตัวอย่าง {#ลองทําเอง}

ตามชื่อจาก `AppModule` ไปยัง `HealthModule` ในตัวอย่าง ดูทั้ง `imports` ที่เชื่อมสองส่วนเข้ากันและ `controllers` ที่ประกาศผู้รับคำขอ หากมีแค่ไฟล์แต่อ่านข้ามไปไม่ถึง ให้ตรวจการประกอบก่อนตรวจฐานข้อมูล

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมเพิ่ม `import` บนไฟล์แล้วโปรแกรมยังไม่รู้จัก Service** บรรทัดนั้นทำให้ TypeScript รู้จักชื่อในไฟล์ ฝั่ง Nest ยังต้องมีตัวช่วยใน `providers` หรือนำเข้า Module ที่เปิดตัวช่วยนั้นให้ใช้

**ถ้ารายงานต้องใช้ข้อมูลจากส่วนสมาชิกต้องเปิดทั้งกลุ่มไหม** ให้ UsersModule ส่งออกเฉพาะ UsersService ใน `exports` แล้วให้ ReportsModule นำเข้า UsersModule ใน `imports`

## จำสั้น ๆ

```text
Module      = ขอบเขตและแผนที่ของ feature
providers   = ลงทะเบียนสิ่งที่ Nest DI สร้าง
constructor = ขอใช้ dependency
exports     = เจ้าของเปิด Provider
imports     = ผู้ใช้นำ Module เจ้าของเข้ามา
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ การประกอบกลุ่มงานและการกำหนด useValue กับ NestJS 11.2.3 ตัวอย่าง TypeORM เป็นแนวทางเท่านั้น เมื่อ 30 ธันวาคม 2026

[Modules](https://docs.nestjs.com/modules) · [Custom providers](https://docs.nestjs.com/fundamentals/custom-providers)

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
