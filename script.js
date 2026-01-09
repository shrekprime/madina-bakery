console.log("JavaScript подключён!");

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

const items = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  items.forEach((item) => {
    const pos = item.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      item.style.opacity = 1;
      item.style.transform = "translateY(0)";
    }
  });
});
