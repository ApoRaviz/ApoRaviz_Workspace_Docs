---
title: ปุ่มหนึ่งปุ่ม Angular กับ Tailwind ช่วยกันอย่างไร
description: อ่านสี ระยะห่าง การใช้คีย์บอร์ด และสถานะปุ่มระหว่างโหลดรายการยืมใน Angular
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> Tailwind CSS

</div>

# ปุ่มหนึ่งปุ่ม Angular กับ Tailwind ช่วยกันอย่างไร {#tailwind-css-with-angular}

> **สรุปใน 1 นาที**<br>
> สมชายกด “รายการยืมของฉัน” แล้วเห็นปุ่มเปลี่ยนข้อความและสี ในตัวอย่างนี้ Angular รับการกดและบอกว่ากำลังรอข้อมูล ส่วน Tailwind CSS ช่วยจัดวางปุ่มและแสดงสีตามสถานะ

## ตามการกดปุ่มหนึ่งครั้ง {#ทําไม-tailwind-อยู่ใต้-angular}

นิดดูแลหน้าเว็บห้องสมุด อยากให้สมชายรู้ว่าระบบรับคำขอแล้ว และลดการกดซ้ำระหว่างรอ

| ช่วงเวลา | สิ่งที่สมชายเห็น | ใครทำอะไร |
|---|---|---|
| พร้อมเปิด | ปุ่มสีม่วง เข้าถึงได้ด้วยปุ่ม Tab | เบราว์เซอร์จัดการปุ่มมาตรฐานและแสดงเส้นรอบปุ่มตามคลาส |
| กดแล้ว | “กำลังโหลด…” และปุ่มจางลง | Angular เปลี่ยนข้อความและปิดการกดซ้ำ กฎ CSS ปรับความทึบ |
| ได้คำตอบ | เห็นรายการหรือข้อความแจ้งปัญหา | โปรแกรมอ่านผลแล้วปลดสถานะรอ แม้โหลดไม่สำเร็จ |

## ตัวอย่างปุ่มในหน้ารายการยืม {#what-belongs-here}

โค้ดนี้เป็นส่วนของหน้าจอ โดยสมมติว่ามี [Signal](../concepts/signal.md) ชื่อ `loading` เก็บสถานะรอข้อมูล และมีฟังก์ชัน `loadLoans()` [เรียก API](../teach/http-client-and-http-testing.md#loan-request) อยู่แล้ว

```html
<button
  type="button"
  (click)="loadLoans()"
  [disabled]="loading()"
  class="rounded-lg bg-violet-700 px-4 py-2 text-white
         enabled:hover:bg-violet-800 focus-visible:outline-2
         focus-visible:outline-offset-2 focus-visible:outline-violet-700
         disabled:opacity-60"
>
  {{ loading() ? 'กำลังโหลด…' : 'รายการยืมของฉัน' }}
</button>
```

## แปลคลาสตามสิ่งที่มองเห็น {#teaching-rule}

Tailwind เรียกคำสั้น ๆ ที่ทำหน้าที่จัดรูปแบบแต่ละอย่างว่า **utility class** อ่านทีละกลุ่มได้ดังนี้

| ส่วนของปุ่ม | ผลที่ได้ |
|---|---|
| `rounded-lg`, `px-4`, `py-2` | มุมโค้งและพื้นที่ว่างด้านในแนวนอนกับแนวตั้ง |
| `bg-violet-700`, `text-white` | พื้นสีม่วงและตัวอักษรสีขาวตามชุดสีเริ่มต้น |
| `enabled:hover:` | เปลี่ยนพื้นเมื่อชี้เมาส์บนปุ่มที่กดได้ |
| `focus-visible:` | เน้นตำแหน่งปุ่มเมื่อเบราว์เซอร์เห็นว่าควรแสดงโฟกัส เช่น ขณะใช้คีย์บอร์ด |
| `disabled:opacity-60` | ทำให้จางเมื่อปุ่มอยู่ในสถานะปิดใช้งาน |

**ทำให้ปุ่มจางแล้วกันกดซ้ำได้เลยไหม** สีบอกสถานะเท่านั้น ส่วนที่ปิดการกดจริงคือ [การผูกค่า](../concepts/data-binding.md) `[disabled]` ของปุ่ม ถ้าเป็นงานบันทึกข้อมูล ระบบหลังบ้านต้องป้องกันคำขอซ้ำด้วย

## เลือกอ่านตามงาน {#suggested-learning-path}

1. [ติดตั้งใน Angular](../teach/tailwind-css-v4.md#setup-ใน-angular) · package, PostCSS และ stylesheet ทำงานร่วมกันอย่างไร
2. [Pipeline เบื้องหลัง](../teach/tailwind-css-v4.md#pipeline-เบื้องหลัง) — class ใน template กลายเป็น CSS อย่างไร
3. [ตรวจว่า Tailwind ทำงานจริง](../teach/tailwind-css-v4.md#ตรวจว่า-tailwind-ทํางานจริง) — ดูผลบนหน้าจอ
4. [Global styles](../teach/tailwind-css-v4.md#styles-css-ใช้ทําอะไร) และ [Component CSS](../teach/tailwind-css-v4.md#component-css-ใช้เมื่อไหร่) — เลือกที่อยู่ของ style
5. [Responsive Design](../teach/tailwind-css-v4.md#responsive-design) — อ่าน prefix ตามขนาดหน้าจอ

## ดูบทที่เกี่ยวข้อง {#folder-direction}

[จัดวางหนึ่งหรือสองคอลัมน์ตามพื้นที่](../teach/tailwind-css-v4.md#responsive-design) · [ขอบเขตของ CSS ในแต่ละส่วน](../concepts/view-encapsulation.md) · [บทเรียน Angular](../teach/)

<details>
<summary>หลักฐานและรอบทบทวน</summary>

Tailwind CSS v4 · [สถานะปุ่มและการโฟกัส](https://tailwindcss.com/docs/hover-focus-and-other-states) · [ขนาดจอ](https://tailwindcss.com/docs/responsive-design)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตรวจเทมเพลตปุ่มกับ Angular 22.1.6 ในหน่วยความจำโดยจำลองตัวแปรและฟังก์ชัน ยังไม่ได้เรียก API จริง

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
