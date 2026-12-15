document.documentElement.classList.add("enhanced");

const indexLinks = document.querySelectorAll(".v a");
if (indexLinks.length) {
  const header = document.querySelector("h2");
  if (header) {
    const section = document.createElement("header");
    section.className = "index-header";
    header.before(section);
    section.append(header);
    const teacher = header.nextElementSibling;
    if (teacher) section.append(teacher);

    const search = document.createElement("input");
    search.className = "volume-search";
    search.type = "search";
    search.placeholder = "搜尋卷次（例如 1、25、100）";
    search.setAttribute("aria-label", "搜尋卷次");

    const status = document.createElement("p");
    status.className = "search-status";
    status.setAttribute("aria-live", "polite");

    section.append(search, status);
  }

  const grid = document.querySelector(".v");
  if (grid) grid.className = "volume-grid";

  const search = document.querySelector(".volume-search");
  const status = document.querySelector(".search-status");
  if (search) {
    search.addEventListener("input", () => {
      const term = search.value.trim();
      let count = 0;
      indexLinks.forEach((link) => {
        const match = !term || link.textContent.trim().includes(term);
        link.hidden = !match;
        if (match) count++;
      });
      if (status) status.textContent = term ? `找到 ${count} 卷` : "全部 100 卷";
    });
  }
  if (status) status.textContent = "全部 100 卷";
}

const chapterTitle = document.querySelector("h2");
const chapterSearch = document.querySelector("#q");
if (chapterTitle && chapterSearch) {
  const back = document.querySelector('a[href="index.html"]');
  const header = document.createElement("header");
  header.className = "chapter-header";

  if (back) header.append(back);
  const meta = document.createElement("div");
  meta.className = "chapter-meta";
  meta.append(chapterTitle);
  header.append(meta);

  back?.replaceWith(header.querySelector("a"));
  if (back) back.classList.add("back-link");
  chapterSearch.before(header);
  header.append(chapterSearch);

  const match = location.pathname.match(/(\d{3})\.html$/);
  if (match) {
    const current = Number(match[1]);
    const nav = document.createElement("nav");
    nav.className = "chapter-nav";
    nav.setAttribute("aria-label", "卷次導覽");

    const previous = document.createElement("a");
    if (current > 1) {
      previous.href = `${String(current - 1).padStart(3, "0")}.html`;
      previous.textContent = `← 上一卷　第 ${current - 1} 卷`;
    } else {
      previous.href = "index.html";
      previous.textContent = "← 總目錄";
    }

    const next = document.createElement("a");
    if (current < 100) {
      next.href = `${String(current + 1).padStart(3, "0")}.html`;
      next.textContent = `下一卷　第 ${current + 1} 卷　→`;
    } else {
      next.href = "index.html";
      next.textContent = "回到總目錄　→";
    }

    nav.append(previous, next);
    document.body.append(nav);
  }

  chapterSearch.setAttribute("aria-label", "搜尋本卷科判");
}
