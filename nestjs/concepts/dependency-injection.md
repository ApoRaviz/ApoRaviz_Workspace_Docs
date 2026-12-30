---
title: Nest บอกว่าแก้ dependency ไม่ได้ เลข index บอกอะไร
description: โปรแกรมยังไม่เริ่มรับคำขอ แต่ขึ้นว่า Nest can’t resolve dependencies หมายถึง Nest จัดหาสิ่งที่คลาสขอใช้ไม่สำเร็จ เลขในวงเล็บเหลี่ยมช่วยบอกว่าควรเริ่มตรวจตัวไหน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Dependency Injection

</div>

# Nest บอกว่าแก้ dependency ไม่ได้ เลข index บอกอะไร {#nestjs-dependency-injection}

> **สรุปใน 1 นาที**<br>
> โปรแกรมยังไม่เริ่มรับคำขอ แต่ขึ้นว่า **Nest can’t resolve dependencies** หมายถึง Nest จัดหาสิ่งที่คลาสขอใช้ไม่สำเร็จ เลขในวงเล็บเหลี่ยมช่วยบอกว่าควรเริ่มตรวจตัวไหน

## เปิดโปรแกรมแล้วเจอ index [0] {#dependency-error}

นิดประกอบระบบห้องสมุด เธอเห็นว่าตัวช่วยอ่านข้อมูลมีไฟล์อยู่แล้ว แต่โปรแกรมยังเริ่มไม่ได้ ข้อความตัวอย่างย่ออาจมีลักษณะนี้

```text
Nest can't resolve dependencies of the LoansService (?).
LoansRepository at index [0] ... LoansModule
```

1. เปิด [LoansService](service.md#loan-service) ดู `constructor` หรือจุดรับสิ่งที่คลาสนี้ต้องใช้ เลข 0 หมายถึงช่องแรก ซึ่งขอ `LoansRepository`
2. ตรวจ [LoansModule](module.md#loan-module) ว่าระบุให้ใช้ตัวอ่านข้อมูลชนิดใด เวลาทดสอบอาจส่งตัวแทนที่ตอบได้โดยไม่เปิดฐาน
3. ถ้าขอใช้จากอีก Module ตรวจว่าต้นทางส่งออกและปลายทางนำเข้า ตรวจชื่อที่ใช้ลงทะเบียนให้ตรงกับตอนขอด้วย เช่น การนำเข้าเฉพาะชนิดด้วย `import type` ใช้แทนคลาสที่ต้องค้นหาขณะโปรแกรมทำงานไม่ได้
4. เมื่อเริ่มแอปทดสอบผ่าน แปลว่าประกอบส่วนนี้ได้แล้ว ยังต้องตรวจคำตอบของ [รายการยืม](middleware-and-request-pipeline.md#loan-pipeline) อีกครั้ง

## ภาพจำ

ลองนึกว่าแต่ละ Module เป็นห้องทำงาน และ Nest เป็นผู้ดูแลคลังอุปกรณ์:

```text
providers  = รายการอุปกรณ์ที่ผู้ดูแลคลังต้องเตรียม
constructor = จุดที่ class แจ้งว่าต้องการอุปกรณ์อะไร
Nest DI container = ผู้สร้าง เก็บ และส่งอุปกรณ์ให้
```

Controller หรือ Service จึงไม่ต้องสร้าง dependency ด้วย `new` เอง

## ความหมายแบบคนธรรมดา

Dependency คือ object ที่ class หนึ่งต้องใช้เพื่อทำงาน ส่วน Dependency Injection (DI) คือการรับ object นั้นจากภายนอก แทนที่จะสร้างเองภายใน class

```ts
// สร้าง dependency เอง
export class UsersController {
  private readonly usersService = new UsersService();
}
```

เมื่อใช้ DI:

```ts
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
}
```

`UsersController` แค่ประกาศว่าต้องการ `UsersService` ส่วน Nest รับผิดชอบการสร้างและส่ง instance ให้

## Technical Term

- **dependency** คือ object ที่ class ต้องใช้
- **injection** คือการส่ง dependency จากภายนอกเข้าไปให้ class
- **DI container** คือระบบของ Nest ที่ลงทะเบียน สร้าง เก็บ และส่ง provider instance
- **provider** คือสิ่งที่ลงทะเบียนให้ DI container จัดการ
- **token** คือกุญแจที่ Nest ใช้ค้นหา provider
- **instance** คือ object ที่ถูกสร้างจาก class
- **reference** คือค่าที่ชี้ไปยัง instance
- **dependency graph** คือแผนผังว่า class ใดพึ่งพา class ใด

## Class, Instance และ Reference

```ts
const first = new UsersService();
const second = first;
const third = new UsersService();
```

```text
UsersService = class หรือแบบพิมพ์เขียว
first        = reference ไปยัง instance ตัวที่ 1
second       = reference ไปยัง instance ตัวเดียวกับ first
third        = reference ไปยัง instance ตัวที่ 2
```

มีสอง instance เพราะมี `new UsersService()` สองครั้ง

ใน constructor shorthand:

```ts
constructor(private readonly usersService: UsersService) {}
```

แยกความหมายได้ดังนี้:

```text
usersService       = parameter/property ที่รับ reference
UsersService       = type และ class token
ค่าที่ Nest ส่งมา = UsersService instance
```

รูปแบบย่อข้างต้นใกล้เคียงกับ:

```ts
private readonly usersService: UsersService;

constructor(usersService: UsersService) {
  this.usersService = usersService;
}
```

## Flow พื้นฐาน

Module ลงทะเบียน provider:

```ts
@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
```

Controller ขอ dependency:

```ts
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
}
```

Nest ทำงานตามแนวคิดนี้:

```text
1. อ่าน providers ของ Module
2. ลงทะเบียน UsersService ใน DI container
3. อ่าน constructor ของ UsersController
4. พบว่า constructor ต้องการ UsersService
5. ค้นหาด้วย token UsersService
6. สร้างหรือเลือก UsersService instance
7. ส่ง reference เข้า constructor
```

ภายในระบบจึงใกล้เคียงกับ:

```ts
const usersService = new UsersService();
const usersController = new UsersController(usersService);
```

แต่ Nest เป็นผู้จัดการการสร้างและเชื่อม object เหล่านี้

## TypeScript `import` ไม่เท่ากับ Nest `providers`

```ts
import { UsersService } from './users.service';
```

TypeScript import ทำให้ไฟล์อ้างอิงชื่อ `UsersService` ได้

```ts
@Module({
  providers: [UsersService],
})
```

Nest providers ลงทะเบียน `UsersService` กับ DI container

```text
มี import แต่ไม่มี providers = TypeScript รู้จัก class แต่ Nest ไม่มี provider ให้ฉีด
มี providers แต่ไม่มี import  = ไฟล์อ้างชื่อ class ไม่ได้และ compile ไม่ผ่าน
```

## `@Injectable()` ทำอะไร

```ts
@Injectable()
export class UsersService {}
```

`@Injectable()` ทำเครื่องหมายว่า class นี้ให้ Nest จัดการผ่าน DI ได้ เมื่อใช้ TypeScript กับ `experimentalDecorators` และ `emitDecoratorMetadata` เครื่องมือจะสร้างข้อมูลกำกับพารามิเตอร์ให้ Nest อ่านได้

การมี `@Injectable()` อย่างเดียวยังไม่พอ ต้องลงทะเบียน Service ใน `providers` ของ Module หรือได้รับผ่าน Module ที่ import เข้ามาด้วย

## Metadata และ `design:paramtypes`

เมื่อเปิด decorator metadata ใน `tsconfig.json`:

```json
{
  "compilerOptions": {
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true
  }
}
```

TypeScript สามารถสร้างข้อมูลกำกับประมาณนี้:

```js
__metadata("design:paramtypes", [UsersService])
```

ความหมายคือ constructor รับ parameter ชนิด `UsersService` หนึ่งตัว Nest ใช้ข้อมูลนี้ค้นหา provider token

ถ้า method ไม่มี parameter:

```ts
getUsers() {}
```

metadata ของ method อาจเป็น:

```js
__metadata("design:paramtypes", [])
```

บรรทัดนี้เป็นเพียงข้อมูลว่า method ไม่มี parameter ไม่ใช่การเรียก method

ลำดับบรรทัด metadata ใน JavaScript ที่ compile แล้วไม่ใช่ลำดับการทำงานของ request ลำดับ runtime โดยทั่วไปคือ:

```text
โหลด class และติด metadata
-> Nest สร้าง dependency graph
-> Nest สร้าง Service
-> Nest เรียก constructor ของ Controller
-> application พร้อมรับ request
-> มี request แล้วจึงเรียก route method
```

## Constructor Index ใน Error

index เริ่มนับจาก `0`:

```ts
constructor(
  private readonly usersRepository: UsersRepository, // index [0]
  private readonly memberCodeService: MemberCodeService, // index [1]
) {}
```

ถ้าไม่มี `MemberCodeService` Nest จะชี้ไปที่ `index [1]`

ถ้ามี parameter เดียว:

```ts
constructor(private readonly memberCodeService: MemberCodeService) {}
```

ตัวนี้อยู่ที่ `index [0]`

## หนึ่ง Module มีหลาย Service ได้

ตัวอย่างแยกงานตรวจรูปแบบเลขบัตรสมมติ เช่น `LIB-0042` ออกจากงานรับสมัคร ตรวจเพียงรูปแบบจึงยังยืนยันเจ้าของบัตรไม่ได้

```ts
@Injectable()
export class MemberCodeService {
  verify(code: string): boolean {
    return /^LIB-[0-9]{4}$/.test(code);
  }
}
```

```ts
@Injectable()
export class UsersService {
  constructor(private readonly memberCodeService: MemberCodeService) {}

  register(code: string): string {
    return this.memberCodeService.verify(code)
      ? 'register'
      : 'reject';
  }
}
```

ลงทะเบียนทั้งสอง Service:

```ts
@Module({
  providers: [UsersService, MemberCodeService],
})
export class UsersModule {}
```

dependency graph คือ:

```text
UsersService
└── MemberCodeService
```

ถ้า Controller เรียกเฉพาะ `UsersService` ไม่จำเป็นต้องฉีด `MemberCodeService` เข้า Controller ซ้ำ:

```text
UsersController
└── UsersService
    └── MemberCodeService
```

หลักจำง่ายคือ class ใดเรียกใช้ dependency โดยตรง class นั้นรับ dependency ผ่าน constructor

## Provider Scope เบื้องต้น

Provider ปกติของ Nest ใช้ default scope แบบ singleton ภายใน application context:

```text
UsersController ─┐
                 ├─> UsersService instance เดียวกัน
AdminController ─┘
```

Singleton หมายถึง Nest นำ instance เดิมกลับมาใช้ ไม่ได้หมายความว่า method parameter ของทุก request จะกลายเป็นค่าเดียวกัน

```ts
getProfile(userId: string) {
  // userId เป็นค่าของการเรียก method ครั้งนี้
}
```

แต่ mutable property ที่เก็บบน singleton Service อาจถูกใช้ร่วมกันระหว่างหลาย request จึงไม่ควรเก็บ request-specific state ไว้บน Service โดยไม่ตั้งใจ

Nest ยังมี request และ transient scope แต่ควรเรียนเมื่อมี use case จริง เพราะเปลี่ยน lifecycle และต้นทุนการสร้าง instance

## ใช้ Provider ข้าม Module

DI จะหา provider ได้เมื่อ Module ของผู้ใช้มองเห็นการลงทะเบียนนั้น การ import class ใน TypeScript อย่างเดียวยังไม่เปิดขอบเขตนี้:

```text
providers   = เจ้าของลงทะเบียนและดูแล instance
exports     = เจ้าของเปิด provider ให้ Module อื่น
imports     = Module ผู้ใช้เชื่อม Module เจ้าของ
constructor = class ผู้ใช้ประกาศว่าต้องการและรับ instance
```

ดูตัวอย่างสอง Module และความต่างระหว่าง TypeScript `export` กับ Nest `exports` ใน [Module: ใช้ Provider ข้าม Module](module.md#ใช้-provider-ข้าม-module) แล้วกลับมาอ่านเรื่อง instance และ scope ในหน้านี้เมื่อสงสัยว่าใครใช้ object เดียวกัน

## จุดที่มักงง

- `providers` ทำให้ Nest จัดการ instance ไม่ได้ทำให้ทุก class มี property ของ Service ขึ้นมาเอง
- constructor injection คือการรับ reference ไม่ใช่การเรียก business method
- TypeScript import ทำให้ไฟล์รู้จักชื่อ แต่ไม่ได้ลงทะเบียน provider
- Nest `imports` รับทั้ง Module ไม่ใช่นำ Service ไปใส่โดยตรง
- `exports` เปิด provider ไม่ได้ส่ง instance เข้า class ที่ไม่ได้ขอ
- ลำดับ metadata ใน compiled JavaScript ไม่ใช่ลำดับที่ route ทำงาน
- default singleton ใช้ instance ร่วมกัน แต่ method parameter/local variable ยังเป็นค่าของแต่ละการเรียก
- ถ้า constructor มี dependency หลายชั้น Nest จะสร้างตาม dependency graph

การสลับ implementation และการใช้ token ที่ไม่ใช่ class เป็น DI ขั้นต่อไป ควรเรียนเมื่อมี use case จริง

## อ่านต่อ

- [Module](module.md)
- [Controller](controller.md)
- [Service](service.md)
- [NestJS Providers — Official Documentation](https://docs.nestjs.com/providers)
- [NestJS Injection Scopes — Official Documentation](https://docs.nestjs.com/fundamentals/injection-scopes)

## วิธีตรวจจากตัวอย่าง {#ลองทําเอง}

ถ้าใน `constructor` มีตัวอ่านข้อมูลก่อน แล้วมีตัวตรวจรูปแบบรหัสเป็นตัวที่สอง ข้อความ `index [1]` ชี้ไปที่ตัวตรวจรูปแบบ ตรวจใน Module ที่ข้อความระบุ โดยเฉพาะเมื่อชุดทดสอบสร้าง Module แยก

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมแอปทำงานแต่ชุดทดสอบหา Service ไม่เจอ** ชุดทดสอบมีรายชื่อสิ่งที่ลงทะเบียนเอง ตรวจว่าลงทะเบียนตัวจริงหรือตัวแทนไว้ตรงกับที่ขอ

**หลายคนใช้ Service ร่วมกันแล้วข้อมูลจะปนไหม** ตัวแปรภายในเมธอดเป็นของการเรียกแต่ละครั้ง หลีกเลี่ยงการเก็บรหัสสมาชิกปัจจุบันในฟิลด์ที่ทุกคำขอใช้ร่วมกัน ส่งค่าของคำขอนั้นเข้าเมธอดโดยตรง

## จำสั้น ๆ

```text
provider    = สิ่งที่ลงทะเบียนให้ Nest จัดการ
DI container = ผู้สร้าง เก็บ และส่ง instance
constructor = ประกาศว่าต้องการและรับ dependency
token       = กุญแจที่ Nest ใช้ค้นหา provider
instance    = object ที่สร้างจาก class
reference   = ค่าที่ชี้ไปยัง instance
exports     = เจ้าของเปิด provider
imports     = ผู้ใช้เชื่อม Module เจ้าของ
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ วิธีค้นหาตัวช่วยและตำแหน่งพารามิเตอร์กับ NestJS 11.2.3 เมื่อจำลองการขาด LoansRepository ในหน่วยความจำ พบว่าข้อความระบุ index [0] จริง ข้อความในบทเป็นฉบับย่อ เมื่อ 30 ธันวาคม 2026

[การกำหนด Provider](https://docs.nestjs.com/fundamentals/custom-providers) · [ขอบเขตการใช้ร่วมกัน](https://docs.nestjs.com/fundamentals/injection-scopes)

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
