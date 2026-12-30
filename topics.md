---
title: หัวข้อทั้งหมด
description: สารบัญความรู้ แยกตาม Frontend, Backend, Database และเครื่องมือพัฒนา
---

# เลือกหัวข้อที่อยากเรียน

เลือกเรื่องที่กำลังใช้ แล้วเปิดภาพรวมเพื่อหาบทอ่านต่อ หากอยากรู้ว่าจะเริ่มจากแนวคิด บทเรียน หรือตัวอย่างทดลอง ให้เปิด [เริ่มเรียน](./reading-guide.md)

## Frontend

| หัวข้อ | เริ่มเรียน | เปิดอ้างอิง |
| --- | --- | --- |
| **Angular** — component, state, HTTP, SSR และ testing | [ภาพรวม](./angular/) · [ลำดับบทเรียน](./angular/teach/) | [แนวคิด](./angular/concepts/) · [ทบทวนเร็ว](./angular/memory-aids.md) · [คำสั่ง](./angular/commands.md) |
| **Tailwind CSS** — styling และ responsive ใน Angular | [ภาพรวม](./angular/tailwind/) · [บทเรียน Tailwind v4](./angular/teach/tailwind-css-v4.md) | [คำสั่ง Angular และ Tailwind](./angular/commands.md) |

## Backend

| หัวข้อ | เริ่มเรียน | เปิดอ้างอิง |
| --- | --- | --- |
| **พื้นฐาน Backend** — HTTP, API, security และการออกแบบ | [ภาพรวม](./backend/) | [แนวคิด](./backend/concepts/) · [ทบทวนเร็ว](./backend/memory-aids.md) |
| **Node.js** — runtime, CLI, ไฟล์ และ stream | [เส้นทางเรียน](./nodejs/) · [เตรียม Node และ npm](./nodejs/teach/06-node-npm-version-check.md) | [Environment และ secrets](./nodejs/concepts/) · [คำสั่ง](./nodejs/commands.md) |
| **NestJS** — module, controller, service และ request pipeline | [เส้นทางเรียน](./nestjs/) · [โครงสร้างโปรเจกต์](./nestjs/nest-cli-project-structure.md) | [แนวคิด](./nestjs/concepts/) · [คำสั่ง](./nestjs/commands.md) |
| **ASP.NET Core** — พื้นฐาน .NET และ integration testing | [ภาพรวม](./aspnet-core/) · [โครงสร้างโปรเจกต์](./aspnet-core/foundations-and-project-structure.md) | [ตรวจ API และฐานข้อมูล](./aspnet-core/health-checks.md) · [เข้าสู่ระบบและเปลี่ยนรหัสผ่าน](./aspnet-core/authentication-and-passwords.md) · [คำสั่ง dotnet](./aspnet-core/commands.md) |

นำไปเชื่อมระบบจริง: [Fastify](./backend/fastify.md) · [LINE OA Webhook](./backend/line-oa-webhook.md)

## Database

| ต้องการเรียนเรื่อง | เปิดอ่าน |
| --- | --- |
| **PostgreSQL** และภาพรวมฐานข้อมูล | [ภาพรวมฐานข้อมูล](./postgresql/) |
| ทดลองฐานข้อมูลในเครื่อง | [PostgreSQL ครั้งแรกผ่าน Docker](./postgresql/teach/postgresql-first-run-with-docker.md) |
| แอปคุยกับฐานข้อมูลอย่างไร | [ORM และการเข้าถึงฐานข้อมูล](./postgresql/teach/orm-and-database-access.md) |
| Key, constraint, index และ transaction | [Primary Key](./postgresql/concepts/primary-key.md) · [Foreign Key](./postgresql/concepts/foreign-key.md) · [แนวคิดทั้งหมด](./postgresql/concepts/) · [ทบทวนเร็ว](./postgresql/memory-aids.md) |

## เครื่องมือพัฒนา

| หัวข้อ | เริ่มต้น | เปิดอ้างอิง |
| --- | --- | --- |
| **Git** — ประวัติการเปลี่ยนแปลงและทำงานร่วมกัน | [ภาพรวม](./git/) · [แนวคิด](./git/concepts/) | [ทบทวนเร็ว](./git/memory-aids.md) · [คำสั่ง](./git/commands.md) |
| **Docker** — รันบริการและจัดการ container | [ภาพรวม](./docker/) · [Dockerfile และ Compose](./docker/compose.md) · [อ่านหน้าจอ Docker Desktop](./docker/docker-desktop-ui.md) | [คำสั่ง](./docker/commands.md) |
| **Inno Setup** — สร้างตัวติดตั้ง Windows | [เส้นทางเรียน](./inno-setup/) · [สร้าง Setup.exe](./inno-setup/first-installer.md) | [PowerShell](./inno-setup/powershell.md) · [แก้ปัญหา](./inno-setup/troubleshooting.md) |
| **Claude Code** — เครื่องมือช่วยพัฒนา | [Claude Code](./claude/) | [Skill / Plugin / MCP](./claude/extensions.md) |
| **VitePress** — ดูแลเว็บเอกสารนี้ | [คู่มือดูแลเว็บเอกสาร](./vitepress/) | [คำสั่ง](./vitepress/commands.md) |

## คู่มือโปรเจกต์ {#กติกา-workspace}

ส่วนนี้ใช้ตอนเริ่มโปรเจกต์หรือดูแลเอกสารกลาง เลือกอ่านตามงานที่ทำได้

| ต้องการทำอะไร | หน้าหลักที่รับผิดชอบ |
| --- | --- |
| เริ่มโปรเจกต์ใหม่ | [อ่านก่อนเริ่มงาน](./PROJECT_START_HERE.md) · [คู่มือสร้างโปรเจกต์](./NEW_PROJECT_GUIDE.md) |
| เลือกเวอร์ชันเครื่องมือ | [เวอร์ชันเครื่องมือที่แนะนำ](./baseline.md) |
| เข้าใจขอบเขตแต่ละ repo | [กฎกลางของ ApoRaviz](./WORKSPACE_RULES.md) |
| เขียนบทเรียนหรือสรุปความรู้ | [มาตรฐานการเขียนบทเรียน](./TEACHING_RULES.md) · [กฎการบันทึกความรู้ของ AI](./AI_UPDATE_RULE.md) |
| ตรวจบทที่ถึงกำหนด | [รอบตรวจความรู้](./reviews.md) · [วิธีทำงานรายเดือน](./reviews.md#monthly) |
| ดูสถานะภาพรวมโปรเจกต์ | [แผนงานของ ApoRaviz](./WORKSPACE_PLAN.md) |
