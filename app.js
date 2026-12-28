document.querySelectorAll(".next").forEach((btn) => {
  const list = document.getElementById(btn.dataset.rail);
  btn.addEventListener("click", () =>
    list.scrollBy({ left: list.clientWidth * 0.8, behavior: "smooth" }),
  );
});
document.querySelectorAll(".prev").forEach((btn) => {
  const list = document.getElementById(btn.dataset.rail);
  btn.addEventListener("click", () =>
    list.scrollBy({ left: -list.clientWidth * 0.8, behavior: "smooth" }),
  );
});
const button = document.querySelectorAll(".faq-b");
button.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-li");
    const ans = item.querySelector(".faq-d");
    const icon = item.querySelector(".faq-bss");

    const isOpen = ans.classList.toggle("open");
    icon.classList.toggle("rotate", isOpen);
    btn.setAttribute("aria-expanded",isOpen);
  });
});
console.log(btn);
