import { icon } from "../components.mjs";
export default {
  title: "About Our School",
  description:
    "Learn about the school’s history, aims and leadership in Sasaram, Bihar.",
  render: ({ masthead, brief, photo, link, visit }) => `
      ${masthead("About", "Get to know G.S.", "A co-educational day and residential school in Sasaram, Rohtas.", "campus")}
      <section class="section"><div class="shell welcome-grid">
        <figure class="welcome-photo">${photo("grounds", 'loading="lazy" decoding="async"')}<figcaption>${icon("pin")} G.S. Residential School, Sasaram</figcaption></figure>
        <div class="welcome-copy">${brief("OUR SCHOOL", "An education grounded in character.")}
          <p>G.S. Residential School was established in memory of Late Guru Charan Singh and his son, Late Lalan Prasad Singh, of Moresarai, Sasaram. The school began accepting student registrations on 22 December 2014.</p>
          <p>Today the school is a CBSE-affiliated, English-medium day and residential school for girls and boys from Nursery to Class XII. Students learn through classroom study, technology, sports and creative activities.</p>
          ${link("View CBSE and school records", "mandatory-public-disclosure/")}
        </div></div></section>
      <section class="section section-tint" id="our-aim"><div class="shell">
        ${brief("OUR AIM", "What we want for our students")}
        <div class="cards three">
          <article class="info-card"><h3>Curiosity</h3><p>Ask questions, explore ideas and build the confidence to learn independently.</p></article>
          <article class="info-card"><h3>Character</h3><p>Practise integrity, respect and responsibility in the classroom and school community.</p></article>
          <article class="info-card"><h3>Participation</h3><p>Take part in sport, creative activities and shared experiences that develop teamwork.</p></article>
        </div></div></section>
      <section class="section" id="leadership"><div class="shell">
        ${brief("SCHOOL LEADERSHIP", "Meet the leadership team")}
        <div class="cards three">
          <article class="info-card"><p class="eyebrow">CHAIRMAN</p><h3>Shri Brajesh Kumar Singh</h3><p>Late Lalan Prasad Singh Memorial Educational Trust</p></article>
          <article class="info-card"><p class="eyebrow">DIRECTOR</p><h3>Shri Mithilesh Kumar Singh</h3><p>The Director’s message emphasises compassion, honesty, integrity and humility as part of an education for life.</p></article>
          <article class="info-card"><p class="eyebrow">PRINCIPAL</p><h3>Mrs. Ganga Gurung</h3><p>The Principal’s message highlights learning through experience, with opportunities to grow in the classroom and on the sports field.</p></article>
        </div></div></section>${visit()}`,
};
