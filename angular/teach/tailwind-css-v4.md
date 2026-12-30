---
title: Tailwind CSS v4 ใน Angular ทำไมจอกว้างแล้วยังมีคอลัมน์เดียว
description: จากหน้ารายการหนังสือไปถึงการใช้คลาส จัดวางตามหน้าจอ และตรวจ PostCSS เมื่อรูปแบบไม่ขึ้น
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Tailwind CSS v4

</div>

# Tailwind CSS v4 ใน Angular ทำไมจอกว้างแล้วยังมีคอลัมน์เดียว {#tailwind-css-v4-ใน-angular}

> **สรุปใน 1 นาที**<br>
> สมชายเห็นหนังสือเรียงทีละเล่มบนมือถือ พอกลับมาเปิดบนจอกว้างก็ยังเรียงแบบเดิม นิดต้องดูทั้งจำนวนรายการ พื้นที่หน้าจอ และกฎ CSS ที่เบราว์เซอร์ได้รับ ก่อนตัดสินใจแก้การตั้งค่าของโครงการ

## แยกปัญหาในหน้ารายการ {#book-grid}

สมมติว่าหน้าค้นหาพบหนังสือสองเล่ม วางไว้ในกล่องเดียวกัน

```html
<section class="grid grid-cols-1 gap-4 md:grid-cols-2">
  <article>สวนในขวดแก้ว</article>
  <article>บ้านของนก</article>
</section>
```

1. `grid` จัดลูกโดยตรงของกล่องเป็นช่อง ส่วน `gap-4` ทำให้มีช่องว่างระหว่างกัน
2. `grid-cols-1` จัดเรียงหนึ่งคอลัมน์ตั้งแต่จอเล็ก
3. `md:grid-cols-2` เปลี่ยนเป็นสองคอลัมน์เมื่อพื้นที่แสดงเว็บกว้างถึงเกณฑ์ `md` ขึ้นไป ค่าเริ่มต้นคือ 48rem หรือ 768 พิกเซลเมื่อค่าฐานเท่ากับ 16 พิกเซล โครงการปรับเกณฑ์นี้ได้

**ตรวจจากหน้าจอ** เปิดเครื่องมือเบราว์เซอร์ เลือกกล่อง `section` ดูค่า Computed หรือค่าที่ใช้แสดงจริง หาก `display` ยังไม่เป็น `grid` ให้ตรวจว่ามีกฎอื่นทับหรือไฟล์ CSS ไม่ถูกโหลด หากมีสองคอลัมน์แต่ช่องสองว่าง ให้ตรวจว่าหน้าได้รับหนังสือสองเล่มและทั้งคู่เป็นลูกโดยตรงของกล่องหรือไม่

## ทำไม Tailwind เป็น default

Tailwind ให้คลาสสั้น ๆ สำหรับจัดรูปแบบแต่ละส่วน ดู [ปุ่มหนึ่งปุ่ม](../tailwind/index.md) ก่อนหากเพิ่งเจอคลาสเหล่านี้

ข้อดีสำหรับโปรเจกต์ใน workspace:

- เห็น layout และ responsive rule ใน template ทันที
- ลดการกระโดดไปมาระหว่าง HTML กับ CSS
- ทำให้ component ที่แยกไฟล์แล้วอ่าน visual intent ได้เร็ว
- ใช้ theme token กลางผ่าน `@theme` ได้
- เหมาะกับ app surface เช่น POS, dashboard, portfolio page และ tool UI

## Setup ใน Angular

ในโครงการเดิมตรวจ `npm ls tailwindcss @tailwindcss/postcss postcss --depth=0` และไฟล์ด้านล่างก่อน ถ้าพร้อมแล้วข้ามไป [ตรวจการแสดงผล](#ตรวจว่า-tailwind-ทํางานจริง) ได้เลย

ในโครงการใหม่ที่รับอนุญาตให้ติดตั้งแล้ว เลือกเพียงทางเดียว Angular CLI รองรับ `ng add tailwindcss` สำหรับตั้งค่าอัตโนมัติ หรือเลือกติดตั้งเองตามตัวอย่างนี้หากต้องการกำหนดรุ่นหลักให้ตรงกับ [แนวทางกลาง](../../baseline.md) คำสั่งจะดาวน์โหลดแพ็กเกจและเปลี่ยนไฟล์ของโครงการ

```bash
npm install tailwindcss@4 @tailwindcss/postcss@4 postcss
```

ที่รากโครงการ เพิ่มปลั๊กอินลงใน `.postcssrc.json` โดยเก็บค่าที่มีอยู่เดิม

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

ใน `src/styles.css`:

```css
@import "tailwindcss";
```

การติดตั้งเองช่วยให้เห็นว่าแต่ละไฟล์ทำหน้าที่อะไร ส่วนแบบอัตโนมัติช่วยลดขั้นตอน ตรวจรายการไฟล์ที่เปลี่ยนก่อนรับงานทั้งสองวิธี

## Pipeline เบื้องหลัง

ภาพรวมการทำงาน:

```text
src/styles.css
-> Angular build อ่าน global styles จาก angular.json
-> PostCSS อ่าน .postcssrc.json
-> ใช้ plugin @tailwindcss/postcss
-> แปลง @import "tailwindcss" และ utility classes เป็น CSS output
-> browser โหลด CSS ที่ build แล้ว
```

แปลเป็นภาษาคน:

```text
styles.css = จุดเรียก Tailwind เข้ามาใน app
.postcssrc.json = ใบสั่งงานว่า CSS ต้องผ่าน plugin อะไร
@tailwindcss/postcss = plugin ที่รู้วิธีแปลง Tailwind v4
browser = ไม่รู้จัก Tailwind โดยตรง แต่รู้จัก CSS output
```

Angular build ไม่ต้องเขียน path ไปหา `.postcssrc.json` ใน `angular.json` เพราะ PostCSS tooling รู้จักชื่อไฟล์ config นี้ตาม convention เหมือนที่ npm รู้จัก `package.json` หรือ TypeScript รู้จัก `tsconfig.json`

## Tailwind config ใน v4 อยู่ตรงไหน

ใน Tailwind CSS v4 โปรเจกต์อาจไม่มี `tailwind.config.js` หรือ `tailwind.config.ts` ก็ได้

สำหรับ setup นี้ ไฟล์สำคัญคือ:

```text
.postcssrc.json = บอก PostCSS ให้ใช้ plugin @tailwindcss/postcss
src/styles.css  = import Tailwind และเก็บ theme/global CSS
```

ถ้าต้องตั้ง theme token กลาง เช่นสี brand หรือ font token ให้เริ่มคิดที่ `src/styles.css` ด้วย `@theme`:

```css
@import "tailwindcss";

@theme {
  --color-brand: #2563eb;
}
```

แต่ยังไม่ควรใส่ token จริงแบบเดาสุ่มถ้ายังไม่มี design decision

```text
design decision = การตัดสินใจด้านหน้าตา/ประสบการณ์ใช้งานที่จะใช้เป็นกติกากลางของ app
```

ตัวอย่าง design decision:

```text
สีหลักคืออะไร
font หลักคืออะไร
ปุ่มควรโค้งแค่ไหน
spacing ของ panel/card ใช้ pattern ไหน
```

ถ้ายังไม่ตัดสินใจ ให้ `src/styles.css` มีแค่ `@import "tailwindcss";` ก่อน

## ตรวจว่า Tailwind ทำงานจริง

หลัง setup อย่าตรวจแค่ build อย่างเดียว ให้ตรวจ 2 ชั้น:

```text
build check  = Angular + PostCSS + Tailwind compile ผ่าน
visual check = Tailwind utility class แสดงผลจริงบนหน้าเว็บ
```

รัน build:

```bash
npm run build
```

จากนั้นเปิด dev server แล้วใส่ marker ชั่วคราวใน template เช่น:

```html
<div class="fixed left-4 top-4 rounded-lg bg-sky-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
  Tailwind OK
</div>
```

ถ้าเห็นกล่องสีฟ้า ให้ตรวจในเครื่องมือเบราว์เซอร์ด้วยว่าได้รับสีจากกฎ `.bg-sky-600` เพื่อแยกจากสีที่กำหนดไว้ที่อื่น

หลังตรวจเสร็จให้ลบ marker นี้ออก แล้ว build อีกครั้งก่อนจบ step

## styles.css ใช้ทำอะไร

`src/styles.css` เป็น global stylesheet ของทั้ง app

ใช้สำหรับงานเหล่านี้:

- `@import "tailwindcss";`
- `@theme` เช่นสี brand, font, shadow token
- base style ของ `html`, `body`
- helper global ที่ใช้หลายจุด เช่น `.sr-only`
- reduced motion rule ถ้าเป็น policy กลางของทั้ง app

ไม่ควรใช้ `styles.css` เป็นที่รวม style ของทุก component

## Component CSS ใช้เมื่อไหร่

ใช้ Tailwind class ใน template เป็นหลัก

component `.css` ใช้เมื่อ:

- มี `@keyframes` เฉพาะ component
- มี animation ซับซ้อนที่ Tailwind class อ่านยาก
- มี pseudo element หลายชั้น เช่น `::before`, `::after`
- มี browser-specific หรือ state style ที่ utility class ทำให้อ่านยากกว่าเดิม

ถ้าเป็นแค่ layout, spacing, border, color, typography หรือ responsive ให้ใช้ Tailwind ก่อน

## Responsive Design

โปรเจกต์ใหม่ต้องคิด responsive ตั้งแต่ first screen

ตัวอย่าง:

```html
<section class="grid gap-4 lg:grid-cols-[360px_1fr_320px]">
  ...
</section>
```

หลักคิด:

```text
mobile/tablet/desktop ต้องเป็น design เดียวกันที่ยืดหยุ่น
ไม่ใช่ desktop ก่อนแล้วค่อยซ่อม mobile ตอนท้าย
```

## Animation

ลำดับที่ควรใช้:

1. Tailwind transition/animation utilities
2. CSS keyframes ใน component `.css`
3. `animate.enter` และ `animate.leave` ร่วมกับ CSS เมื่อต้องการเอฟเฟกต์ตอนเพิ่มหรือลบส่วนของหน้า
4. `motion` JavaScript package เมื่อมี gesture, timeline หรือ scroll-linked effect ที่ซับซ้อนจริง

ให้ผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหวยังอ่านและใช้งานได้ทุกขั้น

## เทียบผลก่อนกับหลัง {#ลองทําเอง}

จาก [ตัวอย่างหนังสือสองเล่ม](#book-grid) หากใช้ค่าเริ่มต้นและไม่มีสไตล์อื่นทับ ที่ความกว้าง 390 พิกเซลควรเห็นสองแถว พอขยายถึง 1024 พิกเซลควรเห็นทั้งสองเล่มในแถวเดียวกัน

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมคลาสบางสีใช้ได้ แต่สีที่มาจากข้อมูลไม่ขึ้น** Tailwind ตรวจหาชื่อคลาสแบบเต็มในไฟล์ ถ้าต่อชื่อจากหลายส่วน เช่น `'bg-' + color + '-700'` ตัวสร้าง CSS อาจไม่พบคลาสนั้น ให้เลือกจากชื่อเต็มที่กำหนดไว้ เช่น `bg-violet-700` กับ `bg-slate-700`

## จำสั้น ๆ

```text
Tailwind = default styling language ของ Angular frontend ใน workspace นี้
styles.css = Tailwind import, theme, global base
component.css = animation หรือ style เฉพาะที่ Tailwind ไม่เหมาะ
build check + visual check = setup ผ่านจริงทั้ง compile และหน้าจอ
Tailwind v4 อาจไม่มี tailwind.config.*; theme token อยู่ใน @theme ได้
```

<details>
<summary>หลักฐานและรอบทบทวน</summary>

[ตั้งค่า Tailwind กับ Angular](https://angular.dev/guide/tailwind) · [ขนาดจอ](https://tailwindcss.com/docs/responsive-design) · [ค้นหาชื่อคลาส](https://tailwindcss.com/docs/detecting-classes-in-source-files) · [ตัวแปรธีม](https://tailwindcss.com/docs/theme) · [การเคลื่อนไหวใน Angular](https://angular.dev/guide/animations)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 อิง Tailwind CSS 4 และ Angular 22 ไม่ได้ติดตั้งแพ็กเกจเพิ่ม

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
