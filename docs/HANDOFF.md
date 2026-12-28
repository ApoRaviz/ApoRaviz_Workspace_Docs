# รับช่วงคลังความรู้

ฐาน main `afda0a5` ตรวจ 28 ธันวาคม 2026 อ่าน [ทางเข้า](../PROJECT_START_HERE.md) และ [กฎ](../WORKSPACE_RULES.md) ก่อนเลือกงาน คลังนี้เผยแพร่เนื้อหาสาธารณะจาก Markdown ผ่าน VitePress ไม่มี API ธุรกิจหรือฐานข้อมูลที่ต้องย้ายเมื่อแก้บทเรียน

## เลือกตามงาน

| เป้าหมาย | แหล่งหลัก | ตรวจรับ |
|---|---|---|
| เพิ่มโครงการ | [New Project Guide](../NEW_PROJECT_GUIDE.md) และ [Baseline](../baseline.md) | เปิด README, AGENTS และ HANDOFF จาก checkout ของโครงการเองได้ |
| ปรับเนื้อหา | [Teaching Rules](../TEACHING_RULES.md) และ [AI Update Rule](../AI_UPDATE_RULE.md) | ค้นหัวข้อซ้ำ ตรวจวันที่ ตัวอย่างและสิ่งที่ผู้อ่านต้องทำได้ |
| แก้ทางเข้าเว็บ | ตรวจ .vitepress/config.mts และ .vitepress/navigation.mts | ตรวจหน้าและ anchor หลัง rewrite ตาม base ของเว็บ |
| ทบทวนงานถัดไป | [Workspace Plan](../WORKSPACE_PLAN.md) | เทียบกับไฟล์และ HEAD ปัจจุบันก่อนเริ่ม |

## ตรวจเมื่อแก้ไข

ใช้ Node ตาม .nvmrc และ package.json ติดตั้งด้วย npm ci เมื่อจำเป็น จากราก repo รัน `npm test`, `npm run docs:build` และ `npm run docs:check-links` ตามลำดับ ขั้นสุดท้ายอ่าน HTML ที่สร้างแล้ว หากลิงก์เสียให้เทียบชื่อไฟล์ ตัวพิมพ์เล็กใหญ่ ปลายทางหลัง rewrite และหัวข้อที่สร้าง anchor ใหม่ ลิงก์ข้าม repo ต้องตรวจปลายทางแยก การ build ในเครื่องไม่ยืนยันว่าเว็บเผยแพร่แล้ว

เมื่อเพิ่มหรือย้ายโปรเจกต์ ให้ปรับสารบัญและตรวจเส้นทางสาธารณะอีกครั้ง เก็บสถานะงานเฉพาะระบบใน repo เจ้าของเพื่อป้องกันข้อมูลล้าสมัยสองชุด
