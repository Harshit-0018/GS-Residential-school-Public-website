import { gallery, school, stages } from "../content.mjs";
import { icon } from "../components.mjs";
export default {
  title: "G.S. Residential School | Sasaram, Bihar",
  description:
    "Explore G.S. Residential School, a co-educational day-cum-residential school in Sasaram, Bihar. Find admission information, campus life and parent resources.",
  render: ({ url, link, photo, brief, galleryGrid, visit, lightbox }) => `
      <section class="hero" aria-label="Life at G.S.">
<div class="hero-image">${["parade", "athletics", "performance"].map((key, i) => photo(key, i ? 'hidden loading="lazy"' : 'fetchpriority="high"')).join("")}</div>
<div class="shell hero-inner">
<p class="eyebrow hero-kicker">CBSE AFFILIATED <span></span> SASARAM, BIHAR</p>
<h1>G.S. Residential<br>School</h1>
<p>Day and residential education for girls and boys<br class="wide"> from Nursery to Class XII.</p>
<div class="button-row">${link("Explore Admissions", "admissions/", "button button-gold")}${link("Our Campus", "campus-life/", "button button-outline", "external")}</div>
</div>
<div class="shell slider" hidden>
<button type="button" aria-label="Previous campus photo">${icon("arrow")}</button>
<button type="button" aria-label="Next campus photo">${icon("arrow")}</button>
<button type="button" class="slider-rotation">Pause</button>
<span aria-live="off">School parade</span>
</div>
</section>
<section class="quick-band" aria-label="Quick links">
        <div class="shell quick-grid">
          ${[
            [
              "clipboard",
              "Admissions",
              "Process, forms and enquiries",
              "admissions/",
            ],
            ["book", "Academics", "Nursery to Class XII", "academics/"],
            [
              "download",
              "Parent Downloads",
              "Forms, fees and calendar",
              "downloads/",
            ],
            [
              "file",
              "Public Disclosure",
              "CBSE records and documents",
              "mandatory-public-disclosure/",
            ],
          ]
            .map(
              ([symbol, title, description, path]) => `
              <a class="quick-link" href="${url(path)}"><span class="quick-icon">${icon(symbol)}</span><span><strong>${title}</strong><small>${description}</small></span>${icon("chevron")}</a>
          `,
            )
            .join("")}
        </div>
      </section>
      <aside class="notice-strip" aria-label="School notices"><div class="shell">
        <span>${icon("calendar")} School notices</span>
        <a href="${url("assets/documents/academic-calendar.pdf")}" download>Academic calendar</a>
        <a href="${url("assets/documents/fee-structure.pdf")}" download>Fee structure 2026–27</a>
        ${link("All notices", "notices/")}
      </div></aside>
      <section class="section welcome" id="welcome">
        <div class="shell welcome-grid">
          <figure class="welcome-photo">${photo("campus", 'loading="lazy" decoding="async" width="900" height="600"')}<figcaption>${icon("pin")} Our campus in Sasaram</figcaption></figure>
          <div class="welcome-copy">
            ${brief("WELCOME TO G.S. RESIDENTIAL SCHOOL", "Growing up at G.S.")}
            <p>Set on Malwar Road in Sasaram, G.S. Residential School brings classroom learning, sport and creative activities together in a day-cum-residential community.</p>
            <p>Named in honour of Late Guru Charan Singh, the school is guided by the belief that education should develop character alongside academic ability.</p>
            ${link("Our story and leadership", "about/")}
          </div>
        </div>
        <dl class="shell school-facts">
          <div><dt>Nursery–XII</dt><dd>Learning stages</dd></div><div><dt>Day & Residential</dt><dd>School community</dd></div><div><dt>330680</dt><dd>CBSE affiliation number</dd></div>
        </dl>
      </section>
      <section class="section section-tint">
        <div class="shell">
          <div class="section-heading">${brief("LEARNING AT G.S.", "Explore our classes", "Find out what learning looks like as students progress through the school.")}${link("Explore Academics", "academics/")}</div>
          <div class="cards four">
            ${stages.map(([title, years, text, symbol], index) => `<a class="info-card stage-card" href="${url("academics/#stage-" + (index + 1))}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p><span class="stage-arrow">${icon("arrow")}</span></a>`).join("")}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="shell">
          <div class="section-heading">${brief("LIFE ON CAMPUS", "Campus highlights", "A look at the activities, events and everyday moments that bring our school community together.")}${link("Explore the Gallery", "gallery/")}</div>
          ${galleryGrid([gallery[1], gallery[2], gallery[4]])}
        </div>
      </section>
      ${visit()}${lightbox()}`,
};
