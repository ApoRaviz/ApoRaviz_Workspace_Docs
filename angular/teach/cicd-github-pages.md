# CI/CD และ GitHub Pages

เปิดหน้าแรกได้แต่ JavaScript กับ CSS ขึ้น 404 หลัง deploy ไป GitHub Pages ต้องตรวจอะไรบ้าง ลองตามไฟล์ตั้งแต่คำสั่ง build จนถึงตำแหน่งที่เบราว์เซอร์เรียกใช้

ใช้โปรเจกต์ Angular ที่มี `package-lock.json` และสร้างหน้าแบบ static ได้ เริ่มที่โฟลเดอร์ที่มี `package.json` ตรวจด้วย `npm run` ก่อนว่า `test` เรียก `ng test` และ `build` เรียก `ng build` หรือไม่ ถ้าใช้เครื่องมืออื่นให้เลือกตัวเลือกตามสคริปต์นั้น

## CI/CD คืออะไร

`CI` คือการตรวจ code อัตโนมัติ เช่น install, test, build

```text
push code
-> npm ci
-> npm test
-> npm run build
```

`CD` คือการ deploy หลังผ่านการตรวจ

```text
build ผ่าน
-> upload artifact
-> deploy to GitHub Pages
```

## GitHub Actions

workflow อยู่ใน:

```text
.github/workflows/
```

ไฟล์ที่มักมี:

```text
ci.yml
deploy-pages.yml
```

## npm ci

ใช้ในสำเนาสำหรับ build ที่พร้อมติดตั้งใหม่ เพราะ [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) ลบ `node_modules` เดิมก่อนติดตั้ง

```bash
npm ci
```

เพราะ `npm ci`:

- อ่าน dependency จาก `package-lock.json`
- ติดตั้งซ้ำได้ deterministic กว่า
- fail ถ้า `package.json` กับ lockfile ไม่ตรงกัน

## Test ก่อน Deploy

[เครื่องหมาย `--`](https://docs.npmjs.com/cli/v11/commands/npm-run/) ส่งตัวเลือกที่ตามมาให้สคริปต์ โดย `--watch=false` ให้ Angular ทดสอบหนึ่งรอบแล้วจบ ถ้าไม่ผ่านให้หยุดก่อนอัปโหลด

```text
npm ci
-> npm test -- --watch=false
-> npm run build หรือ npm run build:gh-pages
-> deploy
```

ถ้า deploy โดยไม่ test อาจส่ง regression ขึ้น demo โดยไม่รู้ตัว

## GitHub Pages base-href

สมมติว่าเว็บอยู่ที่ `https://example.github.io/DemoApp/` ให้ใช้ path `/DemoApp/` ตามตัวพิมพ์จริง ถ้าเว็บอยู่ที่รากของโดเมนให้ใช้ `/`

```bash
npm run build -- --configuration production --base-href /DemoApp/
```

[Angular CLI](https://angular.dev/cli/build) ใช้ `--configuration` เลือกชุดค่าจาก `angular.json` และ `--base-href` กำหนดฐานของ URL ให้เปิด `index.html` ที่สร้างแล้ว ควรพบ `<base href="/DemoApp/">` เมื่อเบราว์เซอร์อ่าน `main.js` แบบสัมพัทธ์จึงขอไฟล์ใต้ `/DemoApp/`

## Artifact/

artifact คือ output ที่พร้อม deploy

Angular SSR/static output มักอยู่ที่:

```text
dist/<AngularProjectName>/browser
```

ดู `outputPath` และผล build จริง ชื่อ Angular project อาจต่างจากชื่อ repo เลือกโฟลเดอร์ที่มี `index.html` อยู่ชั้นแรกพร้อมไฟล์ JS และ CSS ถ้าต้องใช้ Node server สร้าง HTML ตอนรับ request ให้จัดทำผลลัพธ์แบบ static ก่อน

ตัวอย่าง:

```yaml
- name: Upload Pages artifact
  uses: actions/upload-pages-artifact@v3
  with:
    path: dist/demo-app/browser
```

## .nojekyll

เมื่อ[เผยแพร่จาก branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ที่มีไฟล์สร้างเสร็จแล้ว ใช้ `.nojekyll` ที่รากของส่วนเผยแพร่เพื่อข้าม Jekyll ส่วน workflow ที่สร้างและส่ง Pages artifact โดยตรงในตัวอย่างนี้ไม่ต้องใช้ขั้นนั้น

## permissions

CI ที่อ่าน code อย่างเดียว:

```yaml
permissions:
  contents: read
```

Deploy GitHub Pages:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

## Command ที่ควรเรียนรู้

```bash
npm run
npm pkg get scripts
```

ถ้ามี `build:gh-pages` และกำหนด path ถูกต้องจึงใช้ `npm run build:gh-pages` ถ้าไม่มีแต่ `build` เรียก `ng build` ให้ใช้คำสั่งใน [GitHub Pages base-href](#github-pages-base-href) เลือกทำวิธีเดียว ดู [ตัวอย่างสคริปต์](../commands.md#github-pages-build) เมื่อต้องการตั้งชื่อไว้ใช้ซ้ำ

ถ้าใช้ GitHub CLI ที่ติดตั้งและเข้าสู่ระบบแล้ว ดู workflow ด้วย `gh workflow list` ดูประวัติด้วย `gh run list` และติดตามงานด้วย `gh run watch`

## ลองทำเอง

เปลี่ยนโจทย์เป็น `https://example.github.io/Catalog/` เตรียมคำสั่ง build โดยยังไม่ deploy แล้วเทียบผลที่คาดใน HTML กับคำตอบด้านล่าง

## เช็กตัวเอง

- ฐาน URL ที่ควรได้คืออะไร ลองตรวจว่าคำสั่งลงท้ายด้วย `--base-href /Catalog/` และ HTML มีค่าเดียวกัน
- ถ้า artifact เปิดมาเจอโฟลเดอร์ `browser` ก่อนเจอ `index.html` ต้องปรับตรงไหน ให้ชี้ `path` ไปที่โฟลเดอร์ที่มีหน้าแรกโดยตรง

## จำสั้น ๆ

ตรวจสคริปต์ → ทดสอบ → build ตาม URL จริง → ตรวจหน้าแรกและ assets → ส่ง artifact เมื่อได้รับอนุญาต
