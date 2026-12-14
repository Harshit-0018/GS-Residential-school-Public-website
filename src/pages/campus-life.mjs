import { gallery, school } from "../content.mjs";
import { icon } from "../components.mjs";
export default {
  title: "Campus Life",
  description:
    "Explore campus facilities, sports, residential life and transport at G.S. Residential School.",
  render: ({ masthead, brief, link, galleryGrid, visit, lightbox }) => `
      ${masthead("Campus Life", "Life beyond the classroom", "A school day with room for practical learning, creative work and sport.", "grounds")}
      <section class="section" id="facilities"><div class="shell">
        ${brief("CAMPUS FACILITIES", "Spaces to learn and take part")}
        <div class="cards three">
          <article class="info-card"><span class="card-icon">${icon("book")}</span><h3>Classrooms and library</h3><p>Classrooms have digital teaching aids, and the library offers resources for reading and research.</p></article>
          <article class="info-card"><span class="card-icon">${icon("compass")}</span><h3>Science and computing</h3><p>Science, mathematics and computer facilities give students opportunities for practical work.</p></article>
          <article class="info-card"><span class="card-icon">${icon("trophy")}</span><h3>Sports and wellness</h3><p>The school uses its playground and activity spaces for sport, exercise and yoga.</p></article>
        </div><div class="section-actions">${link("Watch the campus inspection video", school.inspectionVideo, "text-link", "play")}</div>
      </div></section>
      <section class="section section-tint"><div class="shell">
        <div class="section-heading">${brief("SPORTS & ACTIVITIES", "Students in action")}${link("View the Gallery", "gallery/")}</div>
        ${galleryGrid([gallery[5], gallery[6], gallery[7]])}
      </div></section>
      <section class="section"><div class="shell cards two">
        <article class="info-card" id="residential"><span class="card-icon">${icon("home")}</span><h2>Residential life</h2><p>Families interested in boarding can contact the school office to ask about available places, routines, facilities and fees.</p>${link("Ask about boarding", "admissions/#enquiry")}</article>
        <article class="info-card" id="transport"><span class="card-icon">${icon("compass")}</span><h2>School transport</h2><p>Transport depends on available seats and written school approval. Students should arrive at their stop ten minutes before the scheduled pickup. Contact the office for current routes and charges.</p>${link("Contact the office", "contact/")}</article>
      </div></section>${visit()}${lightbox()}`,
};
