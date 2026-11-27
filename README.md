# 01. Odatlar trekeri

**Qiyinlik:** ★☆☆☆☆ | **Vaqt:** 3-4 kun | **Stek:** Next.js, TypeScript

## 1. G'oya

Foydalanuvchi kunlik odatlarini (kitob o'qish, sport, suv ichish) belgilab boradi va GitHub'dagi "contribution" kabi rangli katakchalar bilan o'z natijasini ko'radi.

## 2. Nimani o'rganasiz

- Server Actions bilan ma'lumot saqlash
- Sana bilan ishlash (Toshkent vaqt zonasi, hafta boshi dushanba)
- CSS Grid bilan heatmap
- Ketma-ket kunlar ("streak") hisoblash algoritmi
- Ma'lumotni cookie yoki JSON faylda saqlash (bazasiz)

## 3. Funksiyalar

**Majburiy**

- Odat qo'shish (nomi, emoji, haftada necha kun)
- Bugungi odatlar ro'yxati va "bajarildi" belgisi
- Har odat uchun oxirgi 12 hafta heatmap'i
- Joriy streak va eng uzun streak
- Odatni tahrirlash va arxivlash

**Qo'shimcha**

- Oy tanlash, haftalik hisobot, ma'lumotni JSON ko'rinishida yuklab olish

## 4. Sahifalar

`/` bugungi odatlar | `/odat/[id]` heatmap va statistika | `/yangi` qo'shish formasi

## 5. Ma'lumot modeli

- **Odat:** id, nomi, emoji, maqsad (haftada necha marta), yaratilgan sana, arxivlangan (ha/yo'q)
- **Belgi:** odatId, sana (`YYYY-MM-DD`)

## 6. Papka tuzilmasi

```
app/ (page.tsx, odat/[id]/page.tsx, yangi/page.tsx, actions.ts)
components/ (OdatKarta, Heatmap, StreakBlok)
lib/ (sana.ts, streak.ts, storage.ts)
```

## 7. Bosqichlar

1. Tiplar va saqlash qatlamini yozing (`storage.ts`), keyin UI.
2. Bugungi sahifa: odatlar ro'yxati va "bajarildi" tugmasi (`<form action>`).
3. Sana yordamchilari: "bugun", "hafta boshi", "kunlar oralig'i".
4. Heatmap: 7 qator × 12 ustun, katak rangi bajarilganiga qarab.
5. Streak algoritmi: qog'ozda misollar bilan chizing, keyin yozing.
6. Tahrirlash va arxivlash.
7. Bo'sh holat: hali odat yo'q bo'lsa nima ko'rsatiladi?
8. Mobil ko'rinish va kontrast.

## 8. Tekshiruv ro'yxati

- [ ] Belgi qo'yilgandan keyin sahifa yangilansa ham saqlanib qoladi
- [ ] Kecha belgilanmagan bo'lsa streak 0 ga tushadi
- [ ] Yarim tundan keyin "bugun" to'g'ri o'zgaradi (Toshkent vaqti)
- [ ] Heatmap rangi faqat rangga tayanmaydi (katak ustiga `title` yoki matn bor)
- [ ] Forma JS o'chirilganda ham ishlaydi

## 9. Qiyinlashtirish

Haftada 3 kun maqsadli odatlar uchun streak qoidasini o'zgartirish | qo'shimcha eslatma matni | qorong'i mavzu

## 10. Odatiy xatolar

- Sanani `Date` obyekti sifatida saqlab, vaqt zonasi sababli bir kun adashish.
- Streak'ni hisoblashda "bugun hali belgilanmagan" holatini hisobga olmaslik.
