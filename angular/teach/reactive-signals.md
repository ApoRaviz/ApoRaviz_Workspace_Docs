# Reactive State และ Signals

ปุ่มเมนูต้องสลับเปิดและปิดได้ ลองเก็บสถานะไว้จุดเดียวแล้วให้ template ติดตามค่านั้น ใน component ให้ import `signal`, `computed` และ `effect` จาก `@angular/core` ตามที่ใช้

## Reactive คืออะไร

`reactive` คือแนวคิดที่ให้ UI ผูกกับ state แล้วอัปเดตตามเมื่อ state เปลี่ยน

```text
state เปลี่ยน
-> Angular รู้ว่า template ส่วนไหนอ่าน state นี้
-> UI ที่เกี่ยวข้องอัปเดตตาม
```

ข้อดีคือ component ไม่ต้องใช้ selector ตรง ๆ เช่น `document.querySelector()` เพื่อซ่อนหรือแสดง element เอง

## signal() คืออะไร

`signal()` คือกล่องเก็บค่าที่ Angular track ได้

```ts
readonly mobileMenuOpen = signal(false);
```

เวลาอ่าน signal ต้องเรียกเหมือน function:

```ts
this.mobileMenuOpen()
```

ใน template ก็อ่านแบบเดียวกัน:

```html
@if (mobileMenuOpen()) {
  <nav>Mobile menu</nav>
}
```

ต้องมี `()` เพราะ Angular ใช้การเรียกนี้เพื่อรู้ว่า template พึ่งพา signal ตัวไหน

## set() กับ update()

ใช้ `set()` เมื่อรู้ค่าใหม่แน่นอน:

```ts
this.mobileMenuOpen.set(false);
```

ใช้ `update()` เมื่อค่าใหม่อิงจากค่าเดิม:

```ts
this.mobileMenuOpen.update((open) => !open);
```

จำง่าย:

```text
set    = ตั้งค่าใหม่
update = เปลี่ยนจากค่าเดิม
```

## computed()

`computed()` ใช้สร้างค่าที่คำนวณจาก signal อื่น

```ts
readonly firstName = signal('Alex');
readonly lastName = signal('Lee');
readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
```

เหมาะเมื่อ:

- ค่าใหม่เป็น derivation จาก state อื่น
- ไม่อยากคำนวณซ้ำใน template หลายจุด
- อยากให้ Angular อัปเดตค่าให้เมื่อ dependency เปลี่ยน

## effect()

`effect()` ใช้กับ side effect ที่ต้องเกิดเมื่อ signal เปลี่ยน เช่น บันทึกสถานะเมนูในตัวอย่างระหว่างพัฒนา เรียกใน constructor ของ component เพื่อให้มี injection context

```ts
constructor() {
  effect(() => console.log('menu open', this.mobileMenuOpen()));
}
```

ข้อควรระวัง:

- อย่าใช้ `effect()` แทน business logic หลักถ้าเขียนตรง ๆ ได้ชัดกว่า
- ถ้าแตะ browser API ต้อง guard SSR ก่อน
- ถ้า effect ทำให้ signal อื่นเปลี่ยน ต้องระวัง loop

## ตัวอย่างจาก workspace

`ApoRaviz_Portfolio` ใช้ signal กับ:

- mobile menu open/close
- active section
- profile/nav/project data ใน service

`ApoRaviz_Mooping` ใช้ state เพื่อ:

- เลือกลูกค้า
- ร่างยอดขายก่อน confirm
- pending rewards และ saved rewards

หลักคิดคือ state ที่ UI ต้องตอบสนองควรมี owner ชัดเจน และ template อ่านจาก owner นั้น ไม่กระจายตัวแปรซ้ำหลาย component

## ลองทำเอง

เพิ่ม `<button (click)="toggleMenu()">Menu</button>` ใน template แล้วใส่ `toggleMenu() { this.mobileMenuOpen.update(open => !open); }` ใน component กดสองครั้ง เมนูควรแสดงแล้วหายไป

## เช็กตัวเอง

ถ้าอยากกดปิดซ้ำโดยเมนูยังปิด ควรใช้คำสั่งใด ลองเทียบ `set(false)` กับการกลับค่าทุกครั้ง

## จำสั้น ๆ

[Signal](../concepts/signal.md) เก็บค่า [computed](../concepts/computed.md) คำนวณค่าต่อ ส่วน effect ใช้เมื่อต้องทำงานกับสิ่งภายนอก
