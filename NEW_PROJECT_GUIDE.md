# คู่มือสร้างโปรเจกต์ (New Project Guide) {#new-project-guide}

ไฟล์นี้คือกติกากลางสำหรับตั้งต้นทุก repo ใน ecosystem ที่ชื่อ `ApoRaviz_*`

ใช้ไฟล์นี้ทั้งตอน:

- สร้าง `ApoRaviz_*` repo ใหม่
- เพิ่ม frontend, backend หรือ database ให้ repo เดิม
- ตรวจว่าเอกสารและโครงสร้างเริ่มต้นยังตรงกับ workspace หรือไม่

ลำดับการอ่านทั้งหมดอยู่ที่ [อ่านก่อนเริ่มงาน](PROJECT_START_HERE.md) เพียงจุดเดียว ไฟล์นี้รับหน้าที่อธิบาย “วิธีเริ่มโปรเจกต์” โดยไม่สร้าง Read Order ซ้ำ

## Core Rule

ทุกโครงการ `ApoRaviz_*` ทั้งเดิมและใหม่ใช้ [กฎกลาง Phase 1](./WORKSPACE_RULES.md#phase-1) ร่วมกับ [ขอบเขตของแต่ละโครงการ](./WORKSPACE_RULES.md#project-roles) ให้เขียนใน `AGENTS.md` ว่าใครใช้ระบบนี้ ทำอะไรให้สำเร็จ และตรวจผลจากตรงไหน รักษากฎสถาปัตยกรรม ความปลอดภัยและการตรวจรับเฉพาะโครงการ

เจ้าของบอกสิ่งที่ต้องการได้โดยตรง อธิบายภาพรวมเป็นภาษาไทยก่อน แล้วเจาะลึกตามคำขอ ใช้ [แนวทางอธิบายและเขียนบทเรียน](./TEACHING_RULES.md) เมื่อเกี่ยวข้อง การอ่านเป็นทางเลือก หากเจ้าของให้คุยอย่างเดียว วางแผนก่อน หรือห้ามแก้ไฟล์ ให้สรุปข้อเสนอในบทสนทนาและงดเขียนไฟล์

## Default Frontend Stack

- Angular latest stable
- Node ตาม [`baseline.md`](baseline.md)
- TypeScript strict
- Tailwind CSS latest stable
- Standalone components
- Angular Router
- Angular signals
- SSR/prerender เมื่อเหมาะกับ public/demo app

Angular app ของ ApoRaviz ใช้ Tailwind CSS เป็นหลัก เมื่อพบวิธีจัดหน้าที่นำไปใช้ซ้ำได้ ให้ตรวจบทเดิมตาม [ขั้นตอนก่อนจบงาน](./AI_UPDATE_RULE.md#knowledge-check)

## Default Backend Stack

ถ้าโปรเจกต์ต้องมีหลังบ้าน ให้เริ่มคิดจาก stack นี้เป็นค่า default:

```text
Angular frontend
-> NestJS backend API
-> PostgreSQL/Supabase database
-> Node runtime (ตาม baseline.md)
```

ใช้ NestJS เมื่อ:

- มีหลาย domain เช่น customers, transactions, rewards, reports
- ต้องมี auth, database, file upload/download หรือ test เยอะ
- ต้องการ structure ชัดแบบ controller/service/module

ใช้ Fastify ได้เมื่อ:

- API เล็กและ scope ชัด
- ต้องทำ webhook prototype
- อยากเรียน HTTP request/response แบบตรง
- ยังไม่ต้องมี module structure ใหญ่

ถ้าเลือก Fastify ให้จดเหตุผลไว้ใน project docs และแยก business logic ออกจาก route handler เพื่อย้ายไป NestJS ได้ในอนาคต

ใช้ PostgreSQL เมื่อ:

- ต้องการ relational database จริง
- ต้องคุม schema, relationship, transaction และ report

ใช้ Supabase เมื่อ:

- อยากเริ่มเร็วด้วย managed PostgreSQL
- ต้องการ auth, storage, dashboard หรือ generated API

## CLI/File Processing Rule

ถ้าโปรเจกต์เริ่มจาก CLI เช่น `ApoRaviz_Tools`:

- เริ่มด้วย Node.js + TypeScript ได้
- แยก core logic ออกจาก CLI args
- แยก parser/splitter/writer/test ให้ชัด
- ใช้ stream เมื่อไฟล์อาจใหญ่
- ให้ input file อยู่ที่เดิมเมื่อ process fail
- ย้าย input ไป backup หลัง process สำเร็จเท่านั้น
- อนาคตค่อยให้ NestJS service เรียก core logic เดิม

## Default Project Docs

โปรเจกต์ลูกต้องมี `AGENTS.md`, `docs/HANDOFF.md` และ `README.md` ที่บอกว่า **โปรเจกต์นี้ทำอะไร / รันยังไง / สถานะ** ส่วนเอกสารอื่นเพิ่มเมื่อจำเป็นเท่านั้น

```text
AGENTS.md            = กฎและวิธีอัปเดตความรู้เมื่อพบเรื่องใหม่
docs/HANDOFF.md      = สถานะ หลักฐาน งานค้าง และลิงก์เอกสารต้นทาง
README.md            = บังคับ (ทำอะไร, รันยังไง, สถานะ)
progress.md          = optional เมื่ออยากเก็บความคืบหน้า
docs/
  product-spec.md       = optional เมื่อ scope เริ่มใหญ่
  implementation-plan.md = optional เมื่อมีแผนหลาย step
  commands.md            = optional เมื่อมี command เฉพาะ repo
  design-direction.md    = optional สำหรับ UI app
  architecture.md        = optional เมื่อ architecture ซับซ้อน
.codex/
  skills/<project-name>/SKILL.md = optional เมื่อมี domain rule สำคัญ
```

เก็บวิธีรัน ข้อตกลงและหลักฐานเฉพาะระบบในโครงการ เชื่อมไปยังบทกลางโดยตรง ไม่สร้าง `docs/teach/` ห้องเรียน หรือ Page เพิ่มเพื่อทำสำเนาความรู้ ใช้ห้องและเอกสารที่มีอยู่ตามกติกาโครงการ

## What Goes Where

AI ที่ทำงานในโครงการรับผิดชอบ [ตรวจความรู้ก่อนจบงาน](./AI_UPDATE_RULE.md#knowledge-check) เอง รวมถึงงานวิเคราะห์ ใช้ [ตารางเลือกปลายทาง](./AI_UPDATE_RULE.md#decision-table) เลือกหัวข้อใน WorkDocs

- ถ้าไม่มีความรู้ที่ใช้ซ้ำได้ ให้คง WorkDocs ไว้ตามเดิม หากมี ให้ค้นและอ่านบทที่เกี่ยวข้องก่อน เมื่อบทเดิมตอบครบให้ส่งลิงก์ตรงหัวข้อ
- ถ้าพบส่วนที่ขาดหรือผิด ให้ปรับเฉพาะส่วนนั้นในเครื่องโดยอัตโนมัติภายในขอบเขตที่ได้รับอนุญาต สร้างหน้าใหม่เมื่อยังไม่มีหัวข้อรองรับ ใช้เฉพาะความรู้ที่ตรวจได้และปลอดภัยต่อการเผยแพร่ เก็บข้อมูลภายในไว้ที่ต้นทาง
- แจ้งผลสั้น ๆ ว่าพบที่ใด แก้อะไร หรือเหตุใดจึงไม่แก้ แยกงานในเครื่อง สิ่งที่เผยแพร่แล้ว และสิ่งที่ยังตรวจหรือบันทึกไม่ได้ รอคำสั่งก่อนส่งขึ้น GitHub หรือเผยแพร่

## Project Startup Checklist

- [ ] ตั้งชื่อ repo เป็น `ApoRaviz_<ProjectName>`
- [ ] เขียน problem statement
- [ ] ระบุ user หลัก
- [ ] ระบุ workflow หลัก เกณฑ์สำเร็จที่สังเกตได้ จุดเชื่อมกับของเดิม และตัวอย่างที่ระบบอาจรายงานสำเร็จแต่ผู้ใช้ไม่ได้ผล
- [ ] เลือก stack ตาม default frontend/backend rule
- [ ] ใช้ [ชุดเริ่มต้น](templates/project-bootstrap/index.md) ตรวจว่าลิงก์กฎกลางใน `AGENTS.md` เปิดได้ และตามลิงก์จาก `README.md` ไป `docs/HANDOFF.md` ให้ได้
- [ ] สร้าง implementation plan แบบ step/substep เมื่อ scope มีหลายขั้น
- [ ] สร้าง project-specific skill ถ้ามี domain rule สำคัญ
- [ ] ถ้าเป็น Angular app ให้ติดตั้ง Tailwind CSS
- [ ] รัน build/test ครั้งแรก
- [ ] ทำ [การตรวจงานเชิงรุก](./WORKSPACE_RULES.md#proactive-review) จากจุดเริ่มของผู้ใช้หรือโปรแกรมที่เรียกใช้ เทียบผลกับเกณฑ์และแยกสิ่งที่ยังยืนยันไม่ได้
- [ ] ตรวจความรู้ก่อนจบงานและระบุสิ่งที่ยังรอตรวจรับตามข้อกำหนดของโครงการ

## Validation

ตรวจตามส่วนที่เปลี่ยนและคำสั่งจริงในโครงการ ตัวอย่างสำหรับ Angular

```bash
npm run build
npm test -- --watch=false
```

ตัวอย่างสำหรับเว็บไซต์ VitePress ทั่วไป

```bash
npm run docs:build
```

ตัวอย่างสำหรับ Node CLI

```bash
npm run build
npm test
```

## Static Docs Site Rule

WorkDocs ใช้ VitePress สร้างเว็บจากไฟล์ต้นฉบับ ตรวจเว็บเฉพาะเมื่อแก้ WorkDocs โดยรัน `npm test` → `npm run docs:build` → `npm run docs:check-links` → `npm run docs:check-quality` จากราก `ApoRaviz_Workspace_Docs` และตรวจหน้าที่เปลี่ยนตาม [คู่มือรับช่วง](./docs/HANDOFF.md#ตรวจเมื่อแก้ไข) การตรวจเว็บผ่านยังต้องแยกจากผลทดสอบระบบจริงและการเผยแพร่

- config อยู่ที่ `.vitepress/config.mts`
- dev server ใช้ `npm run docs:dev`
- static build ใช้ `npm run docs:build`
- บทเรียนเริ่มจากสถานการณ์และลำดับการทำงาน มีตัวอย่างพร้อมผลที่คาดและคำถามจากหน้างานพร้อมคำตอบตามความเหมาะสม
- อ่าน [คู่มือ VitePress](./vitepress/index.md) เมื่อต้องเพิ่มหรือเชื่อมบทเรียน

