---
title: ทำไมสองส่วนของเว็บถึงเห็นข้อมูลคนละชุด
description: ดูวิธีแบ่งหน้าที่และขอบเขต Service ใน Angular ผ่าน inject และ Dependency Injection
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Services และ Dependency Injection

</div>

# ทำไมสองส่วนของเว็บถึงเห็นข้อมูลคนละชุด {#services-และ-dependency-injection}

> **สรุปใน 1 นาที**<br>
> นิดเลือกหนังสือไว้หนึ่งเล่มที่หน้าค้นหา แต่ยอดบนแถบเครื่องมือยังเป็นศูนย์ ถ้าทั้งสองจุดควรเห็นรายการเดียวกัน ให้ตรวจว่าทั้งคู่ใช้ตัวเก็บรายการตัวเดียวกันหรือเปล่า

## ตัวช่วยเดียวกันอาจมีหลายชุด {#service-scope}

นิดเปิดเว็บบนคอมพิวเตอร์เครื่องเดียวและใช้แท็บเดียว เธอกำลังเลือกรายการเพื่อพิมพ์ใบแนะนำหนังสือ ยังไม่ได้บันทึกอะไรลงฐาน

| ที่ลงทะเบียนตัวช่วยเก็บรายการ | เมื่อเลือกหนึ่งเล่ม |
|---|---|
| ระดับแอปและทั้งสองส่วนขอจากที่เดียวกัน | ทั้งแถบเครื่องมือและหน้าค้นหาอ่านได้ 1 เล่ม |
| หน้าค้นหาลงทะเบียนซ้ำเฉพาะตัวเอง ส่วนแถบเครื่องมืออยู่นอกหน้านั้น | หน้าค้นหาเห็น 1 เล่ม แถบเครื่องมือยังเห็น 0 |
| แต่ละหน้าต้องมีรายการร่างแยกกัน | การให้แต่ละหน้าเก็บคนละชุดอาจตรงกับงานที่ต้องการ |

**Dependency Injection หรือ DI** คือกลไกที่ Angular จัดหาสิ่งที่โค้ดขอใช้ **Provider** บอกว่าจะจัดหาอย่างไร ส่วน **Injector** เป็นตัวที่หาตามขอบเขต เช่น เริ่มจากจุดที่ขอแล้วไล่ขึ้นไป เมื่อพบตัวที่ตรงก็ใช้ตัวนั้น

## Service คืออะไร

Service เป็นคลาสที่รับผิดชอบงานหนึ่ง เช่น เก็บรายการที่เลือก หรือขอข้อมูลจากระบบหลังบ้าน ชุดที่ถูกสร้างขึ้นมาจริงเรียกว่า **Instance** คลาสเดียวกันอาจมีหลายชุด

```ts
import { Service, signal } from '@angular/core';

@Service()
export class Selection {
  readonly titles = signal<string[]>([]);
}
```

ในส่วนที่ใช้ตัวช่วย เรียก `readonly selected = inject(Selection);` เมื่อนิดเลือกเล่มแรก หน้าค้นหาใช้ `this.selected.titles.set(['สวนในขวดแก้ว'])` ส่วนแถบเครื่องมืออ่าน `selected.titles().length`

## เมื่อไหร่ควรใช้ service

ถ้าหน้าเดียวต้องเปิดปิดกล่องข้อความ เก็บค่าในหน้านั้นได้เลย ถ้าหลายส่วนใช้ข้อมูลเดียวกัน มีขั้นตอนซ้ำ หรือต้องสลับวิธีขอข้อมูลตอนทดสอบ ให้พิจารณาแยกตัวช่วยตามหน้าที่ การมีหลายส่วนใช้งานไม่ได้บังคับว่าต้องเก็บข้อมูลทั้งแอปเสมอไป

## `@Service()` และ `@Injectable()`

ใน Angular 22 สามารถเขียนได้ดังนี้

```ts
import { Service } from '@angular/core';

@Service()
export class UserApi {}
```

`@Service()` ลงทะเบียนระดับ root ให้อัตโนมัติโดยค่าเริ่มต้น จึงขอใช้ผ่าน `inject(UserApi)` ได้โดยไม่ต้องเพิ่ม `UserApi` ใน application providers

อีกแบบที่พบได้ในโครงการเดิม นำเข้า `Injectable` จาก `@angular/core`

```ts
@Injectable({
  providedIn: 'root',
})
export class UserApi {}
```

ทั้งสองรูปแบบทำให้ class เข้าร่วม DI ได้ แต่ควรอ่าน version และ convention ของ project ก่อนคัดลอก syntax ข้ามโปรเจกต์

ถ้าใช้ `@Service({ autoProvided: false })` จะปิดการลงทะเบียนอัตโนมัติ และต้องลงทะเบียน Service ใน provider scope ที่ต้องการเอง เรื่องการกำหนด scope แบบละเอียดควรเรียนเมื่อมี use case จริง

## inject() คืออะไร

[การเรียก inject](../concepts/inject.md) ใช้ขอสิ่งที่ต้องพึ่งพา เช่น `inject(Selection)` ในฟิลด์ของ Component ที่ Angular สร้างให้ ต้องอยู่ในช่วงที่ Angular มีบริบทของตัวจัดหา การนำไปเรียกตรง ๆ ในฟังก์ชันตอนกดปุ่มอาจเกิดข้อผิดพลาด ให้ขอตอนสร้างแล้วใช้ตัวที่เก็บไว้ตอนกด

## ทำไมไม่ใช้ new Service()

การใช้ `new Selection()` โดยตรงจะได้ชุดใหม่ และข้ามกลไกที่ทีมใช้เปลี่ยนตัวช่วยตอนทดสอบ หากคลาสเรียก `inject` ภายในด้วย อาจสร้างไม่ได้เมื่อไม่มีบริบทที่ต้องใช้

## Boundary ที่ดีของ service

- `Selection` ดูแลการเลือกชั่วคราว
- [LoanApi](http-client-and-http-testing.md#service-จริง) ดูแลคำขอและแปลงข้อมูล
- [หน้าจอ](data-binding-ui-state-and-component-testing.md#loan-screen) ตัดสินว่าจะขึ้นข้อความอะไร
- ระบบหลังบ้านตรวจสิทธิ์และบันทึกการยืมจริง

## SSR Safety ใน service

ถ้า service แตะ browser API เช่น `window`, `document`, `localStorage`, `IntersectionObserver` ต้อง guard ก่อน

สมมติว่า `isBrowser` ผ่าน [การตรวจสภาพแวดล้อม](browser-apis-ssr-safety.md) มาแล้ว ส่วนต่อไปอยู่ในฟังก์ชันเริ่มติดตามหน้าจอ

```ts
if (!this.isBrowser || typeof IntersectionObserver === 'undefined') {
  return;
}
```

เหตุผลที่ต้อง guard:

- SSR/prerender รันบน server ที่ไม่มี browser APIs
- test environment อาจไม่มี API บางตัว
- guard ทำให้ build/test เสถียรกว่า

## ตรวจว่าขอจากที่เดียวกันหรือไม่ {#ลองทําเอง}

ดู `providers` ที่หน้าค้นหาและแถบเครื่องมือ ถ้าพบ `providers: [Selection]` ที่หน้าค้นหา ให้ดูว่าแถบเครื่องมืออยู่ในขอบเขตนั้นด้วยไหม ในชุดทดสอบให้เทียบตัวที่ทั้งคู่ได้รับด้วย `===` ผลจริงหมายถึงตัวเดียวกัน แต่ยังต้องตรวจว่าทั้งสองส่วนแสดงค่าที่เปลี่ยนด้วย

## คำถามจากหน้างาน {#เช็กตัวเอง}

**อยู่ระดับแอปแล้ว ทำไมเปิดอีกแท็บไม่เห็นที่เลือก** แต่ละแท็บมักเริ่มแอปคนละชุด ข้อมูลในหน่วยความจำจึงไม่ได้ส่งหากันโดยอัตโนมัติ

**เก็บ Service ตัวเดียวแปลว่าเรียก API ครั้งเดียวไหม** คนละเรื่องกัน การเรียกใช้ตัวช่วยเดียวกันหลายครั้งยังส่งหลายคำขอได้ ดู [Observable](../concepts/observable.md)

## จำสั้น ๆ

[Inject](../concepts/inject.md) ขอ dependency ส่วนตำแหน่ง provider กำหนดขอบเขตการใช้ร่วมกัน

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ Service และลำดับการค้นหา Provider กับคู่มือและตรวจว่ามี Service ในชุดที่ติดตั้ง ผลของตารางเป็นตัวอย่างสมมติ เมื่อ 30 ธันวาคม 2026 โดยอิง Angular 22.1.6

[Service](https://angular.dev/api/core/Service) · [ขอบเขตการให้บริการ](https://angular.dev/guide/di/hierarchical-dependency-injection) · [จุดที่เรียก inject ได้](https://angular.dev/guide/di/dependency-injection-context)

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
