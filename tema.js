/* Terapkan tema sebelum halaman tampil, supaya tidak berkedip */
(function () { try { var t = localStorage.getItem("tema"); if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "gelap" : "terang"; document.documentElement.dataset.tema = t; } catch (e) {} })();
