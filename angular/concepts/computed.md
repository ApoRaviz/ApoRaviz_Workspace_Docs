---
title: เพิ่มจำนวนแล้วใครคำนวณยอดรวมให้ด้วย computed
description: เปรียบเทียบการเก็บจำนวนและราคากับการคำนวณยอดรวมเมื่ออ่านค่า
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Computed

</div>

# เพิ่มจำนวนแล้วใครคำนวณยอดรวมให้ด้วย computed {#computed}

> **สรุปใน 1 นาที**<br>
> นิดขายหมูปิ้งไม้ละ 15 บาท ลูกค้าเพิ่มจากหนึ่งเป็นสองไม้ หน้าจอควรเปลี่ยนจาก 15 เป็น 30 บาท **computed** ให้โปรแกรมใช้จำนวนและราคาเป็นต้นทาง แล้วคำนวณยอดรวมเมื่อต้องใช้

## ภาพจำง่าย ๆ

`computed` เหมือนเครื่องคิดเลขที่วางอยู่ข้างกล่องตัวเลข

เมื่ออ่านผลครั้งแรก เครื่องคิดเลขหาคำตอบและจำไว้ ถ้า[ค่าต้นทางใน Signal](signal.md) เปลี่ยน ผลเดิมจะใช้ต่อไม่ได้ เมื่อมีการอ่านครั้งถัดไปจึงคำนวณใหม่

```text
signal     = กล่องเก็บค่าต้นทาง
computed   = ค่าที่คำนวณจาก signal อื่น
template   = จุดที่อ่านผลลัพธ์ไปแสดงบนหน้า
```

## แปลเป็นภาษาคนธรรมดา

ใช้ `computed()` เมื่อค่าหนึ่งไม่ได้ถูกกรอกตรง ๆ แต่เกิดจากการเอาค่าอื่นมาคำนวณ

ตัวอย่างหนึ่งคือ

```text
จำนวนสินค้า x ราคาต่อชิ้น = ยอดรวม
```

เราไม่ควรเก็บยอดรวมแยกอีกตัวถ้ามันคำนวณจากจำนวนและราคาได้ เพราะอาจทำให้ข้อมูลไม่ตรงกัน

## แปลเป็น Angular

`computed()` คือ signal แบบอ่านอย่างเดียวที่สร้างจาก signal อื่น

```ts
readonly quantity = signal(1);
readonly pricePerStick = signal(15);
readonly totalPrice = computed(() => this.quantity() * this.pricePerStick());
```

สูตรอ่านจำนวนจาก `quantity()` และราคาเป็นบาทจาก `pricePerStick()` จึงได้ยอดรวมจาก `totalPrice()`

## ตัวอย่างยอดรวมร้านหมูปิ้ง {#ตัวอย่างอ่านประกอบ-ยอดรวมร้านหมูปิ้ง}

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-total-price',
  template: `
    <p>จำนวน: {{ quantity() }} ไม้</p>
    <p>ราคาไม้ละ: {{ pricePerStick() }} บาท</p>
    <p>ยอดรวม: {{ totalPrice() }} บาท</p>

    <button type="button" (click)="addOne()">เพิ่ม 1 ไม้</button>
  `
})
export class TotalPriceComponent {
  readonly quantity = signal(1);
  readonly pricePerStick = signal(15);
  readonly totalPrice = computed(
    () => this.quantity() * this.pricePerStick()
  );

  addOne(): void {
    this.quantity.update((current) => current + 1);
  }
}
```

เทียบกับหน้าขาย

```text
จำนวนไม้  = quantity
ราคาไม้ละ = pricePerStick
ยอดรวม    = totalPrice
```

## Flow ทีละขั้น

1. component สร้าง `quantity` และ `pricePerStick`
2. เมื่อหน้าจออ่าน `totalPrice()` ครั้งแรก ฟังก์ชันใน `computed()` อ่าน `quantity()` และ `pricePerStick()`
3. Angular จำว่า `totalPrice` พึ่งพา signal สองตัวนี้
4. ตอนเริ่ม `1 × 15` ทำให้ `totalPrice()` เป็น `15`
5. เมื่อ user กดเพิ่มจำนวน `quantity` เปลี่ยนเป็น `2`
6. เมื่ออ่าน `totalPrice()` อีกครั้ง จึงคำนวณใหม่เป็น `30`
7. template ที่อ่าน `totalPrice()` แสดงผลใหม่

## ทำไมไม่เก็บยอดรวมเป็น Signal อีกตัว

ถ้าเก็บ `quantity`, `pricePerStick` และ `totalPrice` เป็น signal แยกกัน เราต้องอัปเดตยอดรวมเองทุกครั้งที่ค่าต้นทางเปลี่ยน

ถ้าลืมเพียงจุดเดียว จำนวนกับยอดรวมอาจไม่ตรงกัน จึงควรใช้ `computed()` กับค่าที่คำนวณใหม่ได้เสมอ

## จุดที่มักงง

- `computed()` ไม่ใช่ที่เก็บค่าต้นทาง
- ค่า `computed` มีไว้อ่าน จึงไม่มี `set()` หรือ `update()` ให้เขียนทับ
- ถ้าค่าคำนวณได้จาก signal อื่น ให้ใช้ computed แทนการเก็บ state ซ้ำ

## ศัพท์ที่เกี่ยวข้อง

- [`signal`](signal.md)
- [`Reactive State และ Signals`](../teach/reactive-signals.md)
- [`Form Input Data Flow`](form-input-data-flow.md)

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมกดเพิ่มแล้วจอยังเป็น 15 บาท** ดูว่าจำนวนเปลี่ยนเป็นสองจริงหรือยัง แล้วตรวจว่าสูตรอ่าน `quantity()` ขณะคำนวณและหน้าจออ่าน `totalPrice()` หากดึงจำนวนครั้งเดียวไว้นอกสูตร สูตรอาจยังใช้ค่าเก่า

**ร้านเปลี่ยนราคาเป็น 20 บาท ใบเสร็จเมื่อวานควรเปลี่ยนไหม** ยอดตะกร้าที่กำลังเลือกอาจเปลี่ยนตามราคาปัจจุบัน ส่วนใบเสร็จที่ยืนยันแล้วควรเก็บจำนวนและราคาที่ใช้ตอนขายไว้ เพื่อตรวจสอบย้อนหลังได้

## จำสั้น ๆ

```text
signal = ค่าต้นทาง
computed = ค่าที่คำนวณจาก signal อื่น
อย่าเก็บ state ซ้ำถ้าคำนวณใหม่ได้
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [วิธีคำนวณและเก็บผลของ computed](https://angular.dev/guide/signals) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
