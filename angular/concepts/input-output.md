---
title: ส่งชื่อเข้าการ์ดแล้วรู้ได้อย่างไรว่ากดเลือกใคร
description: แยก input ที่ส่งข้อมูลจากส่วนหลักออกจาก output ที่แจ้งเหตุการณ์กลับใน Angular
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> input() and output()

</div>

# ส่งชื่อเข้าการ์ดแล้วรู้ได้อย่างไรว่ากดเลือกใคร {#input-and-output}

> **สรุปใน 1 นาที**<br>
> นิดเปิดรายชื่อลูกค้า หน้าหลักส่งชื่อกับรหัสไปให้การ์ด เมื่อเธอกดชื่อ “คุณเอ” การ์ดแจ้งกลับว่ากดเลือกรหัส `A01` หน้าหลักจึงรู้ว่าต้องแสดงข้อมูลใคร แม้มีสองคนชื่อเดียวกัน

## ภาพจำง่าย ๆ

```text
input  = ของที่ parent ส่งเข้ามาให้ child
output = เสียงที่ child ส่งกลับไปบอก parent
```

ใน Angular ส่วนประกอบที่เรียกใช้การ์ดเรียกว่า **parent** ส่วนการ์ดคือ **child**

```text
parent component
-> input customer
child component
-> output selected/changed event
```

## Technical Term

```text
input = data boundary จาก parent ไป child
output = event boundary จาก child กลับ parent
required input = input ที่ component ต้องได้รับ
event emitter = ช่องส่ง event ออกจาก component
```

## ตัวอย่าง

```ts
import { Component, input, output } from '@angular/core';

type Customer = { id: string; name: string };

@Component({
  selector: 'app-customer-card',
  template: `
    <button type="button" (click)="selected.emit(customer().id)">
      {{ customer().name }}
    </button>
  `,
})
export class CustomerCardComponent {
  customer = input.required<Customer>();
  selected = output<string>();
}
```

สมมติ `activeCustomer()` ของหน้าหลักคืน `{ id: 'A01', name: 'คุณเอ' }` หน้าหลักที่นำการ์ดเข้ามาใช้จึงส่งข้อมูลผ่าน `[customer]` แล้วรับรหัสจาก `$event`

```html
<app-customer-card
  [customer]="activeCustomer()"
  (selected)="selectCustomer($event)"
/>
```

ถ้าหน้าหลักไม่ส่ง `[customer]` ตอนใช้การ์ด Angular จะตรวจพบขณะสร้างแอป เพราะการ์ดกำหนด `input.required()` ไว้

## ใช้เมื่อไหร่

- แยก component ใหญ่เป็น component ย่อย
- ส่งข้อมูลจาก container ไป presentation component
- ให้ component ย่อยแจ้ง action กลับ เช่น click, select, remove, submit

## จุดที่มักงง

- `input()` ไม่ใช่ HTML input field
- `output()` ไม่ใช่ return value แต่เป็น event
- child ไม่ควรแก้ state หลักของ parent เอง
- ถ้าเป็นข้อมูลที่ต้องมีเสมอ ใช้ `input.required()`

## คำถามจากหน้างาน

**ทำไมไม่ให้การ์ดเปลี่ยนลูกค้าที่เลือกเอง** หน้าหลักมีข้อมูลของการ์ดทุกใบ จึงควรเป็นจุดเดียวที่ตัดสินว่ากำลังเลือกใคร การ์ดเพียงแจ้งสิ่งที่ผู้ใช้กด

**เห็นชื่อถูก แต่กดแล้วเงียบ** ตรวจว่า `selected.emit()` ส่งรหัสแล้ว และตัวที่ใช้การ์ดรับ `(selected)` ไว้ เหตุการณ์ที่สร้างด้วย `output()` ไม่ลอยผ่านส่วนประกอบหลายชั้นเอง

## อ่านต่อ

- [Component Structure และ Data Flow](../teach/component-structure-data-flow.md)

## สรุปจำสั้น ๆ

```text
input = parent ส่งข้อมูลเข้า
output = child ส่ง event ออก
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [การรับข้อมูล](https://angular.dev/guide/components/inputs) · [การส่งเหตุการณ์](https://angular.dev/guide/components/outputs) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
