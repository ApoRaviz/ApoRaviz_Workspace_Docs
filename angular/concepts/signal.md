---
title: กดเพิ่มแล้วตัวเลขเปลี่ยนอย่างไรด้วย Signal
description: อ่านค่า Signal แยก set ออกจาก update และตามปุ่มเพิ่มคิวจากศูนย์เป็นหนึ่ง
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Signal

</div>

# กดเพิ่มแล้วตัวเลขเปลี่ยนอย่างไรด้วย Signal {#signal}

> **สรุปใน 1 นาที**<br>
> นิดเปิดเคาน์เตอร์ ป้ายคิวบนจอเริ่มที่เลข 0 เมื่อกดปุ่ม `+1` เลขเปลี่ยนเป็น 1 **Signal** เป็นที่เก็บค่าที่ Angular ติดตามได้ หน้าจอที่อ่านค่านี้จึงอัปเดตเมื่อมีการเปลี่ยนแปลง

## ภาพจำง่าย ๆ

`signal` เหมือนป้ายตัวเลขหน้าร้าน

เมื่อพนักงานเปลี่ยนเลข ทุกคนที่มองป้ายเดียวกันจะเห็นเลขใหม่ โดยโปรแกรมไม่ต้องสั่งแก้ข้อความทีละตำแหน่ง

```text
signal = กล่องเก็บค่า
template = คนที่มองกล่องนั้นอยู่
set/update = เปลี่ยนค่าในกล่อง
Angular = ตรวจและอัปเดตจุดที่อ่านค่า
```

## Technical Term

`signal()` สร้าง Signal ที่เขียนค่าใหม่ได้ Angular เรียกข้อมูลที่ติดตามการเปลี่ยนแปลงได้นี้ว่า **reactive state** ส่วน Template คือแบบหน้าจอที่ระบุว่าจะแสดงเลขตรงไหน

คำว่า reactive แปลแบบง่ายคือ "ค่าขยับแล้วส่วนที่ใช้ค่านั้นขยับตาม"

## ตัวอย่างป้ายคิว {#code-สั้นที่สุด}

```ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <p>Count: {{ count() }}</p>
    <button type="button" (click)="increase()">+1</button>
  `
})
export class CounterComponent {
  readonly count = signal(0);

  increase(): void {
    this.count.update((current) => current + 1);
  }
}
```

เทียบกับป้ายคิว

```text
ป้ายคิว       = template
เลขในเครื่อง = signal
ปุ่ม +1       = button click
พนักงาน       = method increase()
```

## อ่านโค้ดทีละส่วน

```ts
count = signal(0);
```

สร้างกล่องชื่อ `count` และใส่ค่าเริ่มต้นเป็น `0`

```html
{{ count() }}
```

อ่านค่าจาก signal ต้องเรียกเหมือน function เพราะ Angular ต้องรู้ว่า template นี้กำลังติดตามค่าไหนอยู่

```ts
this.count.update((current) => current + 1);
```

ขอค่าเดิมจากกล่อง แล้วคืนค่าใหม่กลับเข้าไป

### `(click)` ยังไม่เรียก Method ตอน Render

```html
<button type="button" (click)="increase()">+1</button>
```

บรรทัดนี้ผูกเหตุการณ์ไว้ก่อน

```text
ตอน render     = จำไว้ว่าปุ่มนี้ผูกกับ increase()
ตอน user click = ค่อยเรียก increase()
```

## จากเปิดหน้าถึงกดเพิ่ม {#flow-ของ-signal-counter}

ตอนสร้างหน้าจอครั้งแรก

```text
1. Angular สร้าง component
2. count เริ่มด้วยค่า 0
3. template อ่าน count()
4. browser แสดง Count: 0
```

ตอนนิดกดปุ่ม

```text
1. browser ส่ง click event
2. Angular เรียก increase()
3. count.update() เปลี่ยน 0 เป็น 1
4. Angular วาดส่วนที่อ่าน count() ใหม่
5. browser แสดง Count: 1
```

## จุดที่มักงง

- `signal(0)` ยังไม่ได้แปลว่า UI จะเพิ่มเลขเอง
- `count()` คือการอ่านค่า ไม่ใช่การเพิ่มค่า
- `update()` คือจุดที่เปลี่ยนค่า
- event binding คือการผูกเหตุการณ์ไว้ก่อน ไม่ได้เรียก method ทันทีตอน render
- เมื่อ signal เปลี่ยน Angular จะรู้ว่าตรงไหนใน template ต้องวาดใหม่

## คำถามจากหน้างาน

**กดสองครั้งโดยไม่รีเฟรช จะเห็นเลขอะไร** ในตัวอย่างนี้ตัวเลขเพิ่มจาก 0 เป็น 1 แล้วเป็น 2 เพราะ `update()` ใช้ค่าล่าสุดทุกครั้ง ถ้าต้องการกลับไปศูนย์ให้ใช้ `this.count.set(0)`

**อีกเครื่องเห็นคิวเดียวกันไหม** ตัวเลขอยู่ในส่วนหน้าจอที่เปิดบนเครื่องนี้เท่านั้น การเปิดหน้าขึ้นใหม่จะเริ่มที่ศูนย์ ถ้าหลายเคาน์เตอร์ต้องออกคิวร่วมกัน ต้องมีแหล่งข้อมูลกลางที่กำหนดเลขได้โดยไม่ซ้ำ

## ไปต่อ

- [ทำไมข้อมูลเปลี่ยนแล้วข้อความยังไม่เปลี่ยน](change-detection.md)
- [Computed Concept](computed.md)
- [Form Input Data Flow](form-input-data-flow.md)
- [Reactive State และ Signals](../teach/reactive-signals.md)

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [Signal และการอ่านค่า](https://angular.dev/guide/signals) · [การผูกเหตุการณ์](https://angular.dev/guide/templates/event-listeners) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
