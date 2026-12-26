/* Mesin tampilan website. Teks diambil dari content.js, content-en.js, dan bahasa.js, jadi biasanya file ini tidak perlu diedit. */
(() => {
  const ISI = { id: CONTENT, en: CONTENT_EN };
  let lang = "id", C = ISI.id;
  const T = k => TEKS[lang][k];
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const isPh = s => /^\s*\[/.test(String(s ?? ""));
  // Teks yang masih berupa instruksi [ ... ] ditandai sebagai placeholder
  const t = s => (isPh(s) ? `<span class="is-ph">${esc(s)}</span>` : esc(s));
  const plain = s => String(s ?? "").replace(/[\[\]]/g, "");
  const icon = (name, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${esc(name)}"/></svg>`;
  const get = path => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  // Bahasa: tautan ?lang=en didahulukan, lalu pilihan terakhir pengunjung, lalu Indonesia
  const asked = new URLSearchParams(location.search).get("lang") || store.get("bahasa");
  if (ISI[asked]) { lang = asked; C = ISI[lang]; }
  const lv = n => Math.max(1, Math.min(5, Math.round(+n || 1)));
  const meter = (n, cls = "") => `<span class="meter ${cls}" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= lv(n) ? "f" : ""}"></i>`).join("")}</span>`;

  const toastEl = $("#toast");
  let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2200); };

  /* ---------- TEMA ---------- */
  const root = document.documentElement;
  const themeBtn = $("#themeBtn");
  const paintTheme = () => {
    const dark = root.dataset.tema === "gelap";
    themeBtn.innerHTML = icon(dark ? "matahari" : "bulan");
    themeBtn.setAttribute("aria-label", T(dark ? "temaTerang" : "temaGelap"));
    $('meta[name="theme-color"]').setAttribute("content", dark ? "#0f1318" : "#f6f3ec");
  };
  if (!root.dataset.tema) root.dataset.tema = "terang";
  themeBtn.addEventListener("click", () => {
    root.dataset.tema = root.dataset.tema === "gelap" ? "terang" : "gelap";
    store.set("tema", root.dataset.tema);
    paintTheme();
  });

  /* ---------- TEKS, FOTO, DAN KONTAK ---------- */
  const ext = u => (u.startsWith("http") ? 'target="_blank" rel="noopener"' : "");
  const photoPh = () => `<div class="photo-ph">${icon("foto")}</div>`;
  const renderText = () => {
    root.lang = lang;
    $$("[data-t]").forEach(el => { el.textContent = T(el.dataset.t); });
    $$("[data-ta]").forEach(el => { el.setAttribute("aria-label", T(el.dataset.ta)); });
    $$("[data-c]").forEach(el => { el.innerHTML = t(get(el.dataset.c)); });
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const P = C.profil, K = C.kontak;
    document.title = P.nama + " | " + T("judul");
    $('meta[name="description"]').setAttribute("content", T("deskripsi"));
    $("#brandName").textContent = P.nama;
    $("#year").textContent = new Date().getFullYear();
    $("#updated").textContent = P.diperbarui || "";
    $("#statusText").innerHTML = t(P.status); $("#status").hidden = !P.status;
    $("#indikator").innerHTML = (P.indikator || []).map(s => `<div><dt>${t(s.label)}</dt><dd>${t(s.nilai)}</dd></div>`).join("");

    const photo = $("#photo");
    if (!photo.firstChild) {
      if (P.foto) {
        const img = new Image();
        img.onerror = () => { photo.innerHTML = photoPh(); };
        img.src = P.foto;
        photo.appendChild(img);
      } else photo.innerHTML = photoPh();
    }
    if ($("img", photo)) $("img", photo).alt = T("foto") + " " + plain(P.nama);

    // Pilihan unduh CV: menu pada tombol, dan tombol langsung di bagian Kontak
    const cv = P.cv || [];
    $$("[data-cv-list]").forEach(ul => { ul.innerHTML = cv.map(f => `<li><a href="${esc(encodeURI(f.file))}" download="${esc(f.file)}">${esc(f.nama)}<small>PDF</small></a></li>`).join(""); });
    $("#cvDirect").innerHTML = cv.map(f => `<a class="btn btn-quiet" href="${esc(encodeURI(f.file))}" download="${esc(f.file)}">${icon("unduh")}<span>${esc(f.nama)}</span></a>`).join("");

    const links = [{ nama: "Email", handle: K.email, url: "mailto:" + K.email, ikon: "surat" }, ...(K.tautan || [])];
    $("#heroSocials").innerHTML = links.map(l => `<li><a href="${esc(l.url)}" ${ext(l.url)} aria-label="${esc(l.nama)}" title="${esc(l.nama)}">${icon(l.ikon)}</a></li>`).join("");
    const mail = $("#mailLink");
    mail.textContent = K.email || ""; mail.href = "mailto:" + (K.email || "");
    $("#contactLinks").innerHTML = (K.tautan || []).map(l =>
      `<li><a href="${esc(l.url)}" ${ext(l.url)}>${icon(l.ikon)}<span>${esc(l.nama)}</span><span class="h">${esc(l.handle)}</span>${icon("panah", "ic go")}</a></li>`).join("");
  };
  $("#copyMail").addEventListener("click", async () => {
    const mail = C.kontak.email;
    try { await navigator.clipboard.writeText(mail); }
    catch { const ta = document.createElement("textarea"); ta.value = mail; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    toast(T("emailDisalin"));
  });

  /* ---------- MENU UNDUH CV ---------- */
  const closeCv = except => $$("[data-cv-btn]").forEach(b => { if (b !== except) { b.setAttribute("aria-expanded", "false"); b.nextElementSibling.hidden = true; } });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-cv-btn]");
    closeCv(b);
    if (b) { const open = b.nextElementSibling.hidden; b.nextElementSibling.hidden = !open; b.setAttribute("aria-expanded", open); }
  });
  document.addEventListener("keydown", e => {
    const b = $('[data-cv-btn][aria-expanded="true"]');
    if (e.key === "Escape" && b) { closeCv(); b.focus(); }
  });

  /* ---------- KOMPETENSI ---------- */
  const komp = tab => C.kompetensi[tab] || [];
  const allKomp = () => [...komp("hard"), ...komp("soft")];
  const kompById = id => allKomp().find(k => k.id === id);

  // Kumpulkan bukti: item yang mencantumkan id kompetensi
  const sources = () => [
    { key: "pengalaman", label: T("pengalaman"), title: x => x.posisi, list: C.pengalaman || [] },
    { key: "portofolio", label: T("proyek"), title: x => x.judul, list: C.portofolio || [] },
    { key: "organisasi", label: T("organisasi"), title: x => x.posisi, list: C.organisasi || [] },
  ];
  const evidenceFor = id => sources().flatMap(s => s.list.map((x, i) => ({ s, x, i })).filter(({ x }) => (x.kompetensi || []).includes(id)));

  // Kompetensi teratas di lembar profil
  // Level yang sama diurutkan dari bukti terbanyak. Posisi yang belum dimulai (punya label) tidak dihitung
  const proven = id => evidenceFor(id).filter(({ x }) => !x.label).length;
  const renderTop = () => { $("#topKomp").innerHTML = allKomp().sort((a, b) => lv(b.level) - lv(a.level) || proven(b.id) - proven(a.id)).slice(0, 3).map(k =>
    `<li><span>${t(k.nama)}</span>${meter(k.level, "lead")}<span class="lv">${lv(k.level)}/5</span></li>`).join(""); };

  let kTab = "hard", kSel = null;
  const renderKompList = () => {
    const list = komp(kTab);
    if (!list.some(k => k.id === kSel)) kSel = list[0] && list[0].id;
    $("#kompList").innerHTML = list.map(k =>
      `<li><button class="komp-row ${k.id === kSel ? "on" : ""}" role="option" aria-selected="${k.id === kSel}" data-id="${esc(k.id)}">
        <span>${t(k.nama)}</span>${meter(k.level)}<span class="lvl">${lv(k.level)} ${T("level")[lv(k.level)]}</span></button></li>`).join("");
    $$(".komp-row").forEach(b => b.addEventListener("click", () => { kSel = b.dataset.id; renderKompList(); }));
    renderKompDetail();
    renderMatrix();
  };
  // Matriks kompetensi × sumber bukti (gaya assessment center)
  const renderMatrix = () => {
    const list = komp(kTab);
    const SOURCES = sources();
    const cell = n => n
      ? `<span class="mx-dots" aria-hidden="true">${"<i></i>".repeat(Math.min(n, 4))}</span><span class="mx-n">${n}</span>`
      : `<span class="mx-none" aria-label="${T("belumAda")}">–</span>`;
    const head = `<thead><tr><th scope="col">${T("kompetensi")}</th>${SOURCES.map(s => `<th scope="col">${s.label}</th>`).join("")}</tr></thead>`;
    const body = list.map(k => {
      const counts = SOURCES.map(s => s.list.filter(x => (x.kompetensi || []).includes(k.id)).length);
      return `<tr class="${k.id === kSel ? "on" : ""}" data-id="${esc(k.id)}" tabindex="0"><th scope="row">${t(k.nama)}</th>${counts.map(n => `<td>${cell(n)}</td>`).join("")}</tr>`;
    }).join("");
    $("#matrix").innerHTML = head + `<tbody>${body}</tbody>`;
    $$("#matrix tbody tr").forEach(r => {
      const pick = () => { kSel = r.dataset.id; renderKompList(); };
      r.addEventListener("click", pick);
      r.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
  };
  const renderKompDetail = () => {
    const k = kompById(kSel);
    if (!k) { $("#kompDetail").innerHTML = `<p class="empty">${T("belumAda")}</p>`; return; }
    const ev = evidenceFor(k.id);
    $("#kompDetail").innerHTML = `
      <div class="kd-top"><h3>${t(k.nama)}</h3><span class="kd-lv">Level ${lv(k.level)} · ${T("level")[lv(k.level)]}</span></div>
      <div class="anchors" role="img" aria-label="${T("levelDari")(lv(k.level))}">${[1, 2, 3, 4, 5].map(i =>
        `<div class="anc ${i === lv(k.level) ? "on" : ""} ${i <= lv(k.level) ? "f" : ""}"><span class="anc-n">${i}</span><span class="anc-l">${T("level")[i]}</span></div>`).join("")}</div>
      <p class="kd-desc">${t(k.deskripsi)}</p>
      ${(k.alat || []).length ? `<p class="kd-h">${T(kTab === "soft" ? "cakupan" : "alat")}</p><div class="tags">${k.alat.map(a => `<span class="tag">${t(a)}</span>`).join("")}</div>` : ""}
      ${ev.length ? `<p class="kd-h">${T("terkait")}</p>
      <div class="evidence">${ev.map(({ s, x, i }) => `<a href="#${s.key}-${i}" data-jump="${s.key}-${i}"><span>${t(s.title(x))}</span><small>${s.label}</small></a>`).join("")}</div>` : ""}
      ${ev.length ? `<div class="kd-act"><button class="btn btn-quiet btn-sm" id="focusBtn">${T("tampilkan")}</button></div>` : ""}`;
    $$("[data-jump]", $("#kompDetail")).forEach(a => a.addEventListener("click", e => { e.preventDefault(); jump(a.dataset.jump); }));
    const fb = $("#focusBtn");
    if (fb) fb.addEventListener("click", () => setFocus(k.id, true));
  };
  $$("#kompTabs button").forEach(b => b.addEventListener("click", () => {
    kTab = b.dataset.k;
    $$("#kompTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    renderKompList();
  }));

  const jump = id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  };

  /* ---------- SOROTAN KOMPETENSI ---------- */
  let focusId = null;
  const kTags = ids => (ids || []).length ? `<div class="tags">${ids.map(id => {
    const k = kompById(id);
    return `<button class="tag ktag" data-k="${esc(id)}" title="${T("tampilkanTerkait")}">${k ? esc(plain(k.nama)) : esc(id)}</button>`;
  }).join("")}</div>` : "";
  const paintFocus = () => {
    document.body.classList.toggle("focusing", !!focusId);
    let n = 0;
    $$("[data-komp]").forEach(el => {
      const hit = !!focusId && el.dataset.komp.split(" ").includes(focusId);
      el.classList.toggle("hit", hit); if (hit) n++;
      $$(".ktag", el).forEach(tg => tg.classList.toggle("match", tg.dataset.k === focusId));
    });
    $("#focusBar").hidden = !focusId;
    if (focusId) {
      $("#focusName").textContent = plain(kompById(focusId)?.nama || focusId);
      $("#focusCount").textContent = T("item")(n);
    }
  };
  const setFocus = (id, scroll) => {
    focusId = focusId === id && !scroll ? null : id;
    paintFocus();
    if (focusId && scroll) { const first = $(".hit"); if (first) jump(first.id); }
  };
  $("#focusClear").addEventListener("click", () => setFocus(null));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && focusId) setFocus(null); });
  document.addEventListener("click", e => { const tg = e.target.closest(".ktag"); if (tg) setFocus(tg.dataset.k); });

  /* ---------- PENDIDIKAN ---------- */
  const renderEdu = () => { $("#eduList").innerHTML = (C.pendidikan || []).map(e => `
    <article class="card edu">
      <div class="edu-top"><h3>${t(e.institusi)}</h3><span class="mono muted">${t(e.waktu)}</span></div>
      <p class="prog">${t(e.program)}</p>
      ${e.ipk || (e.mataKuliah || []).length ? `<dl class="edu-figs">
        ${e.ipk ? `<div class="fig"><dt>${T("ipk")}</dt><dd>${t(e.ipk)}</dd></div>` : ""}
        ${(e.mataKuliah || []).length ? `<div class="fig"><dt>${T("mataKuliah")}</dt><dd class="tags mk">${e.mataKuliah.map(m => `<span class="tag">${t(m)}</span>`).join("")}</dd></div>` : ""}
      </dl>` : ""}
      ${e.catatan ? `<p class="note">${t(e.catatan)}</p>` : ""}
    </article>`).join(""); };

  /* ---------- PENGALAMAN & ORGANISASI ---------- */
  const entries = (list, key) => list.map((x, i) => `
    <li class="entry" id="${key}-${i}" data-komp="${esc((x.kompetensi || []).join(" "))}">
      <div class="entry-time">${t(x.waktu)}<span class="st ${x.selesai ? "done" : ""}"><i></i>${x.label ? esc(x.label) : T(x.selesai ? "selesai" : "berjalan")}</span></div>
      <div>
        <h3>${t(x.posisi)}</h3>
        <p class="where">${t(x.tempat)}${x.kota ? " · " + t(x.kota) : ""}</p>
        ${x.pengantar ? `<p class="lead-in">${t(x.pengantar)}</p>` : ""}
        ${(x.poin || []).length ? `<ul>${x.poin.map(p => `<li>${t(p)}</li>`).join("")}</ul>` : ""}
        ${kTags(x.kompetensi)}
      </div>
    </li>`).join("");
  const renderEntries = () => {
    $("#workList").innerHTML = entries(C.pengalaman || [], "pengalaman");
    $("#orgList").innerHTML = entries(C.organisasi || [], "organisasi");
  };

  /* ---------- PORTOFOLIO ---------- */
  // Filter disimpan sebagai nomor urut (0 = semua), supaya tetap sama saat bahasa berganti
  const uniq = (list, key) => [...new Set(list.map(x => x[key]))];
  const tabs = (el, list, key, current, onPick) => {
    const items = [[T("semua"), list.length], ...uniq(list, key).map(c => [c, list.filter(x => x[key] === c).length])];
    el.innerHTML = items.map(([v, n], i) => `<button role="tab" aria-selected="${i === current}" data-i="${i}">${esc(plain(v))}<span class="n">${n}</span></button>`).join("");
    $$("button", el).forEach(b => b.addEventListener("click", () => onPick(+b.dataset.i)));
  };
  let pCat = 0;
  const renderProj = () => {
    const PROJ = C.portofolio || [], cat = uniq(PROJ, "kategori")[pCat - 1];
    tabs($("#projTabs"), PROJ, "kategori", pCat, i => { pCat = i; renderProj(); });
    const shown = PROJ.map((p, i) => ({ p, i })).filter(({ p }) => !pCat || p.kategori === cat);
    $("#projList").innerHTML = shown.map(({ p, i }, n) => `
      <article class="card proj ${n === 0 && shown.length % 2 === 1 ? "lead" : ""}" id="portofolio-${i}" data-komp="${esc((p.kompetensi || []).join(" "))}">
        <div class="proj-meta"><span>${t(p.kategori)}</span><span class="mono">${t(p.tahun)}</span></div>
        <h3>${t(p.judul)}</h3>
        <p>${t(p.ringkasan)}</p>
        ${(p.poin || []).length ? `<ul>${p.poin.map(b => `<li>${t(b)}</li>`).join("")}</ul>` : ""}
        ${p.hasil ? `<div class="result"><span>${T("hasil")}</span>${t(p.hasil)}</div>` : ""}
        ${(p.metode || []).length ? `<div class="tags">${p.metode.map(m => `<span class="tag">${t(m)}</span>`).join("")}</div>` : ""}
        <div class="proj-foot">${kTags(p.kompetensi)}${p.link ? `<a class="proj-link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.labelLink || T("lihatKarya"))}${icon("panah")}</a>` : ""}</div>
      </article>`).join("");
    if (focusId) paintFocus();
  };

  /* ---------- PENCAPAIAN ---------- */
  let aKind = 0;
  const renderAch = () => {
    const ACH = C.pencapaian || [], kind = uniq(ACH, "jenis")[aKind - 1];
    tabs($("#achTabs"), ACH, "jenis", aKind, i => { aKind = i; renderAch(); });
    const shown = ACH.filter(a => !aKind || a.jenis === kind);
    $("#achList").innerHTML = shown.length ? shown.map(a => `
      <li><span class="yr">${t(a.tahun)}</span>
        <div><h3>${t(a.judul)}</h3><p>${a.penulis ? t(a.penulis) + " · " : ""}${t(a.penerbit)}</p>${a.keterangan ? `<p>${t(a.keterangan)}</p>` : ""}${(a.poin || []).length ? `<ul>${a.poin.map(p => `<li>${t(p)}</li>`).join("")}</ul>` : ""}</div>
        ${a.link ? `<a class="kind" href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.jenis)}${icon("panah")}</a>` : `<span class="kind">${esc(a.jenis)}</span>`}
      </li>`).join("") : `<li class="empty">${T("belumAda")}</li>`;
  };
  /* ---------- BAHASA ---------- */
  const renderAll = () => { renderText(); paintTheme(); renderTop(); renderEdu(); renderEntries(); renderProj(); renderAch(); renderKompList(); paintFocus(); };
  $$("[data-lang]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; C = ISI[lang];
    store.set("bahasa", lang);
    // Alamat ikut berubah, supaya tautan yang disalin membuka bahasa yang sama
    const u = new URL(location.href);
    u.searchParams.set("lang", lang);
    try { history.replaceState(null, "", u); } catch {}
    renderAll();
    paintMenu();
  }));

  /* ---------- GRAFIK LILIN (latar, tetap di layar) ---------- */
  // Hiasan statis. Pergerakan dibuat realistis: return acak berdistribusi normal,
  // volatilitas yang bergerombol, celah pembukaan kecil, dan sumbu atas-bawah.
  // Bukan data saham sungguhan.
  (() => {
    const svg = $("#bgChart");
    if (!svg) return;
    let seed = 20261213;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const norm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    const N = 96, W = 1920, H = 600, VH = 0;
    const data = [];
    let c = 1000, sig = 0.012;
    for (let i = 0; i < N; i++) {
      const o = c * (1 + norm() * sig * 0.25);
      const r = 0.0012 + norm() * sig;
      const cl = o * Math.exp(r);
      const hi = Math.max(o, cl) * (1 + Math.abs(norm()) * sig * 0.55);
      const lo = Math.min(o, cl) * (1 - Math.abs(norm()) * sig * 0.55);
      const vol = (0.6 + Math.abs(r) / sig) * Math.exp(norm() * 0.35);
      data.push({ o, c: cl, h: hi, l: lo, v: vol });
      sig = 0.7 * sig + 0.3 * 0.012 + 0.25 * Math.abs(r);
      c = cl;
    }
    const maxP = Math.max(...data.map(d => d.h)), minP = Math.min(...data.map(d => d.l));
    const maxV = Math.max(...data.map(d => d.v));
    const top = 24, bot = H - VH - 16;
    const y = p => top + (maxP - p) / (maxP - minP) * (bot - top);
    const step = W / N, bw = step * 0.6, f = n => n.toFixed(1);
    let out = "";
    data.forEach((d, i) => {
      const x = i * step + step / 2, cls = d.c >= d.o ? "up" : "down";
      const yt = y(Math.max(d.o, d.c)), hgt = Math.max(1.5, Math.abs(y(d.o) - y(d.c)));
      out += `<line class="wick ${cls}" x1="${f(x)}" x2="${f(x)}" y1="${f(y(d.h))}" y2="${f(y(d.l))}"/>`;
      out += `<rect class="${cls}" x="${f(x - bw / 2)}" y="${f(yt)}" width="${f(bw)}" height="${f(hgt)}"/>`;
    });
    const ma = data.map((d, i) => { const s = data.slice(Math.max(0, i - 19), i + 1); return s.reduce((a, b) => a + b.c, 0) / s.length; });
    out += `<path class="ma" d="${ma.map((v, i) => (i ? "L" : "M") + f(i * step + step / 2) + " " + f(y(v))).join(" ")}"/>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = out;
  })();

  /* ---------- NAVIGASI ---------- */
  const nav = $("#nav"), linksEl = $("#links"), menuBtn = $("#menuBtn");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 8);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const paintMenu = () => {
    const o = linksEl.classList.contains("open");
    menuBtn.setAttribute("aria-expanded", o);
    menuBtn.setAttribute("aria-label", T(o ? "tutupMenu" : "bukaMenu"));
    menuBtn.innerHTML = icon(o ? "x" : "menu");
  };
  menuBtn.addEventListener("click", () => { linksEl.classList.toggle("open"); paintMenu(); });
  $$("a", linksEl).forEach(a => a.addEventListener("click", () => { if (linksEl.classList.contains("open")) menuBtn.click(); }));

  renderAll();
  paintMenu();

  // Tandai bagian yang sedang dibaca
  const navMap = new Map($$("a", linksEl).map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    navMap.forEach(a => a.classList.remove("on"));
    const a = navMap.get(e.target.id); if (a) a.classList.add("on");
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => io.observe(s));
})();
