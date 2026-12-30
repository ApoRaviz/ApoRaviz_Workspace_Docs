---
title: กำลังโหลด ไม่มีรายการ หรือโหลดไม่สำเร็จ
description: ดูว่า Angular แยกผลที่ผู้ใช้เห็นด้วย Signal, Data Binding และ Component Test อย่างไร แม้คำตอบได้ 200 เหมือนกัน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Data Binding และ Component Test

</div>

# กำลังโหลด ไม่มีรายการ หรือโหลดไม่สำเร็จ {#data-binding-ui-state-และ-component-test}

> **สรุปใน 1 นาที**<br>
> สมชายเห็นหน้าว่างได้ทั้งตอนที่ระบบยังค้นอยู่ ตอนคืนหนังสือครบแล้ว และตอนที่ระบบขัดข้อง หน้าจอจึงต้องบอกทั้ง **กำลังทำอะไร** และ **รู้ผลแล้วหรือยัง** การแสดงว่าไม่มีรายการเร็วไปอาจทำให้สมชายคิดว่าไม่ต้องคืนหนังสือ

## จากคำตอบของ API ไปถึงสิ่งที่สมชายเห็น {#loan-screen}

สมชายเข้าสู่ระบบแล้วกด “รายการยืมของฉัน” หน้านี้ใช้ [บริการขอข้อมูลรายการยืม](http-client-and-http-testing.md#loan-request) ของห้องสมุดเดียวกัน แต่ละแถวด้านล่างเป็นคนละเหตุการณ์สมมติ

| เหตุการณ์ | สิ่งที่ควรเห็น | กดปุ่มได้ไหม |
|---|---|---|
| เพิ่งเปิดหน้า ยังไม่ได้ขอข้อมูล | กดเพื่อดูรายการยืม | ได้ |
| ส่งคำขอไปแล้ว กำลังรอ | กำลังโหลด | รอให้จบก่อน |
| ระบบพบหนังสือหนึ่งเล่ม | สวนในขวดแก้ว | ได้ |
| ระบบส่งรายการว่าง `{"items":[]}` | ไม่มีรายการยืม | ได้ |
| ตอบ 200 แต่ส่ง `books` แทน `items` | โหลดไม่สำเร็จ กรุณาลองอีกครั้ง | ได้ |
| เซิร์ฟเวอร์ตอบ 500 | โหลดไม่สำเร็จ กรุณาลองอีกครั้ง | ได้ |

### รูปแบบข้อมูลผิด แต่ทำไม API ตอบ 200 {#invalid-response}

รหัส 200 บอกว่า API ส่งคำตอบสำเร็จ แต่หน้าเว็บอาจอ่านรายการไม่ได้หากชื่อช่องไม่ตรงกัน สองแถวสุดท้ายจึงแสดงข้อความเหมือนกัน ทั้งสองกรณียังสรุปไม่ได้ว่าสมชายคืนครบหรือยัง นิดซึ่งดูแลระบบแยกสาเหตุได้จากรหัสและโครงสร้างข้อมูล ถ้าเห็น 200 ให้ตรวจ [ข้อตกลง API](../../backend/concepts/api-contract.md#loan-contract) ก่อน ถ้าเห็น 500 ให้ตามงานที่ฝั่งเซิร์ฟเวอร์ทำไม่สำเร็จ

## ทำไม Service อย่างเดียวไม่พอ

Service หรือตัวช่วยเรียก API รู้วิธีขอข้อมูล แต่ไม่ควรเป็นผู้ควบคุมข้อความ ปุ่ม และสถานะบนหน้าจอโดยตรง

```text
HTTP Service
→ ส่ง Observable ให้ Component
→ Component เก็บ state และ response
→ Template อ่าน state
→ ผู้ใช้เห็นผล
```

แต่ละส่วนมีงานของตัวเอง

- Service รับผิดชอบ API
- Component รับผิดชอบ flow ของหน้าจอ
- Template รับผิดชอบการแสดงผลและรับ event
- Test ตรวจพฤติกรรมแต่ละชั้นได้ชัดเจน

## แผนที่ผู้ทำงาน

| ผู้ทำงาน | หน้าที่ |
|---|---|
| HTTP Service | สร้าง request และคืน Observable |
| Component | เริ่ม request และเปลี่ยน UI state |
| Signal | เก็บค่าที่ Angular ติดตามได้ |
| Template | อ่าน Signal แล้วสร้าง DOM |
| Browser | ส่ง network request จริงและแสดง DOM |
| HttpTestingController | จับ request และส่ง response จำลองใน Unit Test |
| ComponentFixture | ควบคุม Component และรอบ render ใน Test |

## แยก UI State ออกจาก Response

**UI State** คือสถานะหน้าจอ ส่วน **Response** คือคำตอบที่ได้รับ ตัวอย่างนี้เก็บทั้งคู่ใน [Signal](../concepts/signal.md) หรือค่าที่ Angular ติดตามการเปลี่ยนแปลงได้

- `idle` ยังไม่ส่งคำขอ มีค่าเริ่มต้นของคำตอบเป็น `null` หมายถึงยังไม่มีข้อมูลที่ใช้แสดง
- `loading` รอคำตอบ ระหว่างนี้ล้างข้อมูลเก่าก่อน เพื่อไม่ให้สับสนกับผลรอบใหม่
- `success` รับรายการที่ผ่านการตรวจแล้ว แม้ในรายการจะมีศูนย์เล่ม
- `error` รับผลที่ใช้แสดงไม่ได้ ทีมอาจเพิ่มข้อความเฉพาะกรณี เช่น ให้เข้าสู่ระบบใหม่เมื่อหมดเวลา

## เริ่ม request และรับผลสองทาง

การกดปุ่มเรียก `reload()` ใน **Component** หรือส่วนควบคุมหน้าจอ เมื่อได้ผลปกติจะเข้า `next` เพื่อเก็บรายการ ถ้าการส่งหรือการตรวจข้อมูลมีปัญหาจะเข้า `error` แทน

<details>
<summary>เปิดดู my-loans.ts ทั้งส่วนควบคุมและหน้าจอ</summary>

ใช้คู่กับ [loan-api.ts](http-client-and-http-testing.md#service-จริง) และลงทะเบียน `provideHttpClient()` ที่แอป ตัวอย่างสั้นจึงวางส่วนแสดงผลไว้ด้วยกัน งานที่หน้าจอมีรายละเอียดมากขึ้นแยกไฟล์ HTML ได้

```ts
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LoanApi, type LoanList } from './loan-api';

type ViewState = 'idle' | 'loading' | 'success' | 'error';

@Component({
  selector: 'app-my-loans',
  template: `
    <button type="button" (click)="reload()"
            [disabled]="viewState() === 'loading'">รายการยืมของฉัน</button>
    <div aria-live="polite">
      @switch (viewState()) {
        @case ('idle') { <p>กดเพื่อดูรายการยืม</p> }
        @case ('loading') { <p>กำลังโหลด</p> }
        @case ('success') {
          <ul>
            @for (item of response()?.items; track $index) {
              <li>{{ item.title }}</li>
            } @empty {
              <li>ไม่มีรายการยืม</li>
            }
          </ul>
        }
        @case ('error') { <p>โหลดไม่สำเร็จ กรุณาลองอีกครั้ง</p> }
      }
    </div>
  `
})
export class MyLoans {
  private readonly api = inject(LoanApi);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly viewState = signal<ViewState>('idle');
  protected readonly response = signal<LoanList | null>(null);

  protected reload(): void {
    if (this.viewState() === 'loading') return;
    this.viewState.set('loading');
    this.response.set(null);
    this.api.getMine().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (data) => {
        this.response.set(data);
        this.viewState.set('success');
      },
      error: () => this.viewState.set('error'),
    });
  }
}
```

`takeUntilDestroyed` หยุดรับผลเมื่อส่วนแสดงผลถูกทำลาย เช่น สมชายออกจากหน้านี้ระหว่างรอ ตัวอย่างแสดงผลจากชุดข้อมูลที่เปลี่ยนทั้งชุดและไม่มีปุ่มประจำแถวจึงใช้ตำแหน่ง `$index` ถ้ามีการเรียง แทรก หรือแก้ไขรายเล่ม ให้ใช้รหัสคงที่ของรายการยืมอ้างอิงแต่ละแถวแทนชื่อที่อาจซ้ำ

</details>

## Data Binding สามทิศทางที่ต้องแยกให้ออก

[Data Binding](../concepts/data-binding.md) คือการเชื่อมข้อมูลกับสิ่งที่แสดงหรือเหตุการณ์ที่ผู้ใช้ทำ บรรทัดต่อไปนี้มาจากตัวอย่างด้านบน

### Interpolation

```html
<li>{{ item.title }}</li>
```

วงเล็บปีกกาสองชั้นบอกให้นำชื่อหนังสือจากข้อมูลไปแสดงเป็นข้อความในแต่ละแถว

### Event binding

`(click)="reload()"` เมื่อผู้ใช้กดปุ่ม ให้เรียกฟังก์ชันของหน้าจอ

### Property binding

`[disabled]="viewState() === 'loading'"` ส่งค่าจริงหรือเท็จไปกำหนดว่าปุ่มใช้งานได้ไหม ระหว่างรอยังมีเงื่อนไขในฟังก์ชันกันการส่งซ้ำอีกชั้น

## เลือก HTML ด้วย `@switch`

`@switch` อ่านสถานะแล้วเลือกส่วนที่ตรงกับ `@case` ด้วยการเทียบแบบ `===` เมื่อเจอแล้วไม่ไหลไปทำกรณีถัดไป ในตัวอย่างนี้ `@for` แสดงหนังสือแต่ละเล่มและ `@empty` บอกว่าไม่มีรายการ ทั้งสองอยู่ในกรณี **สำเร็จเท่านั้น**

ถ้าต้องการให้ตัวตรวจของ Angular ช่วยเตือนเมื่อเพิ่มสถานะใหม่แต่แสดงผลไม่ครบ ให้เก็บค่าไว้ด้วย `@let state = viewState();` แล้วใช้ `@switch (state)` กับ `@default never;` ตาม [คู่มือการเลือกเส้นทาง](https://angular.dev/guide/templates/control-flow)

## Render กับ DOM ไม่ใช่ state ตัวเดียวกัน

**DOM** คือโครงสร้างของปุ่มและข้อความที่เบราว์เซอร์จัดไว้ให้โปรแกรมอ่านได้ การนำค่ามาสร้างหรือปรับโครงสร้างนี้เรียกว่า **Render** ในการทดสอบเราสั่งให้ Angular ปรับหน้าจอด้วย `fixture.detectChanges()` ก่อนอ่านสิ่งที่เกิดขึ้น

```text
กดปุ่ม → ค่าเปลี่ยน → ตรวจการเปลี่ยนแปลง → อ่านปุ่มกับข้อความ
ตอบกลับ → ค่าเปลี่ยนอีกรอบ → ตรวจอีกครั้ง → อ่านรายการ
```

## Component Test ของ success และ error

การทดสอบนี้ใช้หน้าจอและบริการขอข้อมูลของตัวอย่าง จับคำขอไว้ในตัวทดสอบแล้วตอบกลับเอง ถ้าตรวจเฉพาะตัวแปร อาจพลาดกรณีที่ข้อมูลถูกแต่หน้าแสดงผิด

<details>
<summary>ดูวิธีตรวจปุ่ม ข้อความ และการลองใหม่ใน Vitest</summary>

```ts
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { it, expect } from 'vitest';
import { MyLoans } from './my-loans';

it('shows an error and allows another request', () => {
  TestBed.configureTestingModule({
    imports: [MyLoans],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(MyLoans);
  const http = TestBed.inject(HttpTestingController);
  fixture.detectChanges();
  const root: HTMLElement = fixture.nativeElement;
  const button = root.querySelector('button')!;

  button.click();
  fixture.detectChanges();
  expect(button.disabled).toBe(true);
  expect(root.textContent).toContain('กำลังโหลด');

  http.expectOne('/me/loans').flush({}, { status: 500, statusText: 'Error' });
  fixture.detectChanges();
  expect(root.textContent).toContain('โหลดไม่สำเร็จ');
  expect(root.textContent).not.toContain('ไม่มีรายการยืม');
  expect(button.disabled).toBe(false);

  button.click();
  http.expectOne('/me/loans').flush({ items: [{ title: 'สวนในขวดแก้ว' }] });
  fixture.detectChanges();
  expect(root.textContent).toContain('สวนในขวดแก้ว');
  expect(root.textContent).not.toContain('โหลดไม่สำเร็จ');
  http.verify();
});
```

`flush` ส่งคำตอบจำลอง รหัส 500 ทำให้ไปทางผิดพลาดแม้จะมีข้อมูลในคำตอบ ปุ่มอยู่ตำแหน่งเดิมตลอดการทดสอบ ถ้าปุ่มอยู่ในส่วนที่ถูกสร้างใหม่ต้องค้นหาปุ่มอีกครั้ง

</details>

## Testing Backend เทียบกับ Browser Runtime

| หลักฐาน | พิสูจน์ได้ | ยังไม่พิสูจน์ |
|---|---|---|
| Component Unit Test | click, state, request shape, success/error DOM | server เปิดจริง, network, CORS |
| Angular Build | ส่วนที่ตั้งค่าให้สร้างคอมไพล์ได้ | endpoint ใช้งานได้จริง |
| Browser runtime success | เห็นผลบนเว็บในสภาพที่เปิดทดสอบ | production deployment |
| Browser runtime เมื่อ backend ปิด | network error เข้า error UI จริง | HTTP error body จาก server |

Testing Backend ไม่ใช้ port และไม่ติดต่อ backend จริง:

```text
provideHttpClientTesting()
→ request ถูกจับใน test process
→ expectOne() ตรวจ request
→ flush() ส่ง response จำลอง
```

## กด “เมื่อวาน” ทำไมปุ่ม “ย้อนหลัง 24 ชั่วโมง” สว่างด้วย {#date-filter-state}

ถ้าหน้าจอตัดสินจากจำนวนชั่วโมงอย่างเดียว ทั้งสองปุ่มอาจดูเหมือนถูกเลือกพร้อมกัน ให้เก็บ **ตัวเลือกที่กด** แยกจาก **เวลาเริ่มและสิ้นสุด** แล้วใช้สถานะชุดเดียวกันกำหนดปุ่มที่เลือก ข้อความบอกช่วง และเวลาที่ส่งไปขอข้อมูล

สมมติว่าสมชายเปิดประวัติการยืมวันที่ 12 มีนาคม 2026 เวลา 10:00 น. ตามเวลาไทย (UTC+7) มีใบยืมสองใบในชุดทดสอบ ใช้กติกา [นับตั้งแต่ต้นช่วงจนถึงก่อนปลายช่วง](../../backend/concepts/health-check.md#health-time-buckets)

| กดปุ่ม | ช่วงที่ส่งไปขอข้อมูล | ใบที่ควรเห็น |
| --- | --- | --- |
| เมื่อวาน | 11 มี.ค. 00:00 ถึงก่อน 12 มี.ค. 00:00 | 11 มี.ค. 09:30 |
| ย้อนหลัง 24 ชั่วโมง | 11 มี.ค. 10:00 ถึงก่อน 12 มี.ค. 10:00 | 12 มี.ค. 00:00 |

ทั้งสองช่วงยาว 24 ชั่วโมงและได้ **หนึ่งใบเท่ากัน** ถ้าทดสอบแค่จำนวนแถวจะไม่เห็นว่าหยิบผิดใบ คำว่า “เมื่อวาน” ใช้ขอบวันตามปฏิทินในเขตเวลาของรายงาน ส่วน “ย้อนหลัง 24 ชั่วโมง” นับถอยจากเวลาที่เปิดดู

**วิธีลองในเบราว์เซอร์** ตรึงนาฬิกาจำลองไว้ตามตัวอย่าง กด “เมื่อวาน” แล้วกด “ย้อนหลัง 24 ชั่วโมง” ในหน้าที่เก็บตัวเลือกแต่ละครั้งไว้ในประวัติ กด **Back** เพื่อย้อนกลับ ตรวจว่ามีปุ่ม “เมื่อวาน” ที่แสดงว่าเลือกอยู่เพียงปุ่มเดียว ขอบเวลาในคำขอตรงกับแถวแรก และเห็นใบเวลา 09:30 อีกครั้ง ถ้าใช้ข้อมูลที่เก็บไว้โดยไม่ส่งคำขอใหม่ ให้ตรวจว่าคืนผลของช่วงเดิม

*ตรวจปุ่ม คำขอจำลอง และการย้อนกลับใน Edge 159 แบบออฟไลน์เมื่อ 30 ธันวาคม 2026 ใช้หน้าจำลองแยกจากคอมโพเนนต์ด้านบน*

## UI/UX ขั้นพื้นฐานที่ใช้กับสถานะ

### Visual hierarchy

ใช้ขนาด น้ำหนัก สี และ spacing บอกลำดับความสำคัญ:

```text
label ขนาดเล็ก
→ heading ใหญ่
→ description สีรอง
→ primary action
→ status feedback
```

### Card เป็นรูปแบบ UI ไม่ใช่ HTML tag

`<section>` อาจทำหน้าที่เป็น Card เมื่อมีพื้นหลัง ขอบ มุมโค้ง เงา และ padding:

```text
background + border + radius + shadow + padding = card surface
```

Semantic HTML ยังบอกหน้าที่ของเนื้อหา ส่วน Tailwind utility classes กำหนดหน้าตา

### Interactive states

Tailwind ใช้ variant prefix เพื่อกำหนด style ตามสถานะ:

```html
<button
  class="bg-cyan-400 hover:bg-cyan-300 focus-visible:outline-2 disabled:cursor-not-allowed"
>
  Reload
</button>
```

```text
hover:          = เมื่อ pointer ชี้
focus-visible:  = เมื่อ keyboard focus ควรถูกแสดง
disabled:       = เมื่อ element ถูกปิดการใช้งาน
```

### Accessibility ของ feedback

- ใช้ `aria-live="polite"` เพื่อให้ assistive technology รับรู้ข้อความสถานะที่เปลี่ยน
- อย่าใช้สีเป็นหลักฐานเพียงอย่างเดียว ต้องมีข้อความ เช่น “กำลังโหลด” หรือ “โหลดไม่สำเร็จ”
- ปุ่มควรมี focus indicator สำหรับผู้ใช้ keyboard
- สีข้อความกับพื้นหลังต้องมี contrast เพียงพอ

## สิ่งที่มักเข้าใจผิด

### Test ผ่านจึงแปลว่า browser ใช้งานได้จริง

ไม่จริง ถ้า Test ใช้ `provideHttpClientTesting()` request ไม่ออก network ต้องมี browser runtime check แยก

### Signal เปลี่ยนแล้ว DOM ใน Test ต้องเปลี่ยนทันที

ไม่ควรตั้งสมมติฐานแบบนั้น ให้ควบคุมจังหวะด้วย `fixture.detectChanges()` ก่อนอ่าน DOM

### มี response body จึงต้องเข้า `next`

ไม่จริง HTTP error status เช่น 500 ทำให้ `HttpClient` เข้า error flow ได้แม้มี body

### Card ต้องใช้ component หรือ tag ชื่อ Card

ไม่จำเป็น Card เป็น visual pattern จะสร้างด้วย semantic element ที่เหมาะสมแล้วตกแต่งให้เป็น card surface ก็ได้

## วิธีตรวจโดยไม่แตะข้อมูลจริง {#ลองทําเอง}

ใช้ตัวตอบจำลองข้างต้น เมื่อลองครั้งแรกให้ตอบ 500 ยืนยันว่าปุ่มกลับมากดได้ ครั้งถัดไปส่งหนังสือหนึ่งเล่มแล้วดูว่าข้อความเก่าหายไป จากนั้นทดสอบรายการว่างกับข้อมูลผิดรูปแบบแยกกันตามตารางแรก

## คำถามจากหน้างาน {#เช็กตัวเอง}

**กดแล้วปุ่มค้างทั้งที่เห็นคำตอบใน Network** ตรวจว่าตอนผิดพลาดเปลี่ยนสถานะออกจาก `loading` หรือยัง โดยเฉพาะกรณีที่อ่านคำตอบไม่ได้

**ถ้ากดซ้ำเร็วมากจะเห็นข้อมูลเก่าทับใหม่ไหม** ตัวอย่างนี้รับทีละคำขอ ถ้าออกแบบให้ค้นหาไปพร้อมการพิมพ์ ควรกำหนดเพิ่มว่าจะยกเลิกคำขอก่อนหน้าหรือรับเฉพาะผลล่าสุด

## จำสั้น ๆ

```text
Service            = ขอข้อมูล
Component          = คุม UI state
Signal             = เก็บค่าที่ Angular track
Template binding   = เชื่อม state กับ DOM และ event
detectChanges()    = render state ล่าสุดใน Component Test
Testing Backend    = ไม่ออก network
Browser runtime    = พิสูจน์เส้นทางจริง
```

## อ่านต่อ

- [Data Binding](../concepts/data-binding.md)
- [Change Detection](../concepts/change-detection.md)
- [Reactive State และ Signals](reactive-signals.md)
- [HttpClient และ HTTP Unit Test](http-client-and-http-testing.md)
- [Tailwind CSS v4 ใน Angular](tailwind-css-v4.md)

## แหล่งอ้างอิง

- [Angular — Binding dynamic text, properties and attributes](https://angular.dev/guide/templates/binding)
- [Angular — Control flow](https://angular.dev/guide/templates/control-flow)
- [Angular — Basics of testing components](https://angular.dev/guide/testing/components-basics)
- [Angular — Testing HTTP requests](https://angular.dev/guide/http/testing)
- [Tailwind CSS — Hover, focus, and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [Angular — takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed)

ตรวจโค้ดหน้านี้กับ LoanApi ด้วย Angular 22.1.6 ใน TestBed และหน้าจอจำลอง jsdom เมื่อ 30 ธันวาคม 2026 ครอบคลุมมีรายการ รายการว่าง รูปแบบผิด รหัส 500 ลองใหม่ และออกระหว่างรอ ใช้คำตอบจำลองโดยไม่เปิดเซิร์ฟเวอร์ห้องสมุด

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Angular 22.1.6 | 2026-12-30 | 6 | 2027-06-30 |
| ตัวอย่างปุ่มเลือกช่วงเวลาและ Back | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
