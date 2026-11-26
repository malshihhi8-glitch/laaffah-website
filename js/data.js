/* =========================================================
   بيانات المتجر — عدّل هنا الاسم، الرقم، الأحجام، الأصناف
   كل نص له نسخة عربي (ar) ونسخة إنجليزي (en)
   ========================================================= */

const BRAND = { ar: "لفّه", en: "Laaffah" };

// رقم الواتساب بالصيغة الدولية بدون + (968 = عُمان)
const WHATSAPP = "96871127592";

// الأقسام — كل قسم له أحجامه وأسعاره (بالريال العماني)
const CATEGORIES = [
  {
    id: "cake",
    name: { ar: "تشيزكيك", en: "Cheesecake" },
    sizes: [
      { id: "s", ar: "1–2 أشخاص",   en: "1–2 people",  p: 4  },
      { id: "m", ar: "3–5 أشخاص",   en: "3–5 people",  p: 7  },
      { id: "l", ar: "6–8 أشخاص",   en: "6–8 people",  p: 12 },
      { id: "f", ar: "حجم العائلة", en: "Family size", p: 18 }
    ]
  },
  {
    id: "mini",
    name: { ar: "ميني تشيزكيك", en: "Mini Cheesecake" },
    sizes: [
      { id: "12", ar: "12 حبة", en: "12 pieces", p: 6  },
      { id: "24", ar: "24 حبة", en: "24 pieces", p: 12 }
    ]
  }
];

// الأصناف — كل صنف له صفحة بنفس اسم الـ id (مثلاً berry.html)، و cat يحدد قسمه
const ITEMS = [
  {
    id: "berry",
    cat: "cake",
    img: "img/berry.webp",
    name:  { ar: "تشيزكيك التوت", en: "Berry Cheesecake" },
    short: { ar: "صوص توت أحمر مع تشكيلة توت طازج", en: "Red berry sauce with fresh mixed berries" },
    desc:  {
      ar: "قاعدة بسكوت مقرمشة، طبقة تشيزكيك ناعمة، وفوقها صوص توت أحمر محاط بحلقة من البلوبيري والتوت الأسود والفراولة البرية.",
      en: "A crisp biscuit base and smooth cheesecake, topped with red berry sauce and a ring of blueberries, blackberries and raspberries."
    }
  },
  {
    id: "pistachio",
    cat: "cake",
    img: "img/pistachio.webp",
    name:  { ar: "تشيزكيك الفستق", en: "Pistachio Cheesecake" },
    short: { ar: "كريمة فستق ناعمة مع فستق محمّص", en: "Silky pistachio cream with roasted pistachios" },
    desc:  {
      ar: "تشيزكيك كريمي مغطى بكريمة الفستق الحلبي، ومزيّن بحبات فستق محمّصة ومكسّرة على الأطراف.",
      en: "Creamy cheesecake covered in pistachio cream and finished with crushed roasted pistachios around the edge."
    }
  },
  {
    id: "nutella",
    cat: "cake",
    img: "img/nutella.webp",
    name:  { ar: "تشيزكيك النوتيلا", en: "Nutella Cheesecake" },
    short: { ar: "نوتيلا غنية مع بندق وفتات شوكولاتة", en: "Rich Nutella with hazelnuts and chocolate crumble" },
    desc:  {
      ar: "طبقة نوتيلا غنية فوق التشيزكيك، مع فتات الشوكولاتة المقرمش وحبات البندق.",
      en: "A rich layer of Nutella over the cheesecake, with crunchy chocolate crumble and hazelnuts."
    }
  },
  {
    id: "lotus",
    cat: "cake",
    img: "img/lotus.webp",
    name:  { ar: "تشيزكيك اللوتس", en: "Lotus Cheesecake" },
    short: { ar: "صوص لوتس مع فراولة وبلوبيري وكرز", en: "Lotus sauce with strawberries, blueberries and cherries" },
    desc:  {
      ar: "صوص بسكويت اللوتس الكراميلي فوق التشيزكيك، مع فراولة وبلوبيري وكرز وأوراق نعناع، وقطعة لوتس على الوجه.",
      en: "Caramelised Lotus biscuit sauce over the cheesecake, with strawberries, blueberries, cherries, mint and a Lotus biscuit on top."
    }
  }
  ,
  /* ---------- ميني تشيزكيك ---------- */
  {
    id: "mini-pecan",
    cat: "mini",
    img: "img/mini-pecan.webp",
    name:  { ar: "ميني تشيزكيك البيكان", en: "Mini Pecan Cheesecake" },
    short: { ar: "كراميل مع حبة بيكان", en: "Caramel topped with a pecan" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة بقاعدة بسكوت، مغطاة بصوص الكراميل وحبة بيكان على الوجه.",
      en: "Bite-sized cheesecakes on a biscuit base, covered in caramel and finished with a pecan."
    }
  },
  {
    id: "mini-nutella",
    cat: "mini",
    img: "img/mini-nutella.webp",
    name:  { ar: "ميني تشيزكيك النوتيلا", en: "Mini Nutella Cheesecake" },
    short: { ar: "نوتيلا مع رقائق شوكولاتة", en: "Nutella with chocolate shavings" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة مغطاة بالنوتيلا ورقائق الشوكولاتة.",
      en: "Bite-sized cheesecakes topped with Nutella and chocolate shavings."
    }
  },
  {
    id: "mini-creme",
    cat: "mini",
    img: "img/mini-creme.webp",
    name:  { ar: "ميني تشيزكيك كريم بروليه", en: "Mini Crème Brûlée Cheesecake" },
    short: { ar: "سكر مكرمل مع قطعة بسكويت", en: "Caramelised sugar with a biscuit" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة بوجه كريم بروليه من السكر المكرمل، مع قطعة بسكويت.",
      en: "Bite-sized cheesecakes with a caramelised crème brûlée top and a biscuit."
    }
  },
  {
    id: "mini-lotus",
    cat: "mini",
    img: "img/mini-lotus.webp",
    name:  { ar: "ميني تشيزكيك اللوتس", en: "Mini Lotus Cheesecake" },
    short: { ar: "صوص لوتس مع بسكويت لوتس", en: "Lotus sauce with a Lotus biscuit" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة مغطاة بصوص اللوتس وقطعة بسكويت لوتس.",
      en: "Bite-sized cheesecakes topped with Lotus sauce and a Lotus biscuit."
    }
  },
  {
    id: "mini-berry",
    cat: "mini",
    img: "img/mini-berry.webp",
    name:  { ar: "ميني تشيزكيك التوت", en: "Mini Berry Cheesecake" },
    short: { ar: "صوص توت مع كرز وبلوبيري", en: "Berry sauce with a cherry and blueberry" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة مغطاة بصوص التوت، مع حبة كرز وبلوبيري.",
      en: "Bite-sized cheesecakes topped with berry sauce, a cherry and a blueberry."
    }
  },
  {
    id: "mini-pistachio",
    cat: "mini",
    img: "img/mini-pistachio.webp",
    name:  { ar: "ميني تشيزكيك الفستق", en: "Mini Pistachio Cheesecake" },
    short: { ar: "كريمة فستق مع فستق حلبي", en: "Pistachio cream with pistachios" },
    desc:  {
      ar: "حبات تشيزكيك صغيرة مغطاة بكريمة الفستق وحبات الفستق الحلبي.",
      en: "Bite-sized cheesecakes topped with pistachio cream and pistachios."
    }
  }
];
