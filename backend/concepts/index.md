---
title: เข้าใจ Backend จากการเปิดเว็บหนึ่งครั้ง
pageClass: workdocs-lesson
outline: 2
description: เลือกแนวคิดจากงานที่กำลังทำ และอ่านศัพท์จากคำขอของสมาชิกหนึ่งครั้ง
---

# เข้าใจ Backend จากการเปิดเว็บหนึ่งครั้ง {#backend-concepts}

> **สรุปใน 1 นาที**<br>
> สมชายกดดูรายการยืม เว็บส่งคำขอไปยัง Backend หรือส่วนที่ทำงานบนเซิร์ฟเวอร์ ระบบตรวจบัญชีและสิทธิ์ เลือกข้อมูลที่สมชายดูได้ แล้วส่งคำตอบกลับมา เริ่มอ่านจากขั้นที่สงสัยได้เลย

ถ้าต้องการทบทวนแบบสั้นก่อน ให้เปิด [ทบทวน Backend จากอาการ](../memory-aids.md)

## ตามการใช้งานเว็บห้องสมุด

- [กด Login หนึ่งครั้ง](authentication.md#login-flow) → [เข้าใช้บัญชีเดียวกันบนสองเครื่อง](session-cookie.md#session-lab) → [เมื่อเกิดข้อผิดพลาดก่อนหรือหลังบันทึกรหัสใหม่](../../postgresql/concepts/database-transaction.md#transaction-lab)
- [เว็บติดต่อ API อย่างไร](web-service-and-web-api.md) → [หยุดฐานข้อมูลแล้วดูผลตรวจ](health-check.md#health-lab) → [ตามคำขอเข้า ASP.NET Core](../../aspnet-core/health-checks.md#health-flow)
- [สมชายกดดูรายการยืม](sequence-diagram.md#loan-sequence) → [ข้อมูลที่เว็บต้องได้รับ](api-contract.md) → [ตรวจสิทธิ์ว่าอ่านของใครได้](privilege-escalation.md)
- [คนสองคนจองพร้อมกัน](race-condition.md#race-lab) → [แยกจากกรณีคำขอเดิมถูกส่งซ้ำ](../line-oa-webhook.md#webhook-redelivery-และ-idempotency)

## แนวคิดตามหัวข้อ {#current-concepts}

### HTTP และข้อตกลง API

- [Web Service, Web API และ REST](web-service-and-web-api.md)
- [API Contract](api-contract.md)
- [Health Check](health-check.md)

### Browser, การเชื่อมต่อ และสิทธิ์

- [CORS](cors.md)
- [HTTPS, TLS และ Certificate](https-tls-certificate.md)
- [Authentication](authentication.md)
- [Password Hashing](password-hashing.md)
- [คุกกี้ที่ใช้ระบุ Session](session-cookie.md)
- [Rate Limiting](rate-limiting.md)
- [Privilege Escalation](privilege-escalation.md)

### การออกแบบและความถูกต้องของระบบ

- [Sequence Diagram](sequence-diagram.md)
- [Race Condition](race-condition.md)
- [Monorepo และ Managed Monorepo](monorepo.md)

## เปิดคำขอหนึ่งครั้งแล้วอ่านศัพท์บนหน้าจอ {#terms-to-add-later}

สมชายคืนหนังสือครบแล้ว เขาเปิดรายการยืมของตัวเอง เบราว์เซอร์ขอ `GET /me/loans` แล้วได้รับ `200` กับข้อมูล `{"items":[]}` ตามข้อตกลงของห้องสมุดนี้ เขาอ่านข้อมูลได้สำเร็จและไม่มีหนังสือที่ต้องคืน

| คำที่เห็น | ในตัวอย่างนี้ |
|---|---|
| HTTP method | `GET` ระบุว่าต้องการอ่านข้อมูล |
| Endpoint | `GET /me/loans` คือจุดที่เปิดให้ขอรายการของบัญชีที่เข้าใช้อยู่ |
| Request body | ส่วนข้อมูลที่ส่งไปกับคำขอ ตัวอย่าง GET นี้ไม่มี ส่วนคำขอจองอาจส่งรหัสเล่มมาด้วย |
| Authorization | ระบบตรวจว่าบัญชีนี้อ่านรายการใดได้ ดู [การยืนยันตัวตนและสิทธิ์](authentication.md) |
| Status code | `200` บอกว่าคำขอสำเร็จ จำนวนรายการต้องดูในคำตอบ |
| Response body | `{"items":[]}` เป็นเนื้อหาที่ตอบกลับ ค่า `[]` หมายถึงรายการว่าง |

**ถ้าได้ `200` กับ `{"books":[]}` ล่ะ** ชื่อช่องต่างจาก `items` ที่ตกลงกันไว้ หน้าเว็บจึงควรแจ้งว่าโหลดข้อมูลไม่ได้ จะสรุปว่าสมชายคืนครบจากผลนี้ไม่ได้ ดู [ข้อตกลงของ API](api-contract.md) และ [ผลที่ควรแสดงบนจอ](../../angular/teach/data-binding-ui-state-and-component-testing.md#loan-screen)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

เทียบความหมายของคำขอและผลสำเร็จกับ [HTTP GET](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1) และ [สถานะ 200](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.1) แยกจากชื่อช่องที่ห้องสมุดสมมติกำหนดเอง ตรวจการแยกตัวตนกับสิทธิ์จาก [Microsoft Learn สำหรับ ASP.NET Core 10](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/?view=aspnetcore-10.0) ตัวอย่างแสดงคำตอบสมมติ ไม่ได้เรียกฐานข้อมูล

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| ตัวอย่างข้อตกลงและการตรวจสิทธิ์ | 2026-12-30 | 6 | 2027-06-30 |
| ความหมายของคำขอและผลตอบ HTTP | 2026-12-30 | 12 | 2027-12-30 |

<!-- /workdocs-review -->

</details>
