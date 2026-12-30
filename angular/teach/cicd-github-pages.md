---
title: เปิดเว็บบน GitHub Pages ได้ แต่ภาพกับสีหาย
description: ไล่จาก 404 ในเบราว์เซอร์ไปยัง base href และโฟลเดอร์ที่ส่งขึ้น GitHub Pages สำหรับ Angular
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> CI/CD และ GitHub Pages

</div>

# เปิดเว็บบน GitHub Pages ได้ แต่ภาพกับสีหาย {#ci-cd-และ-github-pages}

> **สรุปใน 1 นาที**<br>
> นิดเปิดหน้าแนะนำห้องสมุดแล้วเห็นตัวหนังสือแต่ปุ่มกดไม่ได้ ถ้าเบราว์เซอร์ขอไฟล์โปรแกรมหรือรูปแบบแล้วได้รหัส 404 แปลว่าไม่พบไฟล์ตามที่อยู่ที่ขอ ให้เทียบ URL ที่ขอ กับตำแหน่งไฟล์ที่ทีมเตรียมไว้ก่อนเผยแพร่รอบใหม่

## จากหน้าที่เห็นย้อนกลับไปยังไฟล์ {#missing-assets}

สมมติว่าหน้าแนะนำอยู่ใต้ `/DemoApp/` และไฟล์ที่สร้างชื่อ `main.js` เว็บนี้ส่งไฟล์สาธารณะที่เตรียมไว้แล้วเท่านั้น

1. ดูแท็บ Network ในเครื่องมือเบราว์เซอร์ หากคำขอที่ล้มเหลวเป็น `/main.js` ทั้งที่ไฟล์อยู่ใน `/DemoApp/main.js` ให้ตรวจ [ฐาน URL](#github-pages-base-href) และดูว่ามีการเขียนที่อยู่ขึ้นต้นด้วย `/` ไว้เองหรือไม่
2. ถ้าขอถูกที่แล้วแต่ยังหาไม่เจอ ให้ตรวจ [ชุดไฟล์ที่ส่งขึ้นเว็บ](#artifact) เทียบทั้งตัวพิมพ์เล็กใหญ่และชื่อจริงหลัง Build ซึ่งอาจมีรหัสต่อท้ายชื่อ
3. ถ้าโหลดไฟล์ครบ แต่เฉพาะรายการยืมหาย ให้ตรวจ [คำขอข้อมูล](http-client-and-http-testing.md#loan-request) แยกต่างหาก เว็บที่ส่งไฟล์ได้ยังบอกไม่ได้ว่าบริการข้อมูลพร้อมใช้

ใช้โปรเจกต์ Angular ที่มี `package-lock.json` และสร้างหน้าแบบ static ได้ เริ่มที่โฟลเดอร์ที่มี `package.json` ตรวจด้วย `npm run` ก่อนว่า `test` เรียก `ng test` และ `build` เรียก `ng build` หรือไม่ ถ้าใช้เครื่องมืออื่นให้เลือกตัวเลือกตามสคริปต์นั้น

## CI/CD คืออะไร

`CI` หรือ Continuous Integration ให้ระบบตรวจงานที่นำมารวมกันอัตโนมัติ เช่น ติดตั้งแพ็กเกจ ทดสอบ และสร้างไฟล์เว็บ

```text
push code
-> npm ci
-> npm test
-> npm run build
```

`CD` ในตัวอย่างนี้คือขั้นส่งมอบงานที่ผ่านการตรวจไปยังเว็บ อาจตั้งให้รออนุมัติก่อนเผยแพร่ได้

```text
build ผ่าน
-> upload artifact
-> deploy to GitHub Pages
```

## GitHub Actions

GitHub Actions อ่านไฟล์ลำดับงานหรือ workflow จากโฟลเดอร์นี้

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

Artifact คือชุดไฟล์ผลลัพธ์ที่ระบบเก็บไว้ส่งต่อไปยังขั้นเผยแพร่

Angular SSR/static output มักอยู่ที่:

```text
dist/<AngularProjectName>/browser
```

ดู `outputPath` และผล build จริง ชื่อ Angular project อาจต่างจากชื่อ repo เลือกโฟลเดอร์ที่มี `index.html` อยู่ชั้นแรกพร้อมไฟล์ JS และ CSS ถ้าต้องใช้ Node server สร้าง HTML ตอนรับ request ให้จัดทำผลลัพธ์แบบ static ก่อน

ตัวอย่าง:

```yaml
- name: Upload Pages artifact
  uses: actions/upload-pages-artifact@v4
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

จำกัดสิทธิ์เขียนเฉพาะงานเผยแพร่ที่ได้รับอนุญาต โดย `pages` ใช้เผยแพร่และ `id-token` ใช้ขอหลักฐานระบุตัวงาน ตัวอย่างแสดงเฉพาะสิทธิ์ ไม่ใช่ไฟล์ workflow ทั้งชุด

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

## ดูขั้นตอนที่โครงการใช้จริง {#command-ที่ควรเรียนรู้}

```bash
npm run
npm pkg get scripts
```

ถ้ามี `build:gh-pages` และกำหนด path ถูกต้องจึงใช้ `npm run build:gh-pages` ถ้าไม่มีแต่ `build` เรียก `ng build` ให้ใช้คำสั่งใน [GitHub Pages base-href](#github-pages-base-href) เลือกทำวิธีเดียว ดู [ตัวอย่างสคริปต์](../commands.md#github-pages-build) เมื่อต้องการตั้งชื่อไว้ใช้ซ้ำ

ถ้าใช้ GitHub CLI ที่ติดตั้งและเข้าสู่ระบบแล้ว ดู workflow ด้วย `gh workflow list` ดูประวัติด้วย `gh run list` และติดตามงานด้วย `gh run watch`

## ตรวจตัวอย่างโดยไม่เผยแพร่ {#ลองทําเอง}

สมมติว่าย้ายเว็บไป `https://example.github.io/Catalog/` ถ้าใช้สคริปต์เดิม ตัวเลือกต้องเปลี่ยนเป็น `--base-href /Catalog/` เปิดไฟล์ HTML ที่สร้างไว้แล้วควรเห็น `<base href="/Catalog/">` ตรวจไฟล์ที่ถูกอ้างอิงด้วย โดยไม่ต้องส่งชุดไฟล์ไปยัง GitHub

## คำถามจากหน้างาน {#เช็กตัวเอง}

**ไฟล์ทั้งหมดอยู่ในโฟลเดอร์ browser อีกชั้น จะเกิดอะไรขึ้น** ถ้าอัปโหลดชั้นแม่ หน้าแรกอาจอยู่ลึกกว่าตำแหน่งที่ระบบหา ให้ระบุโฟลเดอร์ที่มี `index.html` โดยตรงในขั้นอัปโหลด

**ทำไมเปลี่ยนฐาน URL แล้วรูปยังไม่ขึ้น** ที่อยู่ `/cover.jpg` เริ่มจากรากของโดเมนเสมอ ไฟล์ที่ใช้ฐานของหน้าในตัวอย่างนี้ควรอ้างแบบสัมพัทธ์ เช่น `cover.jpg` และอยู่ในชุดไฟล์จริง

## จำสั้น ๆ

ตรวจสคริปต์ → ทดสอบ → build ตาม URL จริง → ตรวจหน้าแรกและ assets → ส่ง artifact เมื่อได้รับอนุญาต

<details>
<summary>หลักฐานและรอบทบทวน</summary>

[GitHub Pages และสิทธิ์ของงาน](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Angular CLI Build](https://angular.dev/cli/build) · [Angular CLI Test](https://angular.dev/cli/test)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 ตัวอย่างใช้ Angular 22 ไม่ได้รันงานบน GitHub หรือเผยแพร่เว็บ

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
