---
title: เริ่มอ่าน Fastify จากการขอสถานะ
description: ตามคำขอ GET และ POST ในตัวอย่าง Fastify 5 ดูผล 200 เทียบ 400 และแยกการรับข้อมูลจากการบันทึก
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Backend](index.md) <span> / </span> Fastify

</div>

# ลองส่งคำขอแรกให้ Fastify {#fastify-in-aporaviz-workspace}

> **สรุปใน 1 นาที**<br>
> โปรแกรมหน้าร้านส่งยอดซื้อแล้วเห็น “รับข้อมูลแล้ว” ข้อความนี้ยืนยันได้แค่ไหน ขึ้นอยู่กับว่าโปรแกรมทำอะไรไว้ก่อนตอบ **Fastify** เป็นเครื่องมือบน Node.js ที่ช่วยจับคู่คำขอกับฟังก์ชันที่รับงาน ทีมเป็นคนกำหนดว่าจะตรวจ คำนวณ หรือบันทึกอะไร

## ตามใบเสร็จหนึ่งใบ {#ภาพจําง่าย-ๆ}

นิดกดส่งยอด 80 บาทจากหน้าร้านจำลอง โปรแกรมตัวอย่างตรวจรูปแบบเท่านั้น ผู้ใช้จึงเห็นว่าตัวเลขผ่านเกณฑ์ แต่คะแนนในบัญชียังเท่าเดิม

```text
ส่งยอดซื้อ → POST /transactions → ตรวจข้อมูล
                                ├─ ผ่าน → เรียกฟังก์ชันรับงาน → 200
                                └─ ขาดยอดซื้อ → 400
```

## ศัพท์ที่เห็นในโค้ด {#technical-term}

| คำ | ความหมายในเรื่องนี้ |
|---|---|
| Route | คู่ของวิธีเรียกกับเส้นทาง เช่น `POST /transactions` |
| Schema | กติกาของข้อมูล เช่น ต้องมียอดเป็นจำนวนเต็มบวก |
| Handler | ฟังก์ชันที่รับงานหลังตรวจข้อมูลผ่าน |
| Plugin | ส่วนที่ลงทะเบียนเพื่อเพิ่มความสามารถให้ Fastify |
| Adapter | ตัวเชื่อมให้กรอบงานอีกตัวใช้ Fastify รับส่งคำขอ |

## ตัวอย่าง Fastify เล็ก ๆ

ตารางนี้เป็นผลที่คาดเมื่อใช้ Fastify 5 ตามตัวอย่างด้านล่าง โปรแกรมจำลองคำขอภายในตัวเองผ่าน `inject` จึงไม่เปิดพอร์ต ไม่ติดต่อร้านหรือฐานข้อมูล และไม่ต้องใช้ข้อมูลลูกค้า

| ส่งอะไร | คาดว่าจะเห็น | พิสูจน์อะไร |
|---|---|---|
| ขอ `GET /health` | 200 | เรียกฟังก์ชันตรวจสถานะได้ |
| ส่ง `{"amount":80}` | 200 พร้อม `received: true` | ผ่านการตรวจแล้วถึงฟังก์ชัน |
| ส่ง `{}` | 400 | ขาดยอดซื้อ ระบบปฏิเสธก่อนเข้าฟังก์ชัน |

<details>
<summary>เปิดดูโค้ด JavaScript และวิธีอ่านผล</summary>

สำหรับพื้นที่ทดลองที่มี Node.js และ Fastify 5 อยู่แล้ว ตัวอย่างเป็นไฟล์ `.mjs` อ่านจากบนลงล่างได้โดยไม่ต้องติดตั้งเพิ่มเพื่ออ่านบทนี้

```js
import Fastify from 'fastify'

const app = Fastify()
app.get('/health', async () => ({ ok: true }))

const body = {
  type: 'object',
  required: ['amount'],
  properties: { amount: { type: 'integer', minimum: 1 } }
}
app.post('/transactions', { schema: { body } }, async () => ({
  received: true, saved: false
}))

try {
  const health = await app.inject({ method: 'GET', url: '/health' })
  console.log(health.statusCode)
  for (const payload of [{ amount: 80 }, {}]) {
    const response = await app.inject({
      method: 'POST', url: '/transactions', payload
    })
    console.log(response.statusCode, response.json().received)
  }
} finally {
  await app.close()
}
```

ผลคาดคือ `200` ตามด้วย `200 true` และ `400 undefined` ค่าสุดท้ายหมายถึงคำตอบข้อผิดพลาดไม่มีช่อง `received` หากได้ผลต่าง ให้อ่านรุ่นที่ใช้ กติกาใน `schema` และดูว่ามีการกำหนดวิธีตอบข้อผิดพลาดเองหรือไม่

</details>

## เมื่อไหร่ควรใช้ Fastify

พิจารณาเมื่องานมีขอบเขตชัด เช่น ตัวรับข้อความหรือ API ทดลอง ถ้ามีหลายทีมและกติกาหลายหมวด ให้ดูว่าต้องแบ่งงาน ทดสอบร่วมกัน และส่งต่อโค้ดแบบไหน การตัดสินใจเรื่องความเร็วต้องวัดกับภาระงานที่ใกล้ของจริง

## Fastify กับ NestJS ไม่ได้ตัดกันเสมอ

ทีมอาจเขียนเส้นทางกับ Fastify โดยตรง หรือใช้ NestJS แบ่งงานเป็น Controller, Service และ Module แล้วให้ Fastify รับ HTTP ผ่าน Adapter กรณีหลังต้องตรวจว่าเครื่องมือเสริมที่ใช้งานรองรับตัวรับ HTTP ที่เลือก

## ถ้าร้านเริ่มสะสมแต้มจริง {#ใช้กับ-mooping-reward-อย่างไร}

แยกการคำนวณแต้มออกจากฟังก์ชันรับคำขอ แล้วทดสอบกติกานั้นได้โดยไม่ต้องเปิดเว็บ เพิ่มการตรวจสิทธิ์พนักงาน การกันใบเสร็จซ้ำ และ [ยืนยันการซื้อกับแต้มให้ครบชุด](../postgresql/concepts/database-transaction.md) ก่อนให้หน้าจอแสดงว่าสะสมสำเร็จ ส่วนการแจ้งผ่าน [LINE](line-oa-webhook.md) มีสถานะส่งแยกต่างหาก

## กติกาใน Workspace

ดู [แนวทางเลือก Backend ของโครงการใหม่](../NEW_PROJECT_GUIDE.md#default-backend-stack) และเก็บเหตุผลที่เลือกไว้ในเอกสารโครงการ

## คำถามจากหน้างาน {#self-check}

<span id="จุดที่มักงง"></span>

**ตรวจสถานะแล้วผ่าน แปลว่าบันทึกขายได้หรือยัง** ตัวอย่างนี้แค่ส่งคำตอบคงที่ ลองเทียบกับ [การตรวจที่เรียกฐานข้อมูลจริงในเส้นทางจำลอง](concepts/health-check.md#health-lab)

**ส่งจำนวนเต็มบวกได้แล้ว ร้านเชื่อยอดนี้ได้เลยหรือยัง** ยังต้องเทียบกับรายการสินค้าที่ระบบยืนยัน ตรวจสิทธิ์ผู้ส่งและเลขใบเสร็จ รูปแบบถูกต้องไม่ได้รับประกันว่ายอดขายถูกต้อง

## อ่านต่อจากตัวอย่าง

<span id="สรุปจําสั้น-ๆ"></span>

[พื้นฐาน API](concepts/web-service-and-web-api.md) · [การแบ่งงานของ NestJS](../nestjs/index.md) · [ความต่างระหว่างข้อมูลผ่านการตรวจกับบันทึกสำเร็จ](concepts/api-contract.md)

เทียบตัวอย่างกับ [Fastify Testing](https://fastify.dev/docs/v5.5.x/Guides/Testing/) และ [Validation](https://fastify.dev/docs/v5.5.x/Reference/Validation-and-Serialization/) รวมถึง [NestJS HTTP adapters](https://docs.nestjs.com/http/performance) เมื่อ 30 ธันวาคม 2026 ผลในตารางเป็นผลคาด

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
