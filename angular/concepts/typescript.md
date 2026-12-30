---
title: ทำไม TypeScript เตือนก่อนเปิดเว็บได้
description: ดูข้อผิดพลาดเมื่อใช้ตัวเลขแทนชื่อ และอ่านความหมายของ readonly บน Signal
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> TypeScript

</div>

# ทำไม TypeScript เตือนก่อนเปิดเว็บได้ {#typescript}

> **สรุปใน 1 นาที**<br>
> ทีมทำหน้าต้อนรับของห้องสมุด ตั้งใจแสดง “สวัสดี สมชาย” แต่ส่งเลขสมาชิกเข้าไปในช่องชื่อ ถ้าประกาศว่าชื่อต้องเป็นข้อความ **TypeScript** ช่วยชี้จุดที่ส่งตัวเลขได้ตอนพัฒนา

## ภาพจำง่าย ๆ

JavaScript คือภาษาที่ browser และ Node.js รันได้จริง

TypeScript คือ JavaScript ที่มี "คนตรวจแบบร่าง" คอยดูชนิดข้อมูลก่อนส่งไป run

```text
ทีมเขียน .ts
-> TypeScript ตรวจ type
-> build แปลงเป็น .js/.mjs
-> browser รัน JavaScript ของเว็บ
```

## ความหมายแบบคนธรรมดา

TypeScript ช่วยบอกก่อนว่าเราอาจส่งข้อมูลผิดชนิด เช่น function ต้องการ `string` แต่เราเผลอส่ง `number`

ข้อดีคือ bug หลายอย่างถูกจับตอนเขียน code หรือ build ไม่ต้องรอให้ผู้ใช้เปิดหน้าเว็บแล้วเจอ error

## ความหมายแบบ technical term

TypeScript ต่อยอดจาก JavaScript โดยเพิ่ม **static type checking** หรือการตรวจชนิดข้อมูลจากโค้ดก่อนรัน เครื่องมือสร้างเว็บจะแปลงงานเป็น JavaScript และนำคำอธิบายชนิดส่วนใหญ่ออก

ใน Angular project เครื่องมือที่ใช้ TypeScript ตอนพัฒนาอยู่ใน `devDependencies` เพราะ browser ไม่ได้รัน TypeScript โดยตรง

## ตัวอย่างสั้นที่สุด

```ts
function greet(name: string): string {
  return `สวัสดี ${name}`;
}

greet('สมชาย'); // ได้ข้อความ “สวัสดี สมชาย”
greet(123); // TypeScript เตือน เพราะ 123 ไม่ใช่ string
```

## จุดที่มักงง

สมมติ `title` เป็นช่องเก็บ [Signal](signal.md) ที่เขียนค่าได้ `readonly` จำกัดการเปลี่ยนตัวที่อ้างถึงหลังสร้างคลาส แต่เรายังใช้เมธอดของตัวเดิมได้

```ts
import { signal } from '@angular/core';

class LibraryHeader {
  readonly title = signal('ห้องสมุด');

  openLoans() {
    this.title.set('รายการยืม'); // เปลี่ยนค่าด้านในได้
    // this.title = signal('ใหม่'); // ถ้าเปิดใช้บรรทัดนี้ TypeScript จะเตือน
  }
}
```

จำจากตำแหน่งที่แก้

```text
readonly = ห้ามเปลี่ยนกล่อง
signal.set() = เปลี่ยนของที่อยู่ในกล่อง
```

## อ่านต่อ

- [TypeScript Generic](typescript-generics.md)
- [Reactive State และ Signals](../teach/reactive-signals.md)
- [Angular Config Files](../teach/angular-config-files.md)
- [TypeScript ใน Angular](../teach/typescript-in-angular.md)

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ถ้าตรวจโค้ดผ่าน แปลว่าชื่อที่ API ส่งมาถูกแน่นอนหรือยัง** ยังต้องตรวจสิ่งที่ระบบส่งมาจริง ข้อมูลภายนอกอาจต่างจากชนิดที่ประกาศไว้ อ่าน [สิ่งที่ HttpClient ตรวจและไม่ได้ตรวจ](http-client.md)

**ทำไมตัวตรวจชนิดข้อมูลอยู่ใน `devDependencies`** ทีมใช้เครื่องมือนี้ระหว่างพัฒนาและสร้างเว็บ ส่วนเบราว์เซอร์ได้รับ JavaScript ที่สร้างแล้ว จึงไม่ต้องมีตัวตรวจชนิดชุดนี้ในเครื่องผู้ใช้

## จำสั้น ๆ

```text
TypeScript = JavaScript + type check ก่อน runtime
Angular ใช้ TypeScript เพื่อจับ bug เร็วขึ้น
browser รัน JavaScript ไม่ได้รัน TypeScript ตรง ๆ
```

เทียบกับคู่มือ TypeScript [การตรวจชนิดและการแปลงโค้ด](https://www.typescriptlang.org/docs/handbook/2/basic-types.html) · [readonly](https://www.typescriptlang.org/docs/handbook/2/objects.html) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
