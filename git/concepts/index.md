---
title: ศัพท์ Git ที่เจอเมื่อทำงานกับทีม
description: เลือกคำจากอาการที่พบทั้งตอนแก้ไฟล์ รวมงาน และกู้คืน
pageClass: workdocs-lesson
outline: 2
---

<div class="lesson-path">

[Git](../index.md) <span> / </span> แนวคิด

</div>

# ศัพท์ Git ที่เจอเมื่อทำงานกับทีม {#git-concepts}

> **สรุปใน 1 นาที**<br>
> เมื่อหน้าจอแสดงชื่อไฟล์ ให้แยกก่อนว่ากำลังดูไฟล์ในเครื่อง สิ่งที่เลือกไว้ จุดที่บันทึกแล้ว หรือประวัติที่ส่งให้ทีม แต่ละคำด้านล่างเชื่อมไปยังตัวอย่างใช้งานจริง

## เลือกจากงานที่ทำ {#current-concepts}

### เปิดโครงการและเลือกไฟล์ {#foundations}

- [Repository](git-repository.md) ทำไมเปิดโฟลเดอร์แล้ว Git หาประวัติไม่เจอ
- [.gitignore](gitignore.md) ตั้งกฎให้ข้ามไฟล์แล้วทำไมยังเห็น
- [Working Tree](working-tree.md) บันทึกไฟล์แล้วใครเห็นบ้าง
- [Staging Area](staging-area.md) ชื่อเดียวกันทำไมขึ้นสองกลุ่ม

### อ่านประวัติและแยกงาน {#daily-workflow}

- [Commit](commit.md) จุดบันทึกอยู่ที่ไหน
- [Commit Message](commit-message-convention.md) ตั้งชื่อให้ค้นงานเจอในอนาคต
- [HEAD](head.md) ตอนนี้กำลังอ้างถึงจุดใด
- [Branch](branch.md) ทดลองเปลี่ยนปุ่มแยกจากงานหลัก แล้ว [กดดูตอนรวมสาขา](branch.md#branch-lab)

### รวมงานกับเพื่อน {#collaboration}

- [Remote](remote.md) สาขาในเครื่องกับบน GitHub ต่างกันอย่างไร
- [Merge](merge.md) เลือกสาขาที่รับงานให้ถูกฝั่ง
- [Merge Conflict](merge-conflict.md) สองคนแก้ปุ่มเดียวกันจะเลือกอย่างไร
- [Cherry-pick](cherry-pick.md) นำเฉพาะบางจุดบันทึกมาใช้

### พักหรือย้อนงาน {#recovery}

- [Undo in Git](undo-in-git.md) ถอนการเลือกไฟล์โดยรักษางาน หรือ [ดูสิ่งที่ยังอยู่เมื่อย้อนงาน](undo-in-git.md#undo-lab)
- [Reflog](reflog.md) ตามหาจุดบันทึกที่หลุดจากสาขา
- [Stash](stash.md) เก็บงานค้างชั่วคราว

## ยังไม่รู้ชื่อคำที่ต้องใช้ {#terms-to-add-later}

เปิด [ตารางเลือกวิธีตามสิ่งที่เห็น](../commands.md#start-here) หรือ [ทบทวนความหมายแบบสั้น](../memory-aids.md)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

ตรวจครบ 15 คำกับชื่อและเนื้อหาของบทปลายทาง เทียบความหมายของสาขา ตำแหน่ง HEAD และประวัติในเครื่องกับ [อภิธานศัพท์ของ Git](https://git-scm.com/docs/gitglossary) คำที่นำไปสู่การเปลี่ยนไฟล์มีวิธีตรวจแยกไว้ในบทคำสั่ง

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| ความหมายและการจัดกลุ่มศัพท์ Git | 2026-12-30 | 12 | 2027-12-30 |

<!-- /workdocs-review -->

</details>
