# CLAUDE.md

ไฟล์นี้ให้ context กับ Claude Code เมื่อทำงานใน repo `ApoRaviz_Workspace_Docs` (โฟลเดอร์ `ApoRaviz_Workspace_Docs`)

กติกาการทำงานร่วม (shared working agreement) ทั้งหมดอยู่ใน `AGENTS.md` เพื่อให้ Claude
กับ Codex อ่านกฎชุดเดียวกันเป๊ะ ๆ — **อย่า copy เนื้อหานั้นมาซ้ำที่นี่** ให้ import แทน:

@AGENTS.md

## Claude-specific notes

- repo นี้คือ **source of truth** ที่ child repo อื่นชี้มา (`../ApoRaviz_Workspace_Docs`) — แก้ที่นี่กระทบทุกโปรเจกต์ ระวังเป็นพิเศษ
- ใช้ [กฎร่วมทุกโครงการ](./WORKSPACE_RULES.md#phase-1) และ [ตรวจความรู้ก่อนปิดงาน](./AI_UPDATE_RULE.md#knowledge-check) ตาม AGENTS.md รักษาขอบเขตของคำขอทุกครั้ง
- บังคับ North Star ทุกครั้งที่รีวิว/แก้: topic-first, single-source (ไม่ duplicate — ให้ link), machine-agnostic, และ **PUBLIC repo = ห้ามมี personal context**
- ก่อนแก้หัวข้อที่มีวันที่/สถานะ ให้ทำตาม Date Check Rule ใน `AI_UPDATE_RULE.md`
- ตรวจงานตาม [คู่มือรับช่วง](docs/HANDOFF.md#ตรวจเมื่อแก้ไข) ก่อนปิดงาน
