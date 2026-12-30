---
title: NestJS สร้างไฟล์อะไรบ้าง ดูก่อนรันคำสั่งได้ไหม
description: นิดกำลังเพิ่มจุดตรวจสถานะในระบบห้องสมุด เธออยากเห็นรายชื่อไฟล์ก่อนเปลี่ยนโครงการ ใช้ Nest CLI หรือเครื่องมือสั่งงาน NestJS พร้อมตัวเลือก `--dry-run` เพื่อดูแผนสร้างไฟล์ แล้วแยกอ่านว่าส่วนไหนต้องเขียนเอง
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[NestJS](index.md) <span> / </span> คำสั่ง

</div>

# NestJS สร้างไฟล์อะไรบ้าง ดูก่อนรันคำสั่งได้ไหม {#nestjs-commands}

> **สรุปใน 1 นาที**<br>
> นิดกำลังเพิ่มจุดตรวจสถานะในระบบห้องสมุด เธออยากเห็นรายชื่อไฟล์ก่อนเปลี่ยนโครงการ ใช้ **Nest CLI** หรือเครื่องมือสั่งงาน NestJS พร้อมตัวเลือก `--dry-run` เพื่อดูแผนสร้างไฟล์ แล้วแยกอ่านว่าส่วนไหนต้องเขียนเอง

## เริ่มจากสิ่งที่ต้องการตรวจ {#inspect-cli}

จากโฟลเดอร์โปรแกรมหลังบ้านที่ไว้ใจได้ เปิด `package.json` ดูคำสั่งใน `scripts` ก่อน คำสั่งต่อไปอ่านรายการโดยไม่สั่งเปิด API

```bash
node --version
npm --version
npm ls @nestjs/core @nestjs/cli jest vitest --depth=0
npm run
```

`--depth=0` ดูเฉพาะแพ็กเกจที่ประกาศโดยตรงในระดับนี้ ถ้า CLI ไม่ปรากฏ ให้ตรวจว่าอยู่ถูกโฟลเดอร์และทีมติดตั้งเครื่องมือไว้ที่ใด หากยังไม่ทราบ อย่าเพิ่งสั่งสร้างไฟล์

| ต้องการทำอะไร | จุดตรวจ |
|---|---|
| เพิ่มส่วนใหม่ในแอปที่มีแล้ว | อ่านผล `CREATE` ซึ่งบอกไฟล์ใหม่ และ `UPDATE` ซึ่งบอกไฟล์เดิมที่จะเปลี่ยน |
| เห็นไฟล์แล้วแต่เรียกไม่ได้ | ตรวจ [Controller และวิธีประกอบเส้นทาง](concepts/controller.md#loan-route) |
| รันชุดตรวจไม่ผ่าน | เทียบชื่อสคริปต์กับตัวทดสอบ เลือกใช้คำสั่ง Jest เฉพาะโครงการที่กำหนดไว้ |
| เว็บไม่อ่านผลจาก API | ดู [ส่วนหัว CORS](concepts/cors-configuration-and-testing.md#compare-origins) |

## หลักก่อนรันคำสั่ง

```text
สร้าง project ใหม่      = รันจากโฟลเดอร์แม่ที่ต้องการให้ project ไปอยู่
generate ส่วนประกอบ     = รันจาก root ของ NestJS project ที่มี nest-cli.json
ไม่แน่ใจว่าแก้อะไรบ้าง = ใช้ --dry-run ก่อน
```

ถ้า Nest CLI อยู่ใน `devDependencies` ของ project แล้ว `npx --no nest` จะเลือก binary จาก `node_modules` ของ project ก่อน จึงไม่จำเป็นต้องติดตั้ง CLI แบบ global

ตรวจ version ของ Nest CLI ที่ project ปัจจุบันใช้:

```bash
npx --no nest --version
```

## สร้าง NestJS Project

ตัวอย่างนี้สมมติว่าเครื่องมี Nest CLI ที่ทีมตรวจรุ่นไว้แล้วและเรียกได้จากโฟลเดอร์แม่ที่แยกไว้ทดลอง ถ้ายังไม่มีให้หยุดก่อน เพราะ `npx` อาจค้นแพ็กเกจจากภายนอก `--no` ปฏิเสธการขอติดตั้งเมื่อเครื่องมือไม่พร้อม ส่วน `--dry-run` ควบคุมเฉพาะการสร้างโครงของ CLI ไม่ห้ามการติดต่อของ npm หรือการเขียนแคช

```bash
npx --no nest new api --package-manager npm --strict --skip-git --dry-run
```

เฉพาะเมื่อจะเริ่มแอปใหม่และยังไม่มีโฟลเดอร์ `api` ชุดนี้อาจดาวน์โหลดและติดตั้งแพ็กเกจด้วย

```bash
npx --no nest new api --package-manager npm --strict --skip-git
```

option ที่ใช้:

```text
--package-manager npm = ใช้ npm และไม่ถามซ้ำ
--strict              = เปิด TypeScript strict settings
--skip-git            = ไม่สร้าง Git repository ซ้อน
--dry-run             = แสดงสิ่งที่จะเปลี่ยน แต่ยังไม่เขียนไฟล์
```

อ่าน flow และ File Map: [Nest CLI และโครงสร้างโปรเจกต์](nest-cli-project-structure.md)

ไฟล์ตัวอย่างด้านล่างสมมติว่าใช้โครงมาตรฐานและสร้างไฟล์ทดสอบด้วย รายชื่ออาจต่างกันตามรุ่นและตัวเลือกของ CLI

## สร้าง Module

ดูผลล่วงหน้า:

```bash
npx --no nest generate module health --dry-run
```

สร้างจริง:

```bash
npx --no nest generate module health
```

รูปแบบทั่วไป:

```text
npx --no nest generate module [[ชื่อ feature]]
```

ผลที่คาด:

```text
CREATE src/health/health.module.ts
UPDATE src/app.module.ts
```

CLI จะสร้าง feature module และเพิ่ม module นั้นเข้า `imports` ของ module แม่ที่เหมาะสม แต่ยังต้องอ่าน diff ทุกครั้งว่า CLI update ไฟล์ใดจริง

คำสั่งแบบย่อมีอยู่ แต่ช่วงเรียนพื้นฐานใช้ชื่อเต็ม `generate module` ก่อนเพื่อให้อ่านแล้วรู้หน้าที่ทันที

## สร้าง Controller

ดูผลล่วงหน้า:

```bash
npx --no nest generate controller health --dry-run
```

สร้างจริง:

```bash
npx --no nest generate controller health
```

รูปแบบทั่วไป:

```text
npx --no nest generate controller [[ชื่อ feature]]
```

ผลที่คาด:

```text
CREATE src/health/health.controller.ts
CREATE src/health/health.controller.spec.ts
UPDATE src/health/health.module.ts
```

CLI สร้าง Controller กับ unit test เริ่มต้น และเพิ่ม Controller เข้า `controllers` ของ Module ที่เกี่ยวข้อง แต่ยังไม่สร้าง route handler ให้ ต้องเพิ่ม `@Get()`, `@Post()` หรือ HTTP method อื่นตาม API contract เอง

อ่าน concept: [Controller](concepts/controller.md)

## สร้าง Service

ดูผลล่วงหน้า:

```bash
npx --no nest generate service health --dry-run
```

สร้างจริง:

```bash
npx --no nest generate service health
```

รูปแบบทั่วไป:

```text
npx --no nest generate service [[ชื่อ feature]]
```

ผลที่คาด:

```text
CREATE src/health/health.service.ts
CREATE src/health/health.service.spec.ts
UPDATE src/health/health.module.ts
```

CLI สร้าง Service ที่มี `@Injectable()` กับ unit test เริ่มต้น และเพิ่ม Service เข้า `providers` ของ Module ที่เกี่ยวข้อง แต่ยังไม่เพิ่ม business method หรือทำให้ Controller เรียก Service อัตโนมัติ

อ่าน concept: [Service](concepts/service.md)

## สร้าง Exception Filter

ดูผลล่วงหน้าโดยยังไม่เขียนไฟล์:

```bash
npx --no nest generate filter common/filters/http-exception --no-spec --flat --dry-run
```

สร้างจริง:

```bash
npx --no nest generate filter common/filters/http-exception --no-spec --flat
```

option ที่ใช้:

```text
--no-spec = ไม่สร้างไฟล์ test จาก generator
--flat    = สร้างไฟล์ตรงใน path ที่ระบุ ไม่สร้างโฟลเดอร์ชื่อ artifact ซ้อน
--dry-run = แสดงไฟล์ที่จะเปลี่ยนโดยยังไม่เขียนจริง
```

ผลที่คาด:

```text
CREATE src/common/filters/http-exception.filter.ts
```

คำว่า `filter` หลัง `generate` คือชนิด artifact หรือ schematic ที่ Nest CLI ใช้เลือก template ไม่ใช่คำสั่งค้นหา ถ้าไม่ระบุชนิด artifact CLI จะไม่รู้ว่าต้องสร้างโครงแบบ Module, Controller, Service หรือ Filter

CLI สร้างโครง `@Catch()` และ `implements ExceptionFilter` ให้ตามชนิด artifact และใช้ชื่อท้ายไฟล์ `.filter.ts` จาก schematic ส่วน exception ที่ต้องจับ, response shape และจุดลงทะเบียนยังต้องออกแบบและเพิ่มเอง

อ่าน concept: [Exception Filter](concepts/exception-filter.md)

## รัน Unit Test ด้วย Jest

รัน test file ที่ได้รับผลกระทบโดยตรง:

```bash
npm test -- status.service.spec.ts --runInBand
```

รัน unit test ทั้งชุด:

```bash
npm test -- --runInBand
```

ความหมาย:

```text
npm test              = เรียก script test ซึ่งรัน Jest
--                    = ตัวคั่นของ npm ส่ง argument หลังจากนี้ต่อให้ Jest
status.service.spec.ts = pattern เลือก test file ที่ต้องการ
--runInBand           = รัน test ต่อกันใน process เดียว ไม่แยก worker
```

`--runInBand` ช่วยให้ output ของ test suite เล็กเรียงตรงและอ่านง่าย แต่ไม่ได้ทำให้ test cases ใช้ Service instance เดียวกัน เพราะ lifecycle ยังขึ้นกับ `beforeEach()` และ test setup

ตรวจ lint เฉพาะ test file โดยไม่แก้อัตโนมัติ:

```bash
npx --no eslint src/status/status.service.spec.ts
```

`npx` เลือก binary จาก `node_modules` ของ project ก่อน คำสั่งนี้ไม่มี `--fix` จึงตรวจอย่างเดียว ไม่เขียนแก้ไฟล์

อ่าน concept: [Unit Test ด้วย Jest](concepts/unit-test.md)

## รัน Backend E2E Test ด้วย Jest และ Supertest

ตรวจว่าชุดทดสอบแยกจากข้อมูลจริงและไม่เรียกบริการจริงที่มีผลข้างเคียง หากยังไม่ทราบว่าเชื่อมที่ใดให้หยุดก่อน

รัน E2E test ตาม script ของ project:

```bash
npm run test:e2e
```

ตัวอย่าง script:

```json
"test:e2e": "jest --config ./test/jest-e2e.json"
```

`--config` บอก Jest ให้ใช้ E2E configuration ที่ระบุ แทน Unit Test config หลัก

ดูค่าที่ Jest resolve จริงโดยไม่รัน test:

```bash
npx --no jest --showConfig --config ./test/jest-e2e.json
```

```text
--showConfig = แสดง configuration หลัง resolve
--config     = เลือก configuration file
```

ตรวจ type ของ source กับ E2E test โดยไม่สร้าง JavaScript:

```bash
npx --no tsc --noEmit -p test/tsconfig.json
```

```text
--noEmit = ตรวจ type แต่ไม่สร้าง output
-p       = รูปย่อของ --project ใช้เลือก tsconfig
```

E2E file มักตั้งชื่อ `*.e2e-spec.ts` และอยู่ใต้ `test/` ตาม `rootDir`/`testRegex` ของ project ไม่ควรเดาจากชื่อไฟล์อย่างเดียว ให้ตรวจ config จริง

อ่าน concept: [Backend E2E Test ด้วย Jest และ Supertest](concepts/backend-e2e-test.md)

## ตรวจ CORS Headers ตอน Runtime

เปิดเฉพาะระบบทดลองที่มี `GET /status` แบบอ่านสถานะทั่วไปและตรวจแล้วว่าไม่มีข้อมูลส่วนตัว ที่อยู่ต่อไปเป็นตัวอย่างบน Windows ปรับตามชุดทดลองของตน บน macOS หรือ Linux ใช้ `curl` แทน `curl.exe`

จำลอง GET จาก frontend origin และแสดง response headers:

```bash
curl.exe -i -H "Origin: http://localhost:4200" http://localhost:3000/status
```

จำลอง origin อื่นเพื่อเปรียบเทียบค่าที่ backend ประกาศว่าอนุญาต:

```bash
curl.exe -i -H "Origin: http://localhost:4300" http://localhost:3000/status
```

จำลอง preflight ที่ต้องการส่ง `GET` พร้อม `Authorization` header:

```bash
curl.exe -i -X OPTIONS -H "Origin: http://localhost:4200" -H "Access-Control-Request-Method: GET" -H "Access-Control-Request-Headers: Authorization" http://localhost:3000/status
```

option ที่ใช้:

```text
-i         = แสดง response headers พร้อม body
-H         = เพิ่ม request header เอง; ใช้ซ้ำได้เมื่อมีหลาย header
-X OPTIONS = กำหนด HTTP method เป็น OPTIONS เพื่อจำลอง preflight
```

`curl` ไม่ได้บังคับใช้ CORS แบบ browser จึงยังแสดง status/body แม้ request origin ไม่ตรงกับ `Access-Control-Allow-Origin` คำสั่งเหล่านี้พิสูจน์เฉพาะ request/response headers ที่ server รับและส่ง

อ่านแนวคิดทั่วไปที่ [CORS](../backend/concepts/cors.md) และอ่าน NestJS E2E pattern ที่ [ตั้งค่าและทดสอบ CORS](concepts/cors-configuration-and-testing.md)

## ตรวจผลหลัง Generate

อ่านไฟล์ใหม่ด้วย เพราะ `git diff` ไม่แสดงเนื้อหาของไฟล์ที่ Git ยังไม่ติดตาม ตรวจสคริปต์ก่อนรันเสมอ โดยเฉพาะ `lint` ที่อาจมี `--fix` ซึ่งแก้ไฟล์ได้ และ `build` ที่สร้างผลลัพธ์ใหม่

```bash
git status --short
git diff
npm run lint
npm run build
```

`generate` สำเร็จไม่ได้แปลว่าโครงสร้างถูกกับความต้องการเสมอ ต้องอ่านไฟล์และรัน validation ต่อ

## จุดที่มักงง

- `nest new` สร้าง project ใหม่ ส่วน `nest generate` เพิ่มส่วนประกอบใน project ที่มีอยู่
- `--dry-run` ไม่สร้างไฟล์ จึงต้องนำ option ออกเมื่อตรวจรายการแล้ว
- ต้องรัน `generate` ใน NestJS project ไม่ใช่ root ของ frontend ที่ไม่มี `nest-cli.json`
- `npx --no nest` ใช้ CLI ของ project ได้ ไม่จำเป็นต้องพึ่ง version global
- Module ที่ generate แล้วอาจยังไม่มี route เพราะต้องมี Controller ก่อน
- Controller ที่ generate แล้วเป็น class เปล่า จึงยังไม่มี route จนกว่าจะเพิ่ม HTTP method decorator
- Service ที่ generate แล้วเป็น class เปล่า และต้องมีผู้เรียก method จึงจะเกิด behavior
- Filter ที่ generate แล้วเป็นเพียง class scaffold ยังไม่ทำงานจนกว่าจะกำหนด catch behavior และลงทะเบียน

## คำถามจากหน้างาน {#เช็กตัวเอง}

**สร้าง Controller แล้วเปิดหน้าได้ทันทีไหม** ต้องมีเมธอดรับงาน เส้นทางตรงกัน และแอปโหลด Module นั้นแล้ว ตัวสร้างไฟล์ยังไม่ได้ออกแบบคำตอบธุรกิจให้

**ทำไมดูผลล่วงหน้าแล้วไม่พบไฟล์ในเครื่อง** `--dry-run` แสดงแผนโดยไม่สร้างไฟล์โครงการ ถ้ามี `UPDATE` ที่ไม่คาดไว้ให้ตรวจชื่อกลุ่มงานและโฟลเดอร์ก่อนทำจริง

## จำสั้น ๆ

```text
new          = สร้าง project
generate     = เพิ่มส่วนประกอบ
--dry-run    = ดูก่อน ยังไม่เขียน
git diff     = ตรวจสิ่งที่ CLI เปลี่ยนจริง
```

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
