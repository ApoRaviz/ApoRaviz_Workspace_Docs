---
title: ตามหากฎของฐานข้อมูลจากอาการที่พบ
description: สารบัญ PostgreSQL จากการระบุเล่มที่ยืม ป้องกันข้อมูลผิด จนถึงการทำงานพร้อมกัน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[PostgreSQL](../index.md) <span> / </span> แนวคิด

</div>

# ตามหากฎของฐานข้อมูลจากอาการที่พบ {#postgresql-concepts}

> **สรุปใน 1 นาที**<br>
> ถ้าตัวเลขบนจอผิด ให้แยกก่อนว่าเลือกผิดแถว บันทึกค่าที่ไม่ควรเกิด หรือเกิดปัญหาเมื่อหลายคนทำงานพร้อมกัน จะได้ตรวจให้ตรงจุด

## เลือกจากงานที่กำลังดู {#current-concepts}

### ตัวตนและความสัมพันธ์

- หนังสือสองเล่มชื่อเดียวกัน → [Primary Key ระบุเล่มจริง](primary-key.md)
- ใบยืมอ้างถึงเล่มที่ไม่มีในทะเบียน → [Foreign Key และกฎเมื่อลบ](foreign-key.md)

### กติกาความถูกต้องของข้อมูล

- หนังสือเล่มเดิมยืมได้หลายครั้งแต่ห้ามยืมซ้อน → [Unique Constraint และดัชนีเฉพาะเงื่อนไข](unique-constraint.md)
- กรอกเวลาคืนก่อนเวลายืม → [Check Constraint และค่าว่าง](check-constraint.md)

### การค้นหาและงานที่เกิดพร้อมกัน

- ค้นประวัติล่าสุดของสมาชิกแล้วรอนาน → [Index และแผนการค้นหา](database-index.md) · [ลองค้นแฟ้มเดียวกันสองวิธี](database-index.md#index-lab)
- ทำงานหลายขั้นแล้วเกิดปัญหาตรงกลาง → [Database Transaction](database-transaction.md#transaction-lab)
- โปรแกรมหลายชุดสรุปยอดวันเดียวกัน → [Advisory Lock](advisory-lock.md)

## ศัพท์เมื่อทีมเปลี่ยนโครงสร้าง {#terms-to-add-later}

| คำ | ความหมายที่มักพบ |
|---|---|
| Schema | บางคนหมายถึงแบบโครงสร้างข้อมูล ส่วนใน PostgreSQL คือพื้นที่ตั้งชื่อและจัดกลุ่มตารางหรือวัตถุอื่นในฐาน เช่น `public` |
| Migration | ขั้นตอนเปลี่ยนโครงสร้างที่เก็บประวัติไว้ เช่น เพิ่มคอลัมน์วันคืน |
| Relationship | ความสัมพันธ์ เช่น สมาชิกหนึ่งรายมีหลายใบยืม |
| `timestamptz` | บันทึกจุดเวลาเดียวกันและแสดงตามเขตเวลาที่ตั้งไว้ในการเชื่อมต่อ โดยไม่เก็บชื่อเขตเวลาเดิม |
| UUID | รหัสขนาด 128 บิตที่ใช้ระบุรายการได้ หากห้ามค่าซ้ำในตาราง ต้องมีกฎบังคับ เช่น `PRIMARY KEY` |

**อ่านต่อ** [ฐานข้อมูลจากหน้าเว็บ](../teach/orm-and-database-access.md#read-loans) · [ทบทวนเร็ว](../memory-aids.md) · PostgreSQL 18 [Schema](https://www.postgresql.org/docs/18/ddl-schemas.html) และ [เวลา](https://www.postgresql.org/docs/18/datatype-datetime.html)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

ตรวจทางเข้าบททั้ง 7 เรื่องจากอาการและเทียบคำอธิบายกับคู่มือ PostgreSQL 18 เรื่อง Schema และเวลาด้านบน รวมถึง [ชนิด UUID](https://www.postgresql.org/docs/18/datatype-uuid.html) กับ [กฎบังคับข้อมูล](https://www.postgresql.org/docs/18/ddl-constraints.html) ตรวจจากเอกสารโดยไม่ได้เปลี่ยนการตั้งค่าเขตเวลาของระบบจริง

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| ตัวตน ความสัมพันธ์ และการเลือกบทตามอาการ | 2026-12-30 | 12 | 2027-12-30 |
| ชนิดข้อมูลและขอบเขตชื่อใน PostgreSQL 18 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
