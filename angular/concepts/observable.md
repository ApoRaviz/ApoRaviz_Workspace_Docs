---
title: กดครั้งเดียว ทำไมเว็บขอข้อมูลสองครั้ง
description: เข้าใจ Observable, subscribe และ callback ของ HttpClient จากคำขอรายการยืมที่ซ้ำกัน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Observable

</div>

# กดครั้งเดียว ทำไมเว็บขอข้อมูลสองครั้ง {#observable}

> **สรุปใน 1 นาที**<br>
> สมชายเปิดรายการยืมครั้งเดียว แต่ทีมเห็นคำขอ `GET /me/loans` สองครั้ง ลองดูว่าทั้งส่วนแสดงจำนวนและส่วนแสดงชื่อหนังสือต่างสมัครรับผลจาก **Observable** ของ HttpClient ตัวเดียวกันหรือเปล่า

**Observable** คือช่องทางที่ให้ผู้รับสมัครรอค่า อาจส่งหลายค่าหรือจบโดยไม่มีค่าก็ได้ สำหรับ [HttpClient](http-client.md) ที่ขอข้อมูลตรง ๆ ในตัวอย่างนี้ การสมัครแต่ละครั้งจะเริ่มคำขอแยกกัน

## ภาพจำ

นึกถึงใบงานสำหรับคำขอ HTTP นี้

```text
สร้างใบงาน
-> ฝาก function สำหรับรับผลด้วย subscribe()
-> เริ่มทำงาน
-> เมื่อมีผล Observable เรียก function ที่ฝากไว้
```

ฟังก์ชันที่ฝากให้เรียกเมื่อผลมาถึงเรียกว่า `callback`

## ตัวอย่างสั้น

ตัวอย่างย่อภายใน Service สมมติว่ามี `http` ซึ่งเป็น HttpClient แล้ว เครื่องหมาย `$` ท้ายชื่อเป็นวิธีตั้งชื่อให้รู้ว่าตัวแปรนี้เก็บ Observable

```ts
type Loans = { items: { title: string }[] };
const loans$ = http.get<Loans>('/me/loans');

loans$.subscribe({
  next: response => console.log(response.items.length),
  error: () => console.log('โหลดรายการไม่ได้'),
});
```

ถ้าผลสมมติมี “สวนในขวดแก้ว” หนึ่งรายการ ตัวอย่างจะพิมพ์ `1` เมื่อสำเร็จ ส่วนข้อผิดพลาดจะไม่ถูกนับเป็นศูนย์ ตัวอย่างนี้ถือว่าข้อมูลที่ได้ตรงตามรูปแบบ

```text
http.get(...)       = สร้าง Observable ที่อธิบาย request
subscribe(...)      = เริ่ม request และฝาก callback ไว้
response            = ค่าที่ Observable ส่งให้ callback
```

## Cold Observable ของ HttpClient

Observable ที่ได้จาก `HttpClient` เป็น `cold Observable` แปลแบบง่ายว่าแต่ละ `subscribe()` เริ่มงานของตัวเอง

```ts
// สมมติใช้ loans$ ที่ประกาศไว้ แต่แทนที่ส่วนสมัครเดิมด้วยสองบรรทัดนี้
loans$.subscribe(r => console.log(r.items.length));
loans$.subscribe(r => console.log(r.items.map(book => book.title)));
```

ตัวอย่างนี้จงใจแสดงจุดที่ทำให้ขอซ้ำ ถ้าเตรียมแค่ `loans$` โดยยังไม่มีผู้รับ จะยังไม่ส่งคำขอ คำอธิบายนี้ใช้กับ HttpClient ตรง ๆ ก่อนเพิ่มการแชร์ผลหรือการเก็บคำตอบไว้ใช้ซ้ำ

## ตอนทดสอบ HTTP

ในการทดสอบ HTTP ตัวรับคำขอจำลองจะดักคำขอไว้ แล้วชุดทดสอบใช้ `flush()` ส่งคำตอบกลับ

```text
subscribe()
-> request ถูกดักไว้
-> flush(fakeResponse)
-> Observable ได้ response
-> Observable เรียก callback
```

ในการทดสอบ `HttpTestingController` ที่รับคำตอบโดยตรงและไม่ได้เพิ่มการหน่วงเวลา การ `flush()` จะส่งค่าผ่าน callback ให้เสร็จก่อนลงบรรทัดถัดไปใน test จึงสามารถเก็บค่าใน callback แล้วตรวจหลัง `flush()` ได้

## จุดที่มักงง

- Observable ส่งค่าได้หลายครั้ง ส่วน Promise จบด้วยผลสำเร็จหรือข้อผิดพลาดเพียงครั้งเดียว
- `subscribe()` ลงทะเบียนฟังก์ชันรับค่า บางแหล่งส่งค่าได้ทันที ส่วนการขอข้อมูลผ่านเครือข่ายต้องรอ
- network จริงตอบภายหลัง จึงห้ามสมมติว่า response พร้อมทันทีหลัง `subscribe()`
- `<ResponseType>` บอก type ที่คาด แต่ไม่ตรวจข้อมูล runtime

## คำถามจากหน้างาน

**ควรลบส่วนแสดงจำนวนไหม** ทั้งสองส่วนยังแสดงได้ ให้รับผลหนึ่งครั้งแล้วส่งข้อมูลชุดเดียวให้ทั้งสองส่วน หากยังเห็นซ้ำ ให้ตรวจจุดเรียกซ้ำและการลองใหม่เมื่อผิดพลาดด้วย

**ปิดหน้าระหว่างรอแล้วงานถูกยกเลิกหมดไหม** การยกเลิกการสมัครรับผลของ HttpClient ช่วยหยุดคำขอระหว่างทางได้ ฝั่งเซิร์ฟเวอร์อาจเริ่มทำงานแล้ว จึงใช้วิธีนี้ยืนยันการย้อนงานเขียนไม่ได้

## อ่านต่อ

- [HttpClient](http-client.md)
- [TypeScript Generic](typescript-generics.md)
- [HttpClient และ HTTP Unit Test](../teach/http-client-and-http-testing.md#loan-request)

## จำสั้น ๆ

```text
Observable = งานที่ส่งค่าให้ผู้สมัครรอรับ
subscribe  = เริ่มงานและฝาก callback
callback   = function ที่ถูกเรียกเมื่อมีค่า
cold       = subscribe แต่ละครั้งเริ่มงานใหม่
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [HttpClient และการสมัครรับผล](https://angular.dev/guide/http/making-requests) · [ทดสอบ HTTP](https://angular.dev/guide/http/testing) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
