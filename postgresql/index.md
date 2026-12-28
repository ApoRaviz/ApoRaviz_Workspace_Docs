# PostgreSQL Learning Hub

PostgreSQL คือ relational database ที่เก็บข้อมูลเป็น table และความสัมพันธ์ เหมาะกับระบบจริงที่ต้องการความถูกต้อง เช่น WMS, sales, reward, report, customer และ transaction

ใน workspace นี้ PostgreSQL หรือ Supabase เป็น default database สำหรับ backend ระยะยาว

```text
Angular frontend
-> NestJS backend
-> PostgreSQL/Supabase database
```

## Recommended Order

ถ้าเคยเรียนแล้วให้เปิด [ทบทวนเร็ว](memory-aids.md) หรือ [สารบัญแนวคิด](concepts/) ได้โดยตรง

<!-- tutorial:start -->

1. [PostgreSQL ครั้งแรกผ่าน Docker](teach/postgresql-first-run-with-docker.md) — เตรียมฐานทดลองและตรวจว่าติดต่อได้
2. [Primary Key](concepts/primary-key.md) — ระบุว่าเป็นแถวไหน
3. [Foreign Key](concepts/foreign-key.md) — อ้างถึงแถวในตารางที่สัมพันธ์กัน
4. [ORM และการเข้าถึงฐานข้อมูล](teach/orm-and-database-access.md) — เชื่อมข้อมูลกับโค้ดของแอป

<!-- tutorial:end -->

## ภาพจำง่าย ๆ

PostgreSQL เหมือนสมุดบัญชีที่มีหลายตาราง:

```text
customers     = สมุดรายชื่อลูกค้า
transactions  = สมุดรายการซื้อ
rewards       = สมุดสิทธิ์ของแถม
reward_claims = สมุดประวัติการใช้สิทธิ์
```

แต่ละ table มีแถวข้อมูล และเชื่อมกันด้วย id

## Technical Term

```text
table = ตารางข้อมูล เช่น customers
row = แถวข้อมูลหนึ่งรายการ
column = ช่องข้อมูล เช่น name, phone
primary key = id หลักของ row
foreign key = id ที่อ้างไป table อื่น
index = ตัวช่วยค้นหาเร็วขึ้น
unique constraint = กติกาห้ามค่าซ้ำ
check constraint = กติกาว่าค่าต้องอยู่ในเงื่อนไขที่กำหนด
transaction = ชุดคำสั่ง database ที่ต้องสำเร็จหรือ fail พร้อมกัน
migration = ไฟล์เปลี่ยน schema แบบมีประวัติ
schema = โครงสร้าง table/column/relationship
```

## ตัวอย่างจาก MooPing Reward

ระบบสะสมสิทธิ์หมูปิ้งควรมีข้อมูลประมาณนี้:

```text
customers
- id
- name
- phone
- line_user_id
- stamp_count
- total_stamps_lifetime

transactions
- id
- customer_id
- stick_count
- reward_earned
- created_at

rewards
- id
- customer_id
- reward_type
- status
- created_at
- claimed_at
```

ความสัมพันธ์:

```text
customers.id
-> transactions.customer_id
-> rewards.customer_id
```

แปลว่า customer หนึ่งคนมี transaction ได้หลายรายการ และมี reward ได้หลายสิทธิ์

## ทำไมต้องมี transaction

สมมติลูกค้าซื้อ 20 ไม้ ระบบต้อง:

```text
1. บันทึก transaction
2. เพิ่มยอดสะสม
3. สร้าง reward 2 สิทธิ์
```

ถ้าขั้นตอนหนึ่ง fail กลางทาง ข้อมูลอาจเพี้ยน เช่น transaction ถูกบันทึกแล้วแต่ reward ไม่ถูกสร้าง

database transaction ช่วยให้:

```text
คำสั่งฐานข้อมูลสำเร็จครบ -> commit
คำสั่งฐานข้อมูลล้มเหลว -> rollback
หลัง commit -> ส่ง LINE message แยกจาก transaction
```

Transaction ครอบการเปลี่ยนแปลงในฐานข้อมูล ไม่ได้ครอบการส่งข้อความไปบริการภายนอก ถ้า LINE ส่งไม่สำเร็จหลัง commit ยอดซื้อและ reward ที่บันทึกแล้วจะยังอยู่ และ `ROLLBACK` ไม่สามารถเรียกข้อความที่ส่งไปแล้วกลับคืนได้ การแจ้งเตือนจึงต้องตรวจผลและจัดการการลองส่งใหม่แยกจากการบันทึกยอดซื้อ

ขอบเขตของ `BEGIN`, `COMMIT` และ `ROLLBACK` อ้างอิง [PostgreSQL — Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)

อ่านรายละเอียดเรื่อง `BEGIN`, `COMMIT`, `ROLLBACK` และการใช้ร่วมกับ conditional update ที่ [Database Transaction](concepts/database-transaction.md)

## Supabase คืออะไร

Supabase ใช้ PostgreSQL เป็นแกน แล้วเพิ่มเครื่องมือให้เริ่มเร็ว:

```text
PostgreSQL database
+ dashboard
+ auth
+ storage
+ generated API
+ edge functions บางกรณี
```

จำง่าย ๆ:

```text
PostgreSQL = database engine
Supabase   = service ที่ให้ PostgreSQL พร้อมเครื่องมือรอบตัว
```

## ใช้กับ ApoRaviz_Tools อย่างไร

ตอนนี้ `split-order-txt` เป็น Node.js CLI ที่อ่านไฟล์และเขียน output ในเครื่อง

ถ้าอนาคตทำเป็น web/backend อาจใช้ database เพื่อเก็บ:

- upload job metadata
- file name
- status เช่น pending, success, failed
- output download path
- error message
- created_at

แต่ไม่ควรรีบใส่ database ถ้า CLI local ยังพอ และ user ไม่ต้องมี history/report

## กติกาออกแบบ schema เบื้องต้น

- table name ใช้รูปพหูพจน์ เช่น `customers`, `transactions`
- ทุก table ควรมี `id`
- ข้อมูลเวลาใช้ `created_at`, `updated_at`
- ความสัมพันธ์ใช้ foreign key เช่น `customer_id`
- ค่าที่ห้ามซ้ำใช้ unique constraint เช่น email ที่ normalize แล้ว
- query ที่ใช้บ่อยค่อยออกแบบ index ตาม query นั้น
- ค่าที่ต้องอยู่ในกติกาชัดเจนใช้ check constraint เช่น role ที่มีได้เฉพาะบางค่า
- field ที่เป็นเงิน/จำนวนต้องระวัง type
- business rule สำคัญควร test ทั้ง backend และ database transaction
- secret และ service role key ต้องอยู่ฝั่ง backend เท่านั้น

## Concepts

- [Primary Key](concepts/primary-key.md)
- [Foreign Key](concepts/foreign-key.md)
- [Unique Constraint](concepts/unique-constraint.md)
- [Index](concepts/database-index.md)
- [Check Constraint](concepts/check-constraint.md)
- [Database Transaction](concepts/database-transaction.md)
- [Advisory Lock](concepts/advisory-lock.md)

## Learning Guides

- [ORM และการเข้าถึงฐานข้อมูล](teach/orm-and-database-access.md)
- [PostgreSQL ครั้งแรกผ่าน Docker](teach/postgresql-first-run-with-docker.md)
- [Docker พื้นฐานสำหรับ Local Development](../docker/)
- [Docker Commands](../docker/commands.md)
- [Docker Desktop UI](../docker/docker-desktop-ui.md)

## จุดที่มักงง

- PostgreSQL ไม่ใช่ backend API ต้องมี backend เช่น NestJS คุยกับ database
- Supabase ไม่ได้แปลว่าไม่ต้องเข้าใจ SQL เพราะแกนยังเป็น PostgreSQL
- foreign key คือการบอกว่า row นี้อ้างถึง row ในอีก table
- unique constraint กันค่าซ้ำ ส่วน primary key คือ identity หลักของ row
- index ช่วยค้นหา/เรียงข้อมูล แต่ไม่ฟรี ต้องสร้างตาม query ที่ใช้จริง
- check constraint กันค่าที่ผิดกติกา ไม่ได้ช่วยให้ query เร็วขึ้น
- transaction ใน database ไม่ใช่ transaction รายการขาย แต่ชื่อ concept ซ้ำกัน
- migration คือประวัติการเปลี่ยน schema ไม่ใช่ไฟล์ backup ข้อมูล

## Self-check

ลองตอบเอง:

1. table กับ row ต่างกันอย่างไร
2. primary key กับ foreign key ทำหน้าที่อะไร
3. ทำไมการบันทึกยอดขายและ reward ควรคิดเรื่อง transaction
4. Supabase ต่างจาก PostgreSQL อย่างไร
5. MooPing Reward ควรเก็บ transaction history เพราะอะไร

## สรุปจำสั้น ๆ

```text
PostgreSQL = ตารางข้อมูลจริงและความสัมพันธ์
Supabase = PostgreSQL แบบ managed พร้อมเครื่องมือช่วยเริ่มเร็ว
```
