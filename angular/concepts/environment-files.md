---
title: ทำไมเปิดเว็บจริงแล้วยังขอข้อมูลจากเครื่องทดสอบ
description: ตรวจ Environment Files จากปลายทางคำขอ ผ่านการตั้งค่า angular.json ไปถึงไฟล์ที่ Angular CLI เลือก
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Environment Files

</div>

# ทำไมเปิดเว็บจริงแล้วยังขอข้อมูลจากเครื่องทดสอบ {#environment-files-คืออะไร}

> **สรุปใน 1 นาที**<br>
> นิดเปิดเว็บห้องสมุดที่เพิ่งเผยแพร่ แต่กลับเห็นชื่อหนังสือชุดทดสอบ ก่อนสรุปว่าข้อมูลหาย ให้ตรวจว่าเว็บติดต่อบริการไหน **Environment Files** เป็นไฟล์ตั้งค่าที่ให้เว็บชุดเดียวกันเลือกใช้ที่อยู่บริการต่างกันตอนสร้างเว็บ

## ตรวจปลายทางโดยไม่แก้ข้อมูล {#check-target}

1. ใช้หน้าสำหรับอ่านข้อมูลในระบบทดสอบที่ยืนยันปลายทางได้แล้ว เปิดเครื่องมือนักพัฒนาของเบราว์เซอร์ที่แท็บ **Network**
2. ในคำขอที่เกิดขึ้นแล้ว เช่น [การขอรายการยืม](http-client.md#request-to-screen) ดูเฉพาะที่อยู่ **Request URL** เปรียบเทียบกับปลายทางที่ทีมกำหนด หลีกเลี่ยงการคัดลอกข้อมูลบัญชีหรือส่วนหัวคำขอไปเผยแพร่
3. ถ้าที่อยู่ผิดให้หยุดก่อนส่งข้อมูลใหม่ แล้วตรวจการตั้งค่าที่ใช้สร้างเว็บและรุ่นไฟล์ที่นำขึ้นไป ถ้าที่อยู่ถูกก็ยังบอกไม่ได้ว่าใช้ฐานไหน เพราะบริการกลางอาจส่งต่อคำขออีกทอด

## ภาพจำง่าย ๆ

เว็บเดียวกันมีป้ายบอกทางได้หลายชุด

```text
ตอน dev        = ยิง API ไป localhost
ตอน production = ยิง API ไป domain จริง
```

Environment files คือป้ายบอกทางแบบนี้ แต่เป็น config ฝั่ง frontend

## แปลเป็นภาษาคนธรรมดา

Environment files คือไฟล์ที่เก็บค่า public config ของแอป เช่น API base URL หรือ feature flag ที่ไม่ลับ

ใช้เมื่อแอปเดียวกันต้องใช้ค่าคนละชุดระหว่าง development กับ production

## แปลเป็น Angular

ตัวอย่างที่อยู่ไฟล์

```text
src/environments/environment.ts
src/environments/environment.development.ts
```

เมื่อใช้ `ng generate environments` กับโครงการมาตรฐานตาม [รุ่นตั้งต้น](../../baseline.md) ที่กำหนด `production` เป็นชุดหลัก

```text
environment.ts             = base/default config สำหรับ production
environment.development.ts = config สำหรับ development
```

แล้วตั้ง `fileReplacements` ใน `angular.json` เพื่อให้ development build ใช้ไฟล์ development แทน base file

เมื่อสร้างไฟล์ใหม่ เครื่องมือเริ่มจากข้อมูลว่าง

```ts
export const environment = {};
```

ชื่อ field เช่น `apiBaseUrl` หรือ `production` ไม่ได้เกิดขึ้นเอง เราต้องเพิ่มตาม public config ที่แอปต้องใช้

## ตัวอย่างสั้นที่สุด

```ts
// src/environments/environment.ts
export const environment = {
  apiBaseUrl: 'https://api.example.invalid',
};
```

```ts
// src/environments/environment.development.ts
export const environment = {
  apiBaseUrl: 'http://localhost:3000',
};
```

ที่อยู่ทั้งสองเป็นตัวอย่างเท่านั้น `.invalid` สงวนไว้สำหรับชื่อโดเมนที่ไม่ใช้จริง ส่วน `localhost` หมายถึงเครื่องที่เปิดเว็บ ถ้าใช้ที่อยู่นี้ในเว็บที่ส่งให้สมาชิก โปรแกรมจะหาบริการบนเครื่องของสมาชิกเอง

## Flow ทีละขั้น

1. ทีมสร้างไฟล์ตั้งค่าใน `src/environments/` เมื่อจำเป็น เช่น ใช้ `ng generate environments` ในสำเนาโครงการสำหรับพัฒนา คำสั่งนี้เขียนไฟล์และอาจแก้ `angular.json`
2. เรา import จาก `src/environments/environment.ts` เสมอ
3. Angular CLI อ่าน `angular.json` ตอน build
4. ถ้าเป็น development configuration และมี `fileReplacements` Angular จะใช้ `environment.development.ts` แทน `environment.ts`
5. ค่าที่ application ใช้งานถูก bundle ไปอยู่ใน JavaScript ที่ browser โหลด

ตัวอย่างอ้างไฟล์ฐานจากตำแหน่งที่อยู่ลึกลงไปสองระดับ

```ts
import { environment } from '../../environments/environment';

const statusUrl = `${environment.apiBaseUrl}/status`;
```

อย่า import `environment.development.ts` โดยตรง เพราะจะข้ามการเลือกไฟล์ของ Angular และเสี่ยงให้ production ใช้ค่า development

## Serve, Build และ Unit Test เลือกไฟล์ไหน

ตัวอย่างโครงการมาตรฐานที่ใช้เครื่องมือ Angular CLI ตามรุ่นที่ตรวจด้านล่าง มีชุด `development` และ `production` พร้อมการแทนไฟล์ และยังไม่ได้แก้ค่าตั้งต้นของคำสั่ง

```text
ng serve      -> build:development -> environment.development.ts
ng build      -> build:production  -> environment.ts
ng test       -> build:development -> environment.development.ts
```

`@angular/build:unit-test` ใช้ build target ของ project พร้อม configuration `development` เป็นค่าเริ่มต้นเมื่อไม่ได้ระบุ `buildTarget`

ข้อสรุปนี้ผูกกับ Angular 22 builder behavior ควรตรวจ schema หรือ `angular.json` อีกครั้งเมื่ออัปเกรด major version หรือกำหนด test target เอง

## Build ผ่านแต่ค้นค่าไม่พบได้อย่างไร

ถ้า Service ที่อ่าน Environment ยังไม่มีผู้ใช้ใน application Angular อาจตัด Service และ URL ออกจาก bundle ขั้นตอนนี้เรียกว่า tree shaking

ดังนั้น

```text
Build ผ่าน + ค้น URL ไม่พบ
!= fileReplacements เสียเสมอไป
```

ต้องตรวจด้วยว่าโค้ดนั้นถูก Component หรือ entrypoint เรียกใช้จริงหรือยัง การพิสูจน์ค่าใน browser ควรทำเมื่อ application มี flow ที่ใช้ Service นั้นแล้ว

## จุดที่มักงง

- Environment files ฝั่ง Angular ไม่ใช่ที่เก็บ secret
- ค่าใน frontend bundle มีโอกาสถูกผู้ใช้ inspect เห็นได้
- ใส่ได้เฉพาะ public config เช่น API base URL ที่เปิดเผยได้
- ห้ามใส่ password, private token, secret key หรือ credential จริง
- `environment.ts` เป็นไฟล์ฐาน ชุดที่ใช้จริงขึ้นกับค่า `defaultConfiguration` และ `fileReplacements` ในแต่ละโครงการ
- Angular 22 Unit Test Builder ใช้ development configuration เป็นค่าเริ่มต้น ถ้าไม่ได้กำหนด `buildTarget` เอง
- Test ตรวจพฤติกรรมที่เกิดขึ้น ไม่ได้รู้เองว่า URL มาจาก Environment หรือ hardcode ถ้าค่าทั้งสองเท่ากัน
- โปรเจกต์ใหม่บางตัวอาจยังไม่มี `src/environments/` จนกว่าจะรัน `ng generate environments` หรือแยก dev/prod จริง

## ศัพท์ที่เกี่ยวข้อง

- ดูขั้นตอนใน [Angular Config Files](../teach/angular-config-files.md)

## แหล่งอ้างอิง

- [Angular CLI — Configuring application environments](https://angular.dev/tools/cli/environments)
- [IANA — Special-Use Domain Names](https://www.iana.org/assignments/special-use-domain-names/special-use-domain-names.xhtml)

## คำถามจากหน้างาน {#เช็กตัวเอง}

**แก้ไฟล์แล้วรีเฟรชแต่ปลายทางยังเหมือนเดิม** ถ้าใช้ไฟล์ที่รวมไปกับเว็บตอนสร้าง ให้ตรวจว่าเลือกชุดตั้งค่าถูก สร้างเว็บใหม่ และเปิดไฟล์ชุดใหม่นั้นจริงหรือยัง การแก้ไฟล์ต้นฉบับอย่างเดียวไม่มีผลกับไฟล์ที่ส่งไปแล้ว

**ต้องสร้างไฟล์แยกทุกโครงการไหม** ถ้าไม่มีค่าที่ต่างกันตามสภาพแวดล้อม อาจยังไม่ต้องเพิ่มไฟล์ ตรวจการตั้งค่าที่มีอยู่ก่อนเรียกเครื่องมือสร้างไฟล์

## จำสั้น ๆ

```text
Environment files = public frontend config แยก dev/prod
ไม่ใช่ที่เก็บ secret เพราะสุดท้ายไปอยู่ใน browser bundle
```

ตรวจคู่มือข้างต้นเทียบกับ Angular CLI และ `@angular/build` 22.1.8 เมื่อ 30 ธันวาคม 2026 ตรวจส่วนที่สร้างโครงการ ไฟล์แยกตามชุดตั้งค่า และค่าเริ่มต้น `buildTarget` ใน schema ของ `unit-test` ที่อยู่และผลบนหน้าจอเป็นตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
