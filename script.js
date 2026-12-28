/* 1. HIỆU ỨNG RIPPLE */
document.querySelectorAll(".ios-btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height) * 2;

    ripple.className = "ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = e.clientX - rect.left - size / 2 + "px";
    ripple.style.top = e.clientY - rect.top - size / 2 + "px";

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 700);
  });
});

/* 2. CHẾ ĐỘ SÁNG TỐI */
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark", isDark);

  themeBtn.textContent = isDark ? "☀️" : "🌙";

  themeBtn.title = isDark
    ? "Chuyển sang chế độ sáng"
    : "Chuyển sang chế độ tối";

  localStorage.setItem("career-theme", theme);
}

const savedTheme = localStorage.getItem("career-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  setTheme(savedTheme);
} else {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(systemDark ? "dark" : "light");
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");

  setTheme(isDark ? "light" : "dark");
});

/* 3. HEADER KHI CUỘN */
window.addEventListener("scroll", () => {
  document
    .getElementById("header")
    .classList.toggle("scrolled", window.scrollY > 20);
});

/* 4. MENU ACTIVE */
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));

        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`,
        );

        if (activeLink) activeLink.classList.add("active");
      }
    });
  },
  {
    threshold: 0,
    rootMargin: "-30% 0px -60% 0px",
  },
);

sections.forEach((section) => observer.observe(section));

/* 5. LỌC NGÀNH NGHỀ */
const filterButtons = document.querySelectorAll(".filter-btn");
const careerCards = document.querySelectorAll(".career-card");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

let currentFilter = "all";

function filterCareers() {
  const keyword = searchInput.value.toLowerCase().trim();

  let count = 0;

  careerCards.forEach((card) => {
    const category = card.dataset.category;
    const name = card.dataset.name;

    const matchCategory = currentFilter === "all" || category === currentFilter;

    const matchSearch = name.includes(keyword);

    const show = matchCategory && matchSearch;

    card.style.display = show ? "flex" : "none";

    if (show) count++;
  });

  noResult.style.display = count === 0 ? "block" : "none";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    filterCareers();
  });
});

searchInput.addEventListener("input", filterCareers);

/* 6. MODAL NGÀNH NGHỀ */
const modal = document.getElementById("careerModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".detail-btn").forEach((button) => {
  button.addEventListener("click", () => {
    modalIcon.textContent = button.dataset.icon;
    modalTitle.textContent = button.dataset.title;
    modalDescription.textContent = button.dataset.description;

    modal.classList.add("show");
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") modal.classList.remove("show");
});

/* 7. HIỆU ỨNG SCROLL REVEAL */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

/* 8. FORM CHIA SẺ */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  alert(
    "Cảm ơn " + name + "! Chia sẻ của bạn đã được ghi nhận trên giao diện.",
  );

  e.target.reset();
});
