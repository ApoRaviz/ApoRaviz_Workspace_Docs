---
title: กดดูรายการยืมแล้ว HttpClient ส่งคำขอเมื่อไร
description: อ่าน GET /me/loans จากหน้าเว็บผ่าน Service ไปที่ API แยกคำขอที่ยังไม่ส่งออกจากคำตอบที่ข้อมูลผิดรูปแบบ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> HttpClient

</div>

# กดดูรายการยืมแล้ว HttpClient ส่งคำขอเมื่อไร {#httpclient}

> **สรุปใน 1 นาที**<br>
> สมชายเข้าระบบห้องสมุดแล้วกด “รายการยืมของฉัน” หน้าเว็บอยากรู้ชื่อหนังสือ จึงใช้ **HttpClient** เครื่องมือส่งคำขอของ Angular เมธอด `get()` เตรียมวิธีขอข้อมูลไว้ เมื่อมีผู้สมัครรับผลจึงเริ่มทำงาน

## ตามชื่อหนังสือหนึ่งเล่ม {#request-to-screen}

1. หน้ารายการหรือ **Component** เรียก **Service** ซึ่งเป็นส่วนที่รู้ว่าจะขอข้อมูลจากไหน
2. Service เตรียม `GET /me/loans` เพื่อขอรายการของบัญชีที่กำลังเข้าใช้ แล้วส่ง [Observable](observable.md) กลับให้หน้ารายการ
3. เมื่อหน้ารายการสมัครรับผลด้วย `subscribe()` คำขอจึงเริ่มทำงาน ในตัวอย่างนี้ [API ตรวจสิทธิ์ก่อนอ่านรายการ](../../backend/concepts/sequence-diagram.md#loan-sequence)
4. ข้อมูลสมมติที่ได้คือ `{"items":[{"title":"สวนในขวดแก้ว"}]}` หน้าเว็บอ่านชื่อจาก `title` ของแต่ละรายการมาแสดง

[เปิดตัวอย่างโค้ดและผลทดสอบของหน้ารายการยืม](../teach/http-client-and-http-testing.md#loan-request)

## จากหน้าจอไปถึง API {#ภาพจํา}

```text
Component
-> ขอข้อมูลผ่าน Service
-> Service ใช้ HttpClient เตรียม request
-> มีคน subscribe จึงเริ่มส่ง request
-> API ส่ง response กลับ
-> Observable ส่งข้อมูลให้คนที่รออยู่
```

ควรแยกการเรียก API ไว้ใน Service เพื่อไม่ให้ Component ต้องรู้ทั้ง URL, HTTP method และรายละเอียดการเชื่อมต่อพร้อมกัน

## เปิดใช้ HttpClient

สำหรับแอปที่ใช้ส่วนประกอบแบบ standalone ให้ลงทะเบียนเครื่องมือ HTTP ที่การตั้งค่ารวมของแอป

```ts
import type { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()],
};
```

`provider` บอกระบบจัดหาเครื่องมือของ Angular ว่ามีอะไรพร้อมให้ส่วนอื่นขอใช้

ตัวอย่างที่เล็กลงนี้แยกมาขอสถานะโปรแกรมผ่าน `/api/status` โดยให้ Service [ขอเครื่องมือผ่าน `inject()`](inject.md)

```ts
import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';

type StatusResponse = { status: string };

@Service()
export class StatusApi {
  private readonly http = inject(HttpClient);

  getStatus(): Observable<StatusResponse> {
    return this.http.get<StatusResponse>('/api/status');
  }
}
```

## `<StatusResponse>` ทำอะไร

```ts
this.http.get<StatusResponse>('/api/status');
```

`<StatusResponse>` คือ Generic ที่บอก TypeScript ว่า code คาดว่า response body จะมีรูปแบบใด ช่วยตรวจ type ตอนเขียนและ compile code แต่ไม่ได้ตรวจ JSON จริงตอน runtime

```text
Generic             = ป้ายบอกว่าข้อมูลควรมีรูปแบบใด
runtime validation  = เปิดข้อมูลจริงมาตรวจว่าตรงกับป้ายหรือไม่
```

ถ้า API ส่งรูปแบบผิด `HttpClient` จะไม่แปลงหรือปฏิเสธข้อมูลให้อัตโนมัติเพียงเพราะใส่ Generic

## จุดที่มักงง

- เรียก `get()` แล้วได้ `Observable` กลับมา ไม่ได้ response body ทันที
- HTTP request ของ `HttpClient` เริ่มทำงานเมื่อมีคน `subscribe()`
- subscribe ซ้ำหลายครั้งทำให้เกิด request แยกกันหลายครั้ง
- `provideHttpClient()` ลงทะเบียนเครื่องมือ HTTP แต่ไม่ได้เปิด backend server
- Unit Test สามารถเปลี่ยนปลายทางจาก network จริงเป็น testing backend ได้

## คำถามจากหน้างาน

**หน้าจอว่าง แปลว่าไม่มีหนังสือค้างคืนหรือเปล่า** ยังสรุปไม่ได้ ในชุดทดสอบให้ดูว่าคำขอออกไปหรือยัง แล้วเทียบคำตอบกับ [ข้อตกลงของ API](../../backend/concepts/api-contract.md#loan-contract) เมื่อคำขอสำเร็จและได้ `{"items":[]}` ตามข้อตกลงจึงแสดงว่าไม่มีรายการ

**API ส่งชื่อช่องผิดแล้วทำไมโค้ดยังสร้างเว็บผ่าน** ชนิดข้อมูลที่ระบุไว้ช่วยตรวจโค้ดล่วงหน้า เมื่อรับข้อมูลจากภายนอกให้ตรวจรูปแบบจริงก่อนอ่านชื่อหนังสือ

## อ่านต่อ

- [Observable](observable.md)
- [`inject()`](inject.md)
- [TypeScript Generic](typescript-generics.md)
- [HttpClient และ HTTP Unit Test](../teach/http-client-and-http-testing.md)

## จำสั้น ๆ

```text
HttpClient  = เครื่องมือสร้าง HTTP request
subscribe   = เริ่ม request และรอผล
Generic     = ช่วย TypeScript แต่ไม่ตรวจ JSON ตอน runtime
Service     = ขอบเขตที่เก็บ URL และ logic การเรียก API
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [การส่งคำขอ](https://angular.dev/guide/http/making-requests) · [การลงทะเบียน](https://angular.dev/guide/http/setup) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
