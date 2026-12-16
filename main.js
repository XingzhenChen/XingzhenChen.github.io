"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const link = (url, text, attributes = "") => {
  if (!url || /^(?!https?:|mailto:)[a-z]+:/i.test(url.trim())) return text;
  return `<a href="${esc(url)}" ${attributes}>${text}</a>`;
};
const p = profile;
const fields = {name: p.name, role: p.role, department: p.department, university: p.university, email: p.email};
const expand = text => text.replace(/{(\w+)}/g, (token, key) => Object.hasOwn(fields, key) ? fields[key] : token);
function rich(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => link(url.replaceAll("&amp;", "&"), label))
    .replace(/{(\w+)}/g, (token, key) => {
      if (key === "university") return link(p.universityUrl, esc(p.university));
      if (key === "email") return link("mailto:" + p.email, esc(p.email));
      return esc(expand(token));
    });
}
const paragraphs = items => items.map(s => `<p>${rich(s)}</p>`).join("");
const actions = items => Object.entries(items).filter(([, url]) => url)
  .map(([label, url]) => link(url, esc(label), 'class="action"')).join("");

document.title = p.name + "’s Homepage";
$("#brand").textContent = document.title;
$("footer").textContent = "© " + new Date().getFullYear() + " " + p.name;
all("[data-icon]").forEach(el => el.innerHTML = icons[el.dataset.icon]);

const social = [
  ["Email", "envelope", p.email && "mailto:" + p.email],
  ["Google Scholar", "google-scholar", p.scholar],
  ["GitHub", "github", p.github],
  ["LinkedIn", "linkedin", p.linkedin],
  ["Curriculum vitae", "file-lines", p.cv]
];
$("#profile").innerHTML = `
  <img class="avatar" src="${esc(p.avatar)}" alt="${esc(p.name)}" width="270" height="270">
  <h2>${esc(p.name)}</h2>
  ${[p.role, p.department].filter(Boolean).map(t => `<div>${esc(t)}</div>`).join("")}
  <div class="institution">${rich("{university}")}</div>
  <div class="email">${rich("{email}")}</div>
  <div class="social">${social.filter(([, , url]) => url).map(([name, icon, url]) =>
    link(url, icons[icon], `aria-label="${name}" title="${name}"`)).join("")}</div>`;
$("#biography").innerHTML = paragraphs(p.biography);
if (p.interests.length) {
  $(".details").innerHTML = `<div><h3>Interests</h3><ul>${p.interests.map(item => `<li>${rich(item)}</li>`).join("")}</ul></div>`;
}
if (p.education.length) {
  $(".details").insertAdjacentHTML("beforeend", `<div><h3>Education</h3>
    <ul class="degrees">${p.education.map(e => `<li>${icons["graduation-cap"]}<div>${esc(e.degree)}
      <span>${rich(e.school)}</span></div></li>`).join("")}</ul></div>`);
}

function section(id, title, items, render, extra = "") {
  const el = $("#" + id);
  if (!items.length) {
    el.hidden = true;
    return;
  }
  el.innerHTML = `<div class="wrap columns"><div><h2>${title}</h2>${extra}</div>
    <div class="entries">${items.map(render).join("")}</div></div>`;
}
const byYear = new Map();
for (const paper of p.publications) {
  if (!byYear.has(paper.year)) byYear.set(paper.year, paper.id);
}
section("publications", "Publications", p.publications, (paper, i) => {
  const authors = paper.authors.map((name, n) => {
    const author = name === p.name ? `<strong>${esc(name)}</strong>` : esc(name);
    return n < paper.equalContribution ? author + '<sup title="Equal contribution">†</sup>' : author;
  }).join(", ");
  const title = link("https://doi.org/" + paper.doi, esc(paper.title));
  const award = paper.award ? link(paper.award, "Best Paper Award", 'class="award"') : "";
  const resources = { PDF: paper.pdf, arXiv: paper.arxiv, Slides: paper.slides,
    Repository: paper.repository, Project: paper.project };
  return `<article id="${esc(paper.id)}">
    <div class="venue">${esc(paper.conference)} ${paper.year} ${award}</div>
    <h3>${title}</h3>
    <div class="authors">${authors}</div>
    <div class="actions"><button class="action" data-cite="${i}">Cite</button>
    ${actions(resources)}</div></article>`;
}, `<div class="years">${[...byYear].map(([year, id]) => link("#" + id, year)).join("")}</div>
    <div class="meta">† Equal contribution</div>`);
section("projects", "Projects", p.projects, project =>
  `<article id="${esc(project.id)}"><div><h3>${esc(project.name)}</h3>
    <div class="meta">${esc(project.period)}</div>
    <p>${rich(project.summary)}</p><div class="actions">${actions(project.links || {})}</div></div>
    ${project.image ? `<img loading="lazy" src="${esc(project.image)}" width="162" height="100" alt="">` : ""}</article>`,
    p.skills.length ? `<div id="skills"><h3>Tools and languages</h3>
      <ul>${p.skills.map(skill => `<li>${esc(skill)}</li>`).join("")}</ul></div>` : "");
section("experience", "Teaching", p.experience, (job, i) =>
  `<article id="job-${i+1}">${icons["building-columns"]}
    <div><h3>${esc(expand(job.title))}</h3>${esc(expand(job.organization))}
    <div class="meta">${[job.period, job.location].filter(Boolean).map(esc).join(" · ")}</div>
    ${job.description ? `<p>${rich(job.description)}</p>` : ""}</div></article>`);
section("service", "Service", p.service, (item, i) =>
  `<article id="service-${i+1}"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></article>`,
  '<div class="meta">2023–present</div>');

const sections = all("main section:not([hidden])");
$("#nav").innerHTML = sections.map(el => link("#" + el.id, ({
  about: "Home", experience: "Teaching"
})[el.id] || el.getAttribute("aria-label"))).join("");
const navLinks = all("#nav a");
function markSection() {
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const current = atEnd && scrollY > 0 ? sections.at(-1) :
    sections.filter(el => el.getBoundingClientRect().top <= innerHeight * .32).at(-1) || sections[0];
  navLinks.forEach(a => {
    if (a.hash === "#" + current.id) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markSection, {passive: true});
window.addEventListener("resize", markSection);
function revealHash() {
  const el = document.getElementById(location.hash.slice(1));
  if (!el) return;
  el.scrollIntoView();
}
window.addEventListener("load", () => { revealHash(); markSection(); });
window.addEventListener("hashchange", revealHash);
markSection();

const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let theme = "light";
try { theme = localStorage.getItem("theme") || "light"; } catch {}
function applyTheme() {
  const dark = theme === "dark" || theme === "auto" && systemTheme.matches;
  document.documentElement.classList.toggle("dark", dark);
  $("#display").innerHTML = icons[dark ? "sun" : "moon"];
  all("[data-theme]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.theme === theme)));
}
systemTheme.addEventListener("change", applyTheme);
applyTheme();
function menus(active) {
  for (const button of [$("#display"), $("#menu")]) {
    const open = active === button && button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
  }
  $("#themes").hidden = $("#display").getAttribute("aria-expanded") !== "true";
  $("#menu").innerHTML = icons[$("#menu").getAttribute("aria-expanded") === "true" ? "xmark" : "bars"];
}

const dialog = $("#popup");
function popup(title, html) {
  $("#dialog-title").textContent = title;
  $("#content").innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
function citation(index) {
  const paper = p.publications[index];
  const id = paper.authors[0].split(" ").at(-1).toLowerCase() + paper.year + paper.id;
  const bib = paper.bibtex || `@inproceedings{${id},
  title = {{${paper.title.replace("μ", "{$\\mu$}")}}},
  author = {${paper.authors.map(expand).join(" and ")}},
  booktitle = {${paper.venue}},
  year = {${paper.year}},
  pages = {${paper.pages.replace("-", "--")}},
  doi = {${paper.doi}}
}`;
  popup("Cite", `<pre>${esc(bib)}</pre><div class="actions"><button id="copy" class="action">Copy</button>
    <a class="action" href="data:text/plain;charset=utf-8,${encodeURIComponent(bib)}" download="${esc(id)}.bib">Download</a></div>`);
  $("#copy").onclick = async e => {
    const button = e.currentTarget;
    try {
      await navigator.clipboard.writeText(bib);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren($("#content pre"));
      button.textContent = "Selected — press Ctrl/Cmd+C";
    }
  };
}

function search() {
  popup("Search", '<input type="search" aria-label="Search this site" placeholder="Search this site…" autofocus><div id="results" aria-live="polite"></div>');
  const input = $("#content input");
  const items = all("#about, #skills, main article");
  function update() {
    const query = input.value.trim().toLowerCase();
    const html = items.map(item => {
      if (!query && item.matches("article")) return "";
      const title = item.querySelector("h1, h3")?.textContent || item.closest("section").getAttribute("aria-label");
      const body = [...item.children].filter(el => !el.matches(".actions"))
        .map(el => el.textContent).join(" ").trim().replace(/\s+/g, " ");
      const at = body.toLowerCase().indexOf(query);
      if (at < 0 && !title.toLowerCase().includes(query)) return "";
      const start = Math.max(0, at - 35);
      const excerpt = (start ? "…" : "") + body.slice(start, start + 130) + (body.length > start + 130 ? "…" : "");
      return link("#" + item.id, `<strong>${esc(title)}</strong> ${esc(excerpt)}`);
    }).join("");
    $("#results").innerHTML = !query ? $("#nav").innerHTML : html || "<p>No results found.</p>";
  }
  input.oninput = update;
  input.onkeydown = e => { if (e.key === "Enter") $("#results a")?.click(); };
  input.focus();
  update();
}

document.addEventListener("click", e => {
  const button = e.target.closest("button");
  menus(button);
  if (button?.dataset.theme) {
    theme = button.dataset.theme;
    try { localStorage.setItem("theme", theme); } catch {}
    applyTheme();
    $("#display").focus();
  }
  if (button?.id === "search") search();
  if (button?.dataset.cite) citation(button.dataset.cite);
  if (button?.id === "close" || e.target === dialog || e.target.closest("#results a")) dialog.close();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") menus();
  if (e.key === "/" && !dialog.open && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    menus();
    search();
  }
});
