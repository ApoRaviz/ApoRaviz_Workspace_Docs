---
title: ทำไมเขียน TypeScript แล้วเว็บยังเจอข้อมูลผิดรูปแบบ
description: เปิดไฟล์ .ts ของ Angular แล้วแยกการตรวจชนิดก่อนสร้างเว็บจากการตรวจข้อมูลเมื่อเจ้าของบัญชีใช้งาน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> TypeScript ใน Angular

</div>

# ทำไมเขียน TypeScript แล้วเว็บยังเจอข้อมูลผิดรูปแบบ {#typescript-ใน-angular}

> **สรุปใน 1 นาที**<br>
> นิดดูแลระบบห้องสมุด เธอกำหนดว่าชื่อหนังสือต้องเป็นข้อความ ถ้าเขียนตัวเลขลงไปในโค้ดที่ระบุชนิดนี้ **TypeScript** ช่วยชี้จุดผิดก่อนสร้างเว็บ แต่ถ้าเซิร์ฟเวอร์ส่งตัวเลขมาตอนสมชายเปิดเว็บ ทีมยังต้องตรวจข้อมูลที่รับมา

## ตัวเลข 42 เข้ามาทางไหน {#title-check}

| พบตรงไหน | ใครตรวจ |
|---|---|
| เขียน `const title: string = 42` ในไฟล์ TypeScript | ตัวตรวจชนิดเตือนว่าเลขใช้แทนข้อความไม่ได้ |
| ระบบส่ง `{"title":42}` มาขณะเปิดหน้า | โปรแกรมต้องมีเงื่อนไขตรวจค่าจริง ดู [readLoans](http-client-and-http-testing.md#service-จริง) |

`string` หมายถึงข้อความ การเขียนชนิดนี้ช่วยบอกทั้งทีมและเครื่องมือตรวจโค้ดว่าตั้งใจรับค่าแบบไหน ตัวอย่างบรรทัดแรกตั้งใจให้เห็นข้อผิดพลาด

## เรียนเรื่องนี้เพื่อแก้อาการงงอะไร

เวลาเปิด Angular project จะเจอไฟล์ `.ts` แทบทุกจุด:

```text
src/main.ts
src/app/app.ts
src/app/app.config.ts
src/app/app.routes.ts
tsconfig.json
```

อาการที่มักงงคือ:

- TypeScript ต่างจาก JavaScript ยังไง
- ถ้า browser รัน JavaScript แล้วทำไมเราเขียน `.ts`
- ทำไม `typescript` อยู่ใน `devDependencies`
- `readonly` ทำไมยังใช้ `signal.set()` เปลี่ยนค่าได้
- `tsconfig.json` กำลังคุมอะไร

## ภาพจำง่าย ๆ

ให้นึกว่า JavaScript คือของจริงที่ขึ้นเวที ส่วน TypeScript คือครูตรวจบทก่อนขึ้นเวที

```text
TypeScript = ตรวจ script ก่อนแสดงจริง
JavaScript = script ที่ browser/Node.js เอาไปรันจริง
```

ถ้าบทพูดผิด เช่น function ขอชื่อเป็นข้อความ แต่เราเผลอส่งตัวเลข TypeScript จะเตือนก่อน build ผ่าน

## แปลเป็น Angular

ใน Angular flow:

```text
เราเขียน .ts
-> Angular/TypeScript compiler ตรวจ type และ template
-> build สร้าง JavaScript output ใน dist/
-> browser รันไฟล์ .js
-> ถ้าใช้ SSR ฝั่งเซิร์ฟเวอร์จะใช้ชุดที่สร้างไว้สำหรับฝั่งนั้น
```

ดังนั้น TypeScript เป็นเครื่องมือช่วงพัฒนาและ build ไม่ใช่ไฟล์ที่ browser เอาไปรันโดยตรง

## ตัวอย่างจาก Angular component

```ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ห้องสมุด');
}
```

อ่านทีละชิ้น:

```text
@Component(...) = metadata บอก Angular ว่า class นี้เป็น component
export class App = class ที่ไฟล์อื่น import ไปใช้ได้
protected = ใช้ใน class นี้และ class ลูกได้
readonly = ห้าม assign property นี้ใหม่
signal(...) = กล่อง state ที่ Angular track ได้
```

## readonly กับ signal.set()

จุดนี้สำคัญมาก เพราะ `readonly` กับ `signal` อยู่คนละระดับ

```ts
readonly title = signal('ห้องสมุด');

this.title.set('New title'); // ได้
this.title = signal('Other title'); // ไม่ได้
```

ภาพจำ:

```text
readonly title = ห้ามเปลี่ยนกล่อง title เป็นกล่องใหม่
title.set(...) = เปลี่ยนของที่อยู่ในกล่อง signal
```

ถ้าไม่ใช่ signal:

```ts
readonly title = 'ห้องสมุด';

this.title = 'New title'; // ไม่ได้ เพราะกำลัง assign ค่าใหม่ให้ readonly property
```

## TypeScript อยู่ตรงไหนใน package.json

ตัวอย่างโครงการที่ใช้ TypeScript 6.0.x วางเครื่องมือนี้ไว้ใน `devDependencies` เครื่องหมาย `~` ในตัวอย่างยอมให้เปลี่ยนรุ่นแก้ไขย่อยได้ ดูรุ่นที่เลือกจริงจากไฟล์ล็อกของโครงการ

```json
{
  "devDependencies": {
    "typescript": "~6.0.2"
  }
}
```

`baseline.md` คือ source of truth ของเลข version ที่ workspace ยึด อ่านคำอธิบายเต็มและตารางเทียบ Angular/Node/TypeScript ต่อได้ที่ [Angular 22 Baseline](angular-22-baseline.md)

เหตุผล:

```text
dependencies = ของที่ app ต้องใช้ตอน runtime
devDependencies = ของที่ใช้ตอนพัฒนา/build/test
```

TypeScript ใช้ตอนตรวจและ compile code จึงอยู่ฝั่ง dev tool

## tsconfig.json คุมอะไร

`tsconfig.json` คือกติกา TypeScript กลางของ project

ตัวอย่างบางตัวเลือกที่พบในโครงการ Angular การตั้งค่าจริงอาจสืบทอดมาจากไฟล์อื่นด้วย

```json
{
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  }
}
```

แยกเป็น 2 ชั้น:

```text
compilerOptions = TypeScript ตรวจภาษาและกำหนด output JavaScript
angularCompilerOptions = Angular ตรวจ pattern เฉพาะ Angular เช่น DI/input/template
```

ตัวอย่าง flag ที่เจอบ่อย:

```text
noImplicitReturns = function ที่ควร return ต้อง return ให้ครบทุกทาง
target = JavaScript version ที่ output จะออกไปหา
module = วิธีจัดการ import/export ให้ build tool ใช้ต่อ
strictInjectionParameters = ตรวจ dependency injection ให้ชัดขึ้น
strictInputAccessModifiers = ตรวจ input access modifier ให้ตรงกติกา Angular
```

## Flow ทีละขั้น

1. เราเขียน Angular code เป็น `.ts`
2. editor และ TypeScript อ่าน `tsconfig.json`
3. Angular compiler อ่านทั้ง TypeScript code และ template
4. ถ้าพบข้อผิดพลาดที่อยู่ในขอบเขตการตรวจ ให้แก้ก่อนสร้างเว็บ
5. ถ้าผ่าน build จะได้ JavaScript output ใน `dist/`
6. browser/server รัน output นั้น ไม่ได้รัน `.ts` ตรง ๆ

## จุดที่มักงง

### TypeScript ไม่ได้ทำให้ runtime ปลอด bug 100%

TypeScript จับ bug จาก type และ structure ได้เยอะ แต่ข้อมูลจริงจาก user/API ยังต้อง validate อยู่ดี

### devDependencies ไม่ได้แปลว่าไม่สำคัญ

`typescript`, `@angular/cli`, `vitest` สำคัญมากต่อการ build/test แต่ไม่ต้อง bundle ไปเป็น runtime dependency ของเว็บ

### target ไม่ได้แปลว่า browser รัน TypeScript

`target: "ES2022"` กำหนดระดับภาษา JavaScript ที่ TypeScript ตั้งใจสร้าง เครื่องมือสร้างเว็บอาจประมวลผลต่ออีกขั้น

## อ่านหนึ่งบรรทัดในหน้าจอ {#ลองทําเอง}

ใน `protected readonly title = signal('ห้องสมุด')` คำว่า `protected` ระบุขอบเขตการเข้าถึง ส่วน `readonly` ห้ามเขียนทับตัวแปรนี้หลังสร้างแล้ว ขณะที่ `signal` เป็นตัวเก็บค่าของ Angular เมื่อต้องการเปลี่ยนชื่อที่แสดงจึงใช้ `this.title.set('รายการยืม')`

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมสร้างเว็บผ่าน แต่ชื่อหนังสือขึ้นผิด** ตรวจว่าข้อมูลที่ตอบจริงใช้ช่องและชนิดตรงกันหรือเปล่า การเขียน [Generic](../concepts/typescript-generics.md) กำกับไว้ไม่ได้เปลี่ยนค่าที่ส่งมา

**ทำไมเครื่องสร้างเว็บยังต้องใช้ TypeScript** ขั้นสร้างเว็บต้องใช้เครื่องมือตรวจและแปลงโค้ด แม้ผู้เปิดเว็บจะได้รับไฟล์ JavaScript ที่สร้างแล้ว

## จำสั้น ๆ

```text
TypeScript = JavaScript + type safety ตอนเขียน/build
Angular ใช้ TypeScript เพื่อให้ component/config/template ตรวจได้เร็ว
browser รัน JavaScript output ไม่ได้รัน TypeScript source
readonly ห้ามเปลี่ยนกล่อง แต่ signal.set() เปลี่ยนค่าข้างในกล่องได้
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ หลักการตรวจชนิดกับคู่มือ TypeScript และตรวจรุ่นในเครื่องที่ใช้เทียบตัวอย่างเป็น TypeScript 6.0.3 เมื่อ 30 ธันวาคม 2026 โดยอิง Angular 22.1.6

[ชนิดพื้นฐาน](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [การตรวจและจำกัดชนิด](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [ไฟล์ตั้งค่า Angular](angular-config-files.md)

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
