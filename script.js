const as = document.querySelectorAll("a");
const sections = document.querySelectorAll("section");

as.forEach((a) => {
  a.onclick = () => {
    as.forEach((a) => {
      a.removeAttribute("class");
    });

    a.classList.add("active");
  };
});

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  as.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

const side_bar = document.querySelector(".side-bar");
const nav_bar = document.querySelector(".nav-bar");
const overlay = document.querySelector(".overlay");

side_bar.onclick = (e) => {
  e.stopPropagation();
  const active = nav_bar.classList.toggle("active");
  side_bar.classList.toggle("active");
  overlay.classList.toggle("active");

  document.body.style.overflow = active ? "hidden" : "auto";
};

nav_bar.querySelectorAll("a").forEach((link) => {
  link.onclick = () => close();
  overlay.onclick = () => close();
});

nav_bar.onclick = () => close();


function close() {
  side_bar.classList.remove("active");
  nav_bar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Tüm input ve textarea elemanlarını seç
const inputs = document.querySelectorAll("input, textarea");

inputs.forEach((input) => {
  input.addEventListener("focus", () => {
    // Küçük bir gecikme klavye açılması için zaman tanır
    setTimeout(() => {
      input.scrollIntoView({
        behavior: "smooth",
        block: "center" // "center" veya "start" olarak da deneyebilirsiniz
      });
    }, 300);
  });
});

const searcInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".blog-card");

searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.trim().toLowerCase();
  Array.from(cards).forEach((card) => {
    const h3 = card.querySelector(".blog-content h3").textContent.toLowerCase();
    const p = card.querySelector(".blog-content p").textContent.toLowerCase();

    if(h3.includes(filter) || p.includes(filter)) {
      card.style.display = "block";
    }
    else {
      card.style.display = "none";
    }
  });
});
