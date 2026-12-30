---
title: ข้อมูลเปลี่ยนแล้วทำไมหน้าจอยังแสดงค่าเดิม
description: ตาม Change Detection จากปุ่มโหลดรายการถึงข้อความบนหน้าจอ และแยกการรอข้อมูลออกจากการอัปเดตหน้าจอ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Change Detection

</div>

# ข้อมูลเปลี่ยนแล้วทำไมหน้าจอยังแสดงค่าเดิม {#change-detection}

> **สรุปใน 1 นาที**<br>
> นิดทดสอบหน้าห้องสมุด กดปุ่มขอรายการแล้วโปรแกรมเปลี่ยนสถานะเป็น “กำลังโหลด” แต่ชุดทดสอบยังอ่านข้อความเดิม **Change Detection** เป็นขั้นตอนที่ Angular ตรวจค่าที่หน้าเว็บใช้แล้วอัปเดตส่วนที่เปลี่ยน

## ภาพจำ

**State** คือค่าที่โปรแกรมเก็บไว้ **Template** บอกว่าใช้ค่าใดแสดงตรงไหนผ่าน [การผูกข้อมูล](data-binding.md) ส่วน **DOM** คือโครงของหน้าเว็บที่เบราว์เซอร์สร้างและชุดทดสอบอ่านได้

```text
state เปลี่ยน
→ Angular ตรวจ binding
→ Template ถูกประเมินใหม่ในส่วนที่เกี่ยวข้อง
→ DOM แสดงค่าล่าสุด
```

Signal เก็บข้อมูล ส่วน change detection ทำหน้าที่นำข้อมูลล่าสุดไปสะท้อนบนหน้าจอ ทั้งสองอย่างไม่ใช่สิ่งเดียวกัน

## ใน Component Test

ในตัวอย่างสมมติ `button` คือปุ่มที่เตรียมไว้ `compiled` คือส่วนของหน้าที่ทดสอบ และ `fixture` เป็นตัวช่วยควบคุมส่วนที่ทดสอบ ขณะรอข้อมูล หน้านี้ใช้คำว่า `Loading`

```ts
button.click();
fixture.detectChanges();

expect(compiled.textContent).toContain('Loading');
```

อ่านจากบนลงล่าง

```text
action
→ Component เปลี่ยน state
→ fixture.detectChanges()
→ Angular update DOM
→ expect() ตรวจ DOM ปัจจุบัน
```

ถ้า state เปลี่ยนแล้ว Test อ่าน DOM ก่อน `detectChanges()` ข้อความอาจยังเป็นค่าจากการ render รอบก่อน

`detectChanges()` ไม่ได้เปลี่ยน Signal ให้เอง แต่สั่งให้ Angular นำ state ล่าสุดไปประเมิน binding และ render

อ่าน flow เต็มที่ [Data Binding, UI State และ Component Test](../teach/data-binding-ui-state-and-component-testing.md)

## คำถามจากหน้างาน

**สั่งอัปเดตหน้าจอแล้ว ทำไมยังไม่เห็นชื่อหนังสือ** ถ้าข้อมูลยังมาไม่ถึง หน้าก็ยังแสดงสถานะรอ ให้ดูว่าการทดสอบส่ง [คำตอบจำลอง](observable.md) แล้วหรือยัง

**ควรสั่ง `detectChanges()` ทุกครั้งไหม** เมื่อต้องการตรวจการอัปเดตอัตโนมัติให้รอ `await fixture.whenStable()` ตามเงื่อนไขของการทดสอบ การสั่งวาดเองทุกครั้งอาจปิดบังว่าค่าที่เปลี่ยนไม่ได้แจ้งให้ Angular รู้

## จำสั้น ๆ

```text
Signal             = เก็บ state
detectChanges()    = สั่ง render รอบใหม่ใน Test
DOM                = ผลที่ผู้ใช้หรือ Test อ่านได้
```

## แหล่งอ้างอิง

- [Angular — รอการอัปเดตเมื่อทดสอบแบบ Zoneless](https://angular.dev/guide/zoneless)

- [Angular — Basics of testing components](https://angular.dev/guide/testing/components-basics)
- [Angular — Binding dynamic text, properties and attributes](https://angular.dev/guide/templates/binding)

ตรวจวิธีทดสอบกับคู่มือข้างต้นเมื่อ 30 ธันวาคม 2026 ผลเป็นตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
