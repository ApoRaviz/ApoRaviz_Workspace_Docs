# VitePress Commands

ไฟล์นี้รวม command ที่ต้องเรียนรู้สำหรับดูแลเว็บ docs กลาง `ApoRaviz_Workspace_Docs`

ถ้าต้องการอธิบายแนวคิด VitePress แบบเต็ม ให้อ่าน [VitePress Guide](index.md)

## Runtime Check

รันจาก root ของ repo ที่มี `.nvmrc` ไฟล์นี้ระบุ Node ที่ repo เลือก ส่วน [Workspace Baseline](../baseline.md) เป็นนโยบาย version สำหรับเริ่มโปรเจกต์

Windows PowerShell กับ nvm-windows:

```powershell
Get-Content .nvmrc
nvm use <version-from-nvmrc>
node -v
npm -v
```

แทน `<version-from-nvmrc>` ด้วยเลขที่อ่านได้ก่อนรัน `nvm use` เพราะ nvm-windows ไม่อ่าน `.nvmrc` ให้อัตโนมัติ

macOS/Linux กับ nvm:

```bash
nvm use
node -v
npm -v
```

nvm อ่าน `.nvmrc` จาก repo ให้ ตรวจว่า `node -v` ตรงกับ version ที่เลือก ส่วน `-v` แสดงหมายเลข version ของ Node/npm ถ้าเครื่องยังไม่มี Node รุ่นนั้น ให้ติดตั้งผ่านตัวจัดการ Node ที่ใช้อยู่ก่อน

## Install Dependencies

ติดตั้ง dependency ตอนพัฒนา:

```bash
npm install
```

ติดตั้งจาก lockfile สำหรับ CI หรือเครื่องที่ต้องการความตรง:

```bash
npm ci
```

จำสั้น ๆ:

```text
npm install = ใช้ตอนพัฒนา
npm ci      = ใช้ตอน automation หรือ build ให้ตรง lockfile
```

## Dev Server

เปิดเว็บระหว่างเขียน:

```bash
npm run docs:dev
```

ระบุ port เอง:

```bash
npm run docs:dev -- --port 5174
```

รัน VitePress ตรง:

```bash
npx vitepress dev --host 127.0.0.1
```

บทเรียน:

- ใช้ dev server เพื่อดู sidebar, link, code block และ layout ขณะเขียน
- ถ้า port ชน ให้เปลี่ยน port
- ถ้าย้ายไฟล์หรือเปลี่ยน sidebar แล้วเว็บไม่อัปเดต ให้หยุด server แล้วรันใหม่

## Build

ตรวจว่าเว็บพร้อม deploy:

```bash
npm run docs:build
```

รัน VitePress build ตรง:

```bash
npx vitepress build
```

ผลลัพธ์อยู่ที่:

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

รัน preview ตรง:

```bash
npx vitepress preview --host 127.0.0.1
```

ใช้เมื่ออยากดูเว็บใกล้เคียง production หลัง build แล้ว

## Route and Link Checks

หลัง build ให้ตรวจทั้งปลายทางและหัวข้อย่อยในเว็บที่สร้างแล้ว:

```bash
npm test
npm run docs:build
npm run docs:check-links
```

`docs:check-links` ตรวจ internal link, fragment เมนู ลำดับในสารบัญและปุ่มก่อนหน้า/ถัดไปจาก `.vitepress/dist` ส่วน `npm test` ตรวจการแปลงลิงก์ชื่อไฟล์กติกาให้ตรงกับ URL ที่เผยแพร่ เช่น `WORKSPACE_RULES.md` → `/workspace-rules` ต้อง build ใหม่หลังแก้เอกสารก่อนตรวจลิงก์ทุกครั้ง

ดูไฟล์ Markdown ทั้งหมด:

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

repo นี้ใช้ GitHub Actions:

```text
.github/workflows/deploy-pages.yml
```

เมื่อมีการ push เข้า `main` หรือสั่ง Run workflow ตาม [สิทธิ์เผยแพร่](../WORKSPACE_RULES.md) ระบบจะตรวจตามลำดับ

```bash
npm ci
npm test
npm run docs:build
npm run docs:check-links
```

แล้ว upload:

```text
.vitepress/dist
```

URL ที่ควรได้:

```text
https://aporaviz.github.io/ApoRaviz_Workspace_Docs/
```

ถ้าต้องการสั่ง deploy เอง:

```text
Actions -> Deploy VitePress to GitHub Pages -> Run workflow
```

## ก่อน Push

```bash
npm test
npm run docs:build
npm run docs:check-links
git status --short --branch
git diff --check
git diff --cached --stat
```

## จำสั้น ๆ

```text
docs:dev = เปิดเว็บระหว่างเขียน
docs:build = ตรวจว่าเว็บพร้อม deploy
docs:preview = ดู output หลัง build
.vitepress/config.mts = nav และ config
.vitepress/dist = output สำหรับ GitHub Pages
```
