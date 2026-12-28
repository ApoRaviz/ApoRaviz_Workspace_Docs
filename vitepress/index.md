# VitePress Guide

คู่มือนี้เขียนสำหรับคนที่ยังไม่เคยใช้ VitePress เลย และใช้กับ repo นี้โดยตรง:

```text
ApoRaviz_Workspace_Docs
```

## VitePress คืออะไร

ภาพจำง่าย ๆ:

```text
Markdown = สมุดจด
VitePress = เครื่องถ่ายเอกสาร + จัดสารบัญ + ทำเว็บให้อ่าน
Browser = คนเปิดอ่านเว็บ
```

เราเขียนไฟล์ `.md` เหมือนจด note ปกติ แล้ว VitePress แปลงเป็นเว็บ static ที่มีหน้าเว็บ, sidebar, navbar, search, code block และ dark/light mode ให้พร้อมใช้

## VitePress ทำงานอย่างไร

ภาพจำง่าย ๆ:

```text
เราเขียน Markdown = เขียนบทเรียนลงกระดาษ
VitePress อ่าน Markdown = เอากระดาษเข้าเครื่องจัดหน้า
VitePress สร้าง HTML = ได้หนังสือหน้าเว็บที่ browser เปิดอ่านได้
Browser เปิดเว็บ = คนอ่านเห็นหน้า docs ที่จัดเมนูแล้ว
```

ตอนรัน `npm run docs:dev` ลำดับความคิดคือ:

```text
1. npm อ่าน package.json
2. npm เจอ script docs:dev
3. script เรียก vitepress
4. VitePress อ่าน .vitepress/config.mts
5. VitePress อ่านไฟล์ .md ใน repo
6. VitePress แปลง Markdown เป็นหน้าเว็บ
7. browser เปิด URL แล้วเห็นเว็บ docs
```

ไฟล์ที่ควรจำ:

```text
package.json          = บอกว่าคำสั่ง docs:dev/docs:build ต้องรันอะไร
.vitepress/config.mts = ตั้งชื่อเว็บ, base path, nav, search และ import sidebar
.vitepress/navigation.mts = sidebar แยกตามเส้นทางหัวข้อ
index.md              = หน้าแรกของเว็บ
folder/index.md       = หน้าแรกของโฟลเดอร์นั้น เช่น /vitepress/
```

ดังนั้นถ้าถามว่า "VitePress อ่านไฟล์ไหนก่อน" ให้จำแบบนี้:

```text
คำสั่งเริ่มที่ package.json
เว็บ docs เริ่มตั้งค่าที่ .vitepress/config.mts
หน้าเว็บเริ่มจากไฟล์ .md
```

## ทำไม repo นี้ใช้ VitePress

`ApoRaviz_Workspace_Docs` จะมีข้อมูลเยอะขึ้นเรื่อย ๆ ถ้าอ่านจากไฟล์ Markdown ตรง ๆ จะเริ่มหลงง่าย

VitePress ช่วยให้:

- เปิดอ่านเหมือนเว็บจริง
- แบ่งหมวด Angular, Backend, Database, Git, Commands และ Rules ได้
- search ใน docs ได้
- build เป็น HTML static สำหรับ deploy ได้
- ไม่ต้องสร้าง Angular app เพื่อทำเว็บเอกสาร

## VitePress กับ Angular ต่างกันอย่างไร

VitePress ใช้ Vue อยู่ข้างในเพื่อทำเว็บเอกสาร แต่เราไม่จำเป็นต้องเรียน Vue ก่อนถึงจะใช้ VitePress ได้

ใน repo นี้เราใช้ VitePress เพื่อสอน Angular ไม่ได้ใช้ VitePress แทน Angular

ภาพจำง่าย ๆ:

```text
VitePress = ห้องเรียนและหนังสือเรียน
Angular = เครื่องมือที่เรากำลังเรียน
Tailwind CSS = วิธีแต่งหน้าตาของ Angular app
```

ถ้าในหน้า VitePress มี code แบบนี้:

```html
<button type="button" (click)="increase()">+1</button>
```

ตอนนี้ VitePress แสดง code ให้เราอ่าน แต่ไม่ได้เอา Angular component ไปรันจริงในหน้านั้น

ดังนั้นหน้า Concept/Lesson ใน repo นี้จึงแสดง flow และ code สำหรับอ่าน ไม่ได้ทำหน้าที่เป็น Angular live demo

กติกาปัจจุบัน:

```text
Workspace Docs = เน้นอ่าน ทบทวน และเป็น source of truth
Angular app    = ที่รัน UI และ interaction จริง
```

## ไฟล์สำคัญใน repo นี้

```text
package.json              = รวมคำสั่งรัน VitePress
package-lock.json         = ล็อก version ของ dependency
.vitepress/config.mts     = ตั้งค่าเว็บ, nav, base path และ import sidebar
.vitepress/navigation.mts = รายการ sidebar ของแต่ละหัวข้อ
index.md                  = หน้าแรกของเว็บ docs
public/                   = asset ที่อยากให้ copy ไปเว็บแบบชื่อเดิม
angular/                  = บทเรียน Angular/Tailwind
templates/                = template สำหรับเขียนบทเรียน + project bootstrap
```

## ก่อนรันต้องเลือก Node ให้ตรง baseline

เลือก Node ตาม `.nvmrc` ของ repo และอ่านนโยบาย version ที่ [Workspace Baseline](../baseline.md) จากนั้นใช้ [Runtime Check](commands.md#runtime-check) ให้ตรงกับ PowerShell หรือ macOS/Linux ที่ใช้อยู่

`node -v` ต้องตรงกับ version ที่ repo เลือก ไม่จำเป็นต้องตรงกับเลข patch ของตัวอย่างเก่า

## ติดตั้ง dependency ครั้งแรก

ถ้าเพิ่ง clone repo หรือยังไม่มี `node_modules`:

```powershell
npm install
```

คำสั่งนี้อ่าน `package.json` และ `package-lock.json` แล้วติดตั้ง VitePress ให้พร้อมรัน

## เปิดเว็บ docs ตอนเขียน

```powershell
npm run docs:dev
```

เมื่อรันสำเร็จ จะเห็น URL ประมาณนี้:

```text
http://127.0.0.1:5173/ApoRaviz_Workspace_Docs/
```

เปิด URL นี้ใน browser เพื่อดูเว็บ docs

คำว่า dev server แปลแบบง่าย:

```text
server ชั่วคราวในเครื่องเรา
ใช้ดูเว็บระหว่างเขียน
แก้ไฟล์แล้วเว็บอัปเดตเร็ว
```

## Build เป็นเว็บ static

```powershell
npm run docs:build
```

คำสั่งนี้ใช้ตรวจว่า docs ทั้งเว็บ build ผ่านไหม

ผลลัพธ์จะถูกสร้างที่:

```text
.vitepress/dist/
```

โฟลเดอร์นี้ไม่ต้อง commit เพราะเป็น build output

## Preview หลัง build

```powershell
npm run docs:preview
```

ใช้ดู output ที่ build แล้วแบบใกล้เคียงตอน deploy จริง

ลำดับที่แนะนำ:

```text
เขียน docs -> npm run docs:dev -> npm run docs:build -> npm run docs:preview
```

## การแปลง Markdown เป็น URL

VitePress ใช้ file-based routing

แปลแบบง่าย:

```text
ไฟล์อยู่ตรงไหน URL ก็เกิดตามโฟลเดอร์นั้น
```

ตัวอย่างใน repo นี้:

```text
index.md                              -> /
PROJECT_START_HERE.md                 -> /project-start-here (ผ่าน rewrites)
angular/index.md                      -> /angular/
angular/concepts/signal.md            -> /angular/concepts/signal
angular/memory-aids.md                -> /angular/memory-aids
nodejs/index.md                       -> /nodejs/
```

เพราะ config เปิด `cleanUrls: true` จึงไม่ต้องใส่ `.html` ตอนเปิดหน้า

ถ้าต้องคงชื่อไฟล์จริงไว้ เช่น `PROJECT_START_HERE.md` แต่ไม่อยากให้ URL public เป็นตัวพิมพ์ใหญ่ ให้ตั้งค่า `rewrites` ใน `.vitepress/config.mts` เพื่อ map source file ไปเป็น lowercase URL

## ทำไมใช้ `index.md` แทน `README.md`

ใน GitHub เวลาเปิดโฟลเดอร์ คนมักเห็น `README.md` เป็นหน้าแนะนำโฟลเดอร์

แต่ใน VitePress ถ้าอยากให้ URL แบบนี้เปิดหน้าได้ตรง ๆ:

```text
/vitepress/
/angular/
/nodejs/
```

ให้ใช้ไฟล์:

```text
vitepress/index.md
angular/index.md
nodejs/index.md
```

ภาพจำง่าย ๆ:

```text
index.md = ประตูหน้าของโฟลเดอร์บนเว็บ
README.md = ป้ายแนะนำโฟลเดอร์บน GitHub
```

สำหรับ repo นี้ เราให้ความสำคัญกับการเปิดอ่านบนเว็บ VitePress เป็นหลัก ดังนั้นหน้าแรกของแต่ละหมวดจะใช้ `index.md`

ถ้าหน้า `/vitepress/` เข้าไม่ได้ ให้ตรวจตามนี้:

```text
1. มีไฟล์ vitepress/index.md ไหม
2. .vitepress/config.mts link ไป /vitepress/ ไหม
3. รัน npm run docs:build ผ่านไหม
4. ถ้า dev server เปิดค้างก่อนย้ายไฟล์ ให้หยุดแล้วรัน npm run docs:dev ใหม่
```

## เพิ่มหน้าใหม่ต้องทำอะไร

ตัวอย่าง: อยากเพิ่ม concept เรื่อง `inject`

1. สร้างไฟล์:

```text
angular/concepts/inject.md
```

2. เขียนเนื้อหาโดยเริ่มจากภาพจำง่าย ๆ

3. ถ้าอยากให้เห็นใน sidebar ให้เพิ่มในกลุ่ม `/angular/` ที่ `.vitepress/navigation.mts` และเชื่อมจาก concept index ของหัวข้อนั้น

```ts
{ text: 'Inject Concept', link: '/angular/concepts/inject' }
```

4. ตรวจต้นฉบับและเว็บที่สร้างแล้ว

```powershell
npm test
npm run docs:build
npm run docs:check-links
```

Build ตรวจการ compile Markdown และ dead link ในเนื้อหา จากนั้นใช้ `npm run docs:check-links` ตรวจเมนูและ fragment ในเว็บที่สร้างแล้วด้วย

## Topic menu

เมนู **หัวข้อ** ช่วยสลับหมวดจากหน้าที่อ่านอยู่ ใช้ปุ่ม **ดูหัวข้อทั้งหมด** เพื่อเปิด[สารบัญพร้อมคำอธิบาย](../topics.md) บนมือถือให้เปิดเมนูหลักแล้วแตะ **หัวข้อ** อีกครั้ง

เมื่อต้องการเพิ่มทางเข้าหมวด ให้แก้ตารางใน `topics.md` ที่เดียว ตัวอ่าน `.vitepress/topic-groups.mts` ใช้หัวข้อระดับสองเป็นชื่อกลุ่ม ใช้ชื่อที่พิมพ์ตัวหนาต้นช่องแรกเป็นชื่อเมนู และใช้ลิงก์แรกของช่องถัดไปเป็นปลายทาง เช่น

```md
| **Inno Setup** — สร้างตัวติดตั้ง Windows | [เส้นทางเรียน](./inno-setup/) | [PowerShell](./inno-setup/powershell.md) |
```

ปลายทางหลักต้องเป็นโฟลเดอร์ที่มี `index.md` ส่วนลิงก์อ่านต่อในแถวเดียวกันยังเปิดได้จากสารบัญ แถวที่ไม่ได้เริ่มด้วยชื่อหนาใช้แสดงข้อมูลบนหน้าสารบัญเท่านั้น

เริ่ม dev server ใหม่แล้วตรวจชื่อและปลายทางทั้งในเมนูและการ์ดหน้าแรก ลองใช้ Tab ไปที่ปุ่ม กด Enter เพื่อเปิด กด Escape เพื่อกลับปุ่มเดิม แล้วลองแตะเลือกหัวข้อบนจอแคบ

## Tutorial order

หากต้องการเพิ่มบท ให้ค้นชื่อหัวข้อในคลังก่อน ใช้ URL เดียวแม้จะมีทางเข้าจากทั้ง Concepts และบทเรียน ดูตัวอย่าง [Controller](../nestjs/concepts/controller.md) ที่เปิดจาก [สารบัญเรียน](../nestjs/index.md) กับ [สารบัญแนวคิด](../nestjs/concepts/index.md)

1. เปิด `angular/teach/index.md` สำหรับ Angular หรือ `index.md` ของ Node.js, NestJS, ASP.NET Core, PostgreSQL และ Inno Setup
2. แก้รายการระหว่างเครื่องหมายด้านล่างเพียงแห่งเดียว ใช้ลิงก์สัมพัทธ์ไปยังไฟล์จริง ตัวอย่างจาก NestJS แบบย่อ

```md
<!-- tutorial:start -->
1. [Module](concepts/module.md)
2. [Controller](concepts/controller.md) → [Service](concepts/service.md)
<!-- tutorial:end -->
```

3. เรียงตามตำแหน่งลิงก์จากบนลงล่าง ซ้ายไปขวา หรือใช้ตารางที่คอลัมน์แรกเป็นเลขแบบ [Inno Setup](../inno-setup/index.md) แต่ละแถวต้องมีบทหลัก ลิงก์ที่มี `#` ข้ามไปหัวข้อย่อยได้แต่ไม่เพิ่มบท วางลิงก์ปูพื้นและอ่านต่อไว้นอกช่วง
4. บันทึกแล้วเริ่ม `npm run docs:dev` ใหม่เพราะ config อ่านสารบัญตอนเริ่ม ตรวจเมนู ปุ่มท้ายบทแรก กลาง สุดท้าย และ [ตรวจเว็บ](commands.md#route-and-link-checks) หลัง build ใหม่

`.vitepress/learning-paths.mts` อ่านรายชื่อสารบัญจาก `syllabi` ถ้าเพิ่มชุดใหม่ให้ลงทะเบียนไฟล์ที่นี่ และใส่ `tutorial('/ชื่อหมวด/')` ในกลุ่มเมนูของ `.vitepress/navigation.mts` หน้าอ้างอิงที่อยู่นอกชุดไม่มีปุ่มไล่บท ใช้เมนูเพื่อกลับภาพรวม

## เพิ่มเมนู sidebar

Sidebar ของเว็บนี้แยกตามเส้นทางหัวข้อ และนำเข้าไปใช้ใน config:

```text
.vitepress/navigation.mts = รายการ sidebar ของแต่ละหัวข้อ
.vitepress/config.mts     = import sidebar และกำหนด nav ด้านบน
```

ตัวอย่างกลุ่มอ้างอิงสำหรับใส่ใน array ของ `sidebar['/angular/']` โดยเก็บ `library` ซึ่งเป็นทางกลับไปเลือกหัวข้อไว้ด้วย:

```ts
{
  text: 'Angular',
  items: [
    { text: 'Overview', link: '/angular/' },
    { text: 'ภาพจำง่าย ๆ', link: '/angular/memory-aids' },
    { text: 'Signal Concept', link: '/angular/concepts/signal' },
  ]
}
```

กติกา:

- `text` คือข้อความที่เห็นบน sidebar
- `link` คือ path ของหน้า Markdown
- link ควรขึ้นต้นด้วย `/`
- หลังแก้เมนู รัน `npm run docs:build` แล้ว `npm run docs:check-links` เพราะ build อย่างเดียวไม่ได้รับประกันว่า link ใน config และ fragment ถูกต้อง

ไฟล์กติกาที่ใช้ `rewrites` มีชื่อไฟล์กับ URL ต่างกัน เว็บนี้แปลง Markdown link ไปยัง alias ระหว่าง render จึงยังใช้ลิงก์ชื่อไฟล์เดิมบน GitHub ได้ ดูแนวคิดที่ [VitePress — Route Rewrites](https://vitepress.dev/guide/routing#route-rewrites)

## รูปภาพและไฟล์ static

ถ้าเป็นรูปที่ใช้ใน Markdown ใกล้ ๆ กัน ใช้ relative path ได้:

```md
![ภาพตัวอย่าง](./image.png)
```

ถ้าเป็นไฟล์ที่อยากให้มีชื่อเดิม เช่น logo, favicon, PDF ให้ใส่ใน `public/`

ตัวอย่าง:

```text
public/aporaviz-docs-logo.svg
```

เวลาเรียกใช้ใน config:

```ts
logo: '/aporaviz-docs-logo.svg'
```

## `base` คืออะไร

ใน `.vitepress/config.mts` มี:

```ts
base: '/ApoRaviz_Workspace_Docs/'
```

ภาพจำง่าย ๆ:

```text
base = ชื่อซอยก่อนถึงบ้านของเว็บ
```

ถ้าเว็บอยู่ที่:

```text
https://aporaviz.github.io/ApoRaviz_Workspace_Docs/
```

base ต้องเป็น:

```text
/ApoRaviz_Workspace_Docs/
```

ถ้า base ผิด รูป/ลิงก์/ไฟล์ JS อาจหาไม่เจอตอน deploy

## Error ที่เจอจริงจากตัวอย่างแรก

### 1. Node version ไม่ถูก

อาการ:

```text
Angular CLI requires a minimum Node.js version...
```

แก้:

เลือก version อีกครั้งตาม [Runtime Check](commands.md#runtime-check) แล้วตรวจ `node -v` ให้ตรงกับ `.nvmrc`

### 2. ใช้ placeholder แบบ `<...>` ใน Markdown

อาการ:

```text
Element is missing end tag
```

สาเหตุ:

VitePress compile Markdown เป็น Vue component ถ้าเขียน `<ชื่อ Concept>` นอก code fence Vue จะคิดว่าเป็น HTML tag

ห้าม:

```md
# <ชื่อ Concept>
```

ใช้แบบนี้แทน:

```md
# [[ชื่อ Concept]]
```

### 3. link ไปไฟล์ที่ยังไม่มีจริง

อาการ:

```text
dead link(s) found
```

ใน template ให้เขียนเป็น text ก่อน:

```md
[[Concept]]: `../concepts/concept-file.md`
```

พอสร้างไฟล์จริงแล้วค่อยเปลี่ยนเป็น link:

```md
[Signal](../concepts/signal.md)
```

## กฎสำหรับบทเรียนใหม่ใน VitePress

บทเรียนใหม่ควรมี:

- ภาพจำง่าย ๆ
- technical term
- flow ทีละขั้น
- code ตัวอย่าง
- ผลที่ควรเข้าใจจากตัวอย่าง
- self-check
- link ไป concept ที่เกี่ยวข้อง

ตัวอย่างหน้า Concept:

```text
angular/concepts/signal.md
```

## คำสั่งที่ใช้บ่อย

เปิด [VitePress Commands](commands.md) ตามงานที่กำลังทำ:

| งาน | คำสั่งและรายละเอียด |
|---|---|
| เตรียมเครื่อง | [Runtime Check](commands.md#runtime-check) และ [Install Dependencies](commands.md#install-dependencies) |
| ดูผลระหว่างเขียน | [Dev Server](commands.md#dev-server) |
| ตรวจและดูเว็บที่จะเผยแพร่ | [Build](commands.md#build) แล้ว [Preview](commands.md#preview) |
| ดูแลลิงก์และเมนู | [Route and Link Checks](commands.md#route-and-link-checks) และ [Sidebar and Nav](commands.md#sidebar-and-nav) |

## จำสั้น ๆ

```text
VitePress = เอา Markdown มาทำเว็บเอกสาร
ไฟล์ .md = หน้าเว็บ
.vitepress/config.mts = nav และ config ของเว็บ
.vitepress/navigation.mts = sidebar แยกตามหัวข้อ
npm run docs:dev = เปิดเว็บระหว่างเขียน
npm run docs:build = ตรวจว่าเว็บพร้อม deploy
```

## แหล่งอ้างอิง

- [VitePress Getting Started](https://vitepress.dev/guide/getting-started)
- [VitePress Routing](https://vitepress.dev/guide/routing)
- [VitePress Asset Handling](https://vitepress.dev/guide/asset-handling)
- [VitePress Site Config](https://vitepress.dev/reference/site-config)
