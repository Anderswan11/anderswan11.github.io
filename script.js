// Builds the page from projects.js. You shouldn't need to edit this file.
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

if (typeof projects === "undefined") {
  document.querySelector("#project-list").textContent =
    "The projects could not load. Check projects.js for a missing comma, quote or bracket.";
} else {
  const shown = projects.filter(p => !p.hidden);

  document.querySelector("#index").innerHTML = shown.map(p => `
    <li><a href="#${slug(p.title)}">
      <strong>${esc(p.title)}</strong><span>${esc(p.where)}</span><span>${esc(p.tools)}</span>
    </a></li>`).join("");

  document.querySelector("#project-list").innerHTML = shown.map(p => `
    <section id="${slug(p.title)}">
      <h2>${esc(p.title)}</h2>
      <p class="where">${esc(p.where)}</p>
      <div class="images">${(p.images || []).map(([file, caption]) => `
        <figure>
          <a href="images/${esc(file)}"><img src="images/${esc(file)}" alt="${esc(caption)}"></a>
          <figcaption>${esc(caption)}</figcaption>
        </figure>`).join("")}
      </div>
      <div class="text">
        <ul>${(p.points || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.result ? `<div><h3>Result</h3><p>${esc(p.result)}</p></div>` : ""}
      </div>
    </section>`).join("");

  // Give wider images more room, so every image in a row is the same height
  document.querySelectorAll("figure img").forEach(img => {
    const fit = () => { img.closest("figure").style.flexGrow = img.naturalWidth / img.naturalHeight || 1; };
    if (img.complete) fit(); else img.onload = fit;
  });

  // Follow links like yoursite.com/#prototype-drone once the images have loaded
  addEventListener("load", () =>
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }));
}