// تغيير لون الروابط عند التمرير (Scroll)
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("text-[#D4AF37]");
        document
          .querySelector("nav a[href*=" + id + "]")
          .classList.add("text-[#D4AF37]");
      });
    }
  });
});
