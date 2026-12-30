---
title: เปิดเว็บแล้วเจอปัญหา เริ่มดู Backend ตรงไหน
description: เลือกอาการที่พบจากหน้าเว็บแล้วตามสาเหตุไปยัง API สิทธิ์ และฐานข้อมูล
pageClass: workdocs-lesson
outline: 2
---

# เปิดเว็บแล้วเจอปัญหา เริ่มดู Backend ตรงไหน {#quick-recall-—-backend}

> **สรุปใน 1 นาที**<br>
> สมชายเข้าเว็บได้ แต่หน้า “รายการยืม” ไม่แสดงหนังสือ ให้ดูข้อความบนจอก่อน ถ้าเห็น “ไม่มีรายการ” กับ “โหลดไม่สำเร็จ” สาเหตุและวิธีตรวจต่างกัน ดู [ตัวอย่างคำตอบจากระบบ](../angular/teach/data-binding-ui-state-and-component-testing.md#loan-screen) แล้วเลือกอาการใกล้เคียงด้านล่าง

| สิ่งที่เจอ | ประเด็นที่ควรดู |
|---|---|
| ล็อกอินผ่าน แต่เปิดรายการไม่ได้ | [ตรวจตัวตนแล้ว ยังต้องตรวจสิทธิ์](concepts/authentication.md#permission-lab) |
| เปลี่ยนรหัสแล้วเครื่องเก่ายังค้างหน้าเดิม | [ข้อมูลที่เห็นบนจอกับการขอข้อมูลใหม่](concepts/session-cookie.md#old-device) |
| ลืมรหัสแล้วเจ้าหน้าที่บอกรหัสเดิมไม่ได้ | [ระบบเก็บค่าตรวจรหัสอย่างไร](concepts/password-hashing.md) |
| กรอกรหัสถูกแต่ขึ้น 429 | [ระบบจำกัดคำขอในช่วงเวลา](concepts/rate-limiting.md#rate-lab) |
| สถานะพร้อม แต่ค้นหนังสือไม่ได้ | [แยกผลตรวจจากคำขอรายการ](concepts/health-check.md#health-lab) |
| เว็บทดสอบมีข้อมูลคนละชุด | [ตรวจว่า API ต่อฐานไหน](../docker/commands.md#diagnose) |

## [Backend Stack](index.md)

```text
Angular    = หน้าร้านที่ user ใช้
Backend    = หลังร้านที่รับคำขอและตัดสินใจ
PostgreSQL = ฐานข้อมูลที่เก็บรายการของร้าน
Node.js    = ตัวรันเบื้องหลังสำหรับ JavaScript เช่น NestJS
.NET       = ตัวรันที่ใช้กับ ASP.NET Core เช่น API ภาษา C#
```

## [API Contract](concepts/api-contract.md)

```text
frontend     = คนสั่งอาหาร
endpoint     = คนรับออเดอร์
API contract = เมนูและกติกาว่าต้องสั่งอย่างไร
service/DB   = ครัวหลังร้าน
```

## [Web Service, Web API และ REST](concepts/web-service-and-web-api.md)

```text
Web App = หน้าร้านที่คนใช้งาน
Web API = ช่องทางที่โปรแกรมคุยกัน
Service = งานที่รับผิดชอบ ไม่จำเป็นต้องเปิด HTTP เสมอไป
REST = แนวทางออกแบบ API โดยมองข้อมูลเป็น resource
```

## [CORS](concepts/cors.md)

```text
origin = protocol + host + port
backend ส่งกติกาว่า origin ใดอ่าน response ได้
browser เป็นคนตรวจกติกานั้น
API ตอบ 200 เบราว์เซอร์ก็อาจไม่ให้ JavaScript อ่านคำตอบข้ามต้นทาง
เซิร์ฟเวอร์ยังต้องตรวจสิทธิ์ของผู้ใช้เอง
```

## [HTTPS, TLS และ Certificate](concepts/https-tls-certificate.md)

```text
DNS = พาไปหาปลายทาง
certificate = หลักฐานยืนยันชื่อของปลายทาง
TLS = ช่องทางที่เข้ารหัสก่อนส่ง HTTP request
```

## [Privilege Escalation](concepts/privilege-escalation.md)

```text
user ทั่วไป          = บัตรผ่านเข้าบางห้อง
admin                = บัตรผ่านระดับสูง
สิทธิ์เกินขอบเขต = เปิดข้อมูลของคนอื่นได้ หรือทำงานของผู้ดูแลได้
```

## [Sequence Diagram](concepts/sequence-diagram.md)

```text
sequence diagram = แชตกลุ่มที่เรียงว่าใครส่งอะไรให้ใครตามเวลา
```

## [Race Condition](concepts/race-condition.md)

```text
หนังสือเหลือ 1 เล่ม ทั้งสองคนเห็นว่าว่างตอนอ่าน
ตรวจซ้ำตอนเขียนและยืนยันผลก่อนแจ้งว่าจองสำเร็จ
```

## [Monorepo](concepts/monorepo.md)

```text
repository เดียว = ศูนย์การค้าหนึ่งอาคาร
แต่ละ app/library = ร้านคนละร้านในอาคาร
เครื่องมือจัดการ  = ฝ่ายอาคารที่ดูความสัมพันธ์ระหว่างร้าน
```

## [Fastify](fastify.md)

```text
Fastify = เครื่องมือรับคำขอ HTTP และส่งคำตอบ
NestJS  = จัดงานเป็นส่วนต่าง ๆ และเลือกใช้ Fastify รับคำขอได้
```

## [LINE OA Webhook](line-oa-webhook.md)

```text
Angular frontend   = หน้าจอที่ staff ใช้
Backend            = หลังร้านที่เก็บกุญแจและตัดสินใจ
Webhook            = LINE ส่งเหตุการณ์เข้าหลังร้าน
Messaging API      = ระบบร้านขอให้ LINE ส่งข้อความถึงลูกค้า
```

## [Node.js](../nodejs/)

```text
JavaScript ใน browser = ทำงานบนหน้าจอ user
Node.js                = ทำงานหลังบ้าน แตะไฟล์ รัน command และเปิด server
```

## [CLI File Processing](../nodejs/teach/01-cli-file-processing.md)

```text
parser   = อ่านหนึ่งบรรทัดแล้วแยกชนิดและค่า
splitter = เลือกว่ารายการไปสาขาใด
writer   = เขียนผลและแจ้งถ้าเขียนไม่สำเร็จ
CLI      = รับคำสั่งและรายงานผลให้ผู้ใช้
```

## [Stream และ Backpressure](../nodejs/teach/02-node-stream-backpressure.md)

```text
readFile = เทน้ำทั้งถังเข้ากะละมังทีเดียว
stream   = เปิดก๊อกให้น้ำไหลทีละช่วง
ถ้าเขียนไม่ทัน ให้พักส่งรายการถัดไป หลีกเลี่ยงการส่งรายการเดิมซ้ำ
```

## [CLI Arguments และ Errors](../nodejs/teach/03-cli-arguments-and-errors.md)

```text
terminal argument = ใบงานที่ user ยื่นมา
parser            = คนอ่านใบงาน
options           = รายละเอียดงาน
core logic        = คนทำงานจริง
```

## [File Backup Safety](../nodejs/teach/04-file-backup-safety.md)

```text
input/  = ถาดเอกสารรอทำ
output/ = ถาดงานที่ทำเสร็จ
backup/ = อาจเป็นเพียงที่ย้ายต้นฉบับไปพัก

ถ้าแยกไฟล์ได้แค่สาขาเดียว ให้เก็บต้นฉบับไว้และตรวจงานค้างก่อนสั่งซ้ำ
ย้ายไฟล์อย่างเดียวไม่ได้เพิ่มสำเนา ต้องตรวจด้วยว่ามีสำเนาที่กู้คืนได้
```

## [Test และ Temp Files](../nodejs/teach/05-node-test-temp-files.md)

```text
ไฟล์ project จริง = โต๊ะทำงานจริง
temp folder        = โต๊ะทดลองชั่วคราว
```

## [Node และ npm Version](../nodejs/teach/06-node-npm-version-check.md)

```text
Node.js = ตัวรัน JavaScript นอก browser
npm     = ผู้จัดการ package และปุ่มรัน script ที่มากับชุด Node
```

## [Environment Variable](../nodejs/concepts/environment-variable.md)

```text
code                 = วิธีทำงานที่เขียนไว้
environment variable = กระดาษโน้ตที่ห้องทำงานส่งให้ก่อนเริ่มงาน
```

## [.env File](../nodejs/concepts/dotenv-file.md)

```text
.env         = ค่าตั้งของโปรแกรม อาจมีความลับ
.env.example = ชื่อค่าที่ต้องเตรียมพร้อมข้อมูลสมมติ
.gitignore   = ให้ Git ข้ามไฟล์ที่ตรงกฎและยังไม่ถูกติดตาม
```

**เพิ่มชื่อไฟล์ใน .gitignore แล้วทำไม Git ยังเห็นอยู่** กฎนี้ไม่ยกเลิกการติดตามเดิม หากไฟล์มีค่าลับ ให้หยุดก่อนเผยแพร่แล้วดู [วิธีตรวจสถานะไฟล์](../nodejs/concepts/dotenv-file.md) หากค่าหลุดออกไปแล้วให้ [จัดการกุญแจที่เปิดเผย](../nodejs/concepts/secret.md#exposed-key)

## [Secret](../nodejs/concepts/secret.md)

```text
source code = สูตรอาหารที่แชร์ได้
secret      = กุญแจห้องเก็บวัตถุดิบที่ห้ามแชร์
```

## [NestJS](../nestjs/)

```text
Angular component/service/config
NestJS  controller/service/module

หน้าบ้านและหลังบ้านใช้แนวคิดแบ่งหน้าที่คล้ายกัน
```

## [Nest CLI และโครงสร้างโปรเจกต์](../nestjs/nest-cli-project-structure.md)

```text
NestJS   = โครงสร้างและวัสดุที่ใช้สร้าง backend
Nest CLI = ผู้ช่วยช่างที่ตั้งโครงเริ่มต้นตามแบบมาตรฐาน
```

## [NestJS Module](../nestjs/concepts/module.md)

```text
AppModule    = สำนักงานใหญ่
FeatureModule = แผนกที่รวม controller/service ของเรื่องเดียวกัน
```

<details>
<summary>วันตรวจและรอบทบทวน</summary>

ตรวจความต่างระหว่างการรับคำตอบกับสิทธิ์อ่านข้ามต้นทางจาก [MDN เรื่อง CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) เทียบ [Stream ของ Node.js 24.16.0](https://nodejs.org/download/release/v24.16.0/docs/api/stream.html) และ [กฎการข้ามไฟล์ของ Git](https://git-scm.com/docs/gitignore) กับบทที่เชื่อมไว้ ตรวจกรณีส่งงานไม่ครบจาก [ตัวอย่างสองสาขา](../nodejs/teach/04-file-backup-safety.md#failed-run) โดยไม่ได้ย้ายไฟล์จริง

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| พฤติกรรมเครื่องมือและการตั้งค่า | 2026-12-30 | 6 | 2027-06-30 |
| การแยกหน้าที่และการเก็บต้นฉบับ | 2026-12-30 | 12 | 2027-12-30 |

<!-- /workdocs-review -->

</details>
