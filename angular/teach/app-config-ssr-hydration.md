---
title: เห็นหน้าเว็บแล้ว ทำไมปุ่มยังไม่ตอบสนอง
description: แยก SSR กับ Prerender ตามเวลาที่สร้างหน้า ดูว่า Angular รับช่วง HTML และการกดปุ่มด้วย Hydration อย่างไร
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Angular](../index.md) <span> / </span> [บทเรียน](index.md) <span> / </span> SSR และ Hydration

</div>

# เห็นหน้าเว็บแล้ว ทำไมปุ่มยังไม่ตอบสนอง {#app-config-ssr-และ-hydration}

> **สรุปใน 1 นาที**<br>
> สมชายเปิดหน้าแนะนำห้องสมุด เห็นชื่อห้องสมุดกับปุ่ม “รายการยืมของฉัน” ก่อนที่โปรแกรมในเบราว์เซอร์จะพร้อม หน้าเว็บอาจมาจากไฟล์ที่สร้างไว้ล่วงหน้า หรือสร้างตอนมีคนเปิดหน้า **Hydration** คือขั้นที่ Angular นำโครงหน้าเดิมมาใช้ต่อและเชื่อมข้อมูลกับการกดปุ่ม

## เกิดอะไรขึ้นระหว่างเห็นหน้ากับรอรายการยืม {#first-click}

สมชายเข้าสู่ระบบแล้วและเครือข่ายช้า ตัวอย่างนี้ใช้หน้าแนะนำสาธารณะร่วมกัน ทุกคนเห็นหัวข้อเดียวกัน แต่รายการยืมจะแสดงเมื่อระบบตรวจบัญชีของผู้ขอแล้ว

| ช่วงเวลา | สิ่งที่สมชายเห็น | งานเบื้องหลัง |
|---|---|---|
| เปิดหน้า | ชื่อห้องสมุดและปุ่ม | เบราว์เซอร์อ่าน HTML หรือข้อความที่ระบุโครงหน้า |
| โปรแกรมกำลังโหลด | ปุ่มปรากฏแล้ว | JavaScript ซึ่งรับผิดชอบการโต้ตอบอาจยังไม่พร้อม |
| โปรแกรมพร้อม | กดแล้วขึ้น “กำลังโหลด” | Angular จับคู่ส่วนประกอบกับโครงหน้าเดิมและรับเหตุการณ์ |
| ระบบตอบกลับ | หนังสือ “สวนในขวดแก้ว” | [เว็บขอรายการยืม](http-client-and-http-testing.md#loan-request) แล้วนำผลที่ได้มาแสดง |

**ถ้าปุ่มเงียบ ควรดูตรงไหนก่อน** ในเครื่องทดสอบเปิดเครื่องมือของเบราว์เซอร์ ดูแท็บ Network ซึ่งแสดงคำขอของหน้าเว็บ ถ้าไฟล์ JavaScript ขึ้น 404 ให้ [ตรวจที่อยู่ไฟล์](cicd-github-pages.md#github-pages-base-href) ถ้าไฟล์ครบแต่ Console ขึ้นข้อความว่าโครงหน้าไม่ตรงกัน ให้เทียบ HTML จากเซิร์ฟเวอร์กับโครงที่ Angular คาดไว้ ถ้ามีคำขอรายการออกแล้ว ให้ดูผลของคำขอนั้นต่อ

### ใครสร้าง HTML แรก

| วิธี | สร้างเมื่อไร | ตัวอย่างที่เหมาะ |
|---|---|---|
| Prerender | ตอนเตรียมไฟล์เว็บหรือ Build | เวลาเปิดห้องสมุดที่เปลี่ยนไม่บ่อย |
| SSR หรือ Server-Side Rendering | เซิร์ฟเวอร์สร้างเมื่อได้รับคำขอ | รายการกิจกรรมที่ต้องอัปเดตตอนเปิด |
| CSR หรือ Client-Side Rendering | โปรแกรมในเบราว์เซอร์สร้างเนื้อหา | หน้าสมาชิกที่รอข้อมูลจาก API |

เลือกต่างกันได้ตามหน้า ห้ามใส่รายการยืมส่วนตัวไว้ในไฟล์ที่สร้างให้ทุกคนดาวน์โหลด ถ้าเซิร์ฟเวอร์สร้างหน้าส่วนบุคคล ต้องตรวจสิทธิ์และป้องกันการนำคำตอบของคนหนึ่งไปให้คนอื่นด้วย

## Standalone App Config

Angular รุ่นใหม่ไม่จำเป็นต้องใช้ `AppModule` แบบเก่า

ไฟล์หลักมักเป็น:

```text
src/app/app.config.ts
src/app/app.config.server.ts
src/app/app.routes.ts
src/app/app.routes.server.ts
src/main.server.ts
src/server.ts
```

ตัวอย่าง:

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(),
  ],
};
```

`providers` ระบุบริการที่แอปใช้ ตัวอย่างนี้มีส่วนเลือกหน้าตาม URL และส่วนรับช่วง HTML ในแอปที่มี SSR ให้ใช้การตั้งค่า Hydration ร่วมกับฝั่งเซิร์ฟเวอร์ด้วย

## provideRouter()

```ts
provideRouter(routes)
```

ใช้เปิด Angular Router

แม้เป็นเว็บหน้าเดียวก็ยังมีประโยชน์:

- รองรับ route เพิ่มในอนาคต
- SSR/prerender รู้ route structure
- แยกหน้า `/books`, `/hours`, `/books/:id` ได้เป็นระบบ

## Hydration

เบราว์เซอร์แปลง HTML เป็นโครงสร้างที่โปรแกรมใช้งานได้ เรียกว่า DOM การรับช่วงช่วยใช้ DOM ที่มีอยู่ต่อ ถ้าโค้ดย้ายหรือลบส่วนของหน้าเองก่อน Angular รับช่วง ระบบอาจจับคู่ไม่ได้ ดู [แนวคิด Hydration](../concepts/hydration.md)

ใน Angular 22 เมื่อใช้ `provideClientHydration()` จะเปิดการรับช่วงทีละส่วนและ Event Replay ตามค่าเริ่มต้น ฟังก์ชันหลังช่วยเก็บเหตุการณ์ที่รองรับ เช่น การคลิกที่เกิดหลังเริ่มเก็บเหตุการณ์ แล้วส่งต่อเมื่อส่วนนั้นพร้อม หากปิดการรับช่วงทีละส่วน ยังเลือกเปิด Event Replay ได้

```ts
provideClientHydration(withNoIncrementalHydration(), withEventReplay())
```

การรับคลิกที่เกิดระหว่างโหลดช่วยเรื่องการโต้ตอบ แต่ยังไม่มีหลักฐานว่าระบบยืมหนังสือบันทึกสำเร็จจนกว่าจะตรวจคำตอบของงานนั้น

## Prerender

`Prerender` คือการสร้าง HTML static ตอน build

```text
ng build
-> Angular render route เป็น HTML
-> deploy static files ไป hosting
```

เหมาะกับงานแบบนี้:

- portfolio
- product demo
- document-like page
- app ที่หน้าแรกไม่ต้องดึงข้อมูล real-time ก่อนแสดง

## Server Routes รุ่นใหม่

Angular SSR รุ่นใหม่อาจมีไฟล์ `src/app/app.routes.server.ts` เพื่อบอกฝั่ง server ว่าแต่ละ route ควร render แบบไหน:

```ts
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'me/loans', renderMode: RenderMode.Client },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
```

ความหมาย:

```text
ServerRoute = กติกาการสร้างหน้าสำหรับแต่ละเส้นทาง
me/loans = ให้เบราว์เซอร์สร้างหน้ารายการส่วนตัว
path: '**' = ทุก path ที่เหลือ
RenderMode.Prerender = ให้สร้าง HTML ล่วงหน้าตอน build เมื่อทำได้
```

`app.config.server.ts` จะเอา server routes ไปลงทะเบียน:

```ts
provideServerRendering(withRoutes(serverRoutes))
```

ภาพจำ:

```text
app.routes.ts = URL นี้แสดง component ไหน
app.routes.server.ts = URL นี้ให้ server render แบบไหน
```

## server.ts กับ main.server.ts

เมื่อเปิด SSR จะเห็นไฟล์ฝั่ง server เพิ่ม เช่น:

```text
src/main.server.ts
src/server.ts
```

`main.server.ts` ใช้ bootstrap Angular app ฝั่ง server:

```ts
const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(App, config, context);

export default bootstrap;
```

`server.ts` เป็น Node/Express server ที่รับ HTTP request และส่งต่อให้ Angular SSR engine:

```ts
const app = express();
const angularApp = new AngularNodeAppEngine();

app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});
```

จุดที่มักงง:

```text
server.ts ไม่ได้ import main.server.ts ตรง ๆ
```

ชุดเครื่องมือสร้างแอปจะเชื่อมส่วนที่รับคำขอเข้ากับส่วนเริ่มแอปผ่านไฟล์ที่สร้างขึ้น ชื่อไฟล์ผลลัพธ์อาจต่างกันตามเครื่องมือและรุ่น

จำสั้น ๆ:

```text
server.ts = รับ HTTP request
AngularNodeAppEngine = ส่ง request เข้า Angular SSR
main.server.ts = bootstrap Angular app ฝั่ง server
manifest/server bundle = wiring ที่ Angular build สร้างให้
```

## SSR Safety Rule

เมื่อเปิด SSR/prerender ให้จำ:

```text
code อาจรันบน server ก่อนถึง browser
```

ให้ [แยกงานที่ต้องใช้เบราว์เซอร์](browser-apis-ssr-safety.md) ก่อนเข้าถึงสิ่งเหล่านี้

- `window`
- `document`
- `localStorage`
- `IntersectionObserver`
- scroll APIs
- DOM measurement เช่น `getBoundingClientRect()`

## Project Page บน GitHub Pages

เมื่อใช้หน้า static ใต้ path ของ repo ให้ตรวจ [ฐาน URL และตำแหน่ง artifact](cicd-github-pages.md#github-pages-base-href) ถ้าฐานผิด browser อาจหา JS/CSS ไม่พบแม้จะสร้าง HTML สำเร็จ

## ตรวจว่าใครสร้างหน้าโดยไม่แก้โค้ด {#ลองทําเอง}

เทียบการตั้งค่าเส้นทางใน `app.routes.server.ts` กับไฟล์ที่สร้างหลัง Build และคำตอบชนิด Document ในแท็บ Network ของเบราว์เซอร์ ถ้าเป็น Prerender ควรพบ HTML ของเส้นทางนั้นในผล Build ส่วนการสร้างใหม่ต่อคำขอต้องดูการตั้งค่าและการทำงานของเซิร์ฟเวอร์ร่วมด้วย

## คำถามจากหน้างาน {#เช็กตัวเอง}

**เห็น HTML ทันทีแปลว่าใช้ SSR หรือเปล่า** ยังสรุปไม่ได้ ไฟล์ที่สร้างล่วงหน้าก็ให้ผลแบบเดียวกันได้

**ต้องรัน Node.js บน GitHub Pages ไหม** บริการนี้ส่งไฟล์ที่สร้างไว้แล้ว ถ้าต้องสร้าง HTML ต่อคำขอ ให้ใช้บริการที่รันโปรแกรมฝั่งเซิร์ฟเวอร์ได้ หรือเลือกหน้าสาธารณะที่สร้างล่วงหน้าได้

## จำสั้น ๆ

SSR และ prerender ต่างกันที่เวลาสร้างหน้า ส่วน [hydration](../concepts/hydration.md) ช่วยให้ Angular ใช้ DOM เดิมต่อ

<details>
<summary>หลักฐานและรอบทบทวน</summary>

Angular 22 · [วิธีสร้างหน้า](https://angular.dev/guide/ssr) · [การรับช่วงและ Event Replay](https://angular.dev/guide/hydration) · [การรับช่วงทีละส่วน](https://angular.dev/guide/incremental-hydration)

ตรวจส่วนที่อิงเครื่องมือเมื่อ 30 ธันวาคม 2026 เทียบกับคำประกาศของ Angular 22.1.6 ตัวอย่างโค้ดเป็นส่วนประกอบเพื่ออ่าน ไม่ได้รันเซิร์ฟเวอร์จริง

</details>

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| อ้างอิง Angular 22.1.6 | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
