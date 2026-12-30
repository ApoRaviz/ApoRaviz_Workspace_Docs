---
title: ทีมแก้เว็บพร้อมกัน Git ช่วยเก็บงานอย่างไร
description: ตามปุ่มจองห้องจากการเลือกไฟล์ แยกสาขา รวมงาน ไปจนถึงกู้คืนโดยตรวจสิ่งที่ต้องเก็บก่อน
pageClass: workdocs-lesson
outline: 2
---

# ทีมแก้เว็บพร้อมกัน Git ช่วยเก็บงานอย่างไร {#git-learning-hub}

> **สรุปใน 1 นาที**<br>
> นิดอยากลองเปลี่ยนปุ่มจาก “ตกลง” เป็น “ยืนยันการจอง” ส่วนเมย์กำลังแก้เวลาจอง ทั้งคู่ใช้ **Git** เก็บประวัติแยกกัน ตรวจว่าฝ่ายใดแก้อะไร แล้วรวมเฉพาะงานที่ทีมตกลงกัน

## ตามการแก้ปุ่มหนึ่งครั้ง {#ภาพจําง่าย-ๆ}

1. **แยกงานแล้วเปิดไฟล์** นิดเปิด [สาขาทดลอง](concepts/branch.md#branch-lab) ของตัวเอง แก้ข้อความและบันทึกลงเครื่อง ดู [ทำไม Git ยังเห็นข้อความเดิม](concepts/working-tree.md)
2. **เลือกงาน** ไฟล์ปุ่มกับไฟล์สีเปลี่ยนพร้อมกัน นิดต้องการเก็บเฉพาะปุ่ม ดู [สิ่งที่เลือกไว้ก่อนบันทึก](concepts/staging-area.md)
3. **บันทึกประวัติในเครื่อง** นิดทำ [Commit](concepts/commit.md) เก็บข้อความที่เลือกไว้ ตอนนี้เมย์ยังไม่เห็นงานใหม่ในคลังกลาง
4. **แชร์ให้ทีม** เมื่อนิดตรวจงานและส่งสาขาทดลองไปที่ [คลังของทีม](concepts/remote.md) สำเร็จ เมย์จึงเปิดดูสาขานั้นและเทียบกับของเดิมได้
5. **ตรวจและรวม** เมย์อาจแก้ปุ่มเดียวกันด้วย ดู [เลือกข้อความสุดท้ายเมื่อ Git รวมเองไม่ได้](concepts/merge-conflict.md#conflict-button)

การทบทวนและเผยแพร่เป็นขั้นตอนของทีม ลูกค้าจะเห็นปุ่มใหม่เมื่อเปิดเว็บรุ่นที่มีการแก้ไขแล้ว

## เริ่มจากอาการที่เจอ {#recommended-order}

| สิ่งที่เห็น | เปิดคำตอบ |
|---|---|
| เห็นไฟล์ในเครื่อง แต่เพื่อนไม่เห็นบน GitHub | [Commit แล้วงานอยู่ที่ไหน](concepts/commit.md) |
| ชื่อไฟล์เดียวกันปรากฏสองที่ | [อ่านสถานะ MM](concepts/staging-area.md) |
| ต้องไปแก้งานด่วนทั้งที่งานเดิมยังค้าง | [Stash เก็บไฟล์อะไรบ้าง](concepts/stash.md) |
| ต้องการเฉพาะงานแก้ปุ่มที่แยกเป็นคนละ Commit กับงานสี | [เลือกเฉพาะงานด้วย Cherry-pick](concepts/cherry-pick.md) |
| เลือกไฟล์ผิด กลัวงานหาย | [ตารางเลือกวิธีย้อนงาน](concepts/undo-in-git.md#choose-undo) |
| Commit ที่เคยบันทึกหายจากรายการ | [ดูบันทึกบนเครื่องเดิม](concepts/reflog.md) |

## เปิดตามหัวข้อ {#concepts}

[แนวคิดทีละเรื่อง](concepts/index.md) · [ทบทวนเร็ว](memory-aids.md) · [ค้นคำสั่งและผลที่ควรเห็น](commands.md)

### รู้จักไฟล์และสิ่งที่ Git เก็บ {#foundations}

[Repository](concepts/git-repository.md) · [.gitignore](concepts/gitignore.md) · [Working Tree](concepts/working-tree.md) · [Staging Area](concepts/staging-area.md)

### บันทึกงานประจำวัน {#daily-workflow}

[Commit](concepts/commit.md) · [ข้อความ Commit](concepts/commit-message-convention.md) · [HEAD](concepts/head.md) · [Branch](concepts/branch.md)

### ทำงานร่วมกัน {#collaboration}

[Remote](concepts/remote.md) · [Merge](concepts/merge.md) · [Merge Conflict](concepts/merge-conflict.md) · [Cherry-pick](concepts/cherry-pick.md)

### พักงานและกู้คืน {#recovery}

[Undo in Git](concepts/undo-in-git.md) · [Reflog](concepts/reflog.md) · [Stash](concepts/stash.md)

## จำสั้น ๆ {#จําสั้น-ๆ}

หากยังไม่แน่ใจว่างานอยู่จุดไหน ให้เริ่มที่ [อ่านสถานะก่อนเปลี่ยนไฟล์](commands.md#daily-status)

<details>
<summary>วันตรวจและรอบทบทวน</summary>

ตรวจทางเข้าบท Git ทั้ง 15 เรื่องและลำดับงานของนิดกับเมย์ เทียบการส่งสาขากับ [Git Push](https://git-scm.com/docs/git-push) และการเลือกงานเป็นจุดบันทึกกับ [Git Cherry-pick](https://git-scm.com/docs/git-cherry-pick) ตัวอย่างนี้อธิบายขั้นตอนโดยไม่ได้ส่งสาขาจริง

<!-- workdocs-review -->
แก้เนื้อหา 2026-12-30

| ส่วนที่ตรวจ | ตรวจยืนยัน | รอบเดือน | ครบกำหนด |
|---|---|---|---|
| ลำดับงานในเครื่องและการส่งให้ทีม | 2026-12-30 | 12 | 2027-12-30 |

<!-- /workdocs-review -->

</details>
