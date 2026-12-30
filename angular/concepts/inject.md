---
title: Angular หา Service ให้หน้ารายการยืมได้อย่างไร
description: ใช้ inject() ขอเครื่องมือที่ลงทะเบียนไว้ ทำความเข้าใจปัญหา NG0203 และ No provider
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> inject()

</div>

# Angular หา Service ให้หน้ารายการยืมได้อย่างไร {#inject}

> **สรุปใน 1 นาที**<br>
> สมชายเปิดรายการยืม หน้าเว็บต้องใช้ตัวขอข้อมูล Angular จึงจัดหา Service ที่ลงทะเบียนไว้ให้ผ่าน `inject()` หน้าจอเรียกใช้งานได้โดยไม่ต้องสร้างเครื่องมือนั้นขึ้นมาเอง

## ภาพจำง่าย ๆ

ส่วนหน้าจอหรือ **Component** ระบุว่าต้องการใช้เครื่องมืออะไร ส่วนระบบจัดหาเครื่องมือหรือ **Dependency Injection** จะเลือกวิธีสร้างหรือส่งตัวที่มีอยู่มาให้ตามขอบเขตที่ลงทะเบียน

```text
component/service
-> inject(SomeService)
-> Angular ส่ง instance ที่เตรียมไว้ให้
```

## Technical Term

```text
dependency = ของที่ class ต้องใช้ เช่น service, DOCUMENT, PLATFORM_ID
dependency injection = ระบบส่ง dependency ให้ class
provider = ข้อมูลลงทะเบียนว่าหาสิ่งนี้มาอย่างไร
inject() = function สำหรับขอ dependency
```

## ตัวอย่าง

สมมติไฟล์ `loans-api.ts` อยู่ข้างไฟล์หน้าจอ ภายในมีคลาส `LoansApi` ที่ลงทะเบียนแล้วและให้ชื่อ `list()` แทนเมธอดขอข้อมูลใน [ตัวอย่างคำขอรายการยืม](http-client.md#request-to-screen) ส่วนนี้ตัดมาเฉพาะจุดที่ขอเครื่องมือ

```ts
import { Component, inject } from '@angular/core';
import { LoansApi } from './loans-api';

@Component({
  selector: 'app-loans',
  template: `<h1>รายการยืมของฉัน</h1>`,
})
export class LoansComponent {
  protected readonly api = inject(LoansApi);
}
```

เมื่อ Angular สร้างหน้าจอ บรรทัดที่กำหนดค่าเริ่มต้นให้ `api` หรือ **field initializer** จะขอ Service มาเก็บไว้ ขั้นตอนนี้ยังไม่ได้เรียก `list()` และยังไม่ส่งคำขอ

อีกวิธีคือขอผ่านพารามิเตอร์ตอนสร้างคลาส ใช้วิธีใดวิธีหนึ่ง

```ts
constructor(protected readonly api: LoansApi) {}
```

## ใช้เมื่อไหร่

- ใช้ service ใน component หรือ service อื่น
- ขอ token เช่น `DOCUMENT`, `PLATFORM_ID`
- เขียน class แบบ standalone ที่ไม่อยากมี constructor ยาว

## จุดที่มักงง

- `inject()` ต้องทำงานในช่วงที่มีตัวจัดหาเครื่องมือพร้อม เช่น ตอน Angular สร้าง Component, Directive หรือ Service และตอนทำงานในฟังก์ชันสร้างค่าของ provider
- `inject()` ไม่ใช่การสร้าง object เอง Angular เป็นคนจัด lifecycle ให้
- ถ้า dependency ต้องใช้หลายที่ ให้สร้าง service ไม่ใช่ copy logic

## คำถามจากหน้างาน

**ทำไมกดปุ่มแล้วเจอ `NG0203`** ถ้าย้าย `inject()` ไปไว้ในเมธอดที่ถูกเรียกเมื่อคลิก ตอนนั้น Angular อาจอยู่นอกช่วงที่ขอเครื่องมือได้ ให้ขอตอนสร้างคลาสแล้วค่อยใช้ค่าที่เก็บไว้เมื่อกด

**ถ้าขึ้น `No provider` ควรเริ่มตรงไหน** ดูชื่อที่ขาดในข้อความผิดพลาดก่อน ตัวอย่างเช่น มี Service แล้วแต่ขาด `HttpClient` ให้ตรวจว่าลงทะเบียน `provideHttpClient()` ในการตั้งค่าแอปหรือชุดทดสอบของหน้านั้นแล้วหรือยัง

## อ่านต่อ

- [Services และ Dependency Injection](../teach/services-dependency-injection.md)

## สรุปจำสั้น ๆ

```text
inject() = ขอของจากระบบ DI ของ Angular
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [บริบทที่ใช้ inject ได้](https://angular.dev/guide/di/dependency-injection-context) · [การลงทะเบียน Service](https://angular.dev/guide/di/creating-and-using-services) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
