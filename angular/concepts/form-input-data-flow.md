---
title: พิมพ์ชื่อแล้วข้อความเปลี่ยนตามได้อย่างไร
description: ดูข้อมูลวิ่งจากช่องกรอกชื่อผ่าน input event และ signal กลับมาที่คำทักทาย
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Form Input Data Flow

</div>

# พิมพ์ชื่อแล้วข้อความเปลี่ยนตามได้อย่างไร {#form-input-data-flow}

> **สรุปใน 1 นาที**<br>
> นิดเปิดหน้ารับลูกค้า เห็น “สวัสดี ลูกค้าใหม่” เมื่อเลือกข้อความเดิมทั้งหมดแล้วพิมพ์ “คุณเอ” ข้อความควรเปลี่ยนเป็น “สวัสดี คุณเอ” โดยไม่ต้องกดบันทึก

## ภาพจำง่าย ๆ

ช่องกรอกกับคำทักทายใช้ชื่อเดียวกัน เก็บไว้ใน [Signal](signal.md) ซึ่งเป็นตัวแปรที่ Angular ติดตามการเปลี่ยนแปลงได้

```text
ช่องกรอกชื่อ = input
ชื่อที่จำไว้  = signal
ป้ายแสดงผล   = template
```

เมื่อ user พิมพ์ชื่อใหม่ ค่าใน signal และป้ายบนหน้าจอจะเปลี่ยนตาม

## แปลเป็น Angular

```text
[value] = ส่งค่าจาก component ลงไปแสดงใน input
(input) = รับ event จาก input กลับเข้า component
$event  = เหตุการณ์ที่พาข้อมูลจาก browser เข้ามา
set()   = แทนค่าเดิมด้วยค่าใหม่ที่อ่านได้จาก input
```

## ตัวอย่างอ่านประกอบ

`input` ในวงเล็บคือเหตุการณ์เมื่อผู้ใช้แก้ข้อความในช่องกรอก ส่วน [`input()` ของส่วนประกอบย่อย](input-output.md) ใช้รับข้อมูลจากส่วนหลัก

```ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-basic-form-input',
  template: `
    <section>
      <h1>Basic Form Input</h1>

      <label for="customerName">ชื่อลูกค้า</label>
      <input
        id="customerName"
        type="text"
        [value]="customerName()"
        (input)="updateCustomerName($event)"
      />

      <p>สวัสดี {{ customerName() }}</p>
    </section>
  `
})
export class BasicFormInputComponent {
  readonly customerName = signal('ลูกค้าใหม่');

  updateCustomerName(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.customerName.set(event.target.value);
    }
  }
}
```

## Flow ตอน Render ครั้งแรก

```text
1. Angular สร้าง component
2. customerName เริ่มด้วยค่า "ลูกค้าใหม่"
3. [value] นำค่านั้นไปแสดงใน input
4. interpolation นำค่าเดียวกันไปแสดงใน paragraph
5. browser แสดง "สวัสดี ลูกค้าใหม่"
```

## Flow ตอน User พิมพ์

```text
1. นิดเลือกชื่อเดิมทั้งหมดแล้วพิมพ์ "คุณเอ"
2. browser ส่ง input event
3. Angular เรียก updateCustomerName($event)
4. method อ่าน event.target.value
5. customerName.set('คุณเอ')
6. template ที่อ่าน customerName() วาดใหม่
7. browser แสดง "สวัสดี คุณเอ"
```

## ทำไมใช้ `set()` แทน `update()`

ตัวอย่างนี้รู้ค่าใหม่ทั้งก้อนจาก `input.value` จึงใช้ `set()`

```text
set()    = รู้ค่าใหม่และนำมาแทนค่าเดิม
update() = คำนวณค่าใหม่จากค่าเดิม
```

## จุดที่มักงง

- `[value]` อย่างเดียวแสดงค่าเริ่มต้นได้ แต่ไม่เก็บสิ่งที่ user พิมพ์กลับเข้า signal
- `(input)` อย่างเดียวรับ event ได้ แต่ input จะไม่ได้ค่าเริ่มต้นจาก component
- ต้องอ่าน signal ด้วย `customerName()`
- ตรวจด้วย `instanceof` ว่า `event.target` เป็นช่องกรอกจริงก่อนอ่าน `.value` การเขียน `as` อย่างเดียวเพียงบอกชนิดที่คาดไว้ตอนพัฒนา

## คำถามจากหน้างาน

**พิมพ์ได้แต่คำทักทายไม่เปลี่ยน ควรตรวจอะไร** ดูว่า `(input)` เรียกเมธอดรับข้อความหรือยัง แล้วดูว่าเมธอดเขียนค่าใน Signal ตัวเดียวกับที่คำทักทายอ่านหรือไม่

**เปลี่ยนคำทักทายแล้วลูกค้าถูกบันทึกหรือยัง** ตัวอย่างนี้แก้ข้อมูลบนหน้าเว็บเท่านั้น ไม่มีคำขอบันทึกไปเซิร์ฟเวอร์ เปิดหน้าใหม่จึงกลับเป็น “ลูกค้าใหม่”

## อ่านต่อจากตัวอย่าง

เทียบกับ [Data Binding](data-binding.md) เพื่อแยกทิศทางของ property กับ event

## จำสั้น ๆ

```text
[value] ส่ง state ลง input
(input) ส่ง event กลับเข้า component
set() ใช้เมื่อรู้ค่าใหม่ชัดเจน
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [การแสดงผล](https://angular.dev/guide/templates/binding) · [การอ่านเหตุการณ์](https://angular.dev/guide/templates/event-listeners) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
