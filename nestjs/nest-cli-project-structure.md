---
title: เปิดโครงการ NestJS ครั้งแรก ต้องอ่านไฟล์ไหนก่อน
description: นิดรับช่วงระบบห้องสมุดแล้วเห็นไฟล์จำนวนมาก ให้เริ่มจากคำสั่งเปิดระบบใน `package.json` ตามไปยัง `main.ts` ที่เริ่มแอป แล้วอ่าน `AppModule` ว่าเชื่อมกับกลุ่มงานยืมที่ใด
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](index.md) <span> / </span> Nest CLI และโครงสร้างโครงการ

</div>

# เปิดโครงการ NestJS ครั้งแรก ต้องอ่านไฟล์ไหนก่อน {#nest-cli-และโครงสร้างโปรเจกต์ที่สร้างมา}

> **สรุปใน 1 นาที**<br>
> นิดรับช่วงระบบห้องสมุดแล้วเห็นไฟล์จำนวนมาก ให้เริ่มจากคำสั่งเปิดระบบใน `package.json` ตามไปยัง `main.ts` ที่เริ่มแอป แล้วอ่าน `AppModule` ว่าเชื่อมกับกลุ่มงานยืมที่ใด

## จากโฟลเดอร์ถึงหน้ารายการยืม {#file-tour}

สมมติทีมใช้ Nest CLI หรือโปรแกรมช่วยสร้างโครง และมีคนเพิ่มส่วนยืมหนังสือภายหลัง นิดอยากรู้ว่าพอกดปุ่มแล้วทีมแก้กฎในไฟล์ไหน

| อยากรู้เรื่องอะไร | เปิดดู |
|---|---|
| ใช้คำสั่งอะไรเริ่มแอป | `package.json` ดูรายการ `scripts` และเครื่องมือที่ระบุไว้ |
| เปิดรับคำขอและตั้งค่าส่วนกลางตรงไหน | `src/main.ts` ตามฟังก์ชันเริ่มโปรแกรม |
| มีงานยืมแล้วหรือยัง | `src/app.module.ts` ดูว่าเชื่อมถึง [LoansModule](concepts/module.md#loan-module) หรือไม่ |
| ปุ่มรายการยืมเรียก URL อะไร | [Controller](concepts/controller.md#loan-route) และส่วนต้นของ URL ที่กำหนดเมื่อเริ่มแอป |
| โปรแกรมเลือกข้อมูลตามเงื่อนไขอะไร | [Service](concepts/service.md#loan-service) และ [คำสั่งอ่านข้อมูล](../postgresql/teach/orm-and-database-access.md#loan-sql) |

โครงการที่เพิ่งสร้างอาจยังไม่มีงานยืมเลย เพราะเครื่องมือสร้างเพียงโครง ส่วนกฎยืมหนังสือเป็นงานที่ทีมเพิ่มเอง

## เรียนเรื่องนี้เพื่ออะไร

บทนี้ช่วยแยกให้ออกว่า NestJS กับ Nest CLI ไม่ใช่สิ่งเดียวกัน และช่วยให้อ่านโครงสร้างที่ `nest new` สร้างมาได้โดยไม่ต้องจำชื่อไฟล์ทั้งหมดพร้อมกัน

## ภาพจำง่าย ๆ

ลองนึกถึงการสร้างบ้าน:

```text
NestJS   = โครงสร้างและวัสดุที่ใช้สร้าง backend
Nest CLI = ผู้ช่วยช่างที่ตั้งโครงเริ่มต้นตามแบบมาตรฐาน
```

ผู้ช่วยสร้างโครงให้ได้ แต่ business logic ของระบบยังต้องออกแบบและเขียนเอง

## แปลเป็นศัพท์เทคนิค

- **NestJS** คือ backend framework ที่ application ใช้ตอนทำงานจริง
- **Nest CLI** คือ command-line tool สำหรับ scaffold, generate, build และ start โปรเจกต์
- **scaffolding** คือการสร้างไฟล์และ configuration เริ่มต้นให้พร้อมพัฒนาต่อ
- **standard mode** คือโครงสร้างเริ่มต้นของ Nest ที่มี application และ `package.json` ของตัวเอง

## สร้างอย่างปลอดภัย

ถ้าแค่รับช่วงงาน ให้อ่านโครงเดิมได้ทันที ถ้าจะเริ่มโครงการใหม่ให้ตรวจว่าเลือกโฟลเดอร์ถูกต้องและรู้รุ่นเครื่องมือก่อนเปิด [คำสั่งดูรายการไฟล์ล่วงหน้า](commands.md#inspect-cli) แยกให้ออกว่า `--dry-run` คุมการสร้างไฟล์ของ Nest CLI ส่วนตัวจัดการแพ็กเกจอาจมีการอ่านหรือเขียนแคชของตัวเอง

## File Map

ตัวอย่างนี้อิงโครงการที่ใช้ npm และ Jest ชื่อไฟล์ขึ้นกับรุ่นของ CLI และตัวเลือกที่ให้ไว้ หากพบ Vitest ให้ตรวจสคริปต์กับไฟล์ตั้งค่าของโครงการนั้นก่อน ไม่ต้องเพิ่มไฟล์ Jest ให้เหมือนตัวอย่าง

```text
api/
├─ Configuration
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ nest-cli.json
│  ├─ tsconfig.json
│  ├─ tsconfig.build.json
│  ├─ eslint.config.mjs
│  └─ .prettierrc
│
├─ Application source
│  └─ src/
│     ├─ main.ts
│     ├─ app.module.ts
│     ├─ app.controller.ts
│     ├─ app.service.ts
│     └─ app.controller.spec.ts
│
├─ End-to-end tests
│  └─ test/
│     ├─ jest-e2e.json
│     ├─ tsconfig.json (เพิ่มเมื่อ test ต้องมี TypeScript config แยก)
│     └─ app.e2e-spec.ts
│
└─ Generated/local output
   ├─ node_modules/
   ├─ dist/
   └─ coverage/
```

แผนที่หน้าที่:

```text
package.json      = scripts และช่วง version ของ dependencies
package-lock.json = dependency tree และ version ที่ resolve แล้ว
nest-cli.json     = configuration ที่ Nest CLI อ่าน
tsconfig*.json    = กฎ compile TypeScript
src/              = source code ที่เราแก้
test/             = end-to-end tests
node_modules/     = dependencies ที่ติดตั้งใหม่ได้
dist/             = build output ที่สร้างใหม่ได้
coverage/         = test report ที่สร้างใหม่ได้
```

## `jest-e2e.json` กับ `test/tsconfig.json` ทำคนละหน้าที่

```text
jest-e2e.json      = บอก Jest ว่าจะค้นหาและรัน E2E test อย่างไร
test/tsconfig.json = บอก TypeScript/IDE ว่าจะตรวจ type ของไฟล์ test อย่างไร
```

ถ้า E2E test รันผ่าน แต่ VS Code ขีดแดงที่ `describe`, `it`, `beforeEach` หรือ `afterEach` ทั้งที่ติดตั้ง `@types/jest` แล้ว อาจเพิ่ม TypeScript config เฉพาะโฟลเดอร์ test:

```json
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "noEmit": true,
    "incremental": false,
    "rootDir": "..",
    "types": ["node", "jest"]
  },
  "include": ["./**/*.ts", "../src/**/*.ts"]
}
```

เหตุผลที่ `rootDir` ต้องครอบคลุมทั้ง `src/` และ `test/` คือ E2E test มัก import root Module จาก `src/` ถ้ากำหนดขอบเขตไว้แค่ `test/` TypeScript จะรายงานว่า source file อยู่นอก `rootDir`

ตรวจ config นี้โดยไม่สร้าง JavaScript:

```bash
npx --no tsc --noEmit --project test/tsconfig.json
```

อย่าเพิ่ม config นี้โดยอัตโนมัติทุก project ถ้า editor และ test ทำงานถูกอยู่แล้ว ให้เพิ่มเมื่อมีเหตุผลและตรวจด้วย compiler จริง

อ่าน flow ตั้งแต่ Jest config, Nest test application ถึง Supertest request ที่ [Backend E2E Test ด้วย Jest และ Supertest](concepts/backend-e2e-test.md)

## เมื่อ IDE กับ Project ใช้ TypeScript คนละ Version

repository เดียวอาจมี frontend ที่ root และ NestJS backend ในโฟลเดอร์ย่อย โดยแต่ละส่วนมี `package.json` และ `node_modules` ของตัวเอง IDE จึงอาจแสดง warning จาก TypeScript อีก version หนึ่งได้

ตรวจจากโฟลเดอร์ของ project ที่กำลังทำ:

```bash
npx --no tsc --version
npm ls typescript --depth=0
```

ถ้า IDE เตือนว่า compiler option เก่ากำลัง deprecated ให้ตรวจว่า project ใช้ option นั้นจริงหรือไม่ก่อนเพิ่ม `ignoreDeprecations`

ตัวอย่าง: ถ้ามี `baseUrl` แต่ไม่มี path alias หรือ non-relative import ที่พึ่งพา option นี้ สามารถลบ `baseUrl` แล้วรัน lint/build/test ยืนยันได้ การเพิ่ม `ignoreDeprecations` จะเพียงซ่อน warning และเลื่อนการแก้ปัญหาออกไป

## Entry Point: `main.ts`

```ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
```

อธิบายทีละส่วน:

- `NestFactory` สร้าง Nest application
- `AppModule` เป็น [root module](concepts/module.md) ที่ Nest ใช้เริ่มสร้าง application graph
- `app.listen(...)` เปิด HTTP server โดยใช้ `PORT` ถ้ามี มิฉะนั้นใช้ `3000`
- `void bootstrap()` เรียกฟังก์ชันเริ่มระบบและระบุชัดว่าไม่ได้นำค่าจาก Promise ไปใช้ตรงนั้น

`main.ts` กับ `nest-cli.json` จึงมีคนละหน้าที่:

```text
main.ts       = entry point ของ application
nest-cli.json = กติกาที่ CLI ใช้จัดการ source และ compiler
```

## Flow ตอน Start และ Build

```text
npm run start:dev
-> package.json เรียก nest start --watch
-> Nest CLI อ่าน nest-cli.json และ tsconfig
-> compile src/*.ts
-> เริ่ม application จาก main.ts
-> เฝ้าดูไฟล์และ incremental compile เมื่อ source เปลี่ยน
```

```text
npm run build
-> nest build
-> compile TypeScript จาก src/
-> สร้าง JavaScript และไฟล์ประกอบใน dist/
```

ไฟล์ใน `dist` อาจมี:

- `.js` คือ JavaScript ที่ Node.js รัน
- `.d.ts` คือ type declaration
- `.js.map` คือ source map ที่เชื่อม error กลับไปยัง TypeScript
- `.tsbuildinfo` คือข้อมูลช่วย incremental build

แก้ source ใน `src` แล้ว build ใหม่เสมอ อย่าแก้ไฟล์ใน `dist` ด้วยมือ

## Source of Truth กับสิ่งที่สร้างใหม่ได้

ต้อง commit:

```text
src/
test/
package.json
package-lock.json
nest-cli.json
tsconfig*.json
lint/format config
```

ไม่ commit:

```text
node_modules/ = สร้างใหม่ด้วย npm install หรือ npm ci
dist/         = สร้างใหม่ด้วย npm run build
coverage/     = สร้างใหม่ด้วย npm run test:cov
```

ถ้าสร้าง Nest project เป็นโฟลเดอร์ย่อยใน Git repo เดิมและใช้ `--skip-git` ต้องตรวจว่า `.gitignore` ของ repo แม่ครอบคลุมโฟลเดอร์ย่อยจริง:

```text
/api/node_modules
/api/dist
/api/coverage
```

ตรวจด้วย:

```bash
git check-ignore -v api/node_modules/@nestjs/core/package.json api/dist/main.js
git status --short --untracked-files=all
```

## Validation เริ่มต้น

เฉพาะโครงการที่ใช้ Jest และแยกชุดทดสอบจากข้อมูลจริงแล้ว ตรวจสคริปต์ก่อนรัน `lint` อาจแก้ไฟล์ได้ และ `build` สร้างผลลัพธ์ใหม่ ส่วน E2E อาจเชื่อมบริการจริงถ้าตั้งค่าไม่ครบ

```bash
npm run lint
npm run build
npm test -- --runInBand
npm run test:e2e
```

- unit test ตรวจ behavior ของ class หรือหน่วยย่อย อ่านต่อที่ [Unit Test ด้วย Jest](concepts/unit-test.md)
- end-to-end test สร้าง application แล้วส่ง HTTP request ผ่าน flow จริงมากขึ้น
- lint warning ยังควรอ่านและแก้ แม้ command จะจบด้วย exit code สำเร็จ

ตัวอย่าง warning ที่พบบ่อยคือ floating Promise จาก `bootstrap();` เมื่อ lint rule บังคับให้ Promise ต้องถูกจัดการหรือระบุว่าไม่ใช้ค่า จึงเขียน `void bootstrap();` ได้เมื่อเป็นเจตนาของโปรแกรม แต่ `void` ไม่ได้จัดการข้อผิดพลาดที่อาจเกิดขึ้น ให้มีแนวทางรองรับเมื่อเริ่มระบบไม่สำเร็จด้วย

## จุดที่มักงง

- Nest CLI ไม่ใช่ backend และไม่ได้สร้าง business logic ให้เสร็จ
- `main.ts` เปิด application ส่วน `AppModule` เป็นตัวรวบรวมส่วนประกอบหลัก
- `nest-cli.json` ไม่ใช่ runtime entry point
- ในแอปที่ใช้ npm และมี `package-lock.json` ให้เก็บไฟล์ล็อกร่วมกับโค้ด ส่วน `node_modules` ไม่ต้อง commit
- Git repo เดียวที่มีหลาย application ไม่ได้แปลว่าต้องใช้ Nx ทันที อ่านต่อที่ [Monorepo และ Managed Monorepo](../backend/concepts/monorepo.md)
- ต้องรัน `npm install` ใน project ที่ import package นั้น ถ้า frontend กับ backend มี `package.json` แยกกัน

คำสั่งที่ใช้ในบทนี้รวมไว้ที่ [NestJS Commands](commands.md)

## วิธีตรวจจากตัวอย่าง {#ลองทําเอง}

อ่าน `package.json` และ `nest-cli.json` จากโครงการที่มีอยู่ เทียบเส้นทางเริ่มโปรแกรมกับ `src/main.ts` แล้วตามชื่อ Module ที่ส่งให้ `NestFactory.create()` ถ้าต้องการตรวจตัวอย่างด้วยคำสั่ง ให้ดู [รายการตรวจเบื้องต้น](commands.md#inspect-cli) ก่อน

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ทำไมเปิดแอปได้แม้ไม่มี Nest CLI ติดตั้งทั้งเครื่อง** สคริปต์ของ npm ใช้เครื่องมือที่ติดตั้งในโครงการได้ และชุดที่สร้างเสร็จอาจเปิดด้วย Node.js โดยตรง

**ถ้าแก้ใน dist แล้วทำไมครั้งถัดไปหาย** โฟลเดอร์นี้เป็นผลจากการสร้างโปรแกรม ให้แก้ต้นฉบับใน `src` แล้วสร้างผลลัพธ์ใหม่

## จำสั้น ๆ

```text
Nest CLI      = สร้างและจัดการโครงโปรเจกต์
main.ts       = จุดเริ่ม application
nest-cli.json = กติกาของ CLI
src           = แก้และ commit
node_modules/dist = สร้างใหม่ได้ ไม่ commit
```

## อ้างอิง

- [NestJS First Steps](https://docs.nestjs.com/first-steps)
- [Nest CLI Overview](https://docs.nestjs.com/cli/overview)
- [Nest CLI Usage](https://docs.nestjs.com/cli/usages)

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจ ตัวเลือกสร้างโครงการและดูผลล่วงหน้ากับเอกสาร Nest CLI และการเรียกโปรแกรมผ่าน npm ไม่ได้ติดตั้ง CLI หรือสร้างโปรเจกต์ในรอบนี้ ตรวจรุ่นที่มีในแต่ละโครงการก่อนใช้ตัวเลือก เมื่อ 30 ธันวาคม 2026

[Nest CLI](https://docs.nestjs.com/cli/usages) · [npm exec และ npx](https://docs.npmjs.com/cli/v11/commands/npm-exec/) · [npm ls](https://docs.npmjs.com/cli/v11/commands/npm-ls/)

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
