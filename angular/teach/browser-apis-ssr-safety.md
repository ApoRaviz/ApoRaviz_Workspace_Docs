---
title: เปิดในเครื่องได้ แต่ตอน Build ขึ้น window is not defined
description: ดูว่าโค้ด Angular ส่วนไหนทำงานก่อนมีเบราว์เซอร์ ใช้ afterNextRender และยกเลิก IntersectionObserver เมื่อออกจากหน้า
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> Browser APIs และ SSR

</div>

# เปิดในเครื่องได้ แต่ตอน Build ขึ้น window is not defined {#browser-apis-และ-ssr-safety}

> **สรุปใน 1 นาที**<br>
> นิดเพิ่มแถบเมนูที่เน้นหมวดหนังสือตามตำแหน่งที่เลื่อน ทดสอบในเบราว์เซอร์แล้วใช้ได้ แต่ตอนสร้างหน้า HTML ล่วงหน้า โปรแกรมพยายามอ่านหน้าต่างที่ยังไม่มี วิธีแก้คือแยกงานที่ต้องใช้หน้าจอไปรันบนเบราว์เซอร์ และหยุดสังเกตเมื่อออกจากหน้า

## ดูว่าพังตอนไหนก่อนแก้ {#browser-only}

| จุดที่เกิดอาการ | สิ่งที่ควรตรวจ |
|---|---|
| สร้างหน้าไว้ล่วงหน้าแล้วหยุด | เปิดตำแหน่งในข้อความผิดพลาด ดูว่ามีการอ่าน `window` ก่อนถึงเบราว์เซอร์หรือไม่ |
| เปิดเว็บได้ แต่การทดสอบขึ้น `IntersectionObserver is not defined` | เครื่องมือทดสอบอาจจำลองความสามารถของเบราว์เซอร์เพียงบางส่วน |
| ออกจากหน้าแล้วแถบเมนูยังเปลี่ยน | ตรวจว่าหยุดติดตามส่วนเก่าแล้วหรือยัง |

## Browser API คืออะไร

Browser API คือความสามารถที่ browser ให้ JavaScript ใช้:

- `window`
- `document`
- `localStorage`
- `IntersectionObserver`
- `requestAnimationFrame`
- scroll APIs

ตอน [สร้าง HTML บนเซิร์ฟเวอร์หรือสร้างล่วงหน้า](app-config-ssr-hydration.md#first-click) สภาพแวดล้อมอาจไม่มี API เหล่านี้ หรือทำงานต่างจากหน้าจอจริง

## ทำไมต้องแยกงานของเบราว์เซอร์ {#ทําไมต้อง-guard}

สมมติว่านิดเรียก `window.scrollTo({ top: 0 })` ตั้งแต่เริ่มสร้างหน้า ตอนนั้นโค้ดอาจทำงานบนเซิร์ฟเวอร์ซึ่งไม่มีหน้าต่างให้เลื่อน ถ้าเป็นงานหลังแสดงหน้า ให้ลงทะเบียน `afterNextRender` ในตัวสร้างคอมโพเนนต์ Angular จะเรียกงานนี้บนเบราว์เซอร์หลังรอบแสดงผลถัดไป และข้ามตอนสร้างหน้าบนเซิร์ฟเวอร์

หากจำเป็นต้องตรวจแพลตฟอร์มในฟังก์ชันอื่น ดู [การใช้ isPlatformBrowser](../concepts/ssr-browser-guard.md) การตรวจนี้เรียกว่า Guard ช่วยกันไม่ให้เริ่มงานผิดที่ แต่ยังต้องตรวจว่า API นั้นมีอยู่จริง

## IntersectionObserver เฝ้าดูอะไร {#intersectionobserver}

สมชายเลื่อนลงไปถึงหมวด “สวนและธรรมชาติ” โปรแกรมใช้ `IntersectionObserver` ตรวจว่าพื้นที่ของหัวข้อทับกับส่วนที่เลื่อนมองเห็นหรือยัง เพื่อนำไปเลือกเมนูที่ต้องเน้น แนวคิดเดียวกันใช้กับการโหลดรูปเมื่อใกล้ถึงหรือโหลดรายการหน้าถัดไป

<details>
<summary>เปิดดูจุดเริ่มและจุดหยุดของตัวสังเกตใน Angular</summary>

ตัวอย่างย่อใช้หัวข้อเดียว มีหัวข้ออยู่ตั้งแต่แสดงหน้าครั้งแรก อ่านผลจากค่าสถานะที่ Angular ติดตามได้ ดู [Signal](../concepts/signal.md)

```ts
import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core'

@Component({
  selector: 'app-section',
  template: '<h2 #section>สวนและธรรมชาติ</h2>',
})
export class Section {
  private section = viewChild.required<ElementRef<HTMLElement>>('section')
  private destroyRef = inject(DestroyRef)
  readonly visible = signal(false)

  constructor() {
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          this.visible.set(entry.isIntersecting && entry.intersectionRatio >= 0.4)
        }
      }, { threshold: 0.4 })

      observer.observe(this.section().nativeElement)
      this.destroyRef.onDestroy(() => observer.disconnect())
    })
  }
}
```

ตัวอย่างเก็บสถานะเท่านั้น หากไม่มีตัวสังเกต หัวข้อยังอ่านได้ตามปกติ เมื่อมีหลายหัวข้อ ให้กำหนดเพิ่มว่าอยากเน้นเมนูใดหากเข้าเกณฑ์พร้อมกัน

</details>

## threshold และ rootMargin {#threshold-และ-rootmargin}

- `threshold: 0.4` ให้รายงานเมื่อสัดส่วนพื้นที่ของหัวข้อที่ทับกับกรอบตรวจข้ามระดับ 40% ทั้งตอนเข้าและออก มีการรายงานสถานะเริ่มต้นด้วย ถ้าต้องการหลายระดับใช้ `[0.15, 0.4, 0.65]`
- `rootMargin: '-64px 0px 0px 0px'` เลื่อนขอบตรวจด้านบนลง 64 พิกเซล เช่น เมื่อมีแถบเมนูบังอยู่ด้านบน ค่านี้เปลี่ยนกรอบตรวจ โดยตำแหน่งจริงของหัวข้อยังเหมือนเดิม

ถ้าหมวดสูงกว่าจอหลายเท่า อาจไม่มีวันเห็นถึง 40% ของทั้งหมวด จึงใช้หัวข้อสั้น ๆ เป็นจุดสังเกต

## หยุดติดตามเมื่อออกจากหน้า {#cleanup}

ใช้ `observer.unobserve(element)` เพื่อหยุดเฉพาะหัวข้อเดียว หรือ `observer.disconnect()` เมื่อเลิกใช้ทั้งชุด ใน Angular ผูกการหยุดกับ `DestroyRef.onDestroy` เพื่อให้จบงานเมื่อส่วนที่ใช้ถูกทำลาย

## สิ่งที่ทีมตรวจได้ {#checklist}

ตรวจความสามารถก่อนเริ่มงาน ยกเลิกตัวสังเกต ตัวจับเวลา และตัวฟังเหตุการณ์เมื่อจบงาน ใช้สถานะในเทมเพลตแทนการแก้โครงหน้าโดยตรง และทดสอบกรณีที่เบราว์เซอร์ไม่มีความสามารถเสริมนี้ด้วย

## ผลที่คาดเมื่อเปิดและปิดหน้า {#ลองทําเอง}

สร้าง HTML บนเซิร์ฟเวอร์ → ไม่มีการสร้างตัวสังเกต → เปิดในเบราว์เซอร์ที่รองรับ → เลื่อนผ่านหัวข้อแล้วสถานะเปลี่ยน → ออกจากหน้าและทำลายคอมโพเนนต์ → หยุดติดตาม

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ใส่ Guard แล้วทำไมยังเห็นการทำงานซ้ำ** Guard ตรวจตอนเริ่ม หากเปิดหน้าใหม่แล้วตัวเก่ายังทำงานอยู่ ให้ตรวจจุดยกเลิกและดูว่ามีการสร้างซ้ำระหว่างแสดงหน้าหรือไม่

## จำสั้น ๆ

[Guard](../concepts/ssr-browser-guard.md) คุมจุดเริ่ม ส่วน cleanup คุมจุดจบ

<details>
<summary>หลักฐานและรอบทบทวน</summary>

[Angular afterNextRender](https://angular.dev/api/core/afterNextRender) · [อายุของคอมโพเนนต์](https://angular.dev/guide/components/lifecycle) · [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตัวอย่างเป็นเหตุการณ์สมมติเพื่ออ่านตาม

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
