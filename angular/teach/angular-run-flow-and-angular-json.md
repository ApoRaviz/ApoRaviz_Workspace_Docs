---
title: พิมพ์ npm start แล้ว Angular เปิดเว็บได้อย่างไร
description: แกะรอยจากคำสั่งผ่าน package.json กับ angular.json จนเบราว์เซอร์แสดงหน้าแรกและตอบสนองต่อการคลิก
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> เส้นทางเริ่มแอป

</div>

# พิมพ์ npm start แล้ว Angular เปิดเว็บได้อย่างไร {#angular-run-flow-and-angular-json}

> **สรุปใน 1 นาที**<br>
> นิดจะดูปุ่ม “รายการยืมของฉัน” หลังทีมแก้ไข เธอตรวจว่าโครงการใช้คำสั่งใดเปิดเว็บในเครื่อง แล้วเปิดที่อยู่ที่คำสั่งแจ้ง ระบบจะเตรียมไฟล์เว็บให้เบราว์เซอร์โหลด ก่อนที่ Angular จะเริ่มทำงานและตอบสนองต่อการกดปุ่ม

## จากคำสั่งถึงหน้าหนังสือ {#open-library}

สมมติว่าโครงการชื่อ `library` ติดตั้งเครื่องมือแล้ว และตั้งคำสั่ง `start` ไว้เป็น `ng serve`

1. **ตรวจคำสั่ง** เปิด `package.json` ดู `scripts.start` ก่อนเสมอ เพราะแต่ละทีมตั้งชื่อกับขั้นตอนต่างกันได้
2. **เตรียมเว็บ** เมื่อใช้ `npm start` ตามตัวอย่าง เครื่องมือ Angular CLI อ่าน `angular.json` เพื่อเลือกวิธีสร้างเว็บสำหรับพัฒนา
3. **เปิดที่อยู่ในเบราว์เซอร์** เซิร์ฟเวอร์ทดสอบส่งหน้า HTML และไฟล์โปรแกรมให้เบราว์เซอร์
4. **วาดหน้าจอแรก** โค้ดที่ได้จาก `main.ts` เริ่มแอป ค้นหาตำแหน่งของส่วนหลักและแสดงเนื้อหา จากนั้นปุ่มจึงพร้อม [ขอรายการของสมชาย](http-client-and-http-testing.md#loan-request)

**ถ้าเปิดได้แต่ไม่มีรายการ** ตรวจว่าเบราว์เซอร์ส่งคำขอรายการแล้วหรือยัง การเริ่มเว็บสำเร็จเพียงอย่างเดียวยังยืนยันไม่ได้ว่าบริการข้อมูลพร้อมตอบ

## ภาพจำง่าย ๆ

ให้นึกว่าโปรเจกต์ Angular เหมือนร้านที่มีแผงควบคุม:

```text
package.json = ปุ่มที่เรากด เช่น start, build, test
Angular CLI  = คนรับคำสั่งจากปุ่ม
angular.json = คู่มือว่าปุ่มนั้นต้องทำงานแบบไหน
src/main.ts  = ประตูเข้าร้านฝั่ง browser
app.config.ts = การตั้งค่าหลักของแอป
```

เวลาเราพิมพ์:

```bash
npm run start
```

มักแปลว่า:

```text
npm อ่าน package.json
-> เจอ script start = ng serve
-> Angular CLI อ่าน angular.json
-> หา target serve
-> serve เรียก build target แบบ development
-> เปิด dev server ให้ browser เข้าใช้งาน
```

## Technical Term

```text
script = คำสั่งลัดใน package.json
Angular CLI = เครื่องมือ ng ที่ช่วย serve/build/test project
target = งานที่ Angular CLI ทำ เช่น build, serve, test
builder = engine ที่ Angular ใช้ทำ target นั้น
configuration = ชุด setting ย่อย เช่น production, development
entry file = ไฟล์เริ่มต้นที่ระบบเข้าไปทำงานก่อน
```

## ไฟล์หลักทำหน้าที่อะไร

### package.json

`package.json` บอกว่าโปรเจกต์นี้มีคำสั่งอะไรให้เรียก:

```json
{
  "scripts": {
    "start": "ng serve",
    "build": "ng build",
    "test": "ng test"
  }
}
```

จำสั้น ๆ:

```text
npm run start = กดปุ่ม start
npm run build = กดปุ่ม build
npm test      = กดปุ่ม test
```

### angular.json

`angular.json` บอก Angular CLI ว่าแต่ละปุ่มต้องทำอะไร:

```json
{
  "projects": {
    "library": {
      "architect": {
        "build": {},
        "serve": {},
        "test": {}
      }
    }
  }
}
```

คำที่ต้องจำ:

```text
projects   = รายชื่อ Angular project ใน workspace
architect  = รายการ target ที่ Angular CLI ทำได้
build      = วิธี compile app
serve      = วิธีเปิด dev server
test       = วิธี run unit test
```

### build target

ตัวอย่างแนวคิด:

```json
{
  "build": {
    "builder": "@angular/build:application",
    "options": {
      "browser": "src/main.ts",
      "styles": ["src/styles.css"],
      "assets": [{ "glob": "**/*", "input": "public" }]
    }
  }
}
```

ความหมาย:

```text
builder = ใช้ Angular application builder
browser = ไฟล์เริ่มต้นของ app ฝั่ง browser
styles  = global stylesheet
assets  = ไฟล์ static ที่ copy ไปกับ build เช่น ปกหนังสือและไอคอนเว็บ
```

ถ้ามี [SSR หรือการสร้างเว็บฝั่งเซิร์ฟเวอร์](app-config-ssr-hydration.md) อาจเห็นไฟล์เพิ่มดังนี้

```text
server = src/main.server.ts
ssr.entry = src/server.ts
outputMode = server
```

จำว่า SSR ไม่ได้แทน `main.ts` แต่เป็นอีกทางหนึ่งที่ช่วยให้ server render หน้าได้ก่อน browser ทำงานต่อ

### serve target

ตัวอย่างแนวคิด:

```json
{
  "serve": {
    "builder": "@angular/build:dev-server",
    "configurations": {
      "development": {
        "buildTarget": "library:build:development"
      }
    },
    "defaultConfiguration": "development"
  }
}
```

ความหมาย:

```text
ng serve
-> เข้า target serve
-> serve ไปใช้ build target แบบ development
-> เปิด local dev server
```

ดังนั้น `ng serve` ไม่ได้ข้าม build process แต่ใช้ build แบบเร็วสำหรับ dev

### configurations

`configurations` คือชุด setting คนละโหมด:

```json
{
  "production": {
    "budgets": [],
    "outputHashing": "all"
  },
  "development": {
    "optimization": false,
    "sourceMap": true
  }
}
```

จำง่าย ๆ:

```text
development = อ่านง่าย debug ง่าย build เร็ว
production  = optimize สำหรับ deploy จริง
```

## Flow ตอนเริ่มแอปจริง

เมื่อเบราว์เซอร์เปิดหน้า HTML ของตัวอย่างนี้ มันจะโหลด JavaScript ที่สร้างจาก `src/main.ts` การสั่ง `ng build` อย่างเดียวสร้างไฟล์ไว้ก่อน โดยยังไม่ได้เปิดหน้าในเบราว์เซอร์

ตัวอย่างแนวคิด:

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig);
```

flow:

```text
src/main.ts
-> bootstrapApplication(App, appConfig)
-> App component เป็น root component
-> app.config.ts ใส่ providers เช่น router, hydration, error listener
-> Angular render template และผูก event/state
```

### index.html กับ root selector

`src/index.html` เป็น HTML shell ของทั้งหน้า และมีจุดที่ Angular จะ mount แอป:

```html
<body>
  <app-root></app-root>
</body>
```

tag นี้ต้องตรงกับ `selector` ของ root component:

```ts
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
```

flow:

```text
index.html มี <app-root>
-> App component มี selector: 'app-root'
-> main.ts bootstrap App
-> Angular เอา app.html ไป render ในตำแหน่ง <app-root>
```

จำสั้น ๆ:

```text
index.html = กรอบ HTML ทั้งหน้า
selector = ชื่อ tag ที่ Angular ใช้จับ component
app.html = template ที่ถูก render ข้างใน root component
```

ถ้าโปรเจกต์ใช้ routing:

```text
app.config.ts
-> provideRouter(routes)
-> routes บอกว่า URL ไหนเปิด component ไหน
```

## Flow ของคำสั่งหลัก

### npm run start

```text
npm run start
-> package.json scripts.start
-> ng serve
-> angular.json projects.[name].architect.serve
-> buildTarget development
-> เครื่องมือแจ้งที่อยู่สำหรับทดสอบ
-> ผู้ใช้เปิดที่อยู่นั้นในเบราว์เซอร์
-> JavaScript จาก src/main.ts เริ่มทำงาน
```

ใช้ตอน:

- พัฒนา UI
- ดู interaction จริง
- ตรวจ responsive ใน browser

### npm run build

```text
npm run build
-> package.json scripts.build
-> ng build
-> angular.json projects.[name].architect.build
-> defaultConfiguration มักเป็น production
-> compile TypeScript/template/styles
-> เขียนผลลัพธ์ลง dist/
```

ใช้ตอน:

- ตรวจว่า compile ผ่าน
- เตรียม deploy
- เช็ก SSR/prerender issue

### npm test

```text
npm test
-> package.json scripts.test
-> ng test
-> angular.json projects.[name].architect.test
-> unit test builder
-> อ่านไฟล์ spec
```

ใช้ตอน:

- ตรวจ logic
- กัน regression
- ตรวจ component/service ที่มี business rule

## ทำไมแต่ละ project เขียน angular.json ไม่เหมือนกันได้

เพราะ `angular.json` เป็น config เฉพาะ repo สิ่งที่ต่างได้ เช่น:

- ชื่อ project ใน `projects`
- budget ขนาดไฟล์
- SSR เปิดหรือปิด
- asset folder
- stylesheet
- base href ตอน deploy GitHub Pages
- test builder หรือ options
- output path

แต่ core ที่ต้องมองให้ออกคือ:

```text
คำสั่งไหน -> target ไหน -> configuration ไหน -> entry file ไหน
```

ถ้าอ่าน 4 จุดนี้ได้ จะไม่หลงแม้ `angular.json` ของแต่ละ repo หน้าตาไม่เหมือนกัน

## วิธีอ่าน angular.json แบบเร็ว

เริ่มจาก 5 คำถามนี้:

1. ชื่อ project คืออะไร
2. `build` ใช้ builder อะไร
3. `build.options.browser` ชี้ไปไฟล์ไหน
4. `serve.defaultConfiguration` ใช้ development หรือ production
5. มี SSR หรือ output พิเศษไหม

คำสั่งสำหรับดูรายชื่อสคริปต์กับบรรทัดที่เกี่ยวข้อง เมื่อมีเครื่องมือค้นหาข้อความ `rg` แล้ว

```bash
npm run
rg "\"build\"|\"serve\"|\"test\"|\"browser\"|\"server\"|\"ssr\"|\"defaultConfiguration\"" angular.json
```

บน PowerShell:

```powershell
npm run
rg '"build"|"serve"|"test"|"browser"|"server"|"ssr"|"defaultConfiguration"' angular.json
```

## จุดที่มักงง

- `package.json` ไม่ได้ build เอง มันแค่เก็บ script ให้ npm เรียก
- `ng serve` ใช้ `angular.json` เหมือนกัน ไม่ใช่ magic แยกต่างหาก
- `development` และ `production` เป็น configuration คนละชุด
- `src/main.ts` คือ entry ฝั่ง browser
- `src/main.server.ts` และ `src/server.ts` เกี่ยวกับ SSR
- `public/` มักเป็น static asset ที่ copy ไปกับ build
- ถ้า GitHub Pages asset หาย ให้ดู `base-href` และ output folder

## ตรวจเส้นทางโดยยังไม่เปิดเว็บ {#ลองทําเอง}

ดูชื่อโครงการใน `projects` แล้วอ่าน `serve.defaultConfiguration` ตัวอย่างนี้เป็น `development` เมื่อเปิด `serve.configurations.development.buildTarget` จะเห็น `library:build:development` ซึ่งบอกลำดับ โครงการ → งาน → ชุดการตั้งค่า จากนั้นดู `build.options.browser` และตรวจว่ามีค่าอื่นทับในชุดที่เลือกหรือไม่

## คำถามจากหน้างาน {#self-check}

**เปิดเว็บได้แต่ Build สำหรับใช้งานจริงไม่ผ่าน ต้องดูอะไร** เทียบ `scripts.build` กับ `scripts.start` แล้วเปิดค่า `production` และ `development` ใน `angular.json` เช่น ชุดใช้งานจริงอาจจำกัดขนาดไฟล์จนสั่งสร้างไม่ผ่าน

**มีคนใช้พอร์ตเดิมอยู่แล้วทำอย่างไร** ถ้า `start` ใช้ `ng serve` ให้ระบุพอร์ตว่างชั่วคราว เช่น `npm start -- --port 4301` แล้วเปิดที่อยู่ที่เครื่องมือแจ้ง โดยไม่ต้องปิดโปรแกรมของคนอื่น

**ชื่อไฟล์และตัวเลือกต่างจากบทนี้แก้ทั้งหมดเลยไหม** เก็บการตั้งค่าที่ใช้งานได้ไว้ก่อน แล้วดู [หน้าที่แต่ละไฟล์](angular-config-files.md#config-by-symptom) ตามอาการที่พบ

## สรุปจำสั้น ๆ

```text
package.json = ปุ่มคำสั่ง
angular.json = คู่มือของ Angular CLI
build/serve/test = target
configuration = โหมด
main.ts = จุดเริ่ม app ฝั่ง browser
```

<details>
<summary>หลักฐานและรอบทบทวน</summary>

Angular CLI 22 · [โครงสร้างการตั้งค่า](https://angular.dev/reference/configs/workspace-config) · [เปิดเว็บ](https://angular.dev/cli/serve) · [สร้างไฟล์](https://angular.dev/cli/build) · [ทดสอบ](https://angular.dev/cli/test)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตัวอย่างเป็นเหตุการณ์สมมติเพื่ออ่านตาม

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
