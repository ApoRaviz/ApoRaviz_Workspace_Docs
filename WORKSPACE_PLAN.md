# แผนงานของ ApoRaviz (ApoRaviz Workspace Plan) {#aporaviz-workspace-plan}

## Current Direction

ดู [กฎกลาง 24 ข้อ](./WORKSPACE_RULES.md#phase-1) และ [ขั้นตรวจความรู้ทุกโครงการ](./AI_UPDATE_RULE.md#knowledge-check) แยกการดำเนินงานเป็นสองช่วง

- [x] **Phase 1** เชื่อมกฎจากโครงการปัจจุบันที่เข้าถึงได้และแม่แบบใหม่ ตรวจสกิล ตัวอย่างการตัดสินใจ และผลตรวจคลัง ดู [วิธีตรวจและข้อจำกัด](./docs/HANDOFF.md)
- [x] **Phase 2 รอบที่ 1 · 2.1–2.2** สำรวจคลัง ปรับทางเข้าบน [หน้าแรก](./index.md) และจัดทำ [บทต้นแบบ Git Branch](./git/concepts/branch.md) ดู [ผลสำรวจ](./docs/HANDOFF.md#phase-two-first)
- [x] **Phase 2 รอบที่ 2 · 2.3–2.6** ปรับบทระบบห้องสมุดในหมวดเดิม เชื่อม [ตัวอย่างกดทดลอง](./reading-guide.md#labs) และปรับการค้นหาภาษาไทย [ดูขอบเขตและวิธีตรวจ](./docs/HANDOFF.md#phase-two-second)
- [x] **Phase 2 รอบที่ 3 · 2.7–2.9** ปรับบทที่เหลือ วางระบบตรวจรายเดือนและตรวจรับในเครื่อง รอคำสั่งเผยแพร่
  - [x] **2.7 ช่วง 3A** ตรวจ 28 หน้า ปรับ 22 หน้าในหมวด Docker, Backend และ ASP.NET Core [ดูบทเรียนและผลตรวจ](./docs/HANDOFF.md#phase-three-a)
  - [x] **2.7 ช่วง 3B** ปรับหน้าเดิม Angular 36 หน้า และ PostgreSQL 12 หน้า [ตามรายการยืมจากหน้าจอถึงฐานข้อมูล](./docs/HANDOFF.md#phase-three-b)
  - [x] **2.7 ช่วง 3C** ตรวจ 61 หน้า ปรับ 60 หน้าใน Git, Node.js, NestJS, Inno Setup, VitePress และ Claude Code [เปิดบทเรียนและดูผลตรวจ](./docs/HANDOFF.md#phase-three-c)
  - [x] **2.7 ช่วง 3D** เพิ่ม 8 เรื่องในบทเดิม รวม [ตัวอย่างจำลอง 12 เรื่อง](./reading-guide.md#labs) · [วิธีตรวจ](./docs/HANDOFF.md#phase-three-d)
  - [x] **2.8 ช่วง 3E** [รอบตรวจความรู้](./reviews.md) แยกหลักฐานตามส่วน แสดงผลจากไฟล์ และคัดงานรายเดือน · [ผลตรวจ](./docs/HANDOFF.md#phase-three-e)
  - [x] **2.9 ช่วง 3F** [ตรวจการค้นหา ความต่อเนื่องและการใช้งานจริง](./docs/HANDOFF.md#phase-three-f) · [ผลตรวจรับรวม 16 หน้าสุดท้าย](./docs/HANDOFF.md#final-acceptance)
- [x] **Phase 2 รอบที่ 4 · 4A–4F** ค้นจากชื่อบนเว็บ จัดเมนูและกลุ่มบท ตรวจวันที่และเพิ่มการตรวจคุณภาพก่อนส่งเว็บ [ผลตรวจและวิธีตรวจซ้ำ](./docs/HANDOFF.md#phase-four)

ไฟล์นี้เก็บ project registry และแผนรวม ส่วนแผนละเอียดของแต่ละโปรเจกต์อยู่ใน repo ของโปรเจกต์นั้น

## Planning Rules

- `ApoRaviz_Workspace_Docs/WORKSPACE_PLAN.md` เก็บภาพรวมระดับ workspace เท่านั้น
- เพิ่มเฉพาะชื่อโครงการที่เปิดเผยได้ใน `Project Registry` ขอบเขตกฎให้ดูจากชื่อขึ้นต้น `ApoRaviz_` เสมอ
- แผนละเอียดของโปรเจกต์ไม่ควรย้ายมาไว้กลาง ให้ link ไปที่ `docs/implementation-plan.md`
- ทุก plan ใช้ checkbox `[ ]` / `[x]`
- ติ๊ก `[x]` เมื่อทำเสร็จจริงและตรวจแล้ว เช่น build/test ผ่าน หรือ docs link ครบ
- เมื่อเปลี่ยนกฎร่วมให้แก้ [ต้นฉบับที่รับผิดชอบ](./WORKSPACE_RULES.md#rule-owners) และตรวจทางเข้าทุกโครงการที่เข้าถึงได้

## Project Registry

| Project | GitHub Repo | Role | Status | Source Of Truth |
|---|---|---|---|---|
| `ApoRaviz_Gift` | `ApoRaviz_Gift` | Digital Gift Builder แบบ guest + hosted interactive gift | Active | `ApoRaviz_Gift/spec-summary.md` |
| `ApoRaviz_Workspace_Docs` | `ApoRaviz_Workspace_Docs` | ความรู้กลางตาม topic แบบ W3Schools | Active | `ApoRaviz_Workspace_Docs/WORKSPACE_PLAN.md` |
| `ApoRaviz_DevEng` | `ApoRaviz_DevEng` | โปรเจกต์หลักที่ใช้เรียน/ฝึก dev จริงจัง | Active | `ApoRaviz_DevEng/README.md` |
| `ApoRaviz_Portfolio` | `ApoRaviz_Portfolio` | โชว์ผลงาน/สมัครงาน/link hub อย่างเดียว | Active | `ApoRaviz_Portfolio/README.md` |
| `ApoRaviz_Mooping` | `ApoRaviz_Mooping` | ระบบขาย/สะสมสิทธิ์หมูปิ้ง | Paused | `ApoRaviz_Mooping/README.md` |
| Future project | `ApoRaviz_ProjectName` | เพิ่มเมื่อเริ่มโปรเจกต์ใหม่ | Backlog | `Project/README.md` |

## Current Focus

รายการด้านล่างเป็นประวัติสิ่งที่ทำแล้ว ไม่ใช่กติกาปัจจุบัน หากแนวทางเปลี่ยนให้ยึดไฟล์หลักด้านบน เช่น case study แยกตามโปรเจกต์ถูกยกเลิกแล้ว ส่วนเอกสารที่ต้องมีดูจาก [แม่แบบปัจจุบัน](templates/project-bootstrap/index.md)

- [x] 0.1 จัด `ApoRaviz_Workspace_Docs` ให้เหลือเอกสารกลางที่จำเป็น
- [x] 0.2 ย่อ `NEW_PROJECT_GUIDE.md` ให้เป็น concept กลางสำหรับโปรเจกต์ใหม่
- [x] 0.3 ตั้งมาตรฐานว่าโปรเจกต์ใหม่ใช้ `docs/product-spec.md` ก่อน ไม่แตกไฟล์เล็กเกินจำเป็น
- [x] 0.4 ตั้งมาตรฐานว่าโปรเจกต์ใหม่ต้องมี `docs/implementation-plan.md`
- [x] 0.5 รวม command docs ของ Portfolio และ MooPing ให้เหลือ `docs/commands.md`
- [x] 0.6 ลบ prompt/spec เก่าที่ทำให้สับสนกับ frontend baseline ปัจจุบัน
- [x] 0.7 ตรวจและ clean docs ที่เหลือหลัง refactor
- [x] 0.8 ย้าย Portfolio project skill เข้า `.codex/skills/angular-portfolio-mentor`
- [x] 0.9 ลบ generic UI skill copy ที่ซ้ำในแต่ละโปรเจกต์
- [x] 0.10 แยก `ApoRaviz_Workspace_Docs` เป็น repo กลาง `ApoRaviz_Workspace_Docs`
- [x] 0.11 เปลี่ยน repo ของ MooPing เป็น `ApoRaviz_Mooping`
- [x] 0.12 แยก Angular teach/commands กลางไว้ที่ `ApoRaviz_Workspace_Docs/angular/`
- [x] 0.13 แยก Git commands กลางไว้ที่ `ApoRaviz_Workspace_Docs/git/commands.md`
- [x] 0.14 เพิ่ม rule ว่า project teach เก็บตัวอย่างเฉพาะโปรเจกต์ ส่วน common Angular concept อยู่กลาง
- [x] 0.15 ลบ Angular teach กลางที่ซ้ำใน Portfolio และย้ายการเรียนกลับมา Workspace Docs
- [x] 0.16 ปรับ README ของ Portfolio และ MooPing ให้บอกว่าโปรเจกต์ทำอะไรอย่างชัดเจน
- [x] 0.17 เพิ่ม `ApoRaviz_Workspace_Docs/PROJECT_START_HERE.md` เป็นลำดับอ่าน 1-2-3-4 สำหรับโปรเจกต์ใหม่
- [x] 0.18 ตั้ง `ApoRaviz_Portfolio` เป็น default structure reference สำหรับโปรเจกต์ถัดไป
- [x] 0.19 เพิ่ม Tailwind CSS v4 เป็น frontend default ของโปรเจกต์ Angular ใหม่
- [x] 0.20 เพิ่ม Angular 22 baseline note ไว้ใน `ApoRaviz_Workspace_Docs/angular/teach/`
- [x] 0.21 เพิ่ม backend default stack เป็น Angular + NestJS + PostgreSQL/Supabase
- [x] 0.22 เพิ่มบทเรียน Angular run flow และ `angular.json` core model
- [x] 0.23 เพิ่ม Node.js CLI, stream, backpressure, backup safety และ test temp files จาก `ApoRaviz_Tools`
- [x] 0.24 เพิ่ม Fastify เป็น backend option ที่ใช้ได้เมื่อมีเหตุผล แต่ NestJS ยังเป็น default
- [x] 0.25 เพิ่ม PostgreSQL/Supabase learning hub
- [x] 0.26 เพิ่ม `projects/tools/` case study สำหรับ split-order-txt

## Project Lifecycle Template

ใช้ lifecycle นี้เมื่อมีโปรเจกต์ใหม่เข้ามา

### Step 1 - Intake

- [ ] 1.1 ตั้งชื่อโปรเจกต์และสร้าง repo แยก
- [ ] 1.2 เขียน problem statement สั้น ๆ
- [ ] 1.3 ระบุ user หลักและ workflow หลัก
- [ ] 1.4 ระบุว่าจะโชว์ใน portfolio อย่างไร

### Step 2 - Foundation

- [ ] 2.1 เลือกเทคโนโลยีตาม [คู่มือเริ่มโครงการ](NEW_PROJECT_GUIDE.md) และ [รุ่นตั้งต้น](baseline.md)
- [ ] 2.2 ใช้ [แม่แบบ](templates/project-bootstrap/index.md) วาง README, AGENTS และ docs/HANDOFF พร้อมไฟล์ประกอบที่เกี่ยวข้อง
- [ ] 2.3 ทดสอบลิงก์จาก AGENTS ไปยังกฎและขั้นตรวจความรู้ ตรวจทางรับช่วงจาก README
- [ ] 2.4 เพิ่มสกิลเฉพาะเมื่อมีข้อกำหนดเฉพาะระบบที่จำเป็น

### Step 3 - MVP

- [ ] 3.1 ทำ first usable screen ไม่ใช่ landing page เปล่า
- [ ] 3.2 ทำ core business flow ให้กดได้จริง
- [ ] 3.3 เพิ่ม state/error/empty/loading ที่จำเป็น
- [ ] 3.4 เพิ่ม comments ภาษาไทยในจุดที่สอน intent
- [ ] 3.5 รัน build/test

### Step 4 - Learning Capture

- [ ] 4.1 ทำ [ขั้นตรวจความรู้](AI_UPDATE_RULE.md#knowledge-check) และสรุปผลพร้อมลิงก์หรือข้อจำกัดในห้องงาน
- [ ] 4.2 อัปเดตเอกสารเฉพาะโครงการที่ได้รับผลกระทบและคู่มือรับช่วงเมื่อจุดเริ่มงานเปลี่ยน

### Step 5 - Portfolio Integration

- [ ] 5.1 เพิ่ม project card ใน `ApoRaviz_Portfolio`
- [ ] 5.2 เพิ่ม live demo URL เมื่อ deploy แล้ว
- [ ] 5.3 เพิ่ม GitHub URL
- [ ] 5.4 เขียน case study สั้น ๆ เมื่อ MVP เห็นภาพ

### Step 6 - Production Path

- [ ] 6.1 ตัดสินใจว่าต้องมี backend/database หรือไม่
- [ ] 6.2 ถ้ามี backend ให้ใช้ NestJS เป็น default และเลือก PostgreSQL/Supabase เป็น database
- [ ] 6.3 เพิ่ม CI/CD
- [ ] 6.4 เพิ่ม deploy notes
- [ ] 6.5 ตรวจ demo URL และ workflow บน GitHub

## Backlog Ideas

- [ ] AI LINE OA Assistant: webhook, backend API, OpenAI integration, queue/retry, logging
- [ ] Small CRM / Lead Tracker: auth, CRUD, role-based access, dashboard
- [ ] Expense / Invoice Tracker: data model, report, export CSV/PDF, form validation
- [ ] Admin CMS for portfolio projects: owner login, project CRUD, image upload, draft/publish
