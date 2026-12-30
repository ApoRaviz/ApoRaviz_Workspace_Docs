---
title: ทดสอบ Service ผ่านแล้ว รู้หรือยังว่าสมชายเห็นหนังสือถูกเล่ม
description: Unit Test ตรวจการทำงานทีละส่วนด้วยข้อมูลที่ควบคุมได้ เช่น ตรวจว่า Service ส่งเลขสมาชิกที่ได้รับไปค้นและคืนเฉพาะชื่อหนังสือ ยังต้องตรวจอีกว่าเว็บเลือกเจ้าของบัญชีถูกไหม และฐานข้อมูลเลือกแถวถูกจริงหรือเปล่า
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Unit Test ด้วย Jest

</div>

# ทดสอบ Service ผ่านแล้ว รู้หรือยังว่าสมชายเห็นหนังสือถูกเล่ม {#nestjs-unit-test-ด้วย-jest}

> **สรุปใน 1 นาที**<br>
> **Unit Test** ตรวจการทำงานทีละส่วนด้วยข้อมูลที่ควบคุมได้ เช่น ตรวจว่า Service ส่งเลขสมาชิกที่ได้รับไปค้นและคืนเฉพาะชื่อหนังสือ ยังต้องตรวจอีกว่าเว็บเลือกเจ้าของบัญชีถูกไหม และฐานข้อมูลเลือกแถวถูกจริงหรือเปล่า

## ตรวจรายการยืมโดยยังไม่เปิดฐานข้อมูล {#loan-unit}

สมชายเป็นสมาชิก 7 ยังยืม “สวนในขวดแก้ว” อยู่หนึ่งเล่ม เมย์เป็นสมาชิก 8 ในบทนี้ใช้ [LoansService](service.md#loan-service) ตัวจริง พร้อม **Mock** หรือตัวแทนที่ทีมกำหนดคำตอบได้และดูว่าถูกเรียกอย่างไร

| สิ่งที่ตรวจ | ผลที่ต้องได้ |
|---|---|
| Service ได้รับเลข 7 | ขอค้นเลข 7 ครั้งเดียว |
| ตารางจำลองมีรหัสภายในของเล่มด้วย | ผลที่ส่งกลับมีเฉพาะชื่อใน `items` |
| ตัวช่วยอ่านข้อมูลขัดข้อง | รักษาข้อผิดพลาดไว้ให้ชั้นที่รับผิดชอบจัดการ ห้ามแปลงเป็นรายการว่าง |

<details>
<summary>ดูตัวอย่าง Jest ที่ตรวจทั้งคำขอและผลที่คืน</summary>

ตัวอย่างวางไฟล์ทดสอบข้าง `loans.service.ts` ใช้ Jest ที่รองรับ TypeScript และมีชื่อ `it`, `jest`, `expect` ในขอบเขตทดสอบ

```ts
import { LoansService } from './loans.service';

it('returns only titles for the chosen member', async () => {
  const findOpen = jest.fn(async (_id: number) => [
    { title: 'สวนในขวดแก้ว', copyId: 51 },
  ]);
  const service = new LoansService({ findOpen });

  const result = await service.getMine(7);

  expect(findOpen).toHaveBeenCalledTimes(1);
  expect(findOpen).toHaveBeenCalledWith(7);
  expect(result).toEqual({ items: [{ title: 'สวนในขวดแก้ว' }] });
});
```

ถ้าโค้ดส่งเลข 8 ตัวแทนนี้ก็ยังคืนชื่อเล่มเดิม การตรวจแค่ชื่อหนังสือจึงอาจผ่านผิด ๆ บรรทัด `toHaveBeenCalledWith(7)` ช่วยจับกรณีนั้น ควรมีการทดสอบ [SQL กับข้อมูลหลายบัญชี](../../postgresql/teach/orm-and-database-access.md#read-loans) แยกต่างหาก

</details>

ตัวอย่างนี้สร้าง Service ด้วย `new` เพราะตรวจเฉพาะคลาส เมื่ออยากตรวจการลงทะเบียนกับ Nest ด้วย ให้ดูตัวอย่างสถานะระบบที่ใช้ Testing Module ด้านล่าง

## ภาพจำ

ลองนึกว่าระบบเป็นเครื่องจักรที่ประกอบจากหลายชิ้น:

```text
Unit Test
= หยิบชิ้นส่วนหนึ่งออกมาตรวจโดยตรง

E2E Test
= เปิดเครื่องทั้งระบบแล้วทดลองจากทางเข้าที่ผู้ใช้เรียกจริง
```

ถ้าต้องการทดสอบ Service:

```text
test
-> เรียก Service method โดยตรง
-> ตรวจผลที่ method คืน
```

ไม่จำเป็นต้องเปิด HTTP server หรือส่ง request ผ่าน Router และ Controller

## ความหมายแบบคนธรรมดา

Unit Test คือ code ที่เรียกหน่วยเล็กซึ่งเราสนใจ แล้วเปรียบเทียบผลจริงกับผลที่คาดไว้

คำว่า **unit** ไม่ได้หมายถึงหนึ่งไฟล์เสมอไป แต่หมายถึงขอบเขตเล็กที่ตั้งใจแยกมาตรวจ

ตัวอย่าง:

```text
การกระทำ       = เรียก getStatus()
ผลที่คาดหวัง   = { status: 'ready' }
```

ถ้า method คืนค่าผิด test ควรล้มเหลวและชี้ให้เห็นความต่าง

## Technical Term

- **System Under Test (SUT)** คือ class หรือหน่วยหลักที่ test กำลังตรวจ
- **test case** คือกรณีทดสอบหนึ่งข้อ เช่น “ควรคืนสถานะ ready”
- **test suite** คือกลุ่มของ test cases โดย Jest รายงาน suite ระดับ test file
- **assertion** คือการยืนยันว่าผลจริงตรงกับผลที่คาด
- **matcher** คือวิธีเปรียบเทียบ เช่น `toBeDefined()`, `toBe()` และ `toEqual()`
- **regression** คือ behavior ที่เคยถูกแต่เสียหลังการเปลี่ยน code
- **mock** คือ dependency ตัวแทนที่ test ควบคุมคำตอบได้

## ไฟล์ `.spec.ts`

Nest CLI มักสร้าง test scaffold คู่กับ source:

```text
status.service.ts
status.service.spec.ts
```

ไฟล์ `.spec.ts` ไม่ถูกโหลดเป็นส่วนหนึ่งของ production application แต่ Jest ค้นหาและรันตาม test configuration

## ตัวอย่าง Service

```ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class StatusService {
  getStatus(): { status: 'ready' } {
    return { status: 'ready' };
  }
}
```

behavior ที่ต้องการตรวจ:

```text
เรียก getStatus()
-> ต้องได้ { status: 'ready' }
```

## ตัวอย่าง Unit Test ด้วย Nest Testing Module

```ts
import { Test, TestingModule } from '@nestjs/testing';
import { StatusService } from './status.service';

describe('StatusService', () => {
  let service: StatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatusService],
    }).compile();

    service = module.get<StatusService>(StatusService);
  });

  it('should return a ready status', () => {
    const result = service.getStatus();

    expect(result).toEqual({ status: 'ready' });
  });
});
```

Test นี้สร้าง Nest testing environment ขนาดเล็กและเรียก Service โดยตรง ยังไม่ได้สร้าง HTTP application

## อ่านโครง Test ทีละส่วน

### `describe()`

```ts
describe('StatusService', () => {});
```

รวม test cases ที่เกี่ยวกับ `StatusService` และตั้งชื่อกลุ่มที่แสดงในผล Jest

### ตัวแปร SUT

```ts
let service: StatusService;
```

ประกาศตัวแปรสำหรับเก็บ reference ของ Service instance ที่เตรียมก่อนแต่ละ test

### `beforeEach()`

```ts
beforeEach(async () => {});
```

ทำ setup ใหม่ก่อน test case แต่ละข้อ:

```text
setup -> test A
setup -> test B
```

แม้ Jest รันด้วย `--runInBand` test แต่ละข้อยังมี `beforeEach()` ของตัวเอง Option นี้ไม่ได้ทำให้ทุก test ใช้ Service instance เดียวกัน

### `Test.createTestingModule()`

```ts
Test.createTestingModule({
  providers: [StatusService],
})
```

สร้างแบบร่างของ Nest Testing Module และลงทะเบียน `StatusService` กับ test DI container

### `.compile()`

```ts
await builder.compile();
```

ให้ Nest ประกอบ Testing Module, ตรวจ dependency และเตรียม providers `.compile()` คืน Promise จึงต้องใช้ `await` ภายใน callback ที่เป็น `async`

### `module.get()`

```ts
service = module.get<StatusService>(StatusService);
```

`StatusService` สองตำแหน่งทำคนละหน้าที่:

```text
<StatusService> = TypeScript Generic สำหรับตรวจ type ตอน compile
(StatusService) = runtime provider token ที่ Nest ใช้ค้นหา instance
```

ค่าที่ได้คือ reference ไปยัง instance ที่ test DI container จัดการ

## Arrange–Act–Assert

โครง test ที่อ่านง่ายแบ่งเป็นสามช่วง:

```text
Arrange = เตรียม SUT และ dependency
Act     = เรียก behavior ที่ต้องการตรวจ
Assert  = เปรียบเทียบผลจริงกับผลที่คาด
```

ในตัวอย่าง:

```ts
// Arrange อยู่ใน beforeEach()

// Act
const result = service.getStatus();

// Assert
expect(result).toEqual({ status: 'ready' });
```

ไม่จำเป็นต้องเขียน comment `Arrange`, `Act`, `Assert` ทุกครั้ง ถ้าโครง code แยกช่วงชัดเจนอยู่แล้ว

## Existence Test กับ Behavioral Test

Existence test:

```ts
expect(service).toBeDefined();
```

พิสูจน์ว่า Testing Module สร้าง Service instance ได้ แต่ยังไม่เรียก business method

Behavioral test:

```ts
const result = service.getStatus();

expect(result).toEqual({ status: 'ready' });
```

พิสูจน์ว่าเมื่อเรียก method จริง ผลลัพธ์ตรงกับ behavior ที่กำหนด

Service อาจถูกสร้างได้แม้ method คืนค่าผิด ดังนั้น `toBeDefined()` ไม่ทดแทน behavioral assertion

## Matcher ที่ใช้บ่อยในบทพื้นฐาน

### `toBeDefined()`

```ts
expect(service).toBeDefined();
```

ตรวจว่าค่าไม่ใช่ `undefined`

### `toBe()`

```ts
expect(result).toBe(5);
```

เหมาะกับ primitive value หรือกรณีที่ต้องการตรวจว่าเป็น reference เดียวกัน

### `toEqual()`

```ts
expect(result).toEqual({ status: 'ready' });
```

เปรียบเทียบข้อมูลและโครงสร้างภายใน object แม้ผลจริงและ object ที่คาดจะเป็นคนละ instance

```ts
const first = { status: 'ready' };
const second = { status: 'ready' };

expect(first).toBe(second);    // fail: คนละ reference
expect(first).toEqual(second); // pass: ข้อมูลภายในเท่ากัน
```

## อ่าน Jest Failure

เมื่อผลไม่ตรง Jest แสดง:

```text
expect(received).toEqual(expected)
```

```text
received = ผลจริงจาก production code
expected = ผลที่ test กำหนดว่าควรได้
```

ใน diff:

```text
- = ข้อมูลฝั่ง expected
+ = ข้อมูลฝั่ง received
```

test case เดียวล้มเหลวก็ทำให้ test suite และ command จบด้วย failure เพื่อหยุด CI ไม่ให้ปล่อยงานผ่านเงื่อนไขที่ผิด

## Red–Green และ Negative Control

การเปลี่ยน expectation ให้ผิดชั่วคราวแล้วรัน test เป็น negative control ที่ช่วยพิสูจน์ว่า test ตรวจจับความต่างได้:

```text
Red   = expectation ไม่ตรง แล้ว test ต้อง fail
Green = คืน expectation ที่ถูก แล้ว test ต้อง pass
```

การทดลอง Red–Green กับ code ที่มีอยู่แล้วไม่เท่ากับทำ Test-Driven Development เต็มรูปแบบ แต่ช่วยตรวจว่า test ไม่ได้ผ่านโดยไม่ตรวจ behavior

ต้องคืนค่าทดลองให้ถูกและรัน Green ซ้ำก่อนจบงานเสมอ

## Regression Safety มีขอบเขต

Test ช่วยเตือนเมื่อ behavior ที่เขียนตรวจไว้เสียในอนาคต:

```text
มี test ตรวจ status
-> จับ status ที่เปลี่ยนผิดได้

ไม่มี test ตรวจ HTTP route
-> Unit Test นี้รับประกัน route ไม่ได้
```

ผล:

```text
Test Suites: 2 passed
Tests:       3 passed
```

หมายถึง test files สองไฟล์และ test cases สามข้อที่มีอยู่ผ่านทั้งหมด ไม่ได้หมายความว่าระบบไม่มี bug หรือทุก behavior ถูกทดสอบแล้ว

## Unit Test, Integration Test และ E2E Test

```text
Unit Test
-> เรียกหน่วยเล็กโดยตรง
-> แยก dependency เมื่อจำเป็น

Integration Test
-> ตรวจหลายส่วนหรือระบบภายนอกทำงานร่วมกัน

Backend E2E Test
-> สร้าง application
-> ส่ง HTTP request
-> ผ่าน Router, Controller, Service และส่วนที่ผูกใน test application
```

ทั้งสามชนิดตอบคำถามต่างกันและไม่ทดแทนกัน

## SUT จริงกับ Mock Dependency

กฎสำคัญ:

```text
สิ่งที่กำลังทดสอบ = ใช้ implementation จริง
dependency ของมัน = พิจารณาใช้ mock เพื่อควบคุมขอบเขต
```

ถ้าทดสอบ `UsersService` ที่พึ่งพา `UsersRepository`:

```text
SUT        = UsersService จริง
dependency = UsersRepository mock
```

Test จึงตรวจ logic จริงของ Service โดยไม่ต้องต่อฐานข้อมูล

ถ้า mock `UsersService` แล้วตรวจค่าที่ mock ถูกตั้งให้คืน จะไม่ได้ทดสอบ production `UsersService`

ไม่ควรเพิ่ม mock เมื่อ SUT ยังไม่มี dependency เพราะเพิ่มความซับซ้อนโดยไม่มีขอบเขตให้แยก

## Testing Module ยังไม่ใช่ HTTP Application

```ts
Test.createTestingModule({...}).compile();
```

สร้าง test DI container แต่ยังไม่ได้เปิด HTTP application

E2E setup มักมีขั้นเพิ่ม:

```ts
const app = moduleFixture.createNestApplication();
await app.init();
```

และส่ง request ผ่าน HTTP test client

ดังนั้น Unit Test ของ Service ผ่านไม่ได้พิสูจน์ว่า route, Controller หรือ global configuration ใน `main.ts` ทำงานครบ

## จุดที่มักงง

- `describe()` จัดกลุ่ม แต่ `it()` หรือ `test()` จึงเป็น test case
- `beforeEach()` ทำ setup ก่อนแต่ละ test ไม่ใช่ครั้งเดียวต่อไฟล์
- `providers` ใน Testing Module ลงทะเบียน dependency สำหรับ test container
- `<Service>` ใน `module.get<Service>(Service)` เป็น compile-time Generic ส่วนค่าในวงเล็บเป็น runtime token
- `toBeDefined()` ตรวจการมี instance ไม่ได้ตรวจ business behavior
- `toEqual()` เปรียบเทียบข้อมูล object ส่วน `toBe()` สนใจ primitive หรือ identity
- `--runInBand` ควบคุมวิธีรัน Jest ไม่ได้เปลี่ยน lifecycle ของ `beforeEach()`
- Unit Test ผ่านไม่ได้รับประกัน HTTP, database หรือ behavior ที่ไม่มี assertion
- mock dependency ได้ แต่ไม่ควร mock SUT ที่ตั้งใจทดสอบ

## อ่านต่อ

- [Backend E2E Test ด้วย Jest และ Supertest](backend-e2e-test.md)
- [Service](service.md)
- [Dependency Injection](dependency-injection.md)
- [NestJS Commands](../commands.md)
- [Nest CLI และโครงสร้างโปรเจกต์](../nest-cli-project-structure.md)
- [Unit Test และ Regression Safety ฝั่ง Angular](../../angular/teach/unit-test-regression.md)
- [NestJS Testing — Official Documentation](https://docs.nestjs.com/fundamentals/testing)
- [Jest Expect — Official Documentation](https://jestjs.io/docs/expect)

## คำถามจากหน้างาน {#เช็กตัวเอง}

**มีข้อความว่า 3 tests passed แล้วใช้งานได้เลยไหม** เปิดดูว่าแต่ละกรณีตรวจอะไร ถ้าเรียก Service ตรง ๆ ยังไม่พิสูจน์การรับคำขอ HTTP หรือการเชื่อมฐาน

**ทำไมชื่อ Service อยู่ทั้งในวงเล็บมุมและวงเล็บธรรมดา** ใน `module.get<StatusService>(StatusService)` ส่วนแรกช่วย TypeScript ระบุชนิดผลลัพธ์ ส่วนหลังเป็นค่าจริงที่ใช้ค้นหาตัวช่วยตอนทำงาน

**ถ้าเขียนตัวแทนของ Service ด้วยจะเหลืออะไรให้ตรวจ** ถ้าตั้งใจตรวจ Service ต้องใช้ส่วนนี้จริง เมื่อเปลี่ยนไปทดสอบ Controller จึงพิจารณาแทน Service ได้

## จำสั้น ๆ

```text
Unit Test = เรียกหน่วยเล็กโดยตรง
SUT       = สิ่งหลักที่กำลังทดสอบ
AAA       = Arrange -> Act -> Assert
received  = ผลจริง
expected  = ผลที่คาด
mock      = dependency ตัวแทนที่ควบคุมได้
regression = ของที่เคยถูกแต่เสียหลังเปลี่ยน code
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ แนวทางแยกการทดสอบของ NestJS และคำสั่งเปรียบเทียบผลของ Jest ตัวอย่าง Jest เป็นผลคาดหมายและยังไม่ได้รันด้วย Jest เมื่อ 30 ธันวาคม 2026

[NestJS testing](https://docs.nestjs.com/fundamentals/testing) · [Jest Expect](https://jestjs.io/docs/expect) · [การรอผล](https://jestjs.io/docs/asynchronous)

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
