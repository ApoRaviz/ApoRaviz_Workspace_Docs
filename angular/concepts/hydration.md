---
title: ทำไมเห็นปุ่มแล้วบางครั้งยังกดไม่ได้
description: แยกการเห็นหน้า HTML ออกจากจังหวะที่ Angular ผูกเหตุการณ์ด้วย Hydration และ Event Replay
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [แนวคิด](index.md) <span> / </span> Hydration

</div>

# ทำไมเห็นปุ่มแล้วบางครั้งยังกดไม่ได้ {#hydration}

> **สรุปใน 1 นาที**<br>
> สมชายเปิดเว็บห้องสมุดบนมือถือ เขาเห็นปุ่ม “ดูรายการยืม” ก่อนที่โค้ดทั้งหมดจะพร้อม ถ้าเว็บส่งหน้าที่จัดไว้ล่วงหน้ามาจากเซิร์ฟเวอร์ Angular จะนำโครงหน้าเดิมมาใช้ต่อและเชื่อมปุ่มกับโปรแกรมในเบราว์เซอร์ ขั้นตอนนี้เรียกว่า **Hydration**

## ภาพจำง่าย ๆ

```text
เซิร์ฟเวอร์สร้าง HTML → เห็นชื่อหน้าและปุ่ม
Angular รับช่วงต่อ    → ผูกปุ่มกับคำสั่งเปิดรายการ
```

วิธีที่เซิร์ฟเวอร์สร้างโครงหน้าให้ก่อนเรียกว่า **SSR** ช่วยให้ผู้ใช้อาจเห็นเนื้อหาเร็วขึ้น แม้ส่วนที่ต้องใช้ JavaScript จะยังเริ่มทำงานอยู่

## Technical Term

```text
SSR = server-side rendering
hydration = browser เชื่อม Angular เข้ากับ HTML ที่ server ส่งมา
event replay = เก็บ event ที่ user กดเร็วมากไว้เล่นซ้ำหลัง hydration พร้อม
provideClientHydration = provider สำหรับเปิด hydration ใน Angular
withEventReplay = option ช่วย replay event
```

## ตัวอย่าง

การตั้งค่าส่วนกลางนี้แสดงวิธีระบุให้เก็บเหตุการณ์ไว้เล่นซ้ำอย่างชัดเจน ถ้าโครงการเปิด **Incremental Hydration** หรือการรับช่วงทีละส่วนอยู่แล้ว Angular จะเปิด Event Replay ให้ด้วย ตรวจการตั้งค่าเดิมก่อนเพิ่ม ควรมีการตั้งค่า Hydration ในชุดที่เซิร์ฟเวอร์ใช้เริ่มงานด้วย

```ts
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig = {
  providers: [
    provideClientHydration(withEventReplay()),
  ],
};
```

## Flow

```text
server render HTML
-> browser โหลด HTML
-> Angular โหลด JavaScript
-> hydration ผูก component/state/event กับ HTML เดิม
-> หน้า interactive
```

## จุดที่มักงง

- hydration ไม่ใช่ routing
- hydration ไม่ใช่การ fetch data อย่างเดียว
- ถ้า code แตะ browser API โดยไม่ guard อาจพังตอน SSR ก่อนถึง hydration
- Event Replay เก็บเหตุการณ์ที่รองรับ เช่น `click` หลังกลไกเก็บเหตุการณ์เริ่มทำงาน แล้วส่งต่อเมื่อส่วนหน้านั้นพร้อม ไม่ได้รับประกันว่าทุกคลิกถูกบันทึกหรือทุกคำขอสำเร็จ

## คำถามจากหน้างาน

**กดเร็วแล้วคำขอไม่ออก ควรกดรัว ๆ ไหม** รอให้หน้าพร้อมก่อน ทีมสามารถจำลองเครือข่ายช้าในเว็บทดสอบแล้วเทียบหนึ่งคลิกก่อนและหลังหน้าพร้อม ตรวจทั้งข้อความบนจอและจำนวนคำขอ อย่าใช้ปุ่มที่บันทึกข้อมูลจริงเพื่อทดลอง

**กดได้ตามปกติ แต่ไม่มีหนังสือขึ้น ใช่ปัญหานี้ไหม** ยังสรุปไม่ได้ ถ้าคำขอออกแล้วให้ตรวจ [ผลจาก API](../../backend/concepts/api-contract.md#loan-contract) ก่อน ถ้ามีข้อความว่าโครงหน้าไม่ตรงให้ตรวจว่ามีส่วนใดเปลี่ยน HTML ก่อน Angular รับช่วงหรือไม่

## อ่านต่อ

- [App Config, SSR และ Hydration](../teach/app-config-ssr-hydration.md)

## สรุปจำสั้น ๆ

```text
SSR ส่งหน้าที่สร้างไว้ให้ดูก่อน
hydration ทำให้หน้านั้นใช้งานได้จริงใน browser
```

เทียบกับ [รุ่นตั้งต้น](../../baseline.md) และคู่มือ [Hydration และการรับเหตุการณ์](https://angular.dev/guide/hydration) เมื่อ 30 ธันวาคม 2026 ตัวอย่างสมมติ

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
