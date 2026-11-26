/* =========================================================
   الترجمة — كل نصوص الموقع بالعربي والإنجليزي
   لإضافة نص جديد: ضيف المفتاح هنا في القسمين، وحط في الـ HTML
   data-i18n="المفتاح" (للنص) أو data-i18n-ph="المفتاح" (للـ placeholder)
   ========================================================= */

const TEXT = {
  ar: {
    nav_home: "الرئيسية", nav_menu: "المنيو", nav_contact: "تواصل", nav_cart: "طلبي",
    lang_btn: "English",
    currency: "ر.ع",
    footer_line: "تشيزكيك مصنوع يدويًا · الأسعار بالريال العماني",

    home_eyebrow: "تشيزكيك مصنوع يدويًا",
    home_intro: "تشيزكيك بأحجام تكفي الكل، وميني تشيزكيك بالحبة. تختار وتطلب وتوصلك طازجة.",
    home_cta_menu: "شوف المنيو", home_cta_cart: "طلبي",
    step1: "اختر النكهة من المنيو",
    step2: "حدد الحجم والكمية وأضفها لطلبك",
    step3: "أرسل الطلب لنا على واتساب بضغطة وحدة",

    menu_title: "المنيو",
    menu_sub: "اضغط على أي نكهة لتختار الحجم وتضيفها لطلبك",
    from: "يبدأ من",

    back: "→ رجوع للمنيو",
    choose_size: "اختر الحجم",
    add: "أضف للطلب",
    added: "تمت الإضافة", view_order: "عرض الطلب",
    others: "نكهات ثانية",

    cart_title: "طلبي",
    cart_sub: "راجع طلبك، اكتب بياناتك، وأرسله لنا على واتساب",
    cart_empty: "طلبك فاضي حاليًا",
    browse: "تصفّح المنيو",
    total: "المجموع",
    name: "الاسم", name_ph: "اسمك",
    when: "موعد الاستلام", when_ph: "مثال: الخميس العصر",
    note: "العنوان / ملاحظات", note_ph: "العنوان أو أي ملاحظة على الطلب",
    send_wa: "إرسال الطلب عبر واتساب",
    copy_order: "نسخ الطلب", copied_order: "تم نسخ الطلب",
    clear: "إفراغ الطلب",
    copy_fail: "ما قدرنا ننسخ، انسخه يدويًا",
    msg_head: "طلب جديد من موقع",

    contact_title: "تواصل معنا",
    contact_sub: "للطلبات والاستفسارات راسلنا على واتساب",
    whatsapp: "واتساب",
    copy_num: "نسخ الرقم", copied_num: "تم نسخ الرقم",
    open_chat: "افتح محادثة واتساب",
    order_menu: "اطلب من المنيو",
    plus: "زيادة", minus: "نقصان"
  },

  en: {
    nav_home: "Home", nav_menu: "Menu", nav_contact: "Contact", nav_cart: "My order",
    lang_btn: "عربي",
    currency: "OMR",
    footer_line: "Handmade cheesecake · Prices in Omani Rial",

    home_eyebrow: "Handmade cheesecake",
    home_intro: "Whole cheesecakes for every size of gathering, and mini cheesecakes by the box. Pick, order, and get it fresh.",
    home_cta_menu: "See the menu", home_cta_cart: "My order",
    step1: "Pick a flavour from the menu",
    step2: "Choose the size and quantity, then add it to your order",
    step3: "Send us your order on WhatsApp in one tap",

    menu_title: "Menu",
    menu_sub: "Tap a flavour to choose a size and add it to your order",
    from: "From",

    back: "← Back to menu",
    choose_size: "Choose a size",
    add: "Add to order",
    added: "Added", view_order: "View order",
    others: "More flavours",

    cart_title: "My order",
    cart_sub: "Review your order, add your details, and send it to us on WhatsApp",
    cart_empty: "Your order is empty",
    browse: "Browse the menu",
    total: "Total",
    name: "Name", name_ph: "Your name",
    when: "Pickup time", when_ph: "e.g. Thursday afternoon",
    note: "Address / notes", note_ph: "Your address or any note about the order",
    send_wa: "Send order on WhatsApp",
    copy_order: "Copy order", copied_order: "Order copied",
    clear: "Clear order",
    copy_fail: "Couldn't copy, please copy it manually",
    msg_head: "New order from",

    contact_title: "Contact us",
    contact_sub: "Message us on WhatsApp for orders and questions",
    whatsapp: "WhatsApp",
    copy_num: "Copy number", copied_num: "Number copied",
    open_chat: "Open WhatsApp chat",
    order_menu: "Order from the menu",
    plus: "Increase", minus: "Decrease"
  }
};

/* ---------- اللغة الحالية (تنحفظ في المتصفح) ---------- */
const LANG_KEY = "laffa-lang";
let LANG = "ar";
try { LANG = localStorage.getItem(LANG_KEY) || "ar"; } catch (e) {}
if (!TEXT[LANG]) LANG = "ar";

const t = (key) => TEXT[LANG][key] ?? key;   // نص من القاموس
const L = (obj) => obj[LANG] ?? obj.ar;      // نص من بيانات الأصناف {ar, en}

function setLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  location.reload();
}

// يطبّق اللغة على اتجاه الصفحة وكل العناصر اللي فيها data-i18n
function applyStaticText() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
}
