const box = document.createElement("div");
box.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(45,20,8,.88);cursor:zoom-out";
const big = document.createElement("img");
big.style.cssText = "height:80vh;max-width:92vw;object-fit:contain;border-radius:24px;border:4px solid #e3b98f";
const cap = document.createElement("p");
cap.style.cssText = "color:#fdebd2;font:700 1.6rem Lora,Georgia,serif";
box.append(big, cap);
document.body.appendChild(box);

document.addEventListener("click", e => {
  if (e.target.closest(".heart")) return;
  const pic = e.target.closest(".photo")?.querySelector("img") || e.target.closest(".result-img");
  if (!pic) return;
  big.src = pic.src;
  cap.textContent = pic.alt || "";
  box.style.display = "flex";
});
box.addEventListener("click", () => box.style.display = "none");
document.addEventListener("keydown", e => { if (e.key === "Escape") box.style.display = "none"; });
