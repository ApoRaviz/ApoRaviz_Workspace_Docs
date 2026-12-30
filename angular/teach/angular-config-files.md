---
title: Angular มีไฟล์ตั้งค่าหลายไฟล์ ควรเปิดไฟล์ไหนก่อน
description: เลือกไฟล์ตามอาการ เช่น เว็บขอ API ผิดที่ รูปไม่ขึ้น TypeScript เตือนเรื่อง rootDir หรือทดสอบแล้วหา expect ไม่เจอ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> ไฟล์ตั้งค่า

</div>

# Angular มีไฟล์ตั้งค่าหลายไฟล์ ควรเปิดไฟล์ไหนก่อน {#angular-config-files}

> **สรุปใน 1 นาที**<br>
> สมชายเปิดหน้าเว็บทดสอบที่นิดเตรียมไว้ แต่รายการยืมไม่ขึ้น นิดตรวจพบว่าเว็บกำลังส่งคำขอไปอีกระบบ เธอหยุดก่อนทำรายการ แล้วตามจากคำสั่งที่ใช้เปิดเว็บไปถึงไฟล์ที่กำหนดปลายทาง ข้อมูลที่หายไปจากหน้าจออาจยังอยู่ในระบบที่ถูกต้อง

## ไล่จากอาการโดยไม่ต้องอ่านทุกไฟล์ {#config-by-symptom}

| สิ่งที่เห็น | เปิดตรงไหนก่อน | สิ่งที่ควรพบ |
|---|---|---|
| เปิดเว็บแล้วไปผิดระบบ | [Environment](#environment-files) และ `angular.json` | ชุดพัฒนาชี้ไปยังที่อยู่สำหรับทดสอบ |
| รูปปกไม่ขึ้น | [การตั้งค่า Build](#angular-json) | รูปรวมอยู่ในไฟล์ที่สร้างและ URL ตรงกับตำแหน่ง |
| สีหายทั้งหน้า | [PostCSS](#postcssrc-json) และ [ไฟล์ CSS](tailwind-css-v4.md#pipeline-เบื้องหลัง) | ตัวแปลง CSS และไฟล์หลักทำงานด้วยกัน |
| เฉพาะไฟล์ทดสอบหา `expect` ไม่เจอ | [tsconfig.spec.json](#tsconfig-spec-json) | โปรแกรมแก้โค้ดใช้ชนิดข้อมูลของเครื่องมือทดสอบที่ถูกต้อง |
| กดจัดรูปแบบแล้วไฟล์เปลี่ยนเกือบทุกบรรทัด | [VS Code](#vscode-settings-json) กับ [Prettier](#prettierrc) | ตัวจัดรูปแบบและกฎตรงกัน |

**ตามคำขอของสมชาย** ในระบบทดสอบที่ได้รับอนุญาต ให้ดูเฉพาะปลายทางของ [คำขอรายการยืม](http-client-and-http-testing.md#loan-request) ในแท็บ Network หากผิด ให้ตรวจ `scripts.start` → ชุดการตั้งค่าที่เลือก → ไฟล์ที่ถูกใช้แทนตอนสร้างเว็บ → ค่าที่บริการนำมาประกอบ URL ถ้าใช้ที่อยู่สัมพัทธ์ผ่านตัวกลางที่ส่งต่อคำขอ ให้ตรวจปลายทางของตัวกลางด้วย หยุดก่อนส่งข้อมูลจริงหรือส่งต่อภาพที่มีข้อมูลบัญชี

## เรียนเรื่องนี้เพื่อแก้อาการงงอะไร

เวลาเปิด Angular project เรามักเห็นไฟล์หลายตัวอยู่ root project:

```text
package.json
angular.json
tsconfig.json
tsconfig.app.json
tsconfig.spec.json
.postcssrc.json
.prettierrc
.vscode/settings.json
```

ถ้าไม่รู้บทบาทของแต่ละไฟล์ จะเริ่มงงว่า:

- command นี้ไปอ่าน config ไหน
- build output ไปอยู่ที่ไหน
- TypeScript warning ต้องแก้ไฟล์ไหน
- Tailwind CSS ถูกผูกเข้า Angular ตรงไหน
- format code ควรตั้งใน VS Code หรือ Prettier

## ภาพจำง่าย ๆ

ให้นึกว่า Angular project เป็นร้านทำอาหาร:

```text
package.json        = ปุ่มสั่งงานหน้าร้าน
angular.json        = คู่มือครัวว่าจะ build, serve, test อย่างไร
tsconfig.json       = กฎภาษา TypeScript กลางของร้าน
tsconfig.app.json   = กฎ TypeScript เฉพาะอาหารจาน app
tsconfig.spec.json  = กฎ TypeScript เฉพาะจาน test
.postcssrc.json     = เครื่องปรุง CSS เช่น Tailwind
.prettierrc         = กฎจัดหน้าตา code
.vscode/settings.json = กติกา editor ของคนทำงานใน repo นี้
```

จำสั้น ๆ:

```text
package.json = กดปุ่มอะไร
angular.json = ปุ่มนั้นทำงานอย่างไร
tsconfig*    = TypeScript อ่าน source แบบไหน
PostCSS      = CSS ผ่าน plugin อะไร
Prettier     = code หน้าตาแบบไหน
VS Code      = editor ใช้เครื่องมืออะไร
```

## Angular Scaffold File Map

ไฟล์ในโครงการอาจมาจาก `ng new` จากสิ่งที่ทีมเพิ่มเอง เช่น คู่มือการทำงาน หรือจากตอนติดตั้งและสร้างเว็บ ตัวเลือกที่ใช้สร้างแอปกำหนดว่าไฟล์ใดมีมาตั้งแต่แรก

```text
Project docs
- README.md
- AGENTS.md
- CLAUDE.md

npm/dependency
- package.json
- package-lock.json
- node_modules/

Angular/TypeScript config
- angular.json
- tsconfig.json
- tsconfig.app.json
- tsconfig.spec.json

Source/assets
- src/
- public/

Tooling/editor/git
- .editorconfig
- .prettierrc
- .gitignore
- .vscode/

Generated/cache/output
- .angular/
- dist/
```

ภาพจำ:

```text
root project = แผงควบคุมและกติกาของบ้าน
src/         = ห้องที่เราเขียน code app จริง
public/      = ชั้นวาง static asset ที่ copy ไปกับ build เช่น favicon หรือรูป
node_modules = dependency ที่ npm ดาวน์โหลดมา
dist/        = output ที่สร้างจาก npm run build
```

จุดสำคัญ:

```text
package.json + package-lock.json = source of truth ของ dependency
node_modules = ของที่ติดตั้งจาก source of truth นั้น

src + angular.json + tsconfig* = source/config ที่ใช้ build app
dist = ผลลัพธ์หลัง build ไม่ใช่ไฟล์ที่เราแก้เอง
```

ดังนั้นตอนอ่าน project ใหม่รอบแรก ควร exclude `node_modules/` และ `dist/` ออกจากแผนที่ก่อน เพราะสองโฟลเดอร์นี้ใหญ่และสร้างใหม่ได้

ตัวอย่างคำสั่ง:

```bash
find . -maxdepth 2 -not -path './node_modules*' -not -path './dist*' -print | sort
```

ถ้าต้องการดู flow ว่า command ไปอ่าน `package.json`, `angular.json`, `main.ts` อย่างไร ให้อ่านต่อที่ [Angular Run Flow And angular.json](angular-run-flow-and-angular-json.md)

ถ้าต้องการดู SSR files เช่น `main.server.ts`, `server.ts`, `app.routes.server.ts` ให้อ่านต่อที่ [App Config, SSR และ Hydration](app-config-ssr-hydration.md)

### src/app File Map

ใน Angular standalone app ที่ `ng new` สร้างมา `src/app` มักมีไฟล์เป็นครอบครัวเดียวกัน:

```text
src/app/app.ts
src/app/app.html
src/app/app.css
src/app/app.spec.ts
src/app/app.config.ts
src/app/app.config.server.ts
src/app/app.routes.ts
src/app/app.routes.server.ts
```

ให้แยกเป็น 2 กลุ่มก่อน:

```text
Root component family
- app.ts
- app.html
- app.css
- app.spec.ts

App setup family
- app.config.ts
- app.config.server.ts
- app.routes.ts
- app.routes.server.ts
```

ความหมายแบบจำง่าย:

```text
app.ts   = component class, selector, imports, state
app.html = template ของ root component
app.css  = style เฉพาะ root component
app.spec.ts = test ของ root component

app.config.ts = การตั้งค่าหลักที่ฝั่งเซิร์ฟเวอร์อาจนำไปใช้ร่วมด้วย
app.config.server.ts = provider/config ฝั่ง server
app.routes.ts = client route config
app.routes.server.ts = server render route config
```

จุดที่มักงง:

```text
app.ts ไม่ใช่ไฟล์ test
app.spec.ts คือไฟล์ test ที่ทดสอบ app.ts/app.html behavior
```

ใน standalone component ถ้า template ใช้ component/directive อื่น เช่น `<router-outlet />` ต้องมี import ใน component:

```ts
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

อ่านว่า:

```text
imports: [RouterOutlet]
= app.html ใช้ <router-outlet /> ได้
```

ถ้าต้องการดูว่า `<app-root>` ใน `index.html` จับกับ `selector: 'app-root'` อย่างไร ให้อ่านต่อที่ [Angular Run Flow And angular.json](angular-run-flow-and-angular-json.md)

## Flow เวลาเรารัน command

```text
npm script -> Angular CLI target -> config ของ compiler/styles -> output
```

ใช้ภาพนี้เลือกว่าต้องตรวจ config ชั้นไหน ส่วนลำดับ `start`, `build`, `test` และการเริ่ม application อธิบายเต็มใน [Angular Run Flow and angular.json](angular-run-flow-and-angular-json.md) หน้านี้เน้นหน้าที่ของไฟล์และเหตุผลที่ต้องแก้แต่ละตัว

## ไฟล์หลักทำหน้าที่อะไร

### package.json

`package.json` คือไฟล์ที่บอกว่า project มี dependency อะไร และมี script อะไรให้เรียก

ดูตัวอย่าง `scripts` และวิธีตามคำสั่งไปยัง Angular CLI ใน [Run Flow: package.json](angular-run-flow-and-angular-json.md#package-json)

ควรแก้ไฟล์นี้เมื่อ:

- อยากเพิ่ม command ลัด
- อยากเปลี่ยน script ให้รันบน Windows/PowerShell ได้
- อยากล็อก Node/npm baseline ผ่าน `engines` หรือ `packageManager`

จุดที่มักงง:

```text
package.json ไม่ได้บอก build detail ทั้งหมด
มันแค่บอกว่าจะเรียก ng ด้วยคำสั่งอะไร
detail ส่วนใหญ่ไปอยู่ที่ angular.json
```

### package-lock.json

`package-lock.json` คือไฟล์ล็อก dependency version จริงที่ npm ติดตั้ง

ภาพจำ:

```text
package.json      = ใบสั่งของ ว่าอยากได้ package อะไรและช่วง version ไหน
package-lock.json = ใบเสร็จละเอียด ว่าติดตั้ง package version จริงอะไร
node_modules/     = ของที่ npm ดาวน์โหลดมาตาม lockfile
```

ตัวอย่าง:

```text
package.json      = "@angular/core": "^22.0.0"
package-lock.json = "@angular/core": "22.0.2"
```

ความหมาย:

```text
^22.0.0 = range หรือช่วง version ที่ยอมรับได้
22.0.2  = version จริงที่ lock แล้ว
```

`package-lock.json` ยังช่วยล็อก dependency ลูก, download URL (`resolved`) และ hash ตรวจความถูกต้อง (`integrity`) เพื่อให้เครื่อง dev/CI ติดตั้ง dependency ได้ตรงกัน

จุดที่มักงง:

```text
ลบ node_modules      = ลบของที่ติดตั้งไว้ npm สร้างใหม่ได้
ลบ package-lock.json = ขอ npm resolve dependency graph ใหม่ทั้งชุด
```

ถ้าแพ็กเกจต่างจากที่คาด ให้ตรวจ `npm ls --depth=0` และไฟล์ล็อกก่อน ใช้ `npm ci` เฉพาะสำเนาที่พร้อมติดตั้งใหม่ เพราะคำสั่งนี้จะลบ `node_modules` ก่อน และจะไม่ปรับไฟล์ล็อกให้เองถ้าข้อมูลไม่ตรงกัน

ไม่ควรลบ `package-lock.json` เป็นท่าแรก ยกเว้นตั้งใจ refresh dependency graph และพร้อม review diff + run build/test

### angular.json

`angular.json` คือแผงควบคุมของ Angular CLI: บอกว่า target แต่ละงาน เช่น build/serve/test ใช้ builder ใดและมี options อะไร

รายละเอียด `projects`, `architect`, build/serve targets, assets/styles และ configurations อยู่ที่ [Run Flow: angular.json](angular-run-flow-and-angular-json.md#angular-json) ส่วนหน้าที่ของไฟล์ฝั่ง server อ่านใน [App Config, SSR และ Hydration](app-config-ssr-hydration.md)

ควรแก้ไฟล์นี้เมื่อ:

- asset ไม่ถูก copy ไป build
- stylesheet หลักไม่ถูกโหลด
- GitHub Pages ต้องใช้ base path ตอน build
- ต้องปรับ production/development configuration
- ต้องดูว่า output deploy อยู่ folder ไหน

### Environment files

Environment files คือไฟล์ config ฝั่ง frontend ที่ใช้แยกค่า public config ตาม environment เช่น development กับ production

อ่าน concept สั้น ๆ ได้ที่ [Environment Files](../concepts/environment-files.md)

ภาพจำ:

```text
environment.ts             = base/default config สำหรับ production
environment.development.ts = config สำหรับ development
```

ตัวอย่าง:

```ts
// src/environments/environment.ts
export const environment = {
  apiBaseUrl: 'https://api.example.invalid',
};
```

```ts
// src/environments/environment.development.ts
export const environment = {
  apiBaseUrl: 'https://test-api.example.invalid',
};
```

เมื่อต้องการให้ CLI สร้างไฟล์ ให้ตรวจ [โหมดดูตัวอย่างก่อนเขียน](../commands.md#generate-code) ก่อน คำสั่งต่อไปนี้สร้างไฟล์และแก้การตั้งค่าในโครงการจริง

```bash
ng generate environments
```

generator ของ Angular 22 สร้าง `environment.ts` และ `environment.development.ts` เป็น `export const environment = {};` ก่อน ชื่อ field เช่น `apiBaseUrl` เป็น config ที่เจ้าของแอปเพิ่มเอง ไม่ใช่ field บังคับของ Angular

ถ้าต้องสลับไฟล์ตอน build จะตั้งใน `angular.json` ด้วย `fileReplacements` โดย development configuration จะ replace base file ด้วยไฟล์ development:

```json
{
"configurations": {
  "development": {
    "fileReplacements": [
      {
        "replace": "src/environments/environment.ts",
        "with": "src/environments/environment.development.ts"
      }
    ]
  }
}
}
```

แปลเป็น flow:

```text
ng build --configuration development
-> Angular CLI อ่าน angular.json
-> เจอ fileReplacements ใน development
-> ใช้ environment.development.ts แทน environment.ts ตอน build
```

โค้ด application ต้อง import ไฟล์ฐาน ไม่ import development file โดยตรง:

```ts
import { environment } from '../../environments/environment';

const statusUrl = `${environment.apiBaseUrl}/status`;
```

แบ่ง ownership แบบนี้:

```text
Environment = เจ้าของ API base URL
Service     = เจ้าของ endpoint path เช่น /status
Angular CLI = เจ้าของการเลือกไฟล์ตาม configuration
```

ในตัวอย่างที่ตั้งค่าตามโครงการใหม่ของ Angular CLI 22 และใช้ `@angular/build:unit-test` โดยไม่ได้กำหนด `buildTarget` เพิ่ม จะพบลำดับนี้

```text
ng serve = development
ng build = production เพราะ build.defaultConfiguration เป็น production
ng test  = development เพราะ unit-test builder ใช้ build:development เป็น default
```

อย่าสรุปว่า Unit Test ใช้ base production file เพียงเพราะ target `test` ไม่มี `fileReplacements` เขียนอยู่ข้างใน ต้องดู `buildTarget` ที่ unit-test builder เลือกด้วย

จุดที่ต้องจำ:

- Angular environment files ถูก bundle ไปอยู่ใน JavaScript ฝั่ง browser ได้
- ใส่ได้เฉพาะ public config เช่น API base URL, feature flag ที่ไม่ลับ
- ห้ามใส่ password, private token, secret key หรือ credential จริง
- Angular 22 ใช้ `environment.ts` เป็น base/default production และใช้ `environment.development.ts` สำหรับ development override
- `https://api.example.invalid` ใช้เป็น fail-loud placeholder ได้เมื่อ production domain ยังไม่ถูกกำหนด แต่ต้องเปลี่ยนก่อน deploy
- Build ผ่านไม่ได้พิสูจน์ว่าค่า config ปรากฏใน bundle เสมอไป ถ้าโค้ดที่ใช้ค่านั้นยังไม่ถูกเรียก Angular อาจตัดออกด้วย tree shaking
- ถ้าโปรเจกต์ยังไม่มี backend/API จริง อาจยังไม่ต้องมี environment files

ใน Angular scaffold บางโปรเจกต์อาจยังไม่มี `src/environments/` และยังไม่มี `fileReplacements` ใน `angular.json` จนกว่าเราจะต้องแยกค่า dev/prod จริง

### Angular CLI Cache

ปกติ Angular CLI ใช้ disk cache เพื่อให้ build ครั้งถัดไปเร็วขึ้น

ตั้งค่าอยู่ใน `angular.json`:

```json
{
  "cli": {
    "cache": {
      "enabled": false
    }
  }
}
```

ไม่ควรปิด cache เป็นค่า default ทุกโปรเจกต์ เพราะ cache ช่วยลดเวลา build

แต่ปิดได้เมื่อมีหลักฐานว่า native cache layer มีปัญหา เช่น:

```text
Node process abort โดยไม่แสดง Angular diagnostic
macOS crash report ชี้ไปที่ LMDB native addon
เกิด malloc/double-free ตอน Angular เปิด cache environment
```

ผลที่ได้:

```text
ข้อดี = หลีกเลี่ยง native cache crash และ build ต่อได้
ข้อเสีย = build อาจช้าลง เพราะต้องคำนวณใหม่มากขึ้น
```

จุดสำคัญคือแยกให้ออกว่า:

```text
TypeScript/Angular compiler error = code หรือ config compile ไม่ผ่าน
native cache crash               = process/tooling ล้มก่อนรายงาน code error
```

ก่อนปิด cache ควรลองตรวจ compiler โดยตรง เช่น `ngc -p tsconfig.app.json` และอ่าน system crash report เพื่อยืนยันต้นเหตุ

### tsconfig.json

`tsconfig.json` คือกฎ TypeScript กลางของ project

ตัวอย่าง:

```json
{
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "target": "ES2022",
    "module": "preserve"
  },
  "angularCompilerOptions": {
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true
  }
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
noImplicitOverride = override method ต้องเขียนให้ชัด
noPropertyAccessFromIndexSignature = property ที่มาจาก index signature ต้องอ่านแบบ bracket ให้ชัด
noImplicitReturns = function ที่ควร return ต้อง return ให้ครบทุกทาง
noFallthroughCasesInSwitch = กันลืม break/return ใน switch case
target = JavaScript version ที่ compile ไปหา
module = รูปแบบ module ที่ toolchain ใช้ต่อ
strictInjectionParameters = Angular ตรวจ dependency injection ให้ชัดขึ้น
strictInputAccessModifiers = Angular ตรวจ input access modifier ให้ตรงกติกา
```

เรื่อง `strict`:

```text
Angular schematic strict option = option ตอน generate project
TypeScript "strict": true = เปิดชุด strict family หลายข้อพร้อมกัน
strict family = ความเข้มเรื่อง type/null เช่น strictNullChecks, noImplicitAny
additional checks = กันพลาด logic คนละแกน เช่น noImplicitReturns, noFallthroughCasesInSwitch
```

**ถ้าไม่เห็น `"strict": true` จะตรวจเข้มหรือเปล่า** สำหรับ [TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) ค่าเริ่มต้นของ `strict` เป็น `true` แล้ว ตรวจไฟล์ที่สืบทอดผ่าน `extends` และค่าที่ยกเว้นรายข้อด้วย โครงการที่ยังใช้ TypeScript รุ่นก่อนหน้าอาจได้ผลต่างกัน

**ผลทดลองด้วย TypeScript 6.0.3** เมื่อตรวจ `let title: string = null` โดยไม่กำหนด `strict` ตัวตรวจรายงาน TS2322 เพราะตัวแปรที่เป็นข้อความรับค่าว่างแบบ `null` ไม่ได้ การปิดเฉพาะ `strictNullChecks` ในตัวอย่างทดลองทำให้ข้อผิดพลาดนั้นหายไป แต่พารามิเตอร์ที่ขาดชนิดข้อมูลใน `function show(x) { return x }` ยังรายงาน TS7006 ได้ ควรแก้ชนิดข้อมูลตามความหมายจริงก่อนพิจารณาปรับกฎ

ควรแก้ไฟล์นี้เมื่อ:

- ต้องเปลี่ยน TypeScript rule ระดับทั้ง project
- Angular template type check แจ้งปัญหาที่ควรแก้จริง
- ต้องปรับ compiler option ที่ทุก target ใช้ร่วมกัน

จุดที่มักงง:

```text
tsconfig.json มักเป็นแม่
tsconfig.app.json และ tsconfig.spec.json มัก extends จากไฟล์นี้
```

ถ้าต้องการเข้าใจภาพรวมว่า TypeScript อยู่ตรงไหนใน Angular flow ให้อ่านต่อที่ [TypeScript ใน Angular](typescript-in-angular.md)

### tsconfig.app.json

`tsconfig.app.json` คือ TypeScript config เฉพาะ app code

ตัวอย่าง:

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "rootDir": "./src",
    "types": ["node"]
  },
  "include": ["src/**/*.ts"],
  "exclude": ["src/**/*.spec.ts"]
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
extends = ใช้กฎกลางจาก tsconfig.json
outDir  = output ชั่วคราวของ TypeScript สำหรับ app
rootDir = บอก TypeScript ว่า source หลักเริ่มที่ ./src
types   = โหลด type definition เพิ่ม เช่น node
include = ไฟล์ที่ app compiler ควรอ่าน
exclude = ตัดจากผลของ include เช่น spec แต่ถ้า import โดยตรงยังอาจเข้ามาได้
```

pattern ที่เจอบ่อย:

```text
*  = match แค่ชั้นเดียว
** = match ได้หลายชั้นลึกลงไปเรื่อย ๆ

src/*.ts    = ไฟล์ .ts ที่อยู่ตรงใต้ src เท่านั้น
src/**/*.ts = ไฟล์ .ts ทุกระดับใต้ src
```

ดังนั้น:

```text
src/**/*.ts      = app source ทุกชั้นใต้ src
src/**/*.spec.ts = test files ทุกชั้นใต้ src
```

ภาพจำของ `rootDir` และ `outDir`:

```text
rootDir = ครัวที่เริ่มหยิบ source code
outDir  = กล่องที่ TypeScript เอาผลงาน compile ไปวาง
```

ใน TypeScript 6 เมื่อใช้ไฟล์ตั้งค่า ค่าเริ่มต้นของ `rootDir` อิงตำแหน่งไฟล์ตั้งค่า ค่านี้มีผลกับลำดับโฟลเดอร์ของผลลัพธ์ การเลือกไฟล์เริ่มต้นขึ้นกับ `include` กับ `files` ดู [กรณีที่ต้องระบุ rootDir เอง](#tiny-example-แก้-typescript-rootdir-warning)

### tsconfig.spec.json

`tsconfig.spec.json` คือ TypeScript config เฉพาะ test

ตัวอย่าง:

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "rootDir": "./src",
    "types": ["vitest/globals"]
  },
  "include": ["src/**/*.d.ts", "src/**/*.spec.ts"]
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
เริ่มจากไฟล์ทดสอบและคำประกาศชนิดข้อมูล รวมไฟล์ที่นำเข้าต่อด้วย
types ของ test เช่น vitest/globals ทำให้ describe, it, expect ใช้ได้
outDir แยกจาก app เพื่อไม่ปนกัน
```

`.d.ts` คือ type declaration file:

```text
.ts   = ไฟล์ code ที่มี logic
.d.ts = ไฟล์ประกาศ type ให้ TypeScript รู้จักของบางอย่าง
```

ใน test config จึงมัก include `.d.ts` ด้วย เพื่อให้ test compiler รู้จัก type เพิ่มเติมที่ test หรือ tooling ต้องใช้

ควรแก้ไฟล์นี้เมื่อ:

- test framework เปลี่ยน
- `describe`, `it`, `expect` ขึ้น type error
- ต้องเพิ่ม type สำหรับ test environment

### .postcssrc.json

`PostCSS` คือขั้นตอนประมวลผล CSS ก่อนเอาไปใช้จริง

ตัวอย่าง Tailwind CSS v4:

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
Angular build รู้ว่าต้องให้ PostCSS ใช้ Tailwind plugin
Tailwind utility class ใน CSS/HTML ถูกประมวลผลตาม toolchain
```

ควรแก้ไฟล์นี้เมื่อ:

- เพิ่มหรือลบ PostCSS plugin
- Tailwind ไม่ทำงานทั้งที่ package ติดตั้งแล้ว
- build แจ้ง error เกี่ยวกับ PostCSS plugin

### .prettierrc

`Prettier` คือ formatter สำหรับจัดหน้าตา code

ตัวอย่าง:

```json
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [
    {
      "files": "*.html",
      "options": {
        "parser": "angular"
      }
    }
  ]
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
printWidth = ความยาวบรรทัดที่ formatter พยายามรักษา
singleQuote = ใช้ single quote ในไฟล์ที่ formatter คุมได้
parser angular = ให้ Prettier เข้าใจ Angular template syntax ใน HTML
```

ควรแก้ไฟล์นี้เมื่อ:

- format code ออกมาไม่ตรง style ที่ทีมต้องการ
- HTML Angular format แปลกเพราะ formatter ใช้ parser ไม่ตรง
- อยากให้ทุกคนใน project format เหมือนกัน

จุดที่มักงง:

```text
.prettierrc บอกกติกา format
แต่ VS Code ต้องเลือกใช้ Prettier extension ด้วย
ถ้า editor ใช้ formatter ตัวอื่น ผลลัพธ์อาจไม่ตรง .prettierrc
```

### .vscode/settings.json

`.vscode/settings.json` คือ setting เฉพาะ workspace สำหรับ VS Code

ตัวอย่าง:

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[jsonc]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

ตั้งแบบนี้แล้วได้อะไร:

```text
typescript.tsdk = ระบุตำแหน่ง TypeScript ของโครงการให้เลือกใช้งาน
enablePromptUseWorkspaceTsdk = ให้ VS Code ชวนใช้ TypeScript ของ project
editor.defaultFormatter = ใช้ Prettier เป็น formatter กลาง
[json]/[jsonc] = ให้ JSON ใช้ Prettier ด้วย
```

ควรแก้ไฟล์นี้เมื่อ:

- IDE ใช้ TypeScript คนละ version กับ project
- กด Format Document แล้วไม่ได้ใช้ Prettier
- JSON ถูก format ไม่เหมือนที่ `.prettierrc` ตั้งไว้

## วิธีเลือกว่าจะไปแก้ไฟล์ไหน

```text
อยากเพิ่ม npm command             -> package.json
ng build/serve/test อ่านผิด flow   -> angular.json
asset ไม่ออก dist                  -> angular.json assets
CSS/Tailwind ไม่ทำงาน              -> .postcssrc.json, styles ใน angular.json
API base URL dev/prod ต่างกัน      -> environment files + angular.json fileReplacements
TypeScript rule ทั้ง project       -> tsconfig.json
app build type warning             -> tsconfig.app.json
test type warning                  -> tsconfig.spec.json
format code ไม่ตรงใจ               -> .prettierrc
VS Code ไม่ใช้ formatter ที่ต้องการ -> .vscode/settings.json
```

## Tiny Example: แก้ TypeScript rootDir Warning

อาการ:

```text
The common source directory of 'tsconfig.app.json' is './src'.
The 'rootDir' setting must be explicitly set.
```

คิดแบบคน:

```text
ตรวจไฟล์ตั้งค่าที่แจ้งเตือนก่อน แล้วเทียบตำแหน่งไฟล์ต้นทางทั้งหมด
ถ้าทุกไฟล์ที่ต้องสร้างผลลัพธ์อยู่ใต้ src จึงพิจารณาระบุ rootDir เป็น ./src
```

แก้:

```json
{
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "rootDir": "./src",
    "types": ["node"]
  }
}
```

ผล:

```text
ตรวจซ้ำว่าโครงสร้างไฟล์ผลลัพธ์ตรงกับที่ต้องการและข้อความเดิมหายไป
ถ้ายังมีไฟล์นอก src ให้ตรวจเส้นทางนำเข้าและรากที่ครอบคลุมไฟล์นั้นก่อน
```

## Tiny Example: กด Format แล้ว JSON แตกหลายบรรทัด

อาการ:

```json
{
  "types": [
    "node"
  ]
}
```

คิดแบบคน:

```text
นี่ไม่ใช่ bug ของ Angular
เป็น style จาก formatter ที่ editor เลือกใช้
```

ถ้าอยากให้ VS Code ใช้ Prettier:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

ผล:

```text
editor กับ .prettierrc มีโอกาสให้ผลตรงกันมากขึ้น
diff จาก format ลดความสับสน
```

## สิ่งที่ไม่ควรทำ

- อย่าแก้ `angular.json` แบบเดาสุ่มเพราะ build flow ทั้ง project อาจเปลี่ยน
- อย่าใส่ config เฉพาะเครื่องส่วนตัวลง project ถ้ามันไม่ช่วยทีม
- อย่าเปลี่ยน formatter ไปมาหลายตัวใน repo เดียว เพราะ diff จะรก
- อย่าแก้ `tsconfig.json` กลางถ้าปัญหาเกิดเฉพาะ test หรือ app target
- อย่าเก็บ command เฉพาะ repo ไว้ใน docs กลาง ให้จดใน project docs แทน

## ตรวจปลายทางก่อนแก้ {#ลองทําเอง}

อ่านชื่อสคริปต์ใน `package.json` ก่อนตามค่าใน `angular.json` จดว่าเปิดด้วยชุดใด ไฟล์ไหนถูกแทนที่ และเว็บจะเรียกที่อยู่ใด เทียบกับ [ขั้นตอนการเปิดเว็บ](angular-run-flow-and-angular-json.md#open-library) ถ้าเจอว่าเป็นระบบจริงให้หยุดก่อนทดสอบการเขียนข้อมูล

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ตั้งชื่อไฟล์ว่า development แล้วจะสลับให้อัตโนมัติไหม** ต้องตรวจว่าชุดค่าที่เลือกอ้างถึงไฟล์นั้นผ่าน `fileReplacements` จริง และโค้ดใช้ไฟล์ฐานถูกตัว

**เก็บรหัสผ่านที่ไฟล์ production ได้ไหม** ค่าที่เว็บนำไปใช้ฝั่งเบราว์เซอร์อาจไปถึงเครื่องผู้ใช้ ให้เก็บเฉพาะค่าที่เปิดเผยได้ งานที่ต้องใช้ความลับให้บริการฝั่งเซิร์ฟเวอร์รับผิดชอบ

**ทำไมแก้ค่าที่ dist แล้ววันถัดมาหายอีก** โฟลเดอร์นี้มีไฟล์ที่สร้างใหม่ทุกครั้ง ให้กลับไปตรวจต้นทางแล้วสร้างชุดใหม่ตามขั้นตอนของทีม

## อ่านต่อ

- [Angular Run Flow And angular.json](angular-run-flow-and-angular-json.md)
- [Angular 22 Baseline](angular-22-baseline.md)
- [Angular Commands](../commands.md)

## สรุปจำสั้น ๆ

```text
package.json        = ปุ่ม command
angular.json        = วิธีที่ Angular CLI ทำงาน
environment files   = public config ฝั่ง frontend แยก dev/prod
tsconfig.json       = กฎ TypeScript กลาง
tsconfig.app.json   = กฎ TypeScript ของ app
tsconfig.spec.json  = กฎ TypeScript ของ test
.postcssrc.json     = plugin สำหรับ CSS
.prettierrc         = กติกาจัดหน้าตา code
.vscode/settings.json = ให้ editor ใช้ tool ตรงกับ project
```

<details>
<summary>หลักฐานและรอบทบทวน</summary>

[Angular workspace](https://angular.dev/reference/configs/workspace-config) · [Environment](https://angular.dev/tools/cli/environments) · [Cache](https://angular.dev/cli/cache) · [TypeScript 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) · [rootDir](https://www.typescriptlang.org/tsconfig/rootDir.html) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตรวจค่าตั้งต้นของตัวทดสอบจาก Angular Build 22.1.8 และทดลองกฎ strict ในหน่วยความจำด้วย TypeScript 6.0.3 ตัวอย่างปลายทางและผลการใช้งานเว็บเป็นสถานการณ์สมมติ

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
