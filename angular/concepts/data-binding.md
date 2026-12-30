---
title: ปุ่มเปลี่ยนตามข้อมูลได้อย่างไรด้วย Data Binding
description: อ่านวงเล็บเหลี่ยมและวงเล็บกลมใน Angular จากปุ่มโหลดรายการยืม
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Data Binding

</div>

# ปุ่มเปลี่ยนตามข้อมูลได้อย่างไรด้วย Data Binding {#data-binding}

> **สรุปใน 1 นาที**<br>
> สมชายกดโหลดรายการยืม ระหว่างรอปุ่มจะกดซ้ำไม่ได้ พอได้คำตอบปุ่มจึงกลับมาใช้งานได้ **Data Binding** คือการเชื่อมข้อมูลหรือเหตุการณ์ระหว่าง Component ที่เก็บสถานะกับ Template ที่บอกว่าจะวางอะไรบนหน้าจอ

## ภาพจำ

```text
Component state → Template → สิ่งที่ผู้ใช้เห็น
ผู้ใช้กดปุ่ม   → Component method
```

## รูปแบบที่ใช้บ่อย

| รูปแบบ | ทิศทาง | ตัวอย่าง |
|---|---|---|
| Interpolation | Component → ข้อความ | expression ภายใน double curly braces |
| Property binding | Component → DOM property | `[disabled]="loading()"` |
| Event binding | DOM event → Component | `(click)="reload()"` |

ตัวอย่างสมมติให้ `reload()` ตั้ง `state` เป็น `loading` ระหว่างขอข้อมูล และเก็บผลใน `response` โดยมี `items` เป็นรายการหนังสือ

```html
<button
  type="button"
  (click)="reload()"
  [disabled]="state() === 'loading'"
>
  โหลดรายการยืม
</button>

<p>{{ response()?.items?.length }}</p>
```

`?.` ช่วยข้ามการอ่านต่อถ้ายังไม่มีค่าก่อนหน้า ช่วงที่ยังรอ จำนวนจึงยังว่าง ส่วนคำตอบ `items: []` แสดงเลข `0` ในหน้าจริงควรมีข้อความแจ้งระหว่างรอและเมื่อโหลดไม่ได้ด้วย

## Binding กับ Signal

เมื่อ Template อ่าน Signal ด้วย `state()` Angular จะติดตาม dependency นั้น เมื่อ Signal เปลี่ยน Angular สามารถอัปเดตส่วนของหน้าจอที่เกี่ยวข้องได้

```text
state.set('ready')
→ Angular เห็นว่า Template อ่าน state()
→ render ข้อความใหม่
```

อ่าน flow เต็มที่ [Data Binding, UI State และ Component Test](../teach/data-binding-ui-state-and-component-testing.md)

## คำถามจากหน้างาน

**กดแล้วปุ่มค้าง ควรดูตรงไหน** ตรวจว่า `reload()` เปลี่ยนสถานะออกจาก `loading` ทั้งทางสำเร็จและทางผิดพลาดหรือยัง ถ้าค่าเปลี่ยนแล้วให้ตาม [รอบอัปเดตหน้าจอ](change-detection.md)

**ปิดปุ่มแล้วคำขอจะไม่ซ้ำเลยใช่ไหม** ลดการกดซ้ำจากปุ่มนี้ได้ จุดอื่นยังเริ่มงานได้ เช่น [การสมัครรับผลซ้ำ](observable.md)

## จำสั้น ๆ

```text
{{ }}      = แสดงข้อความจาก Component
[property] = ส่งค่าไปกำหนด DOM property
(event)    = รับเหตุการณ์กลับเข้า Component
```

## แหล่งอ้างอิง

- [Angular — Binding dynamic text, properties and attributes](https://angular.dev/guide/templates/binding)
- [Angular — Adding event listeners](https://angular.dev/guide/templates/event-listeners)

ตรวจรูปแบบการผูกข้อความและเหตุการณ์กับคู่มือข้างต้นเมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
