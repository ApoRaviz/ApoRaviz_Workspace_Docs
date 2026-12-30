---
title: แก้บทแล้วเปิดดูอย่างไรใน VitePress
description: เลือกคำสั่งระหว่างเขียน สร้างเว็บ ตรวจลิงก์ และเปิดตัวอย่างก่อนเผยแพร่
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[VitePress](./index.md) <span> / </span> คำสั่ง WorkDocs

</div>

# แก้บทแล้วเปิดดูอย่างไรใน VitePress {#vitepress-commands}

> **สรุปใน 1 นาที**<br>
> หากอยากเห็นผลระหว่างแก้ ให้เปิดเว็บระหว่างเขียนด้วย `npm run docs:dev` หากอยากตรวจฉบับที่จะส่งมอบ ต้องสร้างเว็บใหม่ ตรวจลิงก์และคุณภาพ แล้วดูผ่าน Preview การเปิดดูในเครื่องไม่เปลี่ยนเว็บที่เผยแพร่

## เลือกจากอาการ {#check-site}

| สิ่งที่เห็น | เริ่มตรงไหน |
|---|---|
| เปิดเครื่องใหม่แล้วสั่งงานไม่ได้ | [ตรวจ Node และ npm](#runtime-check) |
| ต้นฉบับเปลี่ยน แต่ Preview ยังเหมือนเดิม | [สร้างเว็บใหม่](#build) |
| เปิดหน้าได้ แต่ไม่เลื่อนถึงคำตอบ | [ตรวจลิงก์ย่อย](#route-and-link-checks) |
| เปิดบทโดยตรงได้ แต่เมนูไม่มี | [ตรวจเมนูและลำดับบท](#sidebar-and-nav) |
| โค้ดตัวอย่างในบททำให้สร้างเว็บไม่ผ่าน | [ตรวจกล่องโค้ด](index.md#literal-template) |

## Runtime Check

เริ่มจากโฟลเดอร์ที่มี `package.json` และ `.nvmrc` ของ WorkDocs ตรวจ `node -v` และ `npm -v` บน PowerShell ใช้ `Get-Content .nvmrc` ดูรุ่นที่โครงการเลือก ตรวจช่วงรุ่นเต็มตาม [วิธีอ่าน Node กับ npm](../nodejs/teach/06-node-npm-version-check.md) ก่อนสลับเวอร์ชัน

## Install Dependencies

หากกำลังเปิดสำเนาใหม่ที่เชื่อถือได้และมีไฟล์ล็อกตรงกัน ใช้ `npm ci` สำหรับติดตั้งตามไฟล์ล็อก คำสั่งนี้ลบ `node_modules` ชุดเดิมก่อนติดตั้ง ส่วน `npm install` อาจเปลี่ยนไฟล์ล็อก ตรวจผลข้างเคียงตาม [คำสั่ง Node.js](../nodejs/commands.md#install) ก่อนใช้

## Dev Server

เปิดเว็บระหว่างเขียน:

```bash
npm run docs:dev
```

ระบุ port เอง:

```bash
npm run docs:dev -- --port 5174
```

หลังเปิดโปรแกรม

- ใช้ dev server เพื่อดู sidebar, link, code block และ layout ขณะเขียน
- ถ้า port ชน ให้เปลี่ยน port
- ถ้าย้ายไฟล์หรือเปลี่ยน sidebar แล้วเว็บไม่อัปเดต ให้หยุด server แล้วรันใหม่

## Build

สร้างเว็บจากต้นฉบับปัจจุบัน

```bash
npm run docs:build
```

ไฟล์เว็บที่สร้างแล้วอยู่ใน

```text
.vitepress/dist
```

บทเรียน:

- build ผ่านคือขั้นต่ำก่อน push งาน docs
- ถ้า link ไปไฟล์ไม่มีจริง build จะ fail
- ไม่ต้อง commit `.vitepress/dist` เพราะเป็น build output

## Preview

ดู output หลัง build:

```bash
npm run docs:preview
```

ระบุ port เอง:

```bash
npm run docs:preview -- --port 4174
```

ใช้เมื่ออยากดูเว็บใกล้เคียง production หลัง build แล้ว

## Route and Link Checks

เมื่อแก้เนื้อหา ให้ตรวจเรียงตามนี้ใน WorkDocs หากขั้นใดไม่ผ่านให้แก้ก่อนขั้นต่อไป

```bash
npm test
npm run docs:build
npm run docs:check-links
npm run docs:check-quality
```

`docs:check-links` ตรวจ internal link, fragment เมนู ลำดับในสารบัญและปุ่มก่อนหน้า/ถัดไปจาก `.vitepress/dist` ส่วน `npm test` ตรวจการแปลงลิงก์ชื่อไฟล์กติกาให้ตรงกับ URL ที่เผยแพร่ เช่น `WORKSPACE_RULES.md` → `/workspace-rules` ต้อง build ใหม่หลังแก้เอกสารก่อนตรวจลิงก์ทุกครั้ง

`docs:check-quality` ลองค้นจากชื่อการ์ดและชื่อคู่มือในดัชนีที่เพิ่งสร้าง ตรวจว่าหน้าเป้าหมายอยู่ในสามอันดับแรกและลิงก์ตัวอย่างชี้ถึงส่วนที่ทดลองได้ ตรวจวันที่กับตารางในบทและตรวจโครงสร้างตัวอย่างด้วย หากไม่ผ่าน ให้อ่านคำค้นและปลายทางที่รายงาน ลองค้นจากหน้าเว็บแล้วดูว่าข้อความหรือการจัดอันดับส่วนไหนทำให้หลุด การตรวจนี้ยังต้องเสริมด้วยการลองกดปุ่มจริง

ถ้ามี ripgrep อยู่แล้ว สามารถใช้คำสั่งต่อไปนี้เพื่อค้นไฟล์และหัวข้อ

```bash
rg --files -g '*.md'
```

ดูเฉพาะบทเรียน Angular:

```bash
rg --files angular
```

ดูหัวข้อในไฟล์:

```bash
rg "^## " vitepress/index.md
rg "^## " angular/concepts/form-input-data-flow.md
```

เช็ก path ใน sidebar:

```bash
rg "/angular/memory-aids|/angular/concepts|/nodejs" .vitepress/navigation.mts
```

กติกา route:

```text
index.md                              -> /
vitepress/index.md                    -> /vitepress/
vitepress/commands.md                 -> /vitepress/commands
angular/memory-aids.md                -> /angular/memory-aids
nodejs/index.md                       -> /nodejs/
```

## Sidebar and Nav

ปรับ [ลำดับบท](index.md#tutorial-order) ในสารบัญ Markdown ของหมวดแล้วเริ่ม dev server ใหม่ เมนูด้านบนอยู่ใน `.vitepress/config.mts` ส่วน sidebar แยกตามหัวข้ออยู่ใน `.vitepress/navigation.mts` เปิดใน editor หรืออ่านจาก terminal:

PowerShell:

```powershell
Get-Content .vitepress/config.mts
Get-Content .vitepress/navigation.mts
```

macOS/Linux:

```bash
cat .vitepress/config.mts
cat .vitepress/navigation.mts
```

ค้นหา menu:

```bash
rg "sidebar|nav|Commands|Angular" .vitepress/config.mts .vitepress/navigation.mts
```

หลังแก้ sidebar ให้รัน:

```bash
npm run docs:build
```

บทเรียน:

- nav คือเมนูด้านบน
- sidebar คือสารบัญด้านซ้าย
- เพิ่มทางเข้าหน้าอ้างอิงใน index และกลุ่มเมนูที่เกี่ยวข้อง

## Deploy GitHub Pages

งานเผยแพร่แยกจากการเปิดตัวอย่างในเครื่อง ไฟล์ `.github/workflows/deploy-pages.yml` ของเว็บนี้กำหนดให้เริ่มเมื่อส่งงานเข้า `main` หรือเริ่มจากหน้าจัดการด้วยตนเอง ตรวจ [ขอบเขตการเผยแพร่](../WORKSPACE_RULES.md) ก่อนทำรายการเหล่านี้

```text
ติดตั้งตามไฟล์ล็อก → รันทดสอบ → สร้างหน้าเว็บ → ตรวจลิงก์
→ ตรวจคุณภาพ → ส่งชุดไฟล์ .vitepress/dist → เผยแพร่ผ่าน GitHub Pages
```

หลังการเผยแพร่ที่ได้รับอนุญาต ให้ตรวจผลของขั้นส่งเว็บและเปิดลิงก์จริงพร้อมหัวข้อย่อย การสร้างชุดไฟล์ผ่านเพียงขั้นเดียวไม่ยืนยันว่าผู้ใช้อ่านฉบับใหม่อยู่

## ก่อน Push

```bash
npm test
npm run docs:build
npm run docs:check-links
npm run docs:check-quality
git status --short --branch
git diff --check
git diff --cached --stat
```

## คำถามจากหน้างาน

**เปลี่ยนแค่คำเดียวต้องตรวจอะไรบ้าง** ใช้ชุดตรวจเดิมข้างต้นแล้วเปิดหน้าที่เปลี่ยน ถ้าเป็นคำในหัวข้อ ให้ตรวจด้วยว่าลิงก์เก่ายังไปจุดเดิม

**จะส่ง URL ที่ขึ้นต้นด้วย 127.0.0.1 ให้เพื่อนอ่านได้ไหม** ที่อยู่นี้อ้างเครื่องที่เปิดลิงก์ เพื่อนจะไปหาเว็บบนเครื่องของเขาเอง ให้ส่งเฉพาะลิงก์ที่เข้าถึงได้ตามสิทธิ์เมื่อพร้อมเผยแพร่

## จำสั้น ๆ

```text
docs:dev = เปิดเว็บระหว่างเขียน
docs:build = สร้างเว็บจากต้นฉบับ
docs:preview = ดู output หลัง build
.vitepress/config.mts = nav และ config
.vitepress/dist = output สำหรับ GitHub Pages
```

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจสคริปต์ใน package.json และขั้นตอนในไฟล์เผยแพร่ของ WorkDocs เทียบกับ VitePress 1.6.4 โดยรันชุดตรวจในเครื่องเท่านั้น เมื่อ 30 ธันวาคม 2026

[VitePress CLI](https://vitepress.dev/reference/cli) · [การเผยแพร่](https://vitepress.dev/guide/deploy)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง VitePress 1.6.4 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
