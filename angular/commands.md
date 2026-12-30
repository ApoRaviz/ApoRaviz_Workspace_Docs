---
title: คำสั่ง Angular เปิดเว็บ ทดสอบ และตรวจรุ่น
description: เลือกคำสั่งให้ตรงกับอาการ ดูวิธีตรวจโครงการเดิม เปิดหน้าเว็บในเครื่อง สร้างไฟล์และอ่านผลก่อนแก้แพ็กเกจ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](./index.md) <span> / </span> คำสั่ง

</div>

# คำสั่ง Angular เปิดเว็บ ทดสอบ และตรวจรุ่น {#angular-commands}

> **สรุปใน 1 นาที**<br>
> นิดได้รับโครงการห้องสมุดและอยากดูหน้ารายการยืม ก่อนติดตั้งหรือสร้างอะไร ให้เปิดโฟลเดอร์ที่มี package.json แล้วดูว่าทีมกำหนดคำสั่งอะไรไว้ การตรวจรุ่นและการอ่านรายชื่อคำสั่งทำได้โดยยังไม่เปิดเว็บ

## เริ่มจากงานที่อยากทำ {#command-path}

| อยากรู้หรืออยากทำอะไร | เริ่มจากตรงไหน | ข้อจำกัด |
|---|---|---|
| มีคำสั่งอะไรบ้าง | `npm pkg get scripts` | อ่านชื่อและสิ่งที่สคริปต์จะเรียก ก่อนใช้กับโครงการที่ไว้ใจ |
| เครื่องนี้ใช้รุ่นไหน | [ตรวจรุ่น](#version-checks) | แยกช่วงที่กำหนดกับรุ่นที่ติดตั้งจริง |
| ดูหน้าเว็บในเครื่อง | [เปิดเว็บทดสอบ](#dev-server) | ตรวจปลายทางข้อมูลก่อนใช้ หยุดด้วย Ctrl+C ในหน้าต่างที่เปิดเอง |
| ดูว่าแก้แล้วกระทบส่วนอื่นไหม | [ทดสอบ](#unit-test) และ [สร้างเว็บ](#build) | อ่านผลทั้งสองและตรวจหน้าที่เปลี่ยนในเบราว์เซอร์ |
| เปิดหน้าแรกได้แต่ไฟล์หายบนเว็บ | [ตรวจฐาน URL](teach/cicd-github-pages.md#missing-assets) | ดูชื่อไฟล์และโฟลเดอร์ที่ตั้งใจส่งก่อนเผยแพร่ |

คำสั่งด้านล่างเป็นทางเลือกตามงาน เลือกใช้เฉพาะที่ต้องการ ชื่อโครงการ ชื่อไฟล์และพอร์ตเป็นตัวอย่าง โครงการเดิมให้ยึดค่าจากโครงการนั้น ส่วนโครงการใหม่ดู [แนวทางเลือกรุ่น](../baseline.md)

## Runtime Baseline

ในโครงการเดิมดู `.nvmrc` และ `engines.node` ใน `package.json` แล้วตรวจรุ่นที่เปิดใช้อยู่

```bash
node -v
npm -v
```

ถ้าต้องเปลี่ยนไปใช้รุ่นที่ติดตั้งไว้แล้ว บน macOS ที่ใช้ nvm เรียก `nvm use` ในโฟลเดอร์ที่มี `.nvmrc` ส่วน nvm-windows ให้ระบุเลขรุ่นต่อท้ายเอง จากนั้นตรวจรุ่นซ้ำ หากเครื่องหนึ่งเปิดได้แต่อีกเครื่องไม่ผ่าน ให้เทียบ [ตัวอย่าง Node กับ Angular 22](teach/angular-22-baseline.md#compare-versions)

## Version Checks

```bash
npm ls @angular/core @angular/cli typescript --depth=0
```

ถ้ารายงานแพ็กเกจขาดหรือผิดช่วง ให้ตรวจไฟล์ล็อกก่อน หากติดตั้ง Angular CLI แล้ว ให้เลือกคำสั่งตามระบบปฏิบัติการเพื่อตรวจจากโครงการโดยตรง

```powershell
.\node_modules\.bin\ng.cmd version
```

```bash
./node_modules/.bin/ng version
```

ตัวอย่างที่ใช้ `npx` ในบทนี้สมมติว่ามีแพ็กเกจที่ต้องการในโครงการอยู่แล้ว ยกเว้นส่วนสร้างใหม่ ถ้าเครื่องเสนอให้ดาวน์โหลด ให้หยุดตรวจชื่อและรุ่นก่อน ส่วน `npm outdated` ติดต่อแหล่งแพ็กเกจเพื่อดูรุ่นที่ต่างออกไป การอัปเกรดเป็นอีกขั้นหนึ่ง

## Install Dependencies

คำสั่งเหล่านี้ดาวน์โหลดและเปลี่ยนแพ็กเกจ อาจแก้ไฟล์ล็อกและเรียกสคริปต์ติดตั้ง เลือกคำสั่งทีละรายการ ชื่อ `package-name` หมายถึงชื่อแพ็กเกจที่ตรวจแล้ว

```bash
npm install
npm install package-name
npm install -D package-name
```

ใช้ตอนพัฒนาในเครื่อง และเมื่อต้องเพิ่ม dependency ใหม่

ใช้คำสั่งต่อไปนี้เฉพาะสำเนาที่พร้อมติดตั้งใหม่จากไฟล์ล็อก เช่น ในระบบทดสอบอัตโนมัติ

```bash
npm ci
```

`npm ci` จะลบ `node_modules` แล้ว install ใหม่จาก `package-lock.json` ในคำสั่งเดียว และจะ fail ถ้า `package.json` กับ `package-lock.json` ไม่ sync กัน แทนที่จะปรับ lockfile ให้เองเหมือน workflow พัฒนา

อย่าลบ `package-lock.json` เป็นท่าแรก เพราะ lockfile คือ source of truth ของ version จริงที่ทีม/CI ใช้ร่วมกัน ลบเฉพาะเมื่อตั้งใจให้ npm resolve dependency graph ใหม่ และต้อง review diff + run build/test หลังจากนั้น

## Dev Server

ถ้า `scripts.start` เป็น `ng serve` ให้เลือกเพียงคำสั่งเดียว เมื่อพร้อมแล้วจะเห็นที่อยู่ให้เปิดในเบราว์เซอร์ ตรวจ [ขั้นตอนตั้งแต่เริ่มเว็บ](teach/angular-run-flow-and-angular-json.md#open-library) ได้หากเปิดไม่สำเร็จ

```bash
npm start
npm start -- --host 127.0.0.1 --port 4200
```

หรือรัน Angular CLI ตรง:

```bash
./node_modules/.bin/ng serve --host 127.0.0.1 --port 4200
./node_modules/.bin/ng serve --configuration development --host 127.0.0.1 --port 4200
```

ถ้า port ซ้ำ ให้ใช้ port อื่น เช่น `4201`, `4202`, `4204`

บทเรียน:

- dev server ใช้ตรวจ UI และ interaction
- ถ้าเป็น frontend change ให้นอกจาก build แล้วควรเปิดดูจริง
- port เป็นเรื่องเฉพาะเครื่อง จึงควรจด port ที่ใช้จริงใน `Project/docs/commands.md`

## Generate Code

คำสั่งที่ไม่มี `--dry-run` อาจเขียนหลายไฟล์ ใช้ตัวเลือกนี้ดูรายการก่อนและเปลี่ยนชื่อให้ตรงส่วนงานที่รับผิดชอบ ชื่อย่อเรียกการทำงานเดียวกัน ไม่ต้องสร้างซ้ำ

สร้าง component:

```bash
npx ng generate component components/component-name
```

สร้าง service:

```bash
npx ng generate service services/service-name --dry-run
npx ng generate service services/service-name
```

สร้าง interface:

```bash
npx ng generate interface models/model-name
```

สร้าง Environment Files และเพิ่ม `fileReplacements` ใน `angular.json`:

```bash
npx ng generate environments --dry-run
npx ng generate environments
```

แบบย่อ:

```bash
npx ng g c components/component-name
npx ng g s services/service-name
npx ng g i models/model-name
```

บทเรียน:

- ใช้ generator เมื่ออยากให้ Angular สร้างไฟล์และ naming pattern ให้ถูก
- `--dry-run` แสดงไฟล์ที่จะสร้างโดยยังไม่เขียนลง disk เหมาะตรวจ path และชื่อก่อนสร้างจริง
- `ng generate environments` สร้างไฟล์ config เป็น object ว่างก่อน field เช่น `apiBaseUrl` ต้องเพิ่มตาม public config ที่แอปใช้
- ใน standalone Angular รุ่นใหม่ component ที่ generate จะไม่ต้องอยู่ใน `NgModule`
- ถ้าเป็นไฟล์ model เล็ก ๆ สร้างเองได้ แต่ต้องวางไว้ใน folder ที่มี owner ชัด

## Build

```bash
npm run build
npm run build -- --configuration production
npm run build -- --configuration development
```

คำสั่งสร้างผลลัพธ์ลงโฟลเดอร์ที่ตั้งไว้ ซึ่งอาจแทนที่ผลลัพธ์เดิม ตรวจ `outputPath` ก่อนสร้าง เลือกเพียงชุดที่ตรงงาน และดูขั้น SSR หรือ Prerender เพิ่มหากเปิดใช้

ถ้าต้องรัน Angular CLI โดยตรง:

```bash
./node_modules/.bin/ng build --configuration production --progress=false
./node_modules/.bin/ng build --configuration development --progress=false
```

บทเรียน:

- `--progress=false` ทำให้ log ใน automation อ่านง่ายขึ้น
- `--` หลัง npm script ส่ง option ต่อให้ Angular CLI และ `--configuration` เลือก configuration ใน `angular.json`
- ถ้าโปรเจกต์ใช้ SSR/prerender ต้องดูว่ามีข้อความ prerender สำเร็จ
- build ผ่านคือขั้นต่ำก่อน push งานที่แตะ code หรือ route

## Type Check and Format Checks

Angular build จะช่วยตรวจ template และ TypeScript หลายอย่างอยู่แล้ว

ตรวจ `scripts` ก่อนเพราะ `format` อาจเขียนไฟล์จริง ถ้าต้องการตรวจอย่างเดียวใช้ [Prettier แบบตรวจ](#prettier) หรือสคริปต์ตรวจที่ทีมเตรียมไว้

```bash
npm run lint
npm run typecheck
```

ถ้าไม่มี script เหล่านี้ อย่าสรุปว่าโปรเจกต์พัง ให้ดู `package.json` ก่อนว่า repo นั้นตั้งคำสั่งอะไรไว้

## GitHub Pages Build

ตัวอย่างนี้สมมติว่าเว็บอยู่ใต้ `/Repo_Name/` เลือกคำสั่งเดียวตามที่อยู่จริง หากอยู่รากโดเมนให้ใช้ `/`

```bash
ng build --configuration production --base-href /Repo_Name/
npx ng build --configuration production --base-href /Repo_Name/
```

ตรวจด้วย `npm run` ก่อน ถ้ามีสคริปต์นี้และ path ตรงกับเว็บจึงใช้ได้ ถ้าไม่มีให้ใช้ [วิธีส่งตัวเลือกให้ build](teach/cicd-github-pages.md#github-pages-base-href)

```bash
npm run build:gh-pages
```

บทเรียน:

- ถ้าไม่ตั้ง `base-href` asset เช่น JS/CSS อาจโหลดผิด path
- ค่า `/Repo_Name/` ต้องตรงกับ repo name บน GitHub Pages
- output folder เฉพาะโปรเจกต์ต้องดูใน `angular.json` และ workflow ของ repo นั้น

ตรวจโฟลเดอร์ผลลัพธ์บน PowerShell

```powershell
Get-ChildItem -LiteralPath dist -Recurse -File -Filter index.html
```

บน macOS หรือ Linux

```bash
ls dist
find dist -maxdepth 3 -type f | head
```

สำหรับ Angular SSR/static output มัก deploy จาก:

```text
dist/<AngularProjectName>/browser
```

## Unit Test

ถ้า `test` เรียก `ng test` เลือกรันทุกไฟล์หรือเจาะรายไฟล์อย่างใดอย่างหนึ่ง ตัวอย่าง ChromeHeadless ต้องมีเบราว์เซอร์และส่วนเชื่อมของเครื่องมือทดสอบที่รองรับก่อน ค่าเริ่มต้นของ `@angular/build:unit-test` ในตัวอย่าง Angular 22 ใช้ Vitest กับสภาพแวดล้อมจำลอง

```bash
npm test -- --watch=false
npm test -- --watch=false --include=src/app/services/service-name.spec.ts
npm test -- --watch=false --browsers=ChromeHeadless
```

หรือถ้าโปรเจกต์มี script:

```bash
npm run test:ci
```

บทเรียน:

- `--watch=false` ทำให้ test รันครั้งเดียวแล้วจบ เหมาะกับ CI และก่อน commit
- `--include=...` เลือกรันเฉพาะ spec ที่กำลังพัฒนา path ต้องเทียบจาก project root
- ถ้า test เกี่ยวกับ browser API อาจต้อง mock เช่น `IntersectionObserver`
- ถ้า logic เกี่ยวกับเงิน, reward, auth หรือ data สำคัญ ต้องมี test กัน regression

รัน test เฉพาะ watch mode ตอนกำลังพัฒนา:

```bash
npm test
```

บทเรียน:

- watch mode ดีตอนเขียน code
- ก่อน commit หรือ CI ใช้ run-once เช่น `--watch=false`

## Prettier

ตรวจรูปแบบโดยไม่แก้ไฟล์:

```bash
npx prettier src/app/file.ts src/app/file.spec.ts --check
```

ให้ Prettier เขียนรูปแบบที่แก้แล้วกลับลงไฟล์:

```bash
npx prettier src/app/file.ts src/app/file.spec.ts --write
```

บทเรียน:

- ระบุ path ของไฟล์เพื่อจำกัด scope ไม่ให้ formatter แตะไฟล์อื่นโดยไม่ตั้งใจ
- `--check` ตรวจอย่างเดียว เหมาะกับ validation และ CI
- `--write` แก้รูปแบบในไฟล์จริง ควรตรวจ diff หลังรัน
- Prettier ปรับ spacing, line break และ comma ตาม config แต่ไม่ควรใช้แทน test หรือ build

## Angular CLI New Project

ข้ามส่วนนี้เมื่อกำลังเปิดโครงการเดิม ตัวอย่างดาวน์โหลด Angular CLI แล้วสร้างโฟลเดอร์ `library-demo` พร้อมติดตั้งแพ็กเกจ ใช้เฉพาะในพื้นที่ที่อนุญาตและยังไม่มีชื่อซ้ำ

```bash
# เลือก Node version ก่อน: macOS `nvm use`, Windows `nvm use <version>`
# ใช้ Angular version ตาม baseline.md (ปัจจุบัน 22)
npx @angular/cli@22 new library-demo --routing --style css --ssr --skip-git --package-manager npm
```

ดู options ของ `ng new`:

```bash
npx @angular/cli@22 new --help
```

เหตุผลของ flags:

- `--routing`: เปิด Angular Router ตั้งแต่แรก
- `--style css`: ใช้ stylesheet มาตรฐานเพื่อให้ Tailwind v4 ทำงานตรงกับ Angular/Tailwind docs
- `--ssr`: รองรับ SSR/prerender สำหรับ demo/portfolio
- `--skip-git`: แต่ละ project จะตั้ง git เองและต่อ remote เอง
- `--package-manager npm`: ใช้ npm ให้เหมือนกันทั้ง workspace

หลังสร้างโปรเจกต์:

```bash
cd library-demo
npm run build
npm test -- --watch=false
```

หากต้องการสร้างคลัง Git ใหม่ ให้ตรวจว่าไม่ได้อยู่ในคลังอื่นก่อน แล้วจึงใช้ `git init` และ `git status --short --branch`

ถ้า repo จะ deploy ไป GitHub Pages ให้เพิ่ม script เฉพาะโปรเจกต์ เช่น:

```json
{
  "scripts": {
    "build:gh-pages": "ng build --configuration production --base-href /Repo_Name/"
  }
}
```

## Tailwind CSS v4 Setup

เริ่มจากตรวจว่ามี Tailwind แล้วหรือยัง ถ้าทีมอนุญาตให้ติดตั้ง ให้เลือกทางอัตโนมัติด้วย `ng add tailwindcss` หรือ [ระบุรุ่นและตั้งค่า PostCSS ด้วยตนเอง](teach/tailwind-css-v4.md#setup-ใน-angular) อย่างใดอย่างหนึ่ง การตั้งค่าอัตโนมัติอาจแก้ไฟล์หลายจุด ตรวจสิ่งที่เปลี่ยนก่อนรับงาน

สิ่งที่ควรตรวจเพิ่ม

- Tailwind เป็น styling default ของ Angular frontend ใน workspace นี้
- ใช้ utility classes ใน template เป็นหลัก
- ใช้ `@theme` ใน `src/styles.css` สำหรับสี/font/shadow กลางของโปรเจกต์
- component `.css` ใช้เฉพาะ animation/keyframes หรือ style ที่ Tailwind อ่านยากจริง

## Angular Update

เช็กว่ามี migration อะไร:

```bash
npx ng update
```

ตัวอย่างการย้ายจาก Angular 21 ไป 22 มีการแก้แพ็กเกจและโค้ด ให้สำรองงาน ตรวจความเข้ากันได้ และใช้เฉพาะเมื่ออนุมัติการย้ายรุ่นแล้ว

```bash
npx ng update @angular/core@22 @angular/cli@22
```

หลัง update ต้องรัน:

```bash
npm test -- --watch=false
npm run build
```

บทเรียน:

- อย่า update major version โดยไม่อ่าน changelog
- หลัง update ให้ commit แยกจาก feature งานอื่น
- ถ้า workspace baseline เปลี่ยน ต้องอัปเดต docs กลางด้วย

## SSR and Browser API Checks

ค้นหา browser API ที่ต้อง guard:

```bash
rg "window|document|localStorage|IntersectionObserver|requestAnimationFrame" src
```

ค้นหา `isPlatformBrowser`:

```bash
rg "isPlatformBrowser|PLATFORM_ID" src
```

บทเรียน:

- Angular SSR/prerender อาจรัน code บน server ก่อน browser
- ถ้าแตะ browser API ต้องมี guard
- อ่านต่อที่ [ป้องกันการเข้าถึงหน้าต่างผิดเวลา](teach/browser-apis-ssr-safety.md#browser-only)

## Inspect Project Config

ดู [เส้นทางเริ่มแอป](teach/angular-run-flow-and-angular-json.md) หรือ [แยกไฟล์ตามอาการ](teach/angular-config-files.md#config-by-symptom) บน PowerShell ใช้ `Get-Content -LiteralPath angular.json` เพื่ออ่านไฟล์ได้ ตัวอย่าง `sed` และ `cat` เป็นคำสั่งสำหรับเชลล์บน macOS หรือ Linux ส่วน `rg` ต้องมี ripgrep อยู่แล้ว

ดูสคริปต์

```bash
npm run
```

ดู Angular config:

```bash
sed -n '1,220p' angular.json
```

ดู package versions:

```bash
cat package.json
```

ค้นหา output path:

```bash
rg "outputPath|baseHref|prerender|server" angular.json
```

บทเรียน:

- ก่อนรัน command ต้องรู้ว่า repo นั้นตั้ง script อะไรไว้
- `angular.json` บอก build target, output path และ config สำคัญ
- `package.json` บอก dependency และ script ที่ควรใช้

## Git Checks Before Push

```bash
git status --short --branch
git diff --check
git diff --cached --stat
```

บทเรียน:

- `git status --short --branch` แสดงสถานะเทียบกับข้อมูลที่เครื่องรู้ล่าสุด อาจยังไม่ตรงกับเซิร์ฟเวอร์ขณะนี้
- `git diff --check` ใช้จับ whitespace error
- `git diff --cached --stat` ใช้ดู staged files ก่อน commit

## Search and Read

```bash
rg "search text"
rg --files
sed -n '1,220p' path/to/file.md
```

บทเรียน:

- ใช้ `rg` ก่อน `grep` เพราะเร็วและอ่านง่าย
- ใช้ `rg --files` เมื่ออยากเห็น file list
- ใช้ `sed -n` อ่านช่วงไฟล์โดยไม่เปิดทั้งไฟล์ยาวเกินจำเป็น

## คำถามจากหน้างาน

**ใช้ npm ci ทุกครั้งที่เปิดเว็บไหม** ถ้ารุ่นที่ติดตั้งตรงกับที่ต้องการและเว็บทำงานอยู่แล้ว ใช้สคริปต์เปิดเว็บได้เลย การติดตั้งใหม่มีไว้เมื่อยังไม่มีแพ็กเกจหรือมีเหตุให้ต้องจัดชุดใหม่

**ทดสอบผ่านแล้วทำไมยังเปิดหน้าจอจริงไม่ได้** ชุดทดสอบอาจจำลองเครือข่ายและเบราว์เซอร์ไว้ ให้เปิดจอทดสอบแล้วตรวจ [จากการคลิกถึง API](teach/http-client-and-http-testing.md#loan-request) อีกครั้ง

<details>
<summary>หลักฐานและรอบทบทวน</summary>

[Angular CLI](https://angular.dev/cli/serve) · [Build](https://angular.dev/cli/build) · [Test](https://angular.dev/cli/test) · [สร้างโครงการ](https://angular.dev/cli/new) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) · [npm exec และ npx](https://docs.npmjs.com/cli/v11/commands/npm-exec/)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตรวจการตั้งค่าของ Angular Build 22.1.8 คำสั่งเป็นตัวอย่างแยกตามงาน ไม่ได้ติดตั้งหรืออัปเกรดระบบจริง

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| วิธีใช้และตัวอย่าง | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
