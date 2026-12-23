const D = {
  "hot drinks":"خواردنەوە گەرمەکان", "cold drinks":"خواردنەوە ساردەکان",
  "a little drink, a little happiness.":"خواردنەوەیەکی بچووک، خۆشییەکی بچووک.",
  "surprise me":"سەرسامم بکە", "spin now":"ئێستا بسووڕێنە", "menu":"مینیۆ",
  "feeling lucky?":"هەست بەبەخت دەکەیت؟", "let sippy pick your next favorite drink!":"با SIPPY خواردنەوە دڵخوازەکەی داهاتووت هەڵبژێرێت!",
  "a little surprise is waiting for you.":"سوپڕایزێکی بچووک چاوەڕێتە.",
  "your drink match":"خواردنەوەی گونجاوت", "ingredients":"پێکهاتەکان", "taste":"تام",
  "try again":"دووبارە هەوڵبدەوە", "find it":"بیدۆزەرەوە", "a little happiness in every sip.":"خۆشییەکی بچووک لە هەر قومێکدا.",
  "vanilla latte":"ڤانیلا لاتێ", "matcha latte":"ماتچا لاتێ", "strawberry milk":"شیری فراولە",
  "caramel macchiato":"کارامێل ماکیاتۆ", "hot chocolate":"شکولاتەی گەرم", "pistachio latte":"فستق لاتێ",
  "iced caramel":"کارامێلی سارد", "blueberry breeze":"شنەی بلووبێری", "strawberry matcha":"فراولە ماتچا",
  "mango paradise":"بەهەشتی مانگۆ", "peach iced tea":"چایی ساردی شەفتالو", "raspberry lemonade":"لیمۆنادەی ڕاسبەری",
  "creamy":"کرێمی", "smooth":"نەرم", "sweet":"شیرین", "fresh":"فرێش", "earthy":"خاکی", "fruity":"میوەیی",
  "rich":"تامدار", "cozy":"گەرم", "nutty":"گوێزی", "refreshing":"ساردکەرەوە", "light":"سارد",
  "unique":"تایبەت", "tropical":"میوەیی", "juicy":"شەربەتی", "tangy":"ترشۆک", "fizzy":"گازدار",
  "espresso":"ئێسپرێسۆ", "milk":"شیر", "vanilla syrup":"شەربەتی ڤانیلا", "matcha":"ماتچا",
  "strawberry puree":"پوورەی فراولە", "caramel":"کارامێل", "cocoa":"کاکاو", "whipped cream":"کرێمی لێدراو",
  "pistachio":"فستق", "blueberries":"بلووبێری", "lemon":"لیمۆ", "sparkling water":"ئاوی گازدار",
  "strawberry":"فراولە", "mango":"مانگۆ", "ice":"سەهۆڵ", "peach":"شەفتالو", "tea":"چا", "raspberry":"ڕاسبەری",
  "warm, soft and sweet.":"گەرم، نەرم و شیرین.", "fresh, creamy and full of goodness.":"تازە، کرێمی و پڕ لە چێژ.",
  "a sweet cup of berry joy.":"پەرداخێک لە فراولەی شیرین.", "golden caramel in every sip.":"کارامێلی زێڕین لە هەر قومێکدا.",
  "a warm chocolate hug.":"باوەشێکی گەرم لە شکولاتە.", "nutty, silky and special.":"گوێزی، ئاوریشمی و تایبەت.",
  "cool, sweet and energizing.":"سارد، شیرین و وزەبەخش.", "a cool berry breeze.":"شنەیەکی ساردی بێری.",
  "two favorites in one glass.":"دوو خواردنەوە لە یەک پەرداخدا.", "sunshine in a glass.":"ڕووناکیی خۆر.",
  "light, peachy and cool.":"سووک، شەفتالویی و سارد.", "bright, fizzy and fun.":"گەش، گازدار و خۆش."
};

let lang = "en";
try { lang = localStorage.getItem("sippyLang") || "en"; } catch (e) {}

function tx(s) {
  const m = s.match(/^([^A-Za-z]*)([\s\S]*?)([\s\u2002✦♡♥→]*)$/);
  const core = m[2];
  if (!core) return s;
  let out = D[core.toLowerCase()];
  if (!out && core.includes("•")) out = core.split("•").map(p => D[p.trim().toLowerCase()] || p.trim()).join("  •  ");
  if (!out) {
    const parts = core.replace(/\.$/, "").split(", ");
    if (parts.every(p => D[p.toLowerCase()])) out = parts.map(p => D[p.toLowerCase()]).join("، ") + ".";
  }
  if (!out) return s;
  return m[1].replace("←", "→") + out + m[3].replace("→", "←");
}

function handle(n) {
  const p = n.parentElement;
  if (!p || p.closest("#langbar") || /^(SCRIPT|STYLE)$/.test(p.tagName)) return;
  const v = n.nodeValue;
  if (n.__ku !== undefined && v === n.__ku) {
    if (lang === "en") { n.__ku = undefined; n.nodeValue = n.__en; }
    return;
  }
  n.__en = v;
  n.__ku = undefined;
  if (lang === "ku") {
    const t = tx(v);
    if (t !== v) { n.__ku = t; n.nodeValue = t; }
  }
}

function apply(root) {
  if (root.nodeType === 3) return handle(root);
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = [];
  while (w.nextNode()) list.push(w.currentNode);
  list.forEach(handle);
}

const font = document.createElement("link");
font.rel = "stylesheet";
font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700&display=swap";
document.head.appendChild(font);

const st = document.createElement("style");
st.textContent = `
#langbar{position:fixed;top:8px;right:10px;z-index:60;display:flex;gap:4px;background:#fbe9d0;border:1px solid #c99a70;border-radius:20px;padding:3px}
#langbar button{border:0;border-radius:16px;padding:5px 12px;background:transparent;font:600 .85rem "Noto Sans Arabic",Lora,serif;cursor:pointer;color:#4a2310}
#langbar button.on{background:#4a2310;color:#fdebd2}
body.ku, body.ku *{font-family:"Noto Sans Arabic",sans-serif !important}
body.ku .brand h1{font-family:Lora,Georgia,serif !important}
body.ku .sub, body.ku .brand p{font-style:normal}`;
document.head.appendChild(st);

const bar = document.createElement("div");
bar.id = "langbar";
bar.innerHTML = '<button data-l="en">EN</button><button data-l="ku">کوردی</button>';
document.body.appendChild(bar);

function setLang(l) {
  lang = l;
  try { localStorage.setItem("sippyLang", l); } catch (e) {}
  document.documentElement.lang = l === "ku" ? "ckb" : "en";
  document.documentElement.dir = l === "ku" ? "rtl" : "ltr";
  document.body.classList.toggle("ku", l === "ku");
  bar.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  apply(document.body);
}
bar.addEventListener("click", e => { if (e.target.dataset.l) setLang(e.target.dataset.l); });

new MutationObserver(ms => {
  for (const m of ms) {
    if (m.type === "characterData") handle(m.target);
    else m.addedNodes.forEach(apply);
  }
}).observe(document.body, { childList: true, subtree: true, characterData: true });

setLang(lang);