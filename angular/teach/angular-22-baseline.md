---
title: เครื่องหนึ่งเปิด Angular 22 ได้ อีกเครื่องเปิดไม่ได้
description: ตรวจ Node.js, Angular, TypeScript และรุ่นที่ติดตั้งจริงก่อนเปลี่ยนโครงการหรืออัปเกรดเครื่องมือ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Angular 22

</div>

# เครื่องหนึ่งเปิด Angular 22 ได้ อีกเครื่องเปิดไม่ได้ {#angular-22-baseline}

> **สรุปใน 1 นาที**<br>
> นิดเปิดเว็บห้องสมุดได้ในเครื่องเดิม แต่เครื่องทดสอบขึ้นว่า Node.js รุ่นที่ใช้ไม่รองรับ ก่อนเปลี่ยนโค้ดให้เทียบสามอย่าง คือรุ่นที่โครงการระบุ รุ่นที่ล็อกไว้สำหรับติดตั้งซ้ำ และรุ่นที่เครื่องกำลังใช้งาน

## อ่านเลขรุ่นจากอาการที่เจอ {#compare-versions}

สมมติทั้งสองเครื่องใช้ไฟล์โครงการชุดเดียวกันและติดตั้งแพ็กเกจแล้ว

| ดูจากไหน | ตัวอย่าง | บอกอะไร |
|---|---|---|
| `package.json` | `@angular/core` เป็น `^22.0.0` | ช่วงที่ยอมรับได้ในโครงการ |
| `package-lock.json` | แพ็กเกจนั้นล็อกไว้ที่ 22.1.6 | รุ่นที่ทีมตั้งใจติดตั้งซ้ำ |
| `npm ls @angular/core typescript --depth=0` | Angular 22.1.6 และ TypeScript 6.0.3 | รุ่นที่ติดตั้งอยู่ตอนตรวจ |
| `node -v` | เครื่องเดิม 24.16.0 อีกเครื่อง 24.14.0 | โปรแกรมที่ใช้รันเครื่องมือบนเครื่องนั้น |

ทั้งสองเครื่องอยู่สาย Node 24 เหมือนกัน แต่ 24.14.0 ต่ำกว่า 24.15.0 ที่ Angular 22 กำหนดสำหรับสายนี้ ให้เทียบกับ `.nvmrc` และตารางรุ่นที่รองรับก่อนเปลี่ยนตัวที่ใช้ ดู [คำสั่งตรวจรุ่น](../commands.md#version-checks)

## สถานะ Release

Angular 22 ออกวันที่ 2026-06-03 บทนี้อธิบายรุ่นที่ workspace เลือก ดู [รอบการสนับสนุน](https://angular.dev/reference/releases) เมื่อต้องตัดสินใจอัปเกรด

ความหมายใน workspace:

```text
new Angular project = Angular 22
existing Angular project = sync ให้ตรงกับ baseline เมื่อ build/test พร้อม
old docs ที่เขียน version เก่า = ต้องแก้ wording ไม่ให้สับสนกับ current baseline
```

## Version Baseline

ตารางนี้อธิบายการเลือกเครื่องมือของ [โครงการใหม่ในคลัง](../../baseline.md) Angular ยังรองรับ Node สายอื่นตาม [ตารางที่ผู้พัฒนาระบุ](https://angular.dev/reference/versions)

| Topic | Workspace Baseline | Decision |
|---|---|---|
| Angular | `22.x` | ใช้เป็น default ของโปรเจกต์ Angular ใหม่ |
| Node.js | `>=24.15.0 <25` | ใช้ Node 24 LTS |
| TypeScript | `>=6.0.0 <6.1.0` | ใช้ TypeScript 6.0.x |
| RxJS | Angular default | ไม่ override ถ้าไม่มีเหตุผล |
| Browser baseline | browser ปัจจุบัน | ตรวจ UI บน desktop และ mobile width |

ตัวอย่าง บางส่วนของ `package.json` สำหรับอธิบายช่วงรุ่น ไม่ใช่ไฟล์สำหรับติดตั้งทั้งแอป

```json
{
  "engines": {
    "node": ">=24.15.0 <25"
  },
  "dependencies": {
    "@angular/core": "^22.0.0"
  },
  "devDependencies": {
    "@angular/cli": "^22.0.0",
    "@angular/compiler-cli": "^22.0.0",
    "typescript": "~6.0.3"
  }
}
```

## Change Detection

Angular 22 ทำให้ component ที่ไม่ได้ระบุ `changeDetection` เป็น `OnPush` โดยปริยาย ดู [จังหวะที่ Angular ตรวจหน้าจอ](../concepts/change-detection.md) เมื่อแก้ข้อมูลแล้วหน้าจอยังเหมือนเดิม

สำหรับ workspace นี้ถือว่าเข้าทาง เพราะเราตั้งใจใช้:

- signals
- `computed()`
- `input()`
- `output()`
- state ที่เปลี่ยนจาก event ชัดเจน

ถ้าต้องการ behavior แบบ eager:

```ts
// ระบุเองเฉพาะ component ที่มีเหตุผลจริง
changeDetection: ChangeDetectionStrategy.Eager
```

แต่ default ของโปรเจกต์ใหม่ควรออกแบบให้ทำงานกับ `OnPush` ได้ตั้งแต่แรก

## จุดที่ควรตรวจในเทมเพลต {#template-และ-compiler-เข้มขึ้น}

เมื่อเปลี่ยนรุ่นให้อ่านข้อผิดพลาดจากตัวแปลโค้ดของโครงการจริง ดูจุดผูกค่าซ้ำ การจับคู่คอมโพเนนต์หลายตัวกับแท็กเดียว และค่าที่อาจเป็น `null` หากต้องการกำหนดแอตทริบิวต์บนแท็กให้เขียนชัด เช่น `[attr.data-id]="book.id"`

หลีกเลี่ยงการเหมารวมว่าทุกนิพจน์ที่ใช้ `in` หรือการผูกค่าซ้ำทุกแบบจะสร้างข้อผิดพลาดเหมือนกัน การตรวจขึ้นกับสิ่งที่ใช้ในเทมเพลต รุ่น และการตั้งค่าของตัวแปลโค้ด

## API เก่าที่ถูกถอด

Angular 22 ถอด API เก่าหลายตัว:

- `ComponentFactoryResolver`
- `ComponentFactory`
- `createNgModuleRef`
- `ChangeDetectorRef.checkNoChanges`
- `provideRoutes()`

แนวทางใหม่:

```ts
// ใช้ component class โดยตรงกับ dynamic component API
viewContainerRef.createComponent(MyComponent);

// ใช้ provideRouter สำหรับ routing
provideRouter(routes);
```

ในงานทดสอบ `fixture.detectChanges()` ใช้สั่งตรวจและปรับมุมมอง แล้วให้ตรวจค่าหรือข้อความที่คาดไว้ด้วย คำสั่งนี้ทำหน้าที่ต่างจากการตรวจว่าไม่มีค่าเปลี่ยนเพิ่มเติม

## Router Behavior

`paramsInheritanceStrategy` เปลี่ยน default เป็น `always`

ผลคือ child route จะ inherit route params จาก parent route มากขึ้น

ถ้าต้องการ behavior เดิม:

```ts
provideRouter(routes, withRouterConfig({
  paramsInheritanceStrategy: 'emptyOnly',
}));
```

ในโปรเจกต์ใหม่ให้ใช้ default ใหม่ก่อน แล้วค่อย override เมื่อมีเหตุผล

## Forms และ HTTP

- เมื่อตั้งขอบเขตตัวเลขด้วย `Validators.min(1)` หรือ `Validators.max(10)` ให้ส่งตัวเลขเป็นเกณฑ์ แยกจากการแปลงค่าที่ผู้ใช้กรอก
- ใน Angular 22 ไคลเอนต์ HTTP ใช้ Fetch เป็นค่าเริ่มต้น `withFetch()` และ `reportProgress` ถูกระบุว่าเลิกแนะนำแล้ว เลือก `reportUploadProgress` หรือ `reportDownloadProgress` ตามทิศทางที่ต้องการดู
- หากต้องแสดงความคืบหน้าการอัปโหลดในเบราว์เซอร์ ให้ใช้ `provideHttpClient(withXhr())` เฉพาะการตั้งค่าฝั่งเบราว์เซอร์ และเลือกดูเหตุการณ์ของคำขอ อย่านำ XHR ไปใช้ในส่วนที่สร้าง HTML บนเซิร์ฟเวอร์ ดู [เหตุผลและข้อจำกัด](https://angular.dev/api/common/http/withXhr)

## Animation และ Browser Integration

ในงานแสดงหรือซ่อนรายการ ให้พิจารณา CSS ร่วมกับ `animate.enter` และ `animate.leave` ทีมที่ย้ายจากระบบเก่าซึ่งพึ่ง Hammer.js ต้องตรวจเหตุการณ์สัมผัสในอุปกรณ์ที่รองรับและเลือกวิธีจัดการให้เหมาะกับงานจริง

## Checklist เวลา Sync Baseline

ก่อนติ๊ก `[x]` ว่า sync เสร็จ:

- [ ] `package.json` ใช้ Angular 22, TypeScript 6.0.x และ Node engine 24 LTS
- [ ] `package-lock.json` sync แล้ว
- [ ] `npm test` หรือ `npm run test:ci` ผ่าน
- [ ] `npm run build` ผ่าน
- [ ] search docs แล้วไม่เหลือ wording ที่ทำให้เข้าใจว่า version เก่าคือ current baseline
- [ ] เมื่อมีความรู้ที่ใช้ร่วมกัน ตรวจ [หัวข้อเดิม](../concepts/index.md) และ [บทเรียนที่เกี่ยวข้อง](index.md) ก่อนเติมเฉพาะส่วนที่ขาด

## ตรวจแบบอ่านอย่างเดียว {#ลองทําเอง}

เริ่มจากตารางด้านบนในโฟลเดอร์ที่มี `package.json` ถ้ายังไม่มีแพ็กเกจในเครื่อง ให้อ่านช่วงรุ่นกับไฟล์ล็อกก่อน ยังสรุปรุ่นที่ใช้งานจริงไม่ได้

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ต้องอัปเกรดระบบเดิมพร้อมระบบใหม่ไหม** ตรวจไฟล์ของระบบเดิมและรอบสนับสนุนก่อนเสมอ การเลือกเครื่องมือสำหรับงานใหม่ยังไม่บอกว่าระบบเดิมพร้อมย้าย ควรแยกงานย้ายรุ่นออกมาและตรวจการสร้างเว็บ การทดสอบ และหน้าที่ผู้ใช้ต้องใช้งาน

## จำสั้น ๆ

[Baseline](../../baseline.md) บอกเป้าหมาย ส่วน dependency ที่ติดตั้งบอกสภาพที่กำลังทดสอบ

## แหล่งอ้างอิงและขอบเขต {#sources}

ตรวจ 30 ธันวาคม 2026 เทียบ Angular 22.1.6 และ TypeScript 6.0.3 กับ [รอบรุ่น](https://angular.dev/reference/releases) · [รุ่นที่รองรับ](https://angular.dev/reference/versions) · [การตรวจหน้าจอ](https://angular.dev/api/core/ChangeDetectionStrategy) · [Router](https://angular.dev/api/router/RouterConfigOptions) · [Validators](https://angular.dev/api/forms/Validators) · [ความคืบหน้าของ HTTP](https://angular.dev/api/common/http/HttpRequest) · [การเคลื่อนไหว](https://angular.dev/guide/animations)

เครื่องสองเครื่องเป็นสถานการณ์สมมติ ไม่ได้อัปเกรดโครงการจริง

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Angular 22.1.6 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
