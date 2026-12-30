---
title: แก้ปุ่มค้างแล้ว จะรู้ได้อย่างไรว่าอาการเดิมไม่กลับมา
description: อ่าน Angular Unit Test และ Regression Test จากอาการโหลดไม่สำเร็จแล้วกดใหม่ไม่ได้
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Unit Test และ Regression

</div>

# แก้ปุ่มค้างแล้ว จะรู้ได้อย่างไรว่าอาการเดิมไม่กลับมา {#unit-test-และ-regression-safety}

> **สรุปใน 1 นาที**<br>
> ระบบห้องสมุดขัดข้องชั่วคราว สมชายเห็น “โหลดไม่สำเร็จ” แต่ปุ่มยังจางและกดไม่ได้ เมื่อทีมแก้แล้ว ควรเก็บการทดสอบที่จำลองเหตุขัดข้องเดิมและตรวจว่ากดใหม่ได้จริง การตรวจซ้ำเพื่อจับปัญหาเดิมที่กลับมาเรียกว่า **Regression Test**

## ตามอาการปุ่มค้างทีละจังหวะ {#retry}

| ขั้นตอน | สิ่งที่ทำในชุดทดสอบ | สิ่งที่ต้องเห็น |
|---|---|---|
| เตรียม | เปิดหน้าจำลองที่ยังไม่มีคำขอ | ปุ่มกดได้ |
| ลงมือ | กดปุ่มและพักคำตอบไว้ | กำลังโหลด ปุ่มกดซ้ำไม่ได้ |
| ตรวจเมื่อพลาด | ตอบรหัส 500 จำลองปัญหาเซิร์ฟเวอร์ | เห็นข้อผิดพลาด ปุ่มกลับมาใช้ได้ |
| ตรวจการฟื้นตัว | กดอีกครั้งแล้วส่งชื่อหนังสือกลับ | เห็นชื่อ ข้อผิดพลาดเดิมหายไป |

[ดูโค้ดตรวจหน้าจอและปุ่ม](data-binding-ui-state-and-component-testing.md#component-test-ของ-success-และ-error) การเห็นว่าฟังก์ชันถูกเรียกเพียงอย่างเดียวยังบอกไม่ได้ว่าผู้ใช้กดครั้งที่สองได้

## .spec.ts คืออะไร

ไฟล์ `.spec.ts` คือไฟล์ test ของ TypeScript/Angular

```text
theme.service.ts       = code จริง
theme.service.spec.ts  = code ที่ตรวจว่า behavior สำคัญยังถูก
```

ในโครงการที่แยกไฟล์ทดสอบออกจากชุดส่งมอบและกำหนดสคริปต์ `test` ไว้สำหรับ Angular CLI ให้รันจากโฟลเดอร์โครงการด้วย

```bash
npm test -- --watch=false
```

## ทำไมต้องมี test

test ช่วยกัน regression กลับมา

ตัวอย่าง:

```text
แก้ scroll behavior
-> active navbar underline เคยพัง
-> test ช่วยจับถ้าบัคเดิมกลับมา
```

ระบบที่ควรมี test เป็นพิเศษ:

- reward/loyalty
- money/price
- auth/permission
- route/navigation สำคัญ
- browser API behavior ที่ผู้ใช้เห็น

## Arrange, Act, Assert

โครง test ที่อ่านง่าย:

```text
Arrange = เตรียมสถานการณ์
Act     = เรียก behavior ที่ต้องการทดสอบ
Assert  = ตรวจผลลัพธ์
```

ตัวอย่างย่ออีกกรณีในหน้าที่มีแถบนำทาง เตรียมตัวช่วย `theme` ไว้แล้วและต้องการตรวจว่าหลังสั่งเลื่อนแถบจะแสดงหัวข้อที่เลือก

```ts
theme.observeSections(['home', 'projects']);
theme.scrollToSection('projects');

expect(theme.activeSection()).toBe('projects');
```

## TestBed

`TestBed` คือ Angular test environment ขนาดเล็ก

```ts
const theme = TestBed.inject(ThemeService);
```

ใช้เมื่อ class/service มี Angular dependency เช่น:

- `DOCUMENT`
- `PLATFORM_ID`
- service อื่น
- provider configuration

## HTTP Unit Test

ถ้า Service ใช้ `HttpClient` ให้เปลี่ยน network จริงเป็น testing backend แล้วตรวจ request/response ใน process ของ test:

```text
Service สร้าง request
-> testing backend ดักไว้
-> HttpTestingController หา request
-> flush() ส่ง response จำลอง
-> test ตรวจผล
```

อ่าน flow แบบเต็มใน [HttpClient และ HTTP Unit Test](http-client-and-http-testing.md)

## Mock Browser API

ถ้าโปรแกรมอาศัย `IntersectionObserver` เพื่อตรวจว่าเลื่อนมาถึงหัวข้อไหน แต่สภาพแวดล้อมทดสอบไม่มี ให้จัดตัวแทนที่จำลองพฤติกรรมที่ต้องใช้ ตัวอย่างโครงเปล่าด้านล่างยังไม่ได้ส่งเหตุการณ์กลับ จึงใช้ตรวจได้เพียงว่ามีฟังก์ชันให้เรียก

```ts
class MockIntersectionObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}
```

หลักคิด:

```text
test ไม่ต้อง scroll browser จริง
แต่ต้องจำลอง signal ที่ browser จะส่งให้ code
```

## Fake Timers

ถ้าโปรแกรมตั้งเวลาให้ทำงานหลังผ่านไปช่วงหนึ่ง ใช้นาฬิกาจำลองกำหนดจังหวะได้ ตัวอย่างนี้ใช้ `vi` และ `expect` จาก Vitest ภายในชุดทดสอบและคืนนาฬิกาจริงแม้ตรวจไม่ผ่าน

```ts
vi.useFakeTimers();
try {
  let ready = false;
  setTimeout(() => { ready = true; }, 1400);
  vi.advanceTimersByTime(1399);
  expect(ready).toBe(false);
  vi.advanceTimersByTime(1);
  expect(ready).toBe(true);
} finally {
  vi.useRealTimers();
}
```

เหตุผลที่ใช้ fake timers:

- test ไม่ต้องรอเวลาจริง
- deterministic กว่า
- จับ behavior หลัง timeout ได้ชัด

## Command ที่ต้องจำ

```bash
npm test -- --watch=false
```

ถ้า project มี script:

```bash
npm run test:ci
```

ก่อน push งานที่แตะ logic ควรรัน test เสมอ

## รู้ได้อย่างไรว่าตรวจตรงอาการ {#ลองทําเอง}

ใช้สำเนาสำหรับทดลองเท่านั้น จำลองข้อผิดพลาดโดยให้ปุ่มยังถูกปิดหลังรับรหัส 500 การตรวจว่าปุ่มกดได้ควรล้มเหลว จากนั้นคืนพฤติกรรมที่ถูกแล้วตรวจซ้ำให้ผ่าน วิธีนี้ช่วยแยกได้ว่าชุดตรวจจับปัญหาที่เคยเกิดจริงหรือไม่

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมผลผ่านทั้งที่ปุ่มยังค้าง** ดูว่าให้ตัวจำลองส่งรหัสผิดพลาดแล้วจริงไหม ตรวจหลังหน้าจออัปเดตหรือยัง และตรวจตัวปุ่มด้วยหรือเพียงดูข้อความ

**ผลผ่านแล้วใช้งานจริงได้เลยไหม** ผลนี้ครอบคลุมเส้นทางจำลอง ยังต้องตรวจเบราว์เซอร์และระบบจริงในพื้นที่ทดสอบที่เหมาะสม

## จำสั้น ๆ

Regression test ที่ดีต้องจับอาการเดิมได้เมื่อจำลองข้อผิดพลาดซ้ำ

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ รูปแบบการตรวจ Component และการใช้ตัวทดสอบ HTTP กับคู่มือ รวมทั้งเทียบตัวอย่างนาฬิกากับ Vitest เวอร์ชัน 4 เมื่อ 30 ธันวาคม 2026 โดยอิง Angular 22.1.6

[การทดสอบ Angular](https://angular.dev/guide/testing) · [ทดสอบหน้าจอ](https://angular.dev/guide/testing/components-scenarios) · [การควบคุมนาฬิกา](https://vitest.dev/api/vi.html#vi-usefaketimers)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Angular 22.1.6 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
