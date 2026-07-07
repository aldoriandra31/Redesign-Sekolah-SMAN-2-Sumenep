// Interaksi umum semua halaman
(function () {
  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Tandai menu aktif berdasarkan nama file
  var current = location.pathname.split("/").pop() || "index.html";
  if (current === "berita-detail.html") current = "berita.html";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });

  // Reveal on scroll (hormati prefers-reduced-motion)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Tahun footer otomatis
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// Fallback bila foto belum tersedia: tampilkan placeholder berlogo
function imgFallback(img) {
  var wrap = img.closest(".thumb, .g-item, .photo, .cover");
  if (wrap) wrap.classList.add("ph");
  img.remove();
}
