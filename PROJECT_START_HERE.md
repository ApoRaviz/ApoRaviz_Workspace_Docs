# อ่านก่อนเริ่มงาน (Project Start Here) {#project-start-here}

เริ่มที่หน้านี้เมื่อสร้างโปรเจกต์ใหม่หรือกลับมารับช่วงงานของ ApoRaviz ดูลำดับการอ่านด้านล่าง แล้วเปิดเฉพาะคู่มือที่ตรงกับงาน

## ลำดับการอ่าน {#read-order}

### เมื่อเริ่มหรือรับช่วงงานในโครงการ

1. เปิด `AGENTS.md`, `README.md` และ `docs/HANDOFF.md` ของโครงการที่มีอยู่ ตรวจข้อจำกัดใน [กฎกลาง 24 ข้อ](WORKSPACE_RULES.md#phase-1) และ [ขั้นตรวจความรู้](AI_UPDATE_RULE.md#knowledge-check) หากกำลังคุยแผนหรือเจ้าของห้ามแก้ไฟล์ ให้ตอบในแชทอย่างเดียว
2. [คู่มือสร้างโปรเจกต์](NEW_PROJECT_GUIDE.md) — กติกาตั้งต้นที่ทุก `ApoRaviz_*` ต้องใช้
3. [เวอร์ชันเครื่องมือที่แนะนำ](baseline.md) — ตรวจรุ่นที่ใช้ร่วมกันก่อนตั้งค่า

ก่อนเริ่มกำหนดผลที่ผู้ใช้ต้องเห็นและขอบเขตตรวจรับ ก่อนส่งมอบ ให้ AI ในโครงการ [ตรวจงานเชิงรุก](./WORKSPACE_RULES.md#proactive-review) เทียบกับเกณฑ์นั้น แล้วเลือกผลตาม [ตารางตรวจความรู้](AI_UPDATE_RULE.md#knowledge-check) แม้งานไม่ได้แก้โค้ด เก็บหลักฐานเฉพาะโครงการไว้ที่ต้นทางและส่งลิงก์บทที่เกี่ยวข้องในห้องงานเดิม งดเปิดห้องเรียนเพิ่ม

### เลือกอ่านตาม Stack

#### Frontend — Angular และ Tailwind CSS

1. [ภาพรวม Angular](angular/)
2. [ทบทวน Angular แบบเร็ว](angular/memory-aids.md)
3. [Tailwind CSS ใน Angular](angular/tailwind/)

#### Backend — Node.js และ NestJS

1. [ภาพรวม Backend](backend/)
2. [ทบทวน Backend แบบเร็ว](backend/memory-aids.md)
3. [ภาพรวม Node.js](nodejs/)
4. [ภาพรวม NestJS](nestjs/)

#### Database — PostgreSQL หรือ Supabase

1. [ภาพรวมฐานข้อมูล](postgresql/)
2. [ทบทวนฐานข้อมูล แบบเร็ว](postgresql/memory-aids.md)

#### Git

1. [ภาพรวม Git](git/)
2. [ทบทวน Git แบบเร็ว](git/memory-aids.md)
3. [คำสั่ง Git](git/commands.md)

`Core Concepts`, `Learning Guides` และ Commands อื่นไม่ต้องอ่านทั้งหมดก่อนเริ่ม ให้เปิดตามเรื่องที่กำลังทำหรือเมื่อต้องการทบทวน

### เมื่อเขียนหรือดูแลความรู้

- [มาตรฐานการเขียนบทเรียน](TEACHING_RULES.md) — รูปแบบการเขียนบทเรียน
- [กฎการบันทึกความรู้ของ AI](AI_UPDATE_RULE.md) — ตัดสินใจว่าควรเก็บความรู้ที่ไหน
- [แผนงานของ ApoRaviz](WORKSPACE_PLAN.md) — ดูภาพรวมทุกโครงการ
- [คู่มือดูแลเว็บเอกสาร](vitepress/) — เขียนบทและตรวจเว็บด้วย VitePress

## หน้าที่ของแต่ละโครงการ {#current-roles}

บทบาทและขอบเขต repo อยู่ที่ [Workspace Rules — Project Roles](./WORKSPACE_RULES.md#project-roles) ส่วนสถานะล่าสุดของแต่ละโปรเจกต์ดู [Project Registry](./WORKSPACE_PLAN.md#project-registry)

## ก่อนเขียนโค้ดของโปรเจกต์ใหม่ {#before-coding-a-new-project}

- [ ] อ่านเอกสารตาม [ลำดับเริ่มงาน](#read-order) ครบ
- [ ] อ่าน Overview และ Quick Recall ของ stack ที่โปรเจกต์ใช้
- [ ] ระบุว่าโปรเจกต์นี้แก้ปัญหาอะไร
- [ ] ระบุ user หลัก
- [ ] ระบุ first usable flow
- [ ] ใช้ [ชุดเริ่มต้น](templates/project-bootstrap/index.md) ตาม [คู่มือสร้างโปรเจกต์](NEW_PROJECT_GUIDE.md) เปิด `AGENTS.md` และตามลิงก์จาก `README.md` ไป `docs/HANDOFF.md` ตรวจ `CLAUDE.md` และ `.nvmrc` ด้วย
- [ ] docs อื่น (`progress.md`, `docs/product-spec.md`, `implementation-plan.md`, `commands.md`, `design-direction.md`, `architecture.md`) = optional เพิ่มเมื่อจำเป็น (ดู `NEW_PROJECT_GUIDE.md`)
- [ ] เปิดลิงก์จาก `AGENTS.md` ที่วางจริงไปยังกฎกลาง ขั้นตรวจเชิงรุก ขั้นตรวจความรู้ และ[ขั้นตรวจ WorkDocs](./docs/HANDOFF.md#ตรวจเมื่อแก้ไข) ทดสอบว่าการขอแผนไม่ทำให้เขียนไฟล์ และบทเดิมที่ตอบครบแล้วใช้ลิงก์ได้

## สิ่งที่ควรหลีกเลี่ยง {#do-not}

- ไม่สร้างบทเรียนกลางใน `ApoRaviz_Portfolio`
- ไม่สร้าง `docs/teach/` ในโปรเจกต์ลูกเป็น default
- ไม่เขียนเอกสารซ้ำเพียงเพราะเกิดงานใหม่
- ไม่ copy Angular/Tailwind/Git concept ซ้ำหลาย repo

## รับช่วงโปรเจกต์ที่มีอยู่

เปิด AGENTS.md ของโครงการแล้วตามด้วย docs/HANDOFF.md จาก checkout ที่ทำงานอยู่ ลิงก์ GitHub ด้านล่างใช้ main หากทำบน branch อื่นให้ตรวจ HEAD ในเครื่องก่อน

| งาน | จุดเข้า | สิ่งที่ควรตรวจ |
|---|---|---|
| ดูแลคลังความรู้ | [คู่มือส่วนกลาง](docs/HANDOFF.md) | กฎการเขียนและผลตรวจเว็บ |
| แก้เว็บไซต์ | [Portfolio](https://github.com/ApoRaviz/ApoRaviz_Portfolio/blob/main/docs/HANDOFF.md) | สถานะการออกแบบและการเผยแพร่ |
| แก้ระบบคลัง | [WMS](https://github.com/ApoRaviz/ApoRaviz_WMS/blob/main/docs/HANDOFF.md) | โมดูลที่ยืนยันแล้วและงานรอตรวจ |

สำหรับโครงการที่จำกัดสิทธิ์ เปิด docs/HANDOFF.md ภายในโฟลเดอร์ของโปรเจกต์ที่มีสิทธิ์เข้าถึง เก็บรายละเอียดการทำงานและไฟล์อ้างอิงภายในไว้ที่ต้นทางเท่านั้น
