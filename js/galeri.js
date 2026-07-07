// Render galeri dari window.GALERI (data/galeri.js) + lightbox
(function () {
  if (!window.GALERI) return;

  function item(g, i) {
    return '<button type="button" class="g-item reveal" data-i="' + i + '" data-caption="' + g.caption + '" aria-label="Perbesar: ' + g.caption + '">' +
      '<img src="' + g.src + '" alt="' + g.caption + '" loading="lazy" onerror="imgFallback(this)">' +
      "</button>";
  }

  // Strip di beranda (5 pertama)
  var strip = document.getElementById("gallery-strip");
  if (strip) strip.innerHTML = window.GALERI.slice(0, 5).map(item).join("");

  // Grid penuh di halaman galeri + pagination
  var grid = document.getElementById("gallery-grid");
  var pagination = document.getElementById("gallery-pagination");
  if (grid) {
    var PAGE_SIZE = 8;
    var page = 1;

    function renderPagination(totalPages) {
      if (!pagination) return;
      if (totalPages <= 1) { pagination.innerHTML = ""; return; }
      var html = '<button type="button" data-p="' + (page - 1) + '"' + (page === 1 ? " disabled" : "") + '>‹</button>';
      for (var i = 1; i <= totalPages; i++) {
        html += '<button type="button" class="' + (i === page ? "active" : "") + '" data-p="' + i + '">' + i + "</button>";
      }
      html += '<button type="button" data-p="' + (page + 1) + '"' + (page === totalPages ? " disabled" : "") + '>›</button>';
      pagination.innerHTML = html;
    }

    function render() {
      var totalPages = Math.max(1, Math.ceil(window.GALERI.length / PAGE_SIZE));
      if (page > totalPages) page = totalPages;
      var start = (page - 1) * PAGE_SIZE;
      grid.innerHTML = window.GALERI.slice(start, start + PAGE_SIZE).map(function (g, i) { return item(g, start + i); }).join("");
      renderPagination(totalPages);
    }
    if (pagination) {
      pagination.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-p]");
        if (!btn || btn.disabled) return;
        page = Number(btn.dataset.p);
        render();
        grid.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    render();
  }

  // Lightbox
  var lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("dialog");
    lb.id = "lightbox";
    lb.className = "lightbox";
    lb.innerHTML = '<button class="close" aria-label="Tutup">✕</button>' +
      '<figure>' +
      '  <img src="" alt="">' +
      '  <figcaption></figcaption>' +
      '</figure>';
    document.body.appendChild(lb);
  }
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector("figcaption");

  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".g-item");
    if (!btn || btn.classList.contains("ph")) return;
    var g = window.GALERI[Number(btn.dataset.i)];
    lbImg.src = g.src;
    lbImg.alt = g.caption;
    lbCap.textContent = g.caption;
    lb.showModal();
  });
  lb.querySelector(".close").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
})();
