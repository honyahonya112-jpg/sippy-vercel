const $ = id => document.getElementById(id);
const wheel = $("wheel");
let rotation = 0;
let last = -1;

// logo on all screens
document.querySelectorAll(".brand").forEach(el => {
  el.innerHTML = `
    <h1>SIPPY<svg viewBox="0 0 70 60" fill="none" stroke="#4a2310" stroke-width="3.5" stroke-linecap="round">
      <path d="M22 36C8 27 2 17 8 9c5-6 13-4 15 3 4-8 14-10 17-3 4 9-6 19-18 27z"/>
      <path d="M48 28l12-7M50 39h15M45 48l11 9"/></svg></h1>
    <p>A little drink, a little happiness.</p>
    <div class="divider">✧</div>`;
});

// menu cards and wheel pictures
const favs = JSON.parse(localStorage.getItem("sippyFavs") || "[]");

DRINKS.forEach((d, i) => {
  const liked = favs.includes(d.file);
  $(d.type + "List").insertAdjacentHTML("beforeend", `
    <article class="card" id="${d.file}">
      <div class="photo">
        <img src="${d.img}" alt="${d.name}">
        <button class="heart" data-id="${d.file}" aria-label="Favorite" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button>
      </div>
      <div class="info">
        <h3>${d.name}</h3>
        <div class="tags">${d.taste.map(t => `<span class="${d.color}">${t}</span>`).join("")}</div>
        <p>
          <img src="images/coffee-cup (2).png" class="coffee-icon" alt="">
          ${d.ingredients}
        </p>
        <div class="price">${d.price}</div>
      </div>
    </article>`);

  const angle = i * 30;
  const rad = angle * Math.PI / 180;
  wheel.insertAdjacentHTML("beforeend",
    `<img class="slice" src="${d.img}" alt="" style="left:${50 + 37 * Math.sin(rad)}%;top:${50 - 37 * Math.cos(rad)}%;transform:translate(-50%,-50%) rotate(${angle}deg)">`);
});

// hearts
document.addEventListener("click", e => {
  const btn = e.target.closest(".heart");
  if (!btn) return;
  const id = btn.dataset.id;
  const at = favs.indexOf(id);
  at < 0 ? favs.push(id) : favs.splice(at, 1);
  btn.textContent = at < 0 ? "♥" : "♡";
  btn.setAttribute("aria-pressed", at < 0);
  localStorage.setItem("sippyFavs", JSON.stringify(favs));
});

function show(screen) {
  ["menu", "spin", "result"].forEach(id => $(id).hidden = id !== screen);
  window.scrollTo(0, 0);
}

function spin() {
  let pick;
  do { pick = Math.floor(Math.random() * DRINKS.length); } while (pick === last);
  last = pick;

  const target = (360 - pick * 30) % 360;
  rotation += 1800 + ((target - rotation % 360) + 360) % 360;
  wheel.style.transform = `rotate(${rotation}deg)`;

  $("spinBtn").disabled = $("backBtn").disabled = true;
  setTimeout(() => {
    $("spinBtn").disabled = $("backBtn").disabled = false;
    showResult(DRINKS[pick]);
  }, 4800);
}

function showResult(d) {
  $("rImg").src = d.img;
  $("rImg").alt = d.name;
  $("rName").textContent = d.name;
  $("rLine").textContent = d.line;
  $("rIng").textContent = d.ingredients;
  $("rTaste").textContent = d.taste.join("  •  ");
  $("rPrice").textContent = d.price;

  const colors = ["#c98a3d", "#d9816b", "#8d8a4a", "#8a552f"];
  $("confetti").innerHTML = Array.from({ length: 22 }, (_, i) =>
    `<i style="left:${i % 2 ? 3 + Math.random() * 7 : 90 + Math.random() * 6}%;top:${150 + Math.random() * 350}px;background:${colors[i % 4]};rotate:${Math.random() * 180}deg"></i>`
  ).join("");
  show("result");
}

$("surpriseBtn").onclick = () => show("spin");
$("backBtn").onclick = () => show("menu");
$("spinBtn").onclick = spin;
$("tryBtn").onclick = () => show("spin");

$("findBtn").onclick = () => {
  show("menu");
  const card = $(DRINKS[last].file);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("found");
  setTimeout(() => card.classList.remove("found"), 2500);
};



