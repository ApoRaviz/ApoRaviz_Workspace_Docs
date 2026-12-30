---
title: ทดสอบงานไฟล์อย่างไรให้ต้นฉบับยังอยู่
description: ใช้ node:test และโฟลเดอร์ชั่วคราวตรวจทั้งผลสำเร็จ ไฟล์หาย และการปฏิเสธเขียนทับชื่อซ้ำ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Node.js](../index.md) <span> / </span> ทดสอบไฟล์ด้วย Node.js

</div>

# ทดสอบงานไฟล์อย่างไรให้ต้นฉบับยังอยู่ {#node-test-and-temp-files}

> **สรุปใน 1 นาที**<br>
> นิดต้องการรู้ว่าถ้าโปรแกรมเขียนผลไม่ได้ ต้นฉบับกับผลเก่าจะเสียหายหรือไม่ ทีมสร้างไฟล์จำลองขึ้นใหม่ในพื้นที่ชั่วคราวแล้วตรวจเนื้อหาก่อนและหลัง จึงลองซ้ำได้โดยไม่ต้องหยิบเอกสารของร้านมาใช้

## แยกสิ่งที่ต้องการพิสูจน์ {#ภาพจําง่าย-ๆ}

| สถานการณ์ | สิ่งที่ต้องตรวจ |
|---|---|
| เขียนได้ | เปิดอ่านผลแล้วตรงตามเนื้อหาที่คาด |
| ต้นทางหาย | โปรแกรมแจ้งว่าหาไฟล์ไม่พบ |
| ชื่อปลายทางซ้ำ | เขียนไม่สำเร็จ ผลเก่าและต้นฉบับอยู่ครบ |

## ทำความรู้จักเครื่องมือ {#technical-term}

`node:test` ใช้รันการทดสอบ `assert` เปรียบเทียบผลจริงกับที่คาด `fixture` คือข้อมูลที่เตรียมเพื่อทดสอบ ส่วน `mkdtemp` สร้างพื้นที่ใหม่ที่แยกจากงานอื่น

## ตัวอย่าง test ด้วย node:test

บันทึกเป็น `numbers.test.mjs` แล้วรัน `node --test numbers.test.mjs` โดย `--test` ให้ Node ค้นและรัน test ในไฟล์ที่ระบุ:

```js
import test from 'node:test';
import assert from 'node:assert/strict';

test('adds numbers', () => {
  assert.equal(1 + 1, 2);
});
```

เมื่อทดสอบงานไฟล์ function ของ test ต้องเป็น `async` และใช้ `await` รอทั้งงานเขียนและงานอ่านก่อนตรวจผล ดูตัวอย่างครบในหัวข้อถัดไป

## สร้าง temp workspace

บันทึกตัวอย่างนี้เป็น `files.test.mjs` ได้โดยอิสระจากตัวอย่างแรก ใช้เฉพาะ API ที่มากับ Node:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

test('writes and reads a temporary file', async () => {
  const workDir = await mkdtemp(join(tmpdir(), 'docs-file-test-'));
  try {
    const outputPath = join(workDir, 'result.txt');
    await writeFile(outputPath, 'example content\n', 'utf8');
    const output = await readFile(outputPath, 'utf8');
    assert.equal(output, 'example content\n');
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
});
```

รันด้วย:

```bash
node --test files.test.mjs
```

`--test` เปิด test runner ผลควรมีหนึ่ง test ผ่านและไม่มี test ล้มเหลว รูปแบบข้อความอาจต่างตาม Node version ส่วนข้อมูลทดลองจะถูกลบหลัง test แม้ assertion ไม่ผ่าน

flow ของตัวอย่าง:

```text
test runner เรียก async function
-> mkdtemp สร้างโฟลเดอร์ใหม่
-> writeFile เขียนและรอจนเสร็จ
-> readFile อ่านผลกลับ
-> assert.equal เทียบข้อความจริงกับที่คาด
-> finally ลบโฟลเดอร์ทดลอง
```

`join()` ประกอบ path ตามระบบปฏิบัติการ, `tmpdir()` เลือก temp directory และ `mkdtemp()` เติมส่วนท้ายให้ชื่อไม่ซ้ำ `recursive: true` ให้ลบไฟล์ภายใน ส่วน `force: true` ยอมให้ path หายไปแล้วได้ ใช้ `rm` กับ `workDir` ที่ตัวอย่างสร้างเท่านั้น

test นี้พิสูจน์ flow เขียน/อ่านและการตรวจข้อความในพื้นที่ทดลอง ยังไม่ได้พิสูจน์ parser หรือกฎ backup ของ application ต้องเปลี่ยนงานที่เรียกและ assertion ให้ตรง behavior นั้นเมื่อใช้กับโปรเจกต์จริง

ข้อดี:

- test ไม่แตะไฟล์จริง
- test รันซ้ำได้
- parallel test ปลอดภัยขึ้น เพราะแต่ละ test มี folder ของตัวเอง

## Test error case

ใช้ `assert.rejects()` เมื่อคาดว่า Promise ต้องถูกปฏิเสธ ตัวอย่างนี้บันทึกเป็น `missing-file.test.mjs` และรันด้วย `node --test missing-file.test.mjs` ได้เอง:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

test('reading a missing file reports ENOENT', async () => {
  const workDir = await mkdtemp(join(tmpdir(), 'docs-missing-test-'));
  try {
    await assert.rejects(
      () => readFile(join(workDir, 'missing.txt'), 'utf8'),
      { code: 'ENOENT' },
    );
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
});
```

เราไม่สร้าง `missing.txt` ในโฟลเดอร์ใหม่ จึงคาดให้ `readFile` ปฏิเสธ Promise ด้วยรหัส `ENOENT` ซึ่งหมายถึงหาไฟล์หรือ path ไม่พบ `assert.rejects` รอผลนั้นและตรวจรหัส ถ้าอ่านสำเร็จหรือได้ error คนละรหัส test จะไม่ผ่าน


## ถ้าเขียนทับไม่ได้ ไฟล์ไหนต้องอยู่ครบ {#test-backup-rule}

### ตรวจการปฏิเสธชื่อซ้ำ {#keep-input}

บันทึกตัวอย่างนี้เป็น `keep-input.test.mjs` แล้วเรียก `node --test keep-input.test.mjs` โค้ดสร้างโฟลเดอร์ของตัวเองและล้างเฉพาะพื้นที่นั้น ห้ามเปลี่ยนตัวแปร `dir` ให้ชี้โฟลเดอร์งานจริง

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('keep input and previous output', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'lesson-orders-'));
  try {
    const input = join(dir, 'order.txt');
    const output = join(dir, 'A.txt');
    await writeFile(input, 'apple');
    await writeFile(output, 'previous');
    const data = await readFile(input);
    await assert.rejects(
      () => writeFile(output, data, { flag: 'wx' }),
      { code: 'EEXIST' }
    );
    assert.equal(await readFile(input, 'utf8'), 'apple');
    assert.equal(await readFile(output, 'utf8'), 'previous');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
```

โปรแกรมปฏิเสธการเขียนด้วยรหัส `EEXIST` ตามคาด การทดสอบจึงผ่าน ถ้าได้รับข้อผิดพลาดคนละชนิด เช่น ไม่มีสิทธิ์เขียน ต้องตรวจสาเหตุนั้นแยก การทดลองนี้ตรวจตัวเลือก `wx` บนเครื่องทดสอบ ส่วนการตรวจระบบจริงต้องเรียกฟังก์ชันของระบบและตรวจว่าไม่ได้ย้ายต้นฉบับเมื่อเขียนไม่ครบ

## ถ้าการทดสอบผ่านเฉพาะเมื่อรันทีละไฟล์ {#จุดที่มักงง}

ตรวจว่าการทดสอบหลายตัวเขียนชื่อเดียวกันในโฟลเดอร์เดียวกันหรือไม่ ใช้โฟลเดอร์ใหม่ต่อหนึ่งกรณีและรอการอ่านเขียนด้วย `await` ให้ครบ อย่าพึ่งลำดับว่ากรณีก่อนหน้าจะสร้างไฟล์ไว้ให้

## ตรวจว่าการทดสอบจับความผิดได้จริง {#ลองทําเอง}

ในสำเนาตัวอย่าง เปลี่ยนเฉพาะค่าที่คาดจาก `previous` เป็น `changed` ผลควรไม่ผ่านที่การเทียบเนื้อหา เมื่อคืนค่าเดิมควรกลับมาผ่าน โดยไม่ต้องสร้างไฟล์ในโฟลเดอร์งาน

## คำถามจากหน้างาน {#self-check}

**ทำไมต้องดูเนื้อหาทั้งที่ไฟล์ยังอยู่** ไฟล์อาจยังชื่อเดิมแต่ถูกเขียนทับ การอ่านกลับช่วยจับความเสียหายแบบนี้

**ทดสอบผ่านแล้วรับประกันว่าไฟดับก็ปลอดภัยไหม** ยังไม่ได้ทดสอบไฟดับ สื่อจัดเก็บเสีย หรือการส่งต่อให้ผู้รับ ดู [การตรวจงานค้าง](04-file-backup-safety.md#failed-run) ประกอบ

## จำสั้น ๆ {#สรุปจําสั้น-ๆ}

ทดสอบทั้งสิ่งที่ควรเปลี่ยนและสิ่งที่ต้องรักษาไว้

<details>
<summary>แหล่งอ้างอิงและขอบเขตการตรวจ</summary>

ตรวจตัวอย่างทดสอบสี่กรณีใน Node.js 24.16.0 ด้วยข้อมูลชั่วคราว เมื่อ 30 ธันวาคม 2026

[Node test runner](https://nodejs.org/api/test.html) · [Assert](https://nodejs.org/api/assert.html) · [File system](https://nodejs.org/api/fs.html)

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Node.js 24.16.0 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
