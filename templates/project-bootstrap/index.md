# Project Bootstrap Template

ชุดไฟล์ default สำหรับ **สแตมป์ลง repo `ApoRaviz_*` ใหม่ทุกตัว** เพื่อไม่ต้องตั้งกฏ/อธิบายซ้ำทุกครั้ง

## ไฟล์ในชุดนี้

```text
AGENTS.template.md  -> stamp เป็น <repo>/AGENTS.md   (agent ทุกตัวอ่านก่อนทำงาน + ชี้ไป ../ApoRaviz_Workspace_Docs)
CLAUDE.template.md  -> stamp เป็น <repo>/CLAUDE.md   (import @AGENTS.md ไม่ copy ซ้ำ)
HANDOFF.template.md -> <repo>/docs/HANDOFF.md
README.template.md  -> stamp เป็น <repo>/README.md   (ทำอะไร / รันยังไง / สถานะ)
```

## วิธีใช้ตอนสร้าง repo ใหม่

1. สร้าง `docs/` แล้วคัดลอกไฟล์ไปยังตำแหน่งข้างต้น หากมีไฟล์อยู่แล้วให้เทียบและเติมส่วนที่ขาด เก็บคำสั่งเฉพาะโครงการไว้
2. แทนที่ `[[placeholder]]` ทุกจุด (ชื่อโปรเจกต์, default working mode, snapshot, stack, status)
3. เพิ่ม `.nvmrc` ที่ root ของ repo (ใส่แค่เลข major เช่น `24`) — เป็น **ความจริงเดียว** ของ Node version ใช้ได้ทั้ง PC และ Mac
4. ถ้า Default Working Mode = `teach` ให้เติม Learning Protocol/role division ตาม `../../TEACHING_RULES.md` (ดูตัวอย่างเต็มใน `ApoRaviz_DevEng/AGENTS.md`)

5. ตรวจคำสั่งเริ่มงานให้ตรงกับ stack แล้วเปิด [คู่มือเริ่มโครงการ](../../NEW_PROJECT_GUIDE.md) เทียบรายการบังคับและลองตามลิงก์จาก README ไปคู่มือรับช่วงใน repo ใหม่

## ทำไมเป็น pointer ไม่ใช่ copy กฏ

AGENTS.md/CLAUDE.md เป็น **ตัวชี้ไป `../ApoRaviz_Workspace_Docs`** ไม่ใช่ที่เก็บกฏ — แก้กฏกลางที่ `ApoRaviz_Workspace_Docs` ที่เดียว ทุก repo ตามอัตโนมัติ ไม่ drift (หลักเดียวกับ W3Schools / single source)

## เชื่อมกับ skill

`aporaviz-project-starter` skill ใช้ชุดนี้เป็น default ตอน scaffold repo ใหม่
