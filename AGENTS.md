# AGENTS.md

WorkDocs เป็นผลงานหลักของ ApoRaviz และเป็นคลังสาธารณะสำหรับความรู้ที่ใช้ซ้ำได้ AI ที่ทำงานในคลังนี้อ่าน [กฎกลาง 24 ข้อ](./WORKSPACE_RULES.md#phase-1) และ [ขั้นตรวจความรู้ทุกงาน](./AI_UPDATE_RULE.md#knowledge-check) ก่อนตัดสินใจแก้ไข ใช้กฎเดียวกับโครงการอื่นโดยอ้างไฟล์ภายในคลังนี้

ถ้าเจ้าของให้คุยอย่างเดียว วางแผนก่อน หรือห้ามแก้ งดเขียนไฟล์และตอบในห้องเดิม งดสร้างห้องเรียนและ Page แยก เคารพขอบเขตงานและรอคำสั่งก่อนเผยแพร่

## North Star + Public-Repo Warning

North Star ของ workspace (**topic-first / single-source / machine-agnostic**) เป็น canonical อยู่ที่ [Workspace Rules](./WORKSPACE_RULES.md#north-star) — ยึดที่นั่น **อย่า restate ที่นี่**

operating warning ที่เพิ่มเฉพาะ repo นี้ (ยังไม่ canonical ที่อื่น):

```text
PUBLIC repo = ทุกไฟล์ที่ commit คนนอกอ่านได้
              ***ห้ามมี personal context (การเงิน/สุขภาพ/เรื่องส่วนตัว) เด็ดขาด***
              -> เก็บใน private planning repo แยก
```

## Read Order (ยึดของที่มีอยู่ อย่าเขียนกฎซ้ำที่นี่)

ไฟล์นี้เป็นแค่ hook ให้ auto-discover — กฎจริงอยู่ในไฟล์เดิม อ่านตามลำดับ:

1. [Project Start Here](./PROJECT_START_HERE.md) = ลำดับอ่าน + checklist (entry point ทางการ)
2. [Workspace Rules](./WORKSPACE_RULES.md) = บทบาท repo + boundary
3. [Teaching Rules](./TEACHING_RULES.md) = วิธีเขียนบทเรียน (ภาพจำ → term → flow → code)
4. [AI Update Rule](./AI_UPDATE_RULE.md) = ความรู้ไหนไปไหน (Decision Table) + Date Check Rule
5. [New Project Guide](./NEW_PROJECT_GUIDE.md) / [Workspace Plan](./WORKSPACE_PLAN.md) = เริ่มโปรเจกต์ + แผน workspace
6. [`baseline.md`](./baseline.md) = version baseline (Node/Angular/Tailwind/TS) — single source

## What Belongs Here / What Doesn't

```text
อยู่ที่นี่ได้  : ศัพท์/flow/pattern reusable ตาม topic (angular/, nodejs/, backend/, git/ ฯลฯ)
                ซึมบทเรียนจากงานจริงเข้าหน้า topic ที่เกี่ยวข้องเป็นตัวอย่าง
ไม่อยู่ที่นี่  : code ของโปรเจกต์, business rule เฉพาะ repo, personal context,
                case study แยกตามโปรเจกต์ (route projects/<name>/ ยกเลิกแล้ว)
```

เนื้อหาไหนไปไฟล์ไหน ให้ยึด Decision Table ใน [AI Update Rule](./AI_UPDATE_RULE.md)

## Knowledge Sync

AI เจ้าของงานตรวจความรู้ก่อนปิดงานเอง หากไม่มีเรื่องที่ควรเก็บให้งดแก้ ค้นและอ่านต้นฉบับก่อน ใช้ลิงก์เมื่อครบ เติมหรือแก้ที่เดิมเมื่อจำเป็น สร้างบทเฉพาะเมื่อมีช่องว่างจริง เมื่อมีสิทธิ์ให้ทำในเครื่องและตรวจผลตาม [AI Update Rule](./AI_UPDATE_RULE.md#knowledge-check) และ [กฎวันที่](./AI_UPDATE_RULE.md#date-check-rule) ถ้ายังยืนยันหรือเขียนไม่ได้ ให้แจ้งสิ่งที่ค้าง

## Commands (machine-agnostic — PC/Mac)

repo ระบุ Node version ที่ `.nvmrc` — เลือกให้ตรงก่อนรัน อย่า hardcode path เต็มของ Node

```bash
# macOS (nvm):           nvm use          # อ่าน .nvmrc อัตโนมัติ
# Windows (nvm-windows): nvm use <เลขจาก .nvmrc>
npm install
npm run docs:dev      # preview เว็บระหว่างแก้
npm run docs:build    # ต้องผ่านก่อนถือว่างานเสร็จ (VitePress ตรวจ dead link ตอน build)
```

## Before Finishing

- ให้ AI ที่รับงาน [ตรวจงานเชิงรุก](./WORKSPACE_RULES.md#proactive-review) ก่อนส่งมอบ ตามเส้นทางคนอ่านภาษาไทยจากเมนู สารบัญ หรือคำค้นจริงไปถึงคำตอบ เทียบคำเรียกและลิงก์ของเก่ากับของใหม่ รวมการใช้มือถือและคีย์บอร์ดตามขอบเขต แยกผลตรวจเชิงเทคนิคจากสิ่งที่ยังไม่ได้ยืนยันกับคนอ่าน
- ถ้าแตะ content ตรวจครบตาม [คู่มือรับช่วง](docs/HANDOFF.md#ตรวจเมื่อแก้ไข) รวม `npm run docs:build` และตรวจลิงก์ในเว็บที่สร้างแล้ว
- ไม่มี personal context หลุดเข้าไฟล์ใด ๆ
- ส่งลิงก์หัวข้อที่เกี่ยวข้องและแยกผลในเครื่องออกจากสิ่งที่เผยแพร่แล้ว
- ถ้าไม่ได้อัปเดต docs ให้บอกเหตุผลสั้น ๆ


## การรับช่วงงาน

อ่าน Project Start Here ตามลำดับข้างต้น แล้วเปิด [คู่มือรับช่วง](docs/HANDOFF.md) แล้วอ่านเอกสารต้นทางตามหัวข้อ ตรวจ branch, HEAD และงานค้างก่อนใช้ข้อสรุปเดิม เมื่อบันทึกในขอบเขตที่อนุญาตให้ระบุวันที่ ฐานโค้ด หลักฐาน ผลกระทบ สิ่งที่ยังไม่ยืนยัน และวิธีตรวจต่อ หากเป็นข้อสันนิษฐานให้ระบุชัดเจน อัปเดตคู่มือรับช่วงเมื่อจุดเริ่มงานเปลี่ยน ห้ามใส่ข้อมูลลับ ข้อมูลลูกค้า หรือ log ดิบ และตรวจลิงก์ก่อนจบงาน
