/* ============================================================
   MUCİZE KODLARIM — SİTE VERİSİ
   Tarih, ücret, kontenjan ve iletişim bilgisi YALNIZ bu dosyadan değişir.
   Neziha Hanım: Claude Code'a "ThetaHealing 1'e 7 Kasım tarihini ekle" demen yeterli.
   Kural: Melike Hanım'ın vermediği tarih ya da ücret buraya YAZILMAZ.
   ============================================================ */
window.MK = {
  whatsapp: "905067772520",            // başında + olmadan, ülke koduyla
  eposta: "bilgi@mucizekodlarim.com",
  instagram: "mucizekodlarim",
  instagramKanal: "https://www.instagram.com/channel/AbZeMXIVuyYAeLh4/",   // MucizeBenim duyuru kanalı
  telegram: "https://t.me/+ug4TLPV7Vqs0NGE8",   // genel Telegram grubu (herkese açık; mezun grupları sitede yok)
  konum: "Online",

  /* Hizmetler: menü, form ve takvim bunları kullanır.
     ucret boşsa sitede "bilgi için sorun" yazar. Örnek: ucret: "12.500 TL" */
  hizmetler: [
    { kod: "theta-1", tur: "egitim", grup: "theta", ad: "ThetaHealing Basic DNA", menuAd: "Basic DNA", menuNot: "1. modül · temel seminer", modul: "1. modül", yol: "services/thetahealing-basic-dna-1-modul/", ucret: "12.500 TL" },
    { kod: "theta-2", tur: "egitim", grup: "theta", ad: "ThetaHealing Advanced DNA", menuAd: "Advanced DNA", menuNot: "2. modül · derinleşme", modul: "2. modül", yol: "services/thetahealing-advanced-dna-2-modul/", ucret: "12.500 TL" },
    { kod: "theta-3", tur: "egitim", grup: "theta", ad: "ThetaHealing Derin Kazı", menuAd: "Derin Kazı", menuNot: "3. modül · kök çalışması", modul: "3. modül", yol: "services/thetahealing-derin-kazi-3-modul/", ucret: "12.500 TL" },
    { kod: "theta-4", tur: "egitim", grup: "theta", ad: "ThetaHealing Sen ve Yaradan", menuAd: "Sen ve Yaradan", menuNot: "4. modül", modul: "4. modül", yol: "services/thetahealing-sen-ve-yaradan-4-modul/", ucret: "12.500 TL" },
    { kod: "jaas-egitim", tur: "egitim", grup: "diger", ad: "JAAS Uygulayıcılık Semineri", menuAd: "JAAS Uygulayıcılık", menuNot: "Jean Adrienne Arınma Sistemi", modul: "sertifikalı", yol: "services/jaas-jean-adrienne-arinma-sistemi-1-modul/", ucret: "14.500 TL" },
    { kod: "dowsing", tur: "egitim", grup: "diger", ad: "Spiritüel Dowsing Semineri", menuAd: "Spiritüel Dowsing", menuNot: "sarkaç ile arınma", modul: "sertifikalı", yol: "services/spirituel-dowsing-sarkac-ile-arinma-egitimi/", ucret: "8.000 TL" },
    { kod: "theta-danismanlik", tur: "danismanlik", grup: "dn", ad: "ThetaHealing Danışmanlık", menuAd: "ThetaHealing Danışmanlık", menuNot: "online · birebir", modul: "birebir", yol: "services/thetahealing-danismanlik/", ucret: "" },
    { kod: "jaas-danismanlik", tur: "danismanlik", grup: "dn", ad: "JAAS Danışmanlık", menuAd: "JAAS Danışmanlık", menuNot: "online · birebir", modul: "birebir", yol: "services/jaas-danismanlik/", ucret: "" }
  ],

  /* Seminer takvimi. Boşsa sitede "Yeni dönem tarihleri yakında" yazar.
     Geçmiş tarihler kendiliğinden gizlenir. Örnek satır (başındaki // silinince görünür):
     { egitim: "theta-1", tarih: "2026-11-07", gunler: "Cum–Paz", saat: "19:00–24:00", yer: "Online · Zoom", kontenjan: "kontenjan açık" },
     bitis: son gün (birden çok günse). egitim kodları: theta-1, theta-2, theta-3, theta-4, jaas-egitim, dowsing */
  takvim: [
    // Melike Hanım'ın afişlerinden (Neziha 2026-11-05)
    { egitim: "jaas-tanitim", ad: "JAAS Tanıtım Semineri · “Niyetini Al Gel”", yol: "services/jaas-jean-adrienne-arinma-sistemi-1-modul/", tarih: "2026-12-19", gunler: "Cmt", saat: "21:00", not: "hediye seans", kontenjan: "ücretsiz" },  // Melike Hanım'ın afişinden (2026-12-14)
    { egitim: "theta-1", tarih: "2026-11-18", bitis: "2026-11-20", gunler: "Çar–Cum", saat: "19:00–24:00", yer: "Online · Zoom" },
    { egitim: "theta-2", tarih: "2026-11-26", bitis: "2026-11-28", gunler: "Per–Cmt", saat: "19:00–24:00", yer: "Online · Zoom" },
    { egitim: "jaas-egitim", tarih: "2026-12-24", bitis: "2026-12-26", gunler: "Per–Cmt", saat: "19:30–24:00", yer: "Online · Zoom" },
    { egitim: "theta-3", tarih: "2026-12-18", bitis: "2026-12-19", gunler: "Cum–Cmt", saat: "19:00–24:00", yer: "Online · Zoom" },
    { egitim: "theta-4", tarih: "2026-12-29", bitis: "2026-12-30", gunler: "Sal–Çar", saat: "19:00–24:00", yer: "Online · Zoom" }
  ]
};
