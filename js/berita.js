// Render berita dari window.BERITA (data/berita.js)
(function () {
  if (!window.BERITA) return;

  var BULAN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

  function fmt(tgl) {
    var d = new Date(tgl + "T00:00:00");
    return d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear();
  }

  var terurut = window.BERITA.slice().sort(function (a, b) {
    return b.tanggal.localeCompare(a.tanggal);
  });

  function kartu(b) {
    return '<a class="news-card reveal" href="berita-detail.html?id=' + encodeURIComponent(b.id) + '">' +
      '<div class="thumb"><img src="' + b.gambar + '" alt="" loading="lazy" onerror="imgFallback(this)"></div>' +
      '<div class="news-body">' +
        '<div class="news-meta"><span class="badge">' + b.kategori + '</span><span>' + fmt(b.tanggal) + '</span></div>' +
        '<h3>' + b.judul + '</h3>' +
        '<p>' + b.ringkas + '</p>' +
      '</div></a>';
  }

  // Beranda: 3 berita terbaru
  var latest = document.getElementById("news-latest");
  if (latest) latest.innerHTML = terurut.slice(0, 3).map(kartu).join("");

  // Listing + filter kategori + pagination
  var list = document.getElementById("news-list");
  var chips = document.getElementById("news-chips");
  var pagination = document.getElementById("news-pagination");
  if (list && chips) {
    var PAGE_SIZE = 6;
    var activeCategory = "Semua";
    var page = 1;

    var kategori = ["Semua"];
    terurut.forEach(function (b) {
      if (kategori.indexOf(b.kategori) === -1) kategori.push(b.kategori);
    });
    chips.innerHTML = kategori.map(function (k, i) {
      return '<button type="button" class="chip' + (i === 0 ? " active" : "") + '" data-k="' + k + '">' + k + "</button>";
    }).join("");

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
      var data = activeCategory === "Semua" ? terurut : terurut.filter(function (b) { return b.kategori === activeCategory; });
      var totalPages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
      if (page > totalPages) page = totalPages;
      var start = (page - 1) * PAGE_SIZE;
      list.innerHTML = data.slice(start, start + PAGE_SIZE).map(kartu).join("");
      list.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
      renderPagination(totalPages);
    }
    chips.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      chips.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      btn.classList.add("active");
      activeCategory = btn.dataset.k;
      page = 1;
      render();
    });
    if (pagination) {
      pagination.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-p]");
        if (!btn || btn.disabled) return;
        page = Number(btn.dataset.p);
        render();
        list.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    render();
  }

  // Halaman detail
  var artikel = document.getElementById("article");
  if (artikel) {
    var id = new URLSearchParams(location.search).get("id");
    var b = terurut.find(function (x) { return x.id === id; }) || terurut[0];
    document.title = b.judul + " — SMAN 2 Sumenep";
    artikel.innerHTML =
      '<div class="news-meta"><span class="badge">' + b.kategori + '</span><span>' + fmt(b.tanggal) + "</span></div>" +
      "<h1>" + b.judul + "</h1>" +
      '<div class="cover thumb"><img src="' + b.gambar + '" alt="" onerror="imgFallback(this)"></div>' +
      '<div class="content">' + b.isi.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>";

    var rel = document.getElementById("news-related");
    if (rel) {
      rel.innerHTML = terurut.filter(function (x) { return x.id !== b.id; }).slice(0, 3).map(kartu).join("");
      rel.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    }
  }
})();
