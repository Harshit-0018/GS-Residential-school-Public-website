import { school } from "../content.mjs";
import { icon } from "../components.mjs";
export default {
  title: "Campus Life",
  description:
    "Explore campus facilities, sports, residential life and transport at G.S. Residential School.",
  render: ({ masthead, brief, link, galleryGrid, visit, lightbox }) => `
      ${masthead("Campus Life", "Life beyond the classroom", "A school day with room for practical learning, creative work and sport.", "grounds")}
      <section class="section" id="facilities"><div class="shell">
        ${brief("CAMPUS FACILITIES", "Spaces to learn and take part", "The Malwar Road campus is about 6 km from Sasaram city and 600 metres from NH-19.")}
        <div class="cards three">
          <article class="info-card"><span class="card-icon">${icon("book")}</span><h3>Smart classrooms and library</h3><p>Classrooms seat approximately 40 students and use interactive digital panels for multimedia lessons. The library supports independent reading.</p></article>
          <article class="info-card"><span class="card-icon">${icon("compass")}</span><h3>Science, computing and AI</h3><p>Science laboratories support practical experiments. The computer and AI labs introduce students to digital skills and emerging technologies.</p></article>
          <article class="info-card"><span class="card-icon">${icon("trophy")}</span><h3>Sport and play</h3><p>The school has a cricket academy, indoor and outdoor sports, karate, archery, basketball and volleyball. Junior students have a dedicated children’s park.</p></article>
        </div><div class="section-actions">${link("Watch the campus inspection video", school.inspectionVideo, "text-link", "play")}</div>
      </div></section>
      <section class="section"><div class="shell">
        <div class="section-heading">${brief("SCIENCE FACILITIES", "Inside the laboratories", "See the school’s workbenches, equipment and practical science spaces.")}</div>
        ${galleryGrid([["labBenches", "Laboratory workstations", "Learning"], ["labStorage", "Equipment shelves", "Learning"], ["labApparatus", "Practical science equipment", "Learning"]])}
      </div></section>
      <section class="section section-tint"><div class="shell">
        <div class="section-heading">${brief("SPORTS & ACTIVITIES", "Students in action")}${link("View the Gallery", "gallery/")}</div>
        ${galleryGrid([["tugOfWar", "Tug of war", "Sports"], ["race", "Track race", "Sports"], ["dance", "Cultural performance", "Events"]])}
      </div></section>
      <section class="section"><div class="shell cards two">
        <article class="info-card" id="residential"><span class="card-icon">${icon("home")}</span><h2>Residential life</h2><p>Explore the school’s hostel and learn how to enquire about boarding and visits.</p>${link("Explore the Hostel", "hostel/")}</article>
        <article class="info-card" id="transport"><span class="card-icon">${icon("compass")}</span><h2>School transport</h2><p>Students should use their designated stop and arrive five minutes before pickup. Parents should notify the school office in advance about pickup or drop-off changes. Charges depend on the route and distance.</p>${link("Ask about routes", "contact/")}</article>
      </div></section>${visit()}${lightbox()}`,
};
