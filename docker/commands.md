---
title: Docker Commands ดูว่าใครใช้ข้อมูลชุดไหน
description: เริ่มจากชื่อ Volume ตรวจเครื่อง คอนเทนเนอร์ พอร์ต และความพร้อมของฐาน แยกคำสั่งดูข้อมูลออกจากการเริ่ม หยุด หรือลบ
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Docker](./index.md) <span> / </span> คำสั่ง

</div>

# Docker Commands

> **สรุปใน 1 นาที**<br>
> นิดเปิดเว็บห้องสมุดในชุดทดสอบแล้วไม่พบรายการที่เพิ่มไว้ เธอจึงตรวจว่า **กำลังดูเครื่องไหน → โปรแกรมตัวใด → ต่อพื้นที่เก็บไฟล์ชื่ออะไร → ฐานตอบไหม** เก็บหลักฐานสี่ข้อนี้ก่อนเริ่มหรือหยุดโปรแกรม เพราะการสร้างฐานใหม่อาจทำให้เห็นฐานว่างอีกชุด

## เริ่มจากอาการที่เห็น {#diagnose}

| อาการ | เริ่มตรวจ | ผลที่ต้องดู |
| --- | --- | --- |
| ใน Docker Desktop มีรายการ แต่คำสั่งหาไม่เจอ | [ตรวจปลายทาง Docker](#engine-check) | เครื่องมือกำลังคุยกับระบบเดียวกันหรือไม่ |
| เห็น Volume สองชื่อ | [ไล่จากชื่อ Volume](#trace-volume) | ชื่อโปรแกรมและตำแหน่งภายในที่ใช้เก็บข้อมูล |
| ฐานที่เคยใช้หายไปจากรายการ | [ดูตัวที่หยุดด้วย](#container-list) | ยังมีตัวเดิมหรือไม่ หลีกเลี่ยงการสร้างทับ |
| สถานะ Up แต่เว็บยังใช้ไม่ได้ | [ตรวจความพร้อม](#db-ready) | โปรแกรมฐานตอบจากจุดที่ตรวจหรือยัง |
| ใน Container เข้าได้ แต่ pgAdmin บนเครื่องเข้าไม่ได้ | [ตรวจพอร์ต](#port-check) | ที่อยู่และพอร์ตที่เปิดให้เครื่องเรียกจริง |

ตัวอย่างผลทั้งหมดเป็น **ผลสมมติ** อ่านตามได้โดยไม่ต้องรัน หากต้องการกดทดลองโดยไม่เปลี่ยนเครื่องจริง เปิด [ห้องสมุดจำลอง](docker-desktop-ui.md#volume-lab)

<span id="engine-check"></span>

## ตรวจ Docker Client และ Engine

คำสั่ง `docker` ด้านล่างพิมพ์ใน Terminal บนเครื่องที่ได้รับอนุญาต เช่น PowerShell หรือตัวรับคำสั่งของ macOS ต้องมี **Docker CLI** ซึ่งเป็นเครื่องมือรับคำสั่ง และสิทธิ์ดู **Docker Engine** ซึ่งเป็นตัวจัดการโปรแกรมและพื้นที่เก็บไฟล์จริง

```bash
docker --version
docker context show
docker context ls
docker version
```

- `--version` แสดงรุ่นเครื่องมือฝั่งผู้สั่งหรือ Client แม้อีกฝั่งยังไม่ตอบ
- **Context** คือชุดการตั้งค่าปลายทางของ Docker ดูชื่อที่เลือกด้วย `context show` แล้วดูคอลัมน์ DOCKER ENDPOINT ใน `context ls` ว่าตรงเครื่องที่ตั้งใจหรือไม่ ตัวแปร `DOCKER_HOST` หรือ `DOCKER_CONTEXT` และตัวเลือกขณะเรียกอาจเปลี่ยนปลายทางได้
- `docker version` ลองคุยกับ Engine ด้วย ถ้าเห็นทั้ง Client และ Server แสดงว่าคุยกันได้ ณ ตอนนั้น

ถ้าเห็นเฉพาะ Client ตามด้วยข้อผิดพลาด ให้ตรวจปลายทาง สิทธิ์ และสถานะ Engine ก่อน หากตั้งใจใช้ Docker Desktop ในเครื่องแต่ยังไม่เปิด ให้ดูคู่มือเครื่องนั้นก่อนเปิด เพราะบางบริการอาจเริ่มทำงานอัตโนมัติ อย่าสลับปลายทางเพียงเพราะชื่อที่ค้นหาไม่ปรากฏ

## ไล่จากชื่อ Volume ไปหาโปรแกรม {#trace-volume}

ใน [หน้า Volumes](docker-desktop-ui.md#volume-walkthrough) นิดเห็น `library_books` และ `library-test_books` เธอต้องการดูเฉพาะชุดทดสอบ คำสั่งต่อไปนี้อ่านรายการใน Engine ที่เลือก

```bash
docker volume ls
docker ps -a --filter volume=library-test_books
docker image ls
```

`volume ls` แสดงชื่อพื้นที่เก็บไฟล์ `ps -a` รวมโปรแกรมที่หยุดอยู่ `--filter volume=...` เลือกตัวที่ต่อกับวอลุ่มนั้น และ `image ls` แสดงต้นแบบโปรแกรมที่มีอยู่ เทียบคอลัมน์ IMAGE กับผลตัวอย่างย่อ

```text
NAMES              IMAGE         STATUS
library-test-db-1  postgres:18   Up 8 minutes
```

นิดพบว่าฐานของชุดทดสอบเปิดอยู่ เธอใช้ชื่อใน NAMES ตรวจตำแหน่งที่ต่ออยู่ข้างใน เรียกการต่อนี้ว่า **Mount** ส่วน `--format` เลือกแสดงเฉพาะรายการที่ต่อไว้ในรูปแบบ JSON เพื่อลดการเปิดเผยค่าตั้งต้นอื่น

```bash
docker container inspect --format "{{json .Mounts}}" library-test-db-1
```

ผลตัวอย่างตัดเฉพาะข้อมูลสำคัญ

```text
Type         volume
Name         library-test_books
Destination  /var/lib/postgresql
```

ตำแหน่งนี้ตรงกับ [ค่าเริ่มต้นของ Image PostgreSQL 18](docker-desktop-ui.md#pg-volume-paths) ขั้นถัดไปต้องตรวจว่าเว็บเรียก API ชุดทดสอบ และ API ต่อฐานตัวนี้จริง ดู [การติดต่อระหว่างบริการ](compose.md#compose) หากไม่มีแถว ให้ตรวจชื่อ ชุดงานและปลายทาง Docker ก่อน อย่าเพิ่งสรุปว่าข้อมูลถูกลบหรือวอลุ่มนี้ลบได้

<details>
<summary>ถ้าทีมเปิดระบบด้วย Compose จะหา Container จากชื่อบริการได้อย่างไร</summary>

ใช้เฉพาะไฟล์โครงการที่เชื่อถือได้ เปิด Terminal ในโฟลเดอร์ที่เก็บไฟล์ `-f` เลือกไฟล์ `config --services` แสดงชื่อบริการ ส่วน `ps -a` แสดงตัวที่สร้างไว้แล้วรวมถึงตัวที่หยุดอยู่

```bash
docker compose -f compose.yaml config --services
docker compose -f compose.yaml ps -a
```

ชื่อบริการ เช่น `db` อาจสั้นกว่าชื่อ Container เช่น `library-test-db-1` ใช้ไฟล์และชื่อชุดงานให้ตรงกับตอนเปิด หากมีการกำหนดค่าพิเศษให้เทียบคู่มือโครงการ อย่าแชร์ผล `config` หรือ `inspect` ทั้งหน้า เพราะอาจมีค่าลับและตำแหน่งไฟล์ภายใน

</details>

<span id="container-list"></span>

## ดู Container

จากตรงนี้เปลี่ยนเป็น **ฐานฝึกแยกอีกชุด** ชื่อ `learning-postgres` บน PostgreSQL 17 ใช้วอลุ่ม `learning-postgres-data` และฐาน `app_db` คำสั่งส่วนตรวจใช้กับชุดที่สร้างไว้แล้ว หากเพิ่งอ่านครั้งแรกข้ามไปดู [ข้อกำหนดก่อนสร้างชุดฝึก](#new-lab) ได้

```bash
docker ps
docker ps -a
docker ps -a --filter name=learning-postgres
```

`ps` แสดงตัวที่รันอยู่ `-a` หรือ `--all` แสดงทุกสถานะ ตัวกรอง `name=` อาจพบชื่อที่มีข้อความนี้เพียงบางส่วน ตรวจ NAMES เต็มทุกครั้ง

| สถานะตัวอย่าง | อ่านอย่างไร |
| --- | --- |
| `Up` | โปรแกรมหลักยังทำงาน ตรวจต่อว่าพร้อมให้บริการไหม |
| `Exited (0)` | โปรแกรมจบด้วยรหัส 0 ยังต้องดูว่าหยุดเพราะอะไร |
| `Restarting` | กำลังเริ่มซ้ำ ให้ดูบันทึกข้อผิดพลาดก่อนเปลี่ยนค่า |

## ดู Logs

```bash
docker logs --tail 30 learning-postgres
```

`logs` อ่านข้อความที่โปรแกรมบันทึก ส่วน `--tail 30` เลือก 30 บรรทัดท้าย อ่านตามเวลาที่เกิดเหตุ ข้อความอาจมีชื่อบัญชีหรือข้อมูลภายใน ห้ามเผยแพร่ผลดิบ

| ตัวอย่างข้อความ | บอกอะไร |
| --- | --- |
| `database system is ready to accept connections` | ฐานพร้อมรับการเชื่อมต่อในเวลาที่เขียนข้อความนั้น |
| `Database directory appears to contain a database; Skipping initialization` | ขั้นเริ่มต้นพบฐานเดิมจึงข้ามการสร้างใหม่ ตรวจต่อว่าฐานตรงกับที่ต้องการหรือไม่ |

## ฐานยังตอบอยู่ไหม {#db-ready}

เฉพาะชุดฝึกที่เปิดอยู่และได้รับอนุญาต `exec` รันโปรแกรมเพิ่มภายใน Container ชั่วคราว `pg_isready` สอบถามสถานะ PostgreSQL โดย `-U` เลือกบัญชีและ `-d` เลือกฐาน คำขออาจมีบันทึกการเชื่อมต่อได้

```bash
docker exec learning-postgres pg_isready -U app_user -d app_db
```

ถ้าเห็น `accepting connections` แสดงว่าฐานรับการเชื่อมต่อจากจุดตรวจนี้ได้ ยังไม่ยืนยันรหัสผ่าน สิทธิ์ในตาราง หรือการเชื่อมจากเว็บ ถ้าเห็น `rejecting connections` ฐานอาจอยู่ระหว่างเริ่มทำงาน หาก `no response` ให้ตรวจสถานะและ Logs ของตัวที่ระบุ ดู [ทำไมผลตรวจผ่านแต่ยังขอรายการไม่ได้](../backend/concepts/health-check.md#health-lab)

## เปิด `psql` ภายใน Container

ถ้าต้องการดูชื่อฐานที่เปิดจริงในชุดฝึก ใช้ `psql` ซึ่งเป็นโปรแกรมรับคำสั่ง PostgreSQL ตัวเลือก `-i` เปิดทางให้พิมพ์ตอบโต้ `-t` จัดหน้าจอ Terminal ส่วน `-X` ข้ามไฟล์คำสั่งเริ่มต้นของ `psql`

```bash
docker exec -it learning-postgres psql -X -U app_user -d app_db
```

เมื่อเห็นชื่อฐานตามด้วย `=#` หรือ `=>` จึงพิมพ์คำสั่ง SQL ด้านล่างเพื่อถามชื่อฐานกับพอร์ตของการเชื่อมต่อครั้งนี้

```sql
SELECT current_database(), inet_server_port();
```

ควรได้ `app_db` ในตัวอย่างนี้ หากเชื่อมด้วยช่องทางภายในเครื่องที่เรียกว่า Unix socket ค่าพอร์ตจะเป็น `NULL` หรือช่องว่าง เมื่อเชื่อมผ่าน TCP จึงเห็นพอร์ตฝั่ง PostgreSQL เช่น `5432` ดูพอร์ตบนเครื่องที่สั่ง Docker แยกด้านล่าง

<details>
<summary>ดูอย่างไรว่ากำลังพิมพ์คำสั่งอยู่ที่ไหน</summary>

```text
C:\...>    = Windows CMD
/ #        = ตัวอย่าง shell ใน Container
app_db=#   = psql พร้อมรับ SQL
app_db-#   = SQL ยังไม่จบ กำลังรอบรรทัดต่อไป
```

`Ctrl+C` ยกเลิกบรรทัดที่ยังไม่ส่ง `\q` ออกจาก `psql` หากเข้าผ่าน Shell ของ Docker Desktop ให้ใช้ `exit` เพื่อออกจาก Shell อีกครั้ง

</details>

<span id="port-check"></span>

## ตรวจ Port Mapping

```bash
docker port learning-postgres 5432
```

คำสั่งนี้ถามว่าพอร์ต `5432` ข้างในเปิดออกมาที่ไหน ผลตัวอย่าง `127.0.0.1:5433` หมายถึงโปรแกรมบนเครื่องที่รัน Docker เรียกผ่าน 5433 ถ้าเห็น `0.0.0.0:5433` แปลว่าเปิดรับทุกที่อยู่ IPv4 ของเครื่อง ให้ตรวจขอบเขตเครือข่ายและ [ข้อควรระวังสำหรับ Host Port](docker-desktop-ui.md#host-port-และข้อจํากัดของหน้า-run) ก่อนใช้

## ดูและตรวจ Volume

```bash
docker volume ls --filter name=learning-postgres-data
docker volume inspect learning-postgres-data
```

`ls` ใช้ค้นชื่อ ส่วน `inspect` ดูรายละเอียดวอลุ่มที่ระบุ เช่น Mountpoint หรือตำแหน่งที่ Engine ใช้ภายในระบบ ใน Docker Desktop อาจเป็นตำแหน่งในเครื่องเสมือน Linux อย่าเข้าไปแก้ไฟล์ฐานข้อมูลโดยตรง

## ตรวจ Mount ของ Container

```bash
docker container inspect --format "{{json .Mounts}}" learning-postgres
```

ผลที่คาดสำหรับฐานฝึก 17

```text
Type         volume
Name         learning-postgres-data
Destination  /var/lib/postgresql/data
RW           true
```

`RW` เป็นจริงหมายถึงการต่อพื้นที่นี้อนุญาตให้เขียนได้ ส่วนสิทธิ์ของผู้ใช้ยังขึ้นกับระบบไฟล์ หาก Name หรือ Destination ไม่ตรง หยุดก่อนเปลี่ยนคอนเทนเนอร์แล้วเทียบ [ตำแหน่งข้อมูลตามรุ่น](docker-desktop-ui.md#pg-volume-paths)

<span id="new-lab"></span>

## สร้าง PostgreSQL ครั้งแรกพร้อม Named Volume

::: warning เฉพาะชุดฝึกใหม่ที่แยกไว้
ขั้นนี้เริ่มเปลี่ยนเครื่องจริง ใช้กับ Docker Engine ที่อยู่ในเครื่องตัวเองเท่านั้น ตรวจว่าชื่อ Container ชื่อ Volume และพอร์ตที่เลือกยังว่าง หากพบข้อมูลอยู่ก่อนให้หยุด ห้ามใช้รหัสหรือข้อมูลจริงของระบบงาน
:::

<details>
<summary>ตัวอย่างเปิดฐานฝึก PostgreSQL 17 ครั้งแรก</summary>

เตรียมไฟล์ข้อความส่วนตัวที่มีเพียงรหัสสุ่มของชุดฝึกหนึ่งบรรทัด เก็บนอกโครงการและนอกพื้นที่แชร์ จำกัดสิทธิ์ให้เหมาะกับผู้ใช้และให้โปรแกรมใน Container อ่านได้ แทน `LAB_SECRET_PATH` ด้วย **ตำแหน่งเต็มของไฟล์** บนเครื่อง ห้ามแทนด้วยรหัสเอง

```bash
docker run --name learning-postgres -e POSTGRES_USER=app_user -e POSTGRES_DB=app_db -e POSTGRES_PASSWORD_FILE=/run/secrets/pgpass --mount "type=bind,source=LAB_SECRET_PATH,target=/run/secrets/pgpass,readonly" -p 127.0.0.1:5433:5432 -v learning-postgres-data:/var/lib/postgresql/data -d postgres:17-alpine
```

| ตัวเลือก | ผลที่เกิดขึ้น |
| --- | --- |
| `--name` และ `-d` | ตั้งชื่อและเปิดเบื้องหลัง Docker อาจดาวน์โหลด Image หากยังไม่มี |
| `-e` | ส่งค่าตั้งต้นเข้าโปรแกรม `POSTGRES_USER` กำหนดบัญชีผู้ดูแลสิทธิ์สูงสุด แม้ชื่อ `app_user` จึงใช้เฉพาะฝึก ไม่ควรใช้บัญชีนี้รันเว็บ |
| `POSTGRES_PASSWORD_FILE` และ `--mount` | ให้โปรแกรมอ่านรหัสจากไฟล์ที่ต่อแบบอ่านอย่างเดียวด้วย `readonly` โดยไม่พิมพ์รหัสลงประวัติคำสั่ง ผู้ที่เข้าถึงไฟล์หรือควบคุม Container อาจอ่านค่าได้ |
| `-p` | กำหนดที่อยู่และพอร์ตบนเครื่อง ตามด้วยพอร์ตใน Container ตรวจข้อจำกัดของ [การเปิดพอร์ตในรุ่นเก่า](https://docs.docker.com/engine/network/port-publishing/) ก่อนใช้ |
| `-v` | ต่อวอลุ่มชื่อที่กำหนดและอาจสร้างใหม่หากยังไม่มี |

`POSTGRES_DB` ตั้งชื่อฐานแรก ค่าตั้งต้นเหล่านี้ใช้สร้างฐานเมื่อโฟลเดอร์ข้อมูลว่าง เก็บไฟล์รหัสให้ปลอดภัยในตำแหน่งเดิมขณะที่ยังใช้การตั้งค่านี้ ตรวจผลด้วย `docker ps -a` และ [ตรวจว่าฐานพร้อม](#db-ready) หากมีปัญหาการอ่านไฟล์ ให้หยุดตรวจสิทธิ์ก่อน หลีกเลี่ยงการปิดการตรวจรหัสผ่านเพื่อแก้ปัญหา

</details>

## สร้าง Container ใหม่จาก Volume ที่มีข้อมูลแล้ว

ถ้าแค่หยุดอยู่ ให้เปิดตัวเดิมเมื่อยืนยันได้ว่าปลอดภัย หากจำเป็นต้องสร้างตัวทดแทน ให้ตรวจว่าใช้ฐานฝึกรุ่นเดิม ต่อวอลุ่มถูกที่ มีสำเนาที่ลองกู้ได้ และไม่มีตัวอื่นเขียนบนวอลุ่มนั้น ทำตาม [ตัวอย่างเปลี่ยนพอร์ตพร้อมวิธีเปิดตัวเดิมกลับ](docker-desktop-ui.md#เปลี่ยน-host-port-ของ-container-เดิม)

ฐานเดิมที่สร้างเสร็จแล้วจะเก็บบัญชีและข้อมูลไว้ในวอลุ่ม การตั้ง `POSTGRES_PASSWORD` ใหม่ตอนสร้างตัวทดแทนจึงไม่เปลี่ยนรหัสของบัญชีเดิม

## Start, Stop และ Remove

สามคำสั่งนี้เป็น **ทางเลือกตามสถานการณ์** ใช้ทีละคำสั่งกับชุดฝึกที่ระบุเท่านั้น ตรวจชื่อเต็มก่อนเสมอ

| เป้าหมาย | คำสั่ง | สิ่งที่ต้องรู้ก่อนกด |
| --- | --- | --- |
| หยุดชั่วคราว | `docker stop learning-postgres` | เว็บที่ใช้ฐานนี้จะขาดการเชื่อมต่อ โปรแกรมมีเวลาหยุดก่อน Docker อาจบังคับปิด |
| เปิดตัวเดิม | `docker start learning-postgres` | ใช้พอร์ตและวอลุ่มเดิม ห้ามเปิดถ้ามีฐานอีกตัวกำลังเขียนลงพื้นที่เดียวกัน |
| เอาตัวฝึกที่หยุดแล้วออก | `docker rm learning-postgres` | ไฟล์ที่เก็บเฉพาะในตัวนี้จะหาย ตรวจสำเนาและการกู้คืนก่อน Named volume ยังอยู่ตามปกติ |

`-v` ใน `docker rm` มีความหมายต่างจากตอน `run` เพราะอาจลบวอลุ่มที่ไม่ได้ตั้งชื่อและผูกอยู่กับตัวนั้น หากยังไม่รู้ว่าอะไรเก็บอยู่ที่ใด ให้คงสภาพเดิมและขอผู้ดูแลตรวจ

## จำสั้น ๆ

**ทำไมเปิดได้จากใน Container แต่ดูจากเครื่องไม่ได้** การเปิด `psql` ภายในอาจใช้ช่องทางภายในและกติกาเข้าถึงคนละแบบกับการใช้พอร์ตจากภายนอก ให้เทียบที่อยู่ พอร์ต ฐาน และบัญชีก่อน

**เห็นชื่อ Volume แล้ว พิสูจน์ได้ไหมว่าหนังสือครบ** ชื่อบอกเพียงว่ามีพื้นที่นี้อยู่ ต้องเทียบการต่อและตรวจรายการที่รู้ผลล่วงหน้าอีกครั้งด้วยสิทธิ์ที่ถูกต้อง

## แหล่งอ้างอิงทางการ

- Docker · [Context](https://docs.docker.com/engine/manage-resources/contexts/) · [กรองรายการ](https://docs.docker.com/reference/cli/docker/container/ls/) · [Inspect](https://docs.docker.com/reference/cli/docker/inspect/) · [Compose config](https://docs.docker.com/reference/cli/docker/compose/config/) · [Compose ps](https://docs.docker.com/reference/cli/docker/compose/ps/)
- Docker · [Run](https://docs.docker.com/reference/cli/docker/container/run/) · [Bind mount](https://docs.docker.com/engine/storage/bind-mounts/) · [Volumes](https://docs.docker.com/engine/storage/volumes/) · [Stop](https://docs.docker.com/reference/cli/docker/container/stop/) · [Remove](https://docs.docker.com/reference/cli/docker/container/rm/)
- PostgreSQL · [การตั้งต้น Image และการอ่านรหัสจากไฟล์](https://github.com/docker-library/docs/blob/master/postgres/README.md#docker-secrets) · [pg_isready](https://www.postgresql.org/docs/17/app-pg-isready.html) · [psql](https://www.postgresql.org/docs/17/app-psql.html) · [ข้อมูลการเชื่อมต่อ](https://www.postgresql.org/docs/17/functions-info.html)

ตรวจเทียบขั้นตอนและตัวเลือกกับเอกสารต้นทางเมื่อ 30 ธันวาคม 2026 ผลในบทนี้เป็นข้อมูลสมมติ ยังไม่ได้สั่งเปิดหรือเปลี่ยนฐานจริง

<details>
<summary>วันตรวจและรอบทบทวน</summary>

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| คำสั่ง Docker | 2026-12-30 | 6 | 2027-06-30 |

<!-- /workdocs-review -->

</details>
