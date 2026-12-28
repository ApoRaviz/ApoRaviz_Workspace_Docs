# Foreign Key คืออะไร

## ภาพจำง่าย ๆ

ลองนึกถึงบ้านกับกล่องพัสดุ

```text
users.id = บ้านเลขที่ของ user
translations.user_id = ป้ายบนกล่องว่าเป็นของบ้านไหน
foreign key = กติกาว่าป้ายต้องชี้ไปบ้านที่มีอยู่จริง
```

ถ้าป้ายเขียน `user_999` แต่ไม่มีบ้าน `user_999` จริง กล่องนั้นจะกลายเป็นของใครก็ไม่รู้

## แปลเป็นภาษาคนธรรมดา

foreign key คือกติกาให้ค่าจากคอลัมน์หนึ่งหรือหลายคอลัมน์อ้างถึงแถวที่มีอยู่ ตารางที่อ้างถึงอาจเป็นตารางเดียวกันได้

มันช่วยกันไม่ให้ข้อมูลชี้มั่ว เช่น translation ที่บอกว่าเป็นของ user ที่ไม่มีอยู่จริง

## แปลเป็น technical term

Foreign key คือ constraint ที่บังคับให้ค่าของ column ฝั่ง child table ต้อง match กับ primary key หรือ unique key ใน parent table

ตัวอย่าง:

```text
translations.user_id -> users.id
```

ถ้า `translations.user_id` มีค่า ค่านั้นต้องพบใน `users.id` สำหรับ foreign key คอลัมน์เดียวที่อนุญาต `NULL` แถวที่มีค่า `NULL` ไม่ต้องมีแถวแม่ ถ้าต้องมีเจ้าของทุกครั้ง ให้กำหนด `NOT NULL` ด้วย

## ตัวอย่างสั้นที่สุด

```text
users
- id = user_1

translations
- id = tr_1
- user_id = user_1
```

อันนี้ถูก เพราะ `user_1` มีอยู่จริงใน `users`

ตัวอย่างที่ควรถูก DB ปฏิเสธ:

```text
translations.user_id = user_999
```

ถ้าไม่มี `users.id = user_999`

## ON DELETE คืออะไร

Foreign key มีผลตอนลบ parent row ด้วย

```text
RESTRICT = ห้ามลบแถวแม่ทันทีเมื่อมีแถวลูกอ้างอยู่
NO ACTION = ต้องไม่มีการอ้างอิงค้างเมื่อถึงเวลาตรวจ constraint
CASCADE = ลบแม่แล้วลูกหายตาม
SET NULL = ลบแม่แล้วลูกอยู่ แต่สายสัมพันธ์หาย
```

ตัวอย่าง:

```text
users.id = user_1
translations.user_id = user_1
```

กรณีตรวจทันทีและ `user_id` ยอมรับ `NULL` ถ้าลบ `user_1` จะได้ผลดังนี้

```text
RESTRICT / NO ACTION -> ไม่ให้ลบ เพราะยังมี translations อ้างอยู่
CASCADE -> ลบ translations ของ user_1 ตามไปด้วย
SET NULL -> translations ยังอยู่ แต่ user_id กลายเป็น null
```

`NO ACTION` เป็นค่าเริ่มต้น ถ้า constraint เป็น `DEFERRABLE` และเลื่อนเวลาตรวจไว้ สามารถแก้การอ้างอิงให้ถูกก่อนถึงจุดตรวจได้ ส่วน `RESTRICT` ไม่อนุญาตให้เลื่อนการตรวจนี้ ดู [PostgreSQL Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK)

## Flow ทีละขั้น

1. Backend ขอ insert หรือ update child row
2. Database เช็กว่า foreign key ชี้ parent row ที่มีจริงไหม
3. ถ้าไม่มี parent row จริง database reject
4. ถ้าจะลบ parent row database ใช้กติกา `ON DELETE` ที่ schema กำหนดไว้

## จุดที่มักงง

- foreign key ไม่ใช่แค่ naming convention เช่น `_id`; ต้องเป็น constraint ใน database ด้วย
- foreign key ช่วยกันข้อมูล orphan หรือ record ที่หาเจ้าของไม่เจอ
- `CASCADE` ไม่ได้ผิดเสมอ แต่ต้องตั้งใจ เพราะลบ parent แล้ว child หายตาม
- `RESTRICT / NO ACTION` เหมาะเมื่อไม่อยากให้ history/audit หายเงียบ ๆ

## ศัพท์ที่เกี่ยวข้อง

- [Primary Key](primary-key.md)
- [Check Constraint](check-constraint.md)
- [PostgreSQL Learning Hub](../index.md)

## ลองทำเอง

กำหนดให้ `users.id` มีเพียง A กับ B ลองจับคู่ `translations.user_id` ทีละค่า ถ้าป้อน A อีกสองครั้ง ความสัมพันธ์ยังถูกต้อง แต่ค่า C ต้องถูกปฏิเสธเมื่อเช็ก constraint เพราะไม่มีแถวต้นทาง

## เช็กตัวเอง

- ถ้า `translations.user_id` ชี้ user ที่ไม่มีจริง จะเกิดปัญหาอะไร
- `RESTRICT / NO ACTION` ต่างจาก `CASCADE` ยังไง
- ทำไม history หรือ audit data มักไม่ควรถูกลบแบบ cascade ง่าย ๆ

## จำสั้น ๆ

```text
Foreign Key = กันชี้มั่ว
ON DELETE = กติกาว่าถ้าลบแม่ ลูกจะทำยังไง
```
