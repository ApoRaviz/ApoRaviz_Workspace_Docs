---
title: อ่านศัพท์ Angular จากสิ่งที่เห็นบนจอ
description: ตามปุ่มขอรายการ ข้อมูลกลับมาแล้วแสดงอย่างไร เลือกคำศัพท์จากหน้าที่ในเว็บ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> แนวคิด

</div>

# อ่านศัพท์ Angular จากสิ่งที่เห็นบนจอ {#angular-concepts}

> **สรุปใน 1 นาที**<br>
> เริ่มจากปุ่ม “รายการยืมของฉัน” ในเว็บห้องสมุด เมื่อสมชายกดปุ่ม เว็บขึ้นว่า “กำลังโหลด” ส่งคำขอ รอผล แล้วเปลี่ยนข้อความบนจอ แต่ละช่วงมีคำที่ใช้เรียกต่างกัน

## จากหน้าจอไปกลับในห้าช่วง {#current-concepts}

| เหตุการณ์ | คำที่ใช้สื่อสารกับทีม |
|---|---|
| วางปุ่มและรายการก่อนเลือกสี | [Wireframe](wireframe.md) คือภาพร่างหน้าจอ ส่วน [ViewEncapsulation](view-encapsulation.md) กำหนดขอบเขตสไตล์ |
| กดปุ่มหรือพิมพ์ชื่อ | [Data Binding](data-binding.md) เชื่อมหน้าจอกับโค้ด ดู [ทางเดินของค่าจากช่องกรอก](form-input-data-flow.md) |
| ส่วนย่อยแจ้งหน้าหลัก | [input และ output](input-output.md) ส่งข้อมูลลงและแจ้งเหตุการณ์กลับขึ้นไป |
| ขอข้อมูลจากระบบ | [inject](inject.md) ขอตัวช่วย ตอนเรียก `get()` ของ [HttpClient](http-client.md) จะได้ [Observable](observable.md) เมื่อมีผู้สมัครรับผลจึงเริ่มส่งคำขอ |
| วาดรายการและปรับจำนวนเล่ม | [Signal](signal.md) เก็บค่า [Computed](computed.md) หาจำนวน และ [Change Detection](change-detection.md) ตรวจส่วนแสดงผลที่ต้องปรับ |

## คำที่พบตอนเปิดไฟล์ {#terms-to-add-later}

- [TypeScript](typescript.md) และ [Generic](typescript-generics.md) บอกว่าหน้าจอคาดว่าจะได้ข้อมูลแบบใด ยังต้อง [ตรวจรูปแบบคำตอบจริง](../teach/data-binding-ui-state-and-component-testing.md#invalid-response)
- [Environment Files](environment-files.md) เก็บค่าที่เลือกใช้เมื่อสร้างเว็บแต่ละชุด
- [SSR Browser Guard](ssr-browser-guard.md) ช่วยเลือกจังหวะใช้ความสามารถของเบราว์เซอร์ ส่วน [Hydration](hydration.md) ช่วยนำหน้าที่สร้างไว้บนเซิร์ฟเวอร์มาใช้ต่อ
- [Provider](../teach/services-dependency-injection.md#service-scope) บอกวิธีหาตัวช่วย [Effect](../teach/reactive-signals.md#effect) ใช้ทำงานกับสิ่งภายนอก ส่วน [TestBed](../teach/unit-test-regression.md#testbed) เตรียมสภาพแวดล้อมทดสอบ

## ดูหลายคำทำงานร่วมกัน {#rule}

[เปิดภาพตั้งแต่กดปุ่มจนได้ชื่อหนังสือกลับมา](../teach/http-client-and-http-testing.md#loan-request) หรือ [กลับสารบัญบทเรียน](../teach/index.md)

<details>
<summary>หลักฐานและขอบเขตที่ตรวจ</summary>

เทียบคำศัพท์กับบทแนวคิดและ [คู่มือ HttpClient](https://angular.dev/guide/http/making-requests) ทดลองใน Angular 22.1.6 ด้วยตัวรับคำขอจำลอง พบว่าก่อนสมัครรับผลยังไม่มีคำขอ เมื่อสมัครสองครั้งกับ Observable เดิมได้สองคำขอแยกกัน ผลนี้ใช้กับตัวอย่างที่ไม่มีตัวช่วยแบ่งปันผลระหว่างผู้สมัคร

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| คำศัพท์และลำดับคำขอใน Angular 22 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
