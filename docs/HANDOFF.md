# รับช่วงคลังความรู้

ฐาน main `f3316ee` ตรวจ 28 ธันวาคม 2026 อ่าน [ทางเข้า](../PROJECT_START_HERE.md) และ [กฎ](../WORKSPACE_RULES.md) ก่อนเลือกงาน คลังนี้เผยแพร่เนื้อหาสาธารณะจาก Markdown ผ่าน VitePress ไม่มี API ธุรกิจหรือฐานข้อมูลที่ต้องย้ายเมื่อแก้บทเรียน

## เลือกตามงาน

| เป้าหมาย | แหล่งหลัก | ตรวจรับ |
|---|---|---|
| เพิ่มโครงการ | [New Project Guide](../NEW_PROJECT_GUIDE.md) และ [Baseline](../baseline.md) | เปิด README, AGENTS และ HANDOFF จาก checkout ของโครงการเองได้ |
| ปรับเนื้อหา | [Teaching Rules](../TEACHING_RULES.md) และ [AI Update Rule](../AI_UPDATE_RULE.md) | ค้นหัวข้อซ้ำ ตรวจวันที่ ตัวอย่างและสิ่งที่ผู้อ่านต้องทำได้ |
| แก้ทางเข้าเว็บ | ดู [เมนูหัวข้อ](../vitepress/index.md#topic-menu) และ [วิธีเรียงบท](../vitepress/index.md#tutorial-order) ตรวจ `.vitepress/learning-paths.mts`, `.vitepress/navigation.mts` และ `.vitepress/config.mts` | ตรวจหน้าและ anchor หลัง rewrite ตาม base ของเว็บ |
| ดูแล [Inno Setup](../inno-setup/) | ตรวจลำดับ 12 บทจาก [เครื่องมือพัฒนา](../topics.md) และเมนูด้านข้าง เทียบตัวอย่างกับเอกสารผู้พัฒนาท้ายบท | การตรวจเว็บครอบคลุมหน้าและลิงก์ ยังไม่ได้คอมไพล์หรือลงนามตัวอย่างจริง หากต้องการยืนยันบน Windows ให้เริ่มที่ [แผนทดสอบใน VM](../inno-setup/clean-install.md) แล้วทดสอบอัปเกรดและถอนต่อ |
| ทบทวนงานถัดไป | [Workspace Plan](../WORKSPACE_PLAN.md) | เทียบกับไฟล์และ HEAD ปัจจุบันก่อนเริ่ม |

## ตรวจเมื่อแก้ไข

ใช้ Node ตาม .nvmrc และ package.json ติดตั้งด้วย npm ci เมื่อจำเป็น จากราก repo รัน `npm test`, `npm run docs:build` และ `npm run docs:check-links` ตามลำดับ ขั้นสุดท้ายอ่าน HTML ที่สร้างแล้ว หากลิงก์เสียให้เทียบชื่อไฟล์ ตัวพิมพ์เล็กใหญ่ ปลายทางหลัง rewrite และหัวข้อที่สร้าง anchor ใหม่ ลิงก์ข้าม repo ต้องตรวจปลายทางแยก การ build ในเครื่องไม่ยืนยันว่าเว็บเผยแพร่แล้ว

เมื่อเพิ่มหรือย้ายโปรเจกต์ ให้ปรับสารบัญและตรวจเส้นทางสาธารณะอีกครั้ง เก็บสถานะงานเฉพาะระบบใน repo เจ้าของเพื่อป้องกันข้อมูลล้าสมัยสองชุด

## เมนูหัวข้อ 28 ธันวาคม 2026

ตรวจจาก `main` ที่ `f3316ee` รวมการปรับเมนูใน checkout นี้ เมนูและการ์ดหน้าแรกอ่าน 12 หัวข้อใน 4 กลุ่มจาก [สารบัญเดิม](../topics.md) ผ่าน `.vitepress/topic-groups.mts` ส่วน `.vitepress/theme/TopicMenu.vue` แสดงทางลัดจากทุกหน้าตามขนาดจอ

ตรวจ `scripts/topic-groups.test.mjs` และลองเปิดเมนูใน Chromium ที่ความกว้าง 320–1,440 พิกเซล ใช้คีย์บอร์ดและจำลองการแตะเพื่อเปิดหมวดและกลับสารบัญ เมื่อเปลี่ยนธีมให้ตรวจรอยต่อ 767 และ 768 พิกเซลซ้ำ รวมถึงทดสอบบนมือถือจริงซึ่งยังไม่ได้ยืนยันในรอบนี้

## ตรวจเส้นทางเรียนเมื่อ 28 ธันวาคม 2026

ฐาน `main` ที่ `515fd64` รวมงาน Inno Setup ใน checkout ก่อนปรับ ใช้ URL และหัวข้อของเว็บเดิมเทียบกับผล build ในเครื่อง เมื่อก่อนปุ่มท้ายบทอาจตาม Sidebar ไปหน้าอ้างอิง ตอนนี้เรียงตามสารบัญ Markdown ดู [Controller](../nestjs/concepts/controller.md) จาก [บทเรียน](../nestjs/index.md) หรือ [แนวคิด](../nestjs/concepts/index.md) แล้วต้องได้ Module ← Controller → Service เหมือนกัน

| กลุ่ม | ขอบเขตที่ตรวจ |
| --- | --- |
| Angular, Node.js, Inno Setup | 14, 6, 12 บท ตรวจบทแรกและท้ายชุด รวมกรณีชื่อไฟล์มีเลขเดิม |
| NestJS, ASP.NET Core, PostgreSQL | 10, 2, 4 บท ตรวจหลายลิงก์ในขั้นเดียว ลิงก์ [สร้าง xUnit](../aspnet-core/commands.md#สร้าง-xunit-test-project) และลำดับคีย์ก่อน ORM |
| Git, Backend, Docker, Claude Code, VitePress | เปิดหน้าอ้างอิงและกลับภาพรวมจากเมนูได้โดยไม่มีปุ่มไล่บท |

- ตรวจบน Windows ด้วย Node 24 ตาม `.nvmrc` และ `package.json` ใช้ `scripts/learning-paths.test.mjs` จำลองบทซ้ำ หาย สลับ และปุ่มผิด ใช้ `scripts/check-docs.mjs` ตรวจ HTML ของ 129 หน้าใน 11 หมวด รวม 48 บท เว็บก่อนปรับมี 148 หน้าและหัวข้อที่มี ID 1,645 จุด ตรวจเทียบแล้วปลายทางเดิมยังครบ
- ลองสลับสองบทในสำเนา ASP.NET Core แล้วเริ่ม dev server ใหม่ เมนูและปุ่มเปลี่ยนตาม ใน Chromium จอกว้าง 1,280 และ 390 พิกเซล ค้น “ทางลัด” และ “Shortcut” เปิด [หน้าเดียวกัน](../inno-setup/shortcuts.md) กด Escape แล้วโฟกัสกลับปุ่มค้นหา
- หลังปรับ theme หรือ VitePress ให้เทียบโครงสร้าง Sidebar และ pager กับ `scripts/rendered-navigation.mjs` แล้วรัน [ชุดตรวจ](../vitepress/commands.md#route-and-link-checks) อีกครั้ง หากลำดับผิด ให้ตรวจแถวในช่วง tutorial ของสารบัญก่อนแก้โค้ด
- ยังไม่ได้รันตัวอย่างที่พึ่งบริการภายนอกหรือเผยแพร่จริง ตรวจผล Ubuntu ใน `.github/workflows/deploy-pages.yml` จาก Actions ของ commit ที่ได้รับอนุญาตครั้งถัดไป ต้องผ่าน test, build และตรวจ HTML ก่อนอัปโหลด ตรวจคำเตือนขนาด bundle และทบทวนรายงาน `npm audit` จาก lockfile แยกก่อนตัดสินใจปรับ dependency
