---
title: แก้สีปุ่มเดียว ทำไมสีเปลี่ยนทั้งหน้า
description: ตามกฎ CSS จากปุ่มที่เปลี่ยนสีไปถึง ViewEncapsulation, Emulated และ None ใน Angular
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> ViewEncapsulation

</div>

# แก้สีปุ่มเดียว ทำไมสีเปลี่ยนทั้งหน้า {#viewencapsulation}

> **สรุปใน 1 นาที**<br>
> นิดตั้งใจเปลี่ยนสีปุ่ม “ยืมต่อ” ในการ์ดหนังสือ แต่ปุ่ม “ออกจากระบบ” ด้านบนเปลี่ยนด้วย **ViewEncapsulation** เป็นตัวกำหนดขอบเขตของกฎตกแต่งหน้าจอหรือ CSS ที่เขียนไว้กับ Component แต่ละตัว

## ภาพจำง่าย ๆ

```text
Emulated = CSS อยู่ในรั้ว component เป็นหลัก
None     = CSS ไม่มีรั้ว กระทบทั้งหน้าได้
```

ค่า default ของ Angular คือ `Emulated` ซึ่งช่วยลดโอกาส style ชนกัน

## Technical Term

โหมดที่มักพบมีดังนี้

```text
encapsulation = การครอบขอบเขต style
Emulated = Angular ทำให้ style ของ component apply เฉพาะ component นั้นเป็นหลัก
None = ไม่ครอบ style ปล่อยให้เป็น global
ShadowDom = ใช้ native Shadow DOM ของ browser
```

## ตัวอย่าง

ถ้า `app.css` เขียน `button { color: purple; }` แล้วเปิด `None` ตามด้านล่าง ปุ่มอื่นในหน้าเดียวกันที่ตรงกับกฎอาจเป็นสีม่วงด้วย ตัวอย่างนี้จงใจแสดงกรณีที่ควรระวัง

```ts
import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None,
})
export class App {}
```

## ใช้ None เมื่อไหร่

ใช้เมื่อเจตนาให้กฎจาก Component มีผลร่วมกันนอกขอบเขตนั้นจริง ๆ เช่น ระหว่างย้ายกฎเดิมไปไฟล์รวม ถ้าต้องการให้มีผลเฉพาะปุ่มยืมต่อ ให้ใช้คลาสเฉพาะ เช่น `.renew-button` ใน Component ที่สร้างปุ่ม แล้วเทียบทั้งปุ่มนั้นและปุ่มข้างเคียงก่อนส่งงาน

## กติกาใน workspace

- ใช้ Tailwind utility ใน template เป็นหลัก
- ใช้ global `src/styles.css` สำหรับ theme token, base style, animation กลาง
- ใช้ component CSS เฉพาะ animation หรือ style ที่ Tailwind อ่านยากจริง
- ถ้าใช้ `ViewEncapsulation.None` ให้มีเหตุผลใน code/docs

## จุดที่มักงง

- `ViewEncapsulation.None` ไม่ได้แปลว่าดีกว่า แค่เปิดขอบเขต style
- ถ้า style หลุดกระทบทั้งหน้า ให้ตรวจ encapsulation ก่อน
- Tailwind utility ช่วยลดความจำเป็นในการเขียน CSS global เยอะ ๆ

## คำถามจากหน้างาน

**จะหาต้นเหตุโดยไม่แก้โค้ดได้อย่างไร** ในเว็บทดสอบ คลิกขวาที่ปุ่มทั้งสองแล้วเลือก Inspect ดูแถบ Styles ว่ากฎสีที่มีผลมาจากบรรทัดใด ถ้าทั้งคู่ได้รับกฎ `button` จากไฟล์เดียวกัน ให้ตรวจขอบเขตของไฟล์นั้นก่อน

**ใช้ Emulated แล้วทำไมปุ่มยังเปลี่ยนสี** กฎจากไฟล์รวมยังเข้ามามีผลได้ ดูกฎที่ชนะจริง รวมถึงค่าที่สืบทอดจากส่วนครอบปุ่มด้วย

## อ่านต่อจากตัวอย่าง

ถ้าสไตล์ข้ามขอบ component ลองตรวจว่าคลาสมาจาก [Tailwind](../tailwind/index.md) หรือจาก stylesheet ของ component

## สรุปจำสั้น ๆ

```text
ViewEncapsulation = รั้วของ CSS ใน Angular component
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [ขอบเขตของ CSS](https://angular.dev/guide/components/styling) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
