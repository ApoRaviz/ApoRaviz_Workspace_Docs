---
title: กดดูรายการยืมแล้ว Angular ขอข้อมูลจากไหน
description: จากปุ่มใน Angular ผ่าน HttpClient และ API ไปถึง PostgreSQL แล้วกลับมาเทียบกับ HTTP Unit Test ที่จำลองคำตอบ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> HttpClient และ HTTP Unit Test

</div>

# กดดูรายการยืมแล้ว Angular ขอข้อมูลจากไหน {#httpclient-และ-http-unit-test}

> **สรุปใน 1 นาที**<br>
> สมชายกดดูหนังสือที่ยืมไว้ หน้าเว็บขอรายการจาก **API** หรือช่องทางที่โปรแกรมใช้คุยกัน ฝั่งเซิร์ฟเวอร์ตรวจว่าเป็นใครแล้วอ่านข้อมูลของคนนั้นจากฐานข้อมูล ตอนทีมทดสอบหน้าเว็บ ทีมสามารถตอบแทน API ได้ จึงต้องดูด้วยว่าผลที่เห็นมาจากไหน

## จากปุ่ม “รายการยืมของฉัน” ถึงหนังสือหนึ่งเล่ม {#loan-request}

สมชายเข้าสู่ระบบห้องสมุดด้วยบัญชีของเขาที่บ้าน เขายังไม่ได้คืนหนังสือ “สวนในขวดแก้ว” เมย์ก็ยืมหนังสือไว้ด้วยบัญชีของเธอ เมื่อสมชายกดปุ่ม เขาควรเห็นเฉพาะเล่มของตัวเอง

![หน้าเว็บ Angular ส่ง GET /me/loans ให้ API ตรวจบัญชีและอ่านรายการที่ยังไม่คืนจาก PostgreSQL ก่อนส่งชื่อหนังสือกลับมา](loan-round-trip.svg)

1. **ที่หน้าจอ** ส่วนที่ควบคุมหน้านี้เรียกว่า [Component](component-structure-data-flow.md) ปุ่มเรียก `reload()` เพื่อขึ้น “กำลังโหลด” แล้วขอรายการจาก `LoanApi` ซึ่งเป็น [Service](services-dependency-injection.md) ที่รู้ว่าจะติดต่อที่ไหน
2. **ขาไป** `getMine()` เตรียมคำขอผ่าน [HttpClient](../concepts/http-client.md) เมื่อหน้าเริ่มรอรับผลด้วย [subscribe](../concepts/observable.md) จึงส่ง `GET /me/loans` โดย `GET` หมายถึงขออ่าน
3. **ที่ API** คำว่า `me` หมายถึงเจ้าของบัญชีที่ระบบตรวจแล้ว ในตัวอย่างนี้เบราว์เซอร์ส่ง [คุกกี้ของการเข้าสู่ระบบ](../../backend/concepts/session-cookie.md) ไปพร้อมคำขอในเว็บเดียวกัน เซิร์ฟเวอร์ [ตรวจบัญชีและสิทธิ์](../../backend/concepts/sequence-diagram.md#loan-sequence) แล้วเลือกสมาชิกจากผลตรวจ
4. **ที่ PostgreSQL** โปรแกรมฝั่งเซิร์ฟเวอร์ส่งรหัสสมาชิกที่ตรวจแล้วเป็นค่าของ `$1` ฐานค้นเฉพาะการยืมของสมชายที่ยังไม่มีวันคืนจริง แล้วใช้รหัสเล่มหาชื่อหนังสือ [ดูตารางและคำสั่ง SQL ตรงจุดนี้](../../postgresql/teach/orm-and-database-access.md#read-loans)
5. **ขากลับ** เซิร์ฟเวอร์จัดผลตาม [ข้อตกลงของ API](../../backend/concepts/api-contract.md#loan-contract) แล้วส่งรหัส 200 พร้อมข้อความในรูปแบบ JSON ด้านล่าง หน้าเว็บตรวจรูปแบบก่อน [แสดงชื่อหนังสือหรือข้อความผิดพลาด](data-binding-ui-state-and-component-testing.md#loan-screen)

```json
{"items":[{"title":"สวนในขวดแก้ว"}]}
```

`items` คือรายการหนังสือ วงเล็บเหลี่ยมครอบสมาชิกในรายการ และ `title` คือชื่อที่ใช้แสดง เบราว์เซอร์ไม่ต้องรู้รหัสผ่านฐานข้อมูลหรือชื่อของสมาชิกคนอื่น

## กดปุ่มแล้วตามคำขอจาก Angular ไปถึง API {#request-lab}

เลือกเหตุการณ์แล้วกด **รายการยืมของฉัน** ครั้งเดียว ปุ่มถัดไปใช้เดินดูสิ่งที่ระบบทำเอง ในเว็บจริงสมชายรอผลได้เลย การทดลองนี้ใช้ข้อมูลสมมติในหน้านี้ ไม่มีการส่งคำขอไปยัง API จริง

<RequestLab />

- **อ่านสำเร็จ** หน้าเว็บเปลี่ยนจาก “กำลังโหลด” เป็น “สวนในขวดแก้ว” ถ้าเปลี่ยนเหตุการณ์ให้สมชายคืนครบแล้ว ระบบตอบ 200 พร้อมรายการว่าง หน้าเว็บจึงบอกว่า “ไม่มีรายการยืม”
- **อ่านไม่สำเร็จ** เซิร์ฟเวอร์ตอบ 500 หรือส่ง 200 แต่ให้ช่อง `books` แทน `items` ทั้งสองกรณีขึ้น “โหลดไม่สำเร็จ” เพราะยังยืนยันรายการของสมชายไม่ได้
- **ลองอีกครั้ง** สมมติว่าทีมแก้ปัญหาแล้ว หน้าเว็บส่งคำขอใหม่ เมื่อได้รับข้อมูลถูกต้อง ชื่อหนังสือจึงปรากฏ [ดูวิธีทดสอบปุ่มและข้อความระหว่างรอ](data-binding-ui-state-and-component-testing.md#loan-screen)

## ทำไม API ปิดอยู่แต่ผลทดสอบผ่าน {#เรียนเรื่องนี้เพื่อแก้อาการงงอะไร}

เมื่อนิดทดสอบโปรแกรม เธอสลับผู้ตอบที่ปลายทางไว้ล่วงหน้า **HTTP Unit Test** ตรวจการขอและรับข้อมูลส่วนนี้ได้โดยไม่ต้องเปิดฐานข้อมูล การเห็นหนังสือในชุดทดสอบจึงยังยืนยันไม่ได้ว่าฐานมีรายการนั้นอยู่จริง

## ขอบเขตของจริงและของจำลอง

```text
ของจริงใน Unit Test
- Service และ method ของ Service
- HttpClient และ request ที่ code เตรียม
- URL และ HTTP method ใน Service
- Observable และ callback

ของจำลองใน Unit Test
- ปลายทางที่รับ request
- response ที่ส่งกลับ
```

Flow ปกติ:

```text
HttpClient
-> network จริง
-> API server จริง
```

Flow ตอน Unit Test:

```text
HttpClient
-> testing backend ใน process ของ test
-> test เป็นคนส่ง response ด้วย flush()
```

`process` คือโปรแกรมที่กำลังรัน test อยู่ testing backend ไม่เปิด port และไม่ใช่ server อีกตัวหนึ่ง

## ผู้ทำงานและหน้าที่

| ผู้ทำงาน | หน้าที่แบบคนธรรมดา | ชื่อ technical |
|---|---|---|
| API Service | เก็บ URL และวิธีเรียก API | Angular Service |
| `HttpClient` | เตรียม HTTP request | HTTP client |
| `Observable` | ช่องทางรับผลหรือข้อผิดพลาด | RxJS Observable |
| `subscribe()` | เริ่ม request และฝาก function รอรับผล | subscription |
| testing backend | ดัก request ไม่ให้ออก network | `HttpClientTestingBackend` |
| `HttpTestingController` | ให้ test ค้นหาและควบคุม request | testing controller |
| `expectOne()` | ยืนยันว่ามี request ตรงเงื่อนไขหนึ่งตัว | request expectation |
| `flush()` | ส่ง response จำลองกลับเข้า request | mock response |
| `expect()` | ตรวจว่าค่าจริงตรงกับค่าที่คาด | assertion |


## Service จริง

ในตัวอย่างนี้ `LoanApi` ทำงานชุดเดียวกันทั้งตอนเปิดเว็บและตอนทดสอบ ส่วนที่เปลี่ยนคือผู้ตอบคำขอ

<details>
<summary>เปิดดู loan-api.ts พร้อมวิธีตรวจข้อมูลที่ส่งกลับ</summary>

```ts
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, type Observable } from 'rxjs';

export interface LoanList {
  items: { title: string }[];
}

function readLoans(data: unknown): LoanList {
  if (!data || typeof data !== 'object' ||
      !('items' in data) || !Array.isArray(data.items)) {
    throw new Error('Invalid items');
  }

  const items = data.items.map((item: unknown) => {
    if (!item || typeof item !== 'object' ||
        !('title' in item) || typeof item.title !== 'string') {
      throw new Error('Invalid title');
    }
    return { title: item.title };
  });
  return { items };
}

@Service()
export class LoanApi {
  private readonly http = inject(HttpClient);

  getMine(): Observable<LoanList> {
    return this.http.get<unknown>('/me/loans').pipe(map(readLoans));
  }
}
```

- `@Service()` ให้ Angular 22 จัดการสร้างและแจกตัวช่วยนี้ ส่วน `inject(HttpClient)` ขอเครื่องมือส่งคำขอ
- `get<unknown>` บอกว่ายังไม่รู้ว่าข้อมูลจริงตรงตามที่ตกลงกันหรือไม่ จากนั้น `map(readLoans)` ส่งคำตอบผ่านตัวตรวจ
- `readLoans` ยอมรับรายการว่าง แต่ถ้าไม่มีช่อง `items` หรือชื่อหนังสือเป็นตัวเลขจะรายงานข้อผิดพลาด ตัวอย่างตรวจเฉพาะรูปแบบที่หน้านี้ใช้ ยังไม่ได้ตรวจว่าหนังสือเป็นของใคร งานตรวจสิทธิ์อยู่ที่เซิร์ฟเวอร์

</details>

## เปิดใช้ HttpClient ใน Application

```ts
import type { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient()],
};
```

`provideHttpClient()` ลงทะเบียน dependency ที่จำเป็นให้ Angular สามารถแจก `HttpClient` ผ่าน DI ได้

```text
TypeScript import      = ทำให้ไฟล์รู้จักชื่อ provideHttpClient
providers registration = ทำให้ Angular DI มี HttpClient ให้แจกตอน runtime
```

## Test Setup

```ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, afterEach, expect, it } from 'vitest';
import { LoanApi, type LoanList } from './loan-api';

let service: LoanApi;
let httpTestingController: HttpTestingController;

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  service = TestBed.inject(LoanApi);
  httpTestingController = TestBed.inject(HttpTestingController);
});
```

หน้าที่ตามลำดับ:

```text
TestBed                       = ห้อง Angular ขนาดเล็กสำหรับ test
provideHttpClient()           = เตรียม HttpClient ปกติ
provideHttpClientTesting()    = เปลี่ยนปลายทางเป็น testing backend
TestBed.inject(LoanApi)     = ขอ Service จริงจาก Angular DI
inject(HttpTestingController) = ขอเครื่องมือควบคุม testing backend
```

ต้องวาง `provideHttpClientTesting()` หลัง `provideHttpClient()` เพราะ provider ตัวหลังเปลี่ยนบางส่วนของ HttpClient configuration ให้ใช้ testing backend

## เมื่อ Service ใช้ Environment

ตัวอย่างหลักใช้เส้นทางสัมพัทธ์ ถ้า API ของอีกระบบอยู่คนละที่ อาจแยกที่อยู่ส่วนต้นออกจากเส้นทาง โดยสมมติว่าค่าส่วนต้นไม่มีเครื่องหมาย `/` ปิดท้าย

```ts
import { environment } from '../../environments/environment';

private readonly loansUrl = `${environment.apiBaseUrl}/me/loans`;
```

ในกรณีนั้นให้ตรวจที่อยู่เต็มตามค่าของชุดทดสอบที่ใช้

```ts
const expectedLoansUrl = `${environment.apiBaseUrl}/me/loans`;
const request = httpTestingController.expectOne(expectedLoansUrl);
```

ใน Angular 22 `@angular/build:unit-test` ใช้ `build:development` เป็นค่าเริ่มต้นเมื่อ target `test` ไม่ได้กำหนด `buildTarget` เอง ดังนั้น `fileReplacements` ของ development มีผลกับทั้ง Service และ spec ที่ import Environment

สิ่งที่ต้องระวังใน negative control:

```text
Environment ให้ port 3000
Service hardcode port 3000
-> พฤติกรรมยังเท่ากัน Test จึงผ่าน

Service hardcode port 4300
-> พฤติกรรมต่าง expectOne() จึง fail
```

Test ตรวจพฤติกรรมที่มองเห็น เช่น URL จริงของ request ไม่ได้ตรวจเจตนาหรือรูปแบบ source code ถ้า negative control ไม่เปลี่ยนพฤติกรรม มันก็ไม่ควรทำให้ test fail

## Test ครบหนึ่ง Flow

ใช้ร่วมกับ Test Setup ด้านบนและ `afterEach` ในหัวข้อ [ตรวจคำขอที่เหลือ](#verify-ตรวจอะไร)

```ts
it('reads the current member’s loans', () => {
  expect.assertions(2);
  let actualResponse: LoanList | undefined;

  service.getMine().subscribe(data => { actualResponse = data; });
  const request = httpTestingController.expectOne('/me/loans');
  expect(request.request.method).toBe('GET');
  request.flush({ items: [{ title: 'สวนในขวดแก้ว' }] });
  expect(actualResponse).toEqual({ items: [{ title: 'สวนในขวดแก้ว' }] });
});
```

## ตาม request และ response ทีละจุด

### 1. เรียก Service และ subscribe

```ts
service.getMine().subscribe((response) => {
  actualResponse = response;
});
```

```text
getMine()
-> HttpClient สร้าง Observable สำหรับ GET /me/loans
-> subscribe() เริ่ม request
-> testing backend ดัก request ไว้
-> callback ถูกฝากไว้รอ response
```

ก่อน `flush()`:

```text
request มีแล้ว
response ยังไม่มี
actualResponse ยังเป็น undefined
```

### 2. หา request

```ts
const request = httpTestingController.expectOne('/me/loans');
```

`expectOne()` ไม่ได้สร้าง request และไม่ได้สร้าง response แต่ค้นหา request ที่ Service ทำไว้แล้ว

```text
ไม่พบ                    = test fail
พบมากกว่าหนึ่งตัว        = test fail
พบตรงเงื่อนไขหนึ่งตัว    = คืน TestRequest ให้ตรวจต่อ
```

### 3. ตรวจหน้าซอง

```ts
expect(request.request.method).toBe('GET');
```

บรรทัดนี้เป็น `assertion` หรือคำสั่งตรวจผลว่า HTTP method ที่ Service สร้างเป็น `GET`

### 4. ส่ง response จำลอง

```ts
request.flush({ items: [{ title: 'สวนในขวดแก้ว' }] });
```

```text
test เรียก flush()
-> testing backend ส่ง response จำลอง
-> Observable ได้ response
-> Observable เรียก callback ใน subscribe()
-> actualResponse = { items: [{ title: 'สวนในขวดแก้ว' }] }
-> callback จบ
-> flush() จบ
```

`flush()` ไม่เรียก API server และข้อมูลที่ส่งไม่ได้มาจาก network

### 5. ตรวจข้อมูลที่ได้รับ

```ts
expect(actualResponse).toEqual({ items: [{ title: 'สวนในขวดแก้ว' }] });
```

คำสั่งตรวจผลอยู่ในส่วนหลักของ `it(...)` โดยตรง ถ้าค่าผิด Vitest จึงแสดง test ตัวนี้เป็น `FAIL` พร้อมบรรทัดที่ผิด

## ทำไมไม่วาง expect() ไว้ใน subscribe()

รูปแบบนี้ดูเหมือนใช้ได้เมื่อค่าถูก:

```ts
service.getMine().subscribe((response) => {
  expect(response).toEqual({ items: [{ title: 'สวนในขวดแก้ว' }] });
});
```

แต่ถ้าคำสั่งตรวจผลข้างใน callback ล้มเหลว RxJS อาจรายงานข้อผิดพลาดแยกจาก test case ทำให้ผลด้านบนยังดูเหมือน test ผ่าน แต่มี `Unhandled Error` ด้านล่าง

รูปแบบที่ใช้ในบทนี้จึงแยกหน้าที่:

```text
callback ใน subscribe() = รับและเก็บข้อมูล
expect() ใน it(...)     = ให้ Vitest ตรวจข้อมูลโดยตรง
```

อีกแนวทางหนึ่งคือแปลง Observable เป็น Promise ด้วย `firstValueFrom()` แล้ว `await` ผลลัพธ์ เหมาะเรียนต่อหลังเข้าใจ Observable flow นี้แล้ว

## `expect.assertions(2)` ทำอะไร

```ts
expect.assertions(2);
```

บอก Vitest ว่า test case นี้ควรเรียก `expect()` สองครั้ง:

```text
ครั้งที่ 1 = ตรวจ HTTP method
ครั้งที่ 2 = ตรวจ response body
```

ถ้ามีเส้นทางใดทำให้คำสั่งตรวจไม่ครบ Vitest จะรายงานว่า assertion count ไม่ตรง

## Generic ไม่ใช่ตัวตรวจข้อมูล runtime

ถ้าเขียน `http.get<LoanList>(...)` ตรง ๆ โปรแกรมตรวจชนิดของ TypeScript จะเชื่อคำบอกนั้น ตอนทำงานจริงเซิร์ฟเวอร์อาจส่ง `{"books":[]}` มาแทน การเขียนชนิดกำกับเพียงอย่างเดียวไม่ได้ตรวจคำตอบ

ในบทนี้ `readLoans` แยกสองกรณีให้เห็นผลต่างกันได้แม้รหัส HTTP เท่ากัน

| สิ่งที่ใช้ตอบด้วย `flush` | สิ่งที่ควรเห็น |
|---|---|
| `{ items: [] }` | รับข้อมูลสำเร็จและแสดงว่าไม่มีรายการ |
| `{ books: [] }` | แจ้งข้อผิดพลาด เพราะไม่พบช่องที่ตกลงกัน |
| `{ items: [{ title: 7 }] }` | แจ้งข้อผิดพลาด เพราะชื่อหนังสือควรเป็นข้อความ |

## `verify()` ตรวจอะไร

```ts
afterEach(() => {
  httpTestingController.verify();
});
```

`verify()` ตรวจว่า testing backend ไม่มี request เหลือโดยที่ test ยังไม่ได้จับคู่มาตรวจ

มันไม่ได้ตรวจแทนว่า:

- method เป็น `GET`
- response body ถูกต้อง
- callback ได้รับข้อมูลแล้ว

แต่ละเรื่องต้องมีคำสั่งตรวจของตัวเอง

## Test นี้พิสูจน์อะไร

- Service สร้าง request เมื่อมีคน subscribe
- URL และ HTTP method ตรงตามที่ test คาด
- response จำลองไหลผ่าน Observable ไปถึง callback
- Service รับข้อมูลในรูปแบบที่ test ส่งกลับได้

## Test นี้ไม่พิสูจน์อะไร

- API server เปิดและมี endpoint จริง
- network เชื่อมต่อได้
- browser อนุญาต [CORS](../../backend/concepts/cors.md)
- database ทำงาน
- frontend และ backend เชื่อมกันแบบ end-to-end

## Negative Control

**ทดสอบว่าชุดตรวจจับข้อผิดพลาดได้จริง** ในสำเนาทดสอบ ให้เปลี่ยนเฉพาะชื่อที่ส่งด้วย `flush` เป็น “ดาวบนดิน” แต่คงชื่อที่คาดไว้เดิม ต้องเห็นชื่อที่ได้ต่างจาก “สวนในขวดแก้ว” แล้วคืนชื่อเดิมและตรวจซ้ำ ถ้าผ่านทั้งสองครั้ง ให้เช็กว่าตรวจข้อมูลจริงหรือเพียงตรวจรหัส

การเปลี่ยนช่อง `items` เป็น `books` เพื่อจำลองข้อมูลผิดรูปแบบต้องดักทางผิดพลาดด้วย ดู [การทดสอบหน้าจอ](data-binding-ui-state-and-component-testing.md#loan-screen) ที่แสดงข้อความกรณีนี้

## ศัพท์ที่เจอในบทนี้

```text
HttpClient       = เครื่องมือเตรียม HTTP request
Observable       = งานที่ส่งค่าให้คนที่ subscribe
callback         = function ที่ฝากให้อีกฝ่ายเรียกภายหลัง
testing backend  = ปลายทางจำลองที่ดัก request ใน test
TestRequest      = request ที่ test หยิบมาตรวจและตอบกลับได้
flush            = ส่ง response จำลอง
assertion        = คำสั่งตรวจผล เช่น expect()
negative control = จงใจทำ behavior ให้ผิดเพื่อพิสูจน์ว่า test จับได้
```

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมเห็นคำขอแล้ว แต่ยังไม่มีชื่อหนังสือ** `expectOne` หาคำขอที่ออกไปแล้ว ณ จุดนั้นยังไม่มีใครตอบ ตัวแปรจึงยังว่างจนกว่า `flush` จะส่งคำตอบจำลอง

**ทำไมกดครั้งเดียวแต่เห็นคำขอซ้ำ** ในตัวอย่างนี้ การสมัครรับผลเดียวกันสองครั้งอาจเริ่มส่งสองคำขอ ตรวจจุดที่เรียก `subscribe` และจุดที่หน้าเว็บรับผลอีกทางก่อนเพิ่มการส่งซ้ำ

**ถ้าโปรแกรมทดสอบผ่าน แต่สมชายไม่เห็นรายการ ควรเริ่มตรงไหน** ใช้บัญชีสมมติที่ทราบรายการ ตรวจคำขอในแท็บ Network ของเครื่องมือผู้พัฒนา เปรียบเทียบที่อยู่ รหัส และรูปข้อมูลกับตัวอย่างข้างต้น หลีกเลี่ยงการคัดลอกข้อมูลบัญชีหรือคุกกี้ หากมีหนังสือในคำตอบแล้วให้ตามที่หน้าเว็บ ถ้าคำตอบว่างให้ตรวจบัญชีและเงื่อนไขที่ API ใช้ค้น

## อ่านต่อ

- [HttpClient](../concepts/http-client.md)
- [Observable](../concepts/observable.md)
- [`inject()`](../concepts/inject.md)
- [TypeScript Generic](../concepts/typescript-generics.md)
- [Unit Test และ Regression Safety](unit-test-regression.md)
- [Environment Files](../concepts/environment-files.md)

## จำสั้น ๆ

```text
Service + HttpClient = เตรียมรายละเอียด request ตาม code จริง
testing backend      = ดัก request ไม่ให้ออก network
expectOne()          = หา request
flush()              = ส่ง response จำลอง
subscribe callback   = รับ response
expect()             = ตรวจผลใน test โดยตรง
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ ลำดับคำขอและการรับผลกับคำตอบจำลองใน Angular TestBed รวมถึงตรวจค่าเริ่มต้นของ buildTarget จากชุดเครื่องมือที่ติดตั้ง เมื่อ 30 ธันวาคม 2026 โดยอิง Angular 22.1.6

[คำขอ HTTP](https://angular.dev/guide/http/making-requests) · [การทดสอบ HTTP](https://angular.dev/guide/http/testing) · [คำสั่งทดสอบ](https://angular.dev/cli/test) · [Service](https://angular.dev/api/core/Service)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Angular 22.1.6 | 2026-12-30 | 6 | 2027-06-30 |
| ตัวจำลองในเบราว์เซอร์ | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
