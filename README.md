# ApoRaviz Workspace Docs

## Current Rule

WorkDocs เป็นผลงานหลักของ ApoRaviz ควบคู่กับซอฟต์แวร์ทุกโครงการ ค้นและอ่านบทภาษาไทยตามหัวข้อได้โดยไม่ต้องมีประวัติแชท เปิด [กฎกลาง 24 ข้อ](./WORKSPACE_RULES.md#phase-1) สำหรับงานทุก `ApoRaviz_*`

## Document Types

- [เริ่มเรียนอย่างไร](./reading-guide.md) — เลือกเส้นทางและรูปแบบบทอ่าน
- [หัวข้อทั้งหมด](./topics.md) — Frontend, Backend, Database และเครื่องมือ
- [คำสั่ง](./commands.md) — เปิดอ้างอิงตามงานที่ทำ
- [เริ่มโปรเจกต์](./PROJECT_START_HERE.md) — ลำดับอ่านและ checklist

## Repository

[GitHub repository](https://github.com/ApoRaviz/ApoRaviz_Workspace_Docs) · [เว็บเอกสาร](https://aporaviz.github.io/ApoRaviz_Workspace_Docs/)

คำสั่งด้านล่างรันจากโฟลเดอร์ repo ที่ clone ไว้บนเครื่อง ไม่ผูกกับ path ของผู้ใช้คนใด

## How to Use

คนที่มาเรียนเลือกจาก [เริ่มเรียน](./reading-guide.md) ส่วนผู้เริ่มโปรเจกต์ใช้ [อ่านก่อนเริ่มงาน](./PROJECT_START_HERE.md)

## Static Site

เลือก Node ตาม `.nvmrc` และ [เวอร์ชันเครื่องมือที่แนะนำ](./baseline.md) ก่อนรัน:

```bash
npm install
npm run docs:dev
```

หลังแก้ WorkDocs ให้ทำตาม [ขั้นตรวจ WorkDocs](./docs/HANDOFF.md#ตรวจเมื่อแก้ไข) แล้วเปิดดูหน้าที่เปลี่ยนในเว็บที่สร้างจากไฟล์ล่าสุด

รายละเอียดแต่ละคำสั่งและความต่างของ shell อยู่ใน [คำสั่ง VitePress](./vitepress/commands.md) วิธีเขียนบทความและเพิ่มหน้าอยู่ใน [คู่มือดูแลเว็บเอกสาร](./vitepress/)

## Project Roles

ดู [ขอบเขตของแต่ละโครงการ](./WORKSPACE_RULES.md#project-roles) และ [ทะเบียนโครงการ](./WORKSPACE_PLAN.md#project-registry) เปิดสถานะล่าสุดจาก `docs/HANDOFF.md` ของโครงการนั้น

## Ownership Rule

| ข้อมูล | หน้าหลัก |
| --- | --- |
| ขอบเขตและกติกา workspace | [กฎกลางของ ApoRaviz](./WORKSPACE_RULES.md) |
| ตั้งโปรเจกต์และเลือก stack | [คู่มือสร้างโปรเจกต์](./NEW_PROJECT_GUIDE.md) |
| เวอร์ชันเครื่องมือ | [เวอร์ชันเครื่องมือที่แนะนำ](./baseline.md) |
| รูปแบบการสอนและรีวิว | [มาตรฐานการเขียนบทเรียน](./TEACHING_RULES.md) |
| เก็บความรู้ใหม่ไว้ที่ไหน | [กฎการบันทึกความรู้ของ AI](./AI_UPDATE_RULE.md#decision-table) |

## Rule

รูปแบบเอกสารเฉพาะโปรเจกต์อยู่ที่ [New Project Guide — Default Project Docs](./NEW_PROJECT_GUIDE.md#default-project-docs) ส่วน Concept / Lesson / Quick Recall / Commands อธิบายไว้ใน [คู่มือการอ่าน](./reading-guide.md)

## Learning Capture Rule

ก่อนปิดงาน AI ในแต่ละโครงการต้อง [ตรวจความรู้](./AI_UPDATE_RULE.md#knowledge-check) หากคำตอบครบแล้วให้ส่งลิงก์ตรงบทเดิม หากยังขาดให้ตรวจหลักฐานและเติมที่ต้นทางตามสิทธิ์


## รับช่วงงาน

ดู [สถานะและวิธีตรวจเว็บ](docs/HANDOFF.md) และ [สารบัญโปรเจกต์](PROJECT_START_HERE.md)
