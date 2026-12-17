import { icon } from "../components.mjs";

const founders = [
  ["founderGuruCharan", "Late Guru Charan Singh"],
  ["founderLalanPrasaad", "Late Lalan Prasaad Singh"],
];

const leadership = [
  { name: "Mr. Brajesh Kumar Singh", role: "Chairman", portrait: "chairman" },
  {
    name: "Mr. Mithilesh Kumar Singh",
    role: "Director",
    portrait: "director",
    id: "director-message",
    letter: [
      "Dear Parents,",
      "A warm welcome to G.S. Residential School! We are thrilled to have your child join our school family.",
      "We assure you that your child’s holistic development will be nurtured under the guidance of our skilled and experienced teachers. At our school, we emphasize discipline, values, and quality education to foster confidence and leadership in our students.",
      "We look forward to working together for your child’s bright future, and I, along with my team, am always here for any needful information you might have.",
    ],
  },
  {
    name: "Mrs. Ganga Gurung",
    role: "Principal",
    portrait: "principal",
    id: "principal-message",
    letter: [
      "At G.S. Residential School, we believe that education is a shared journey between the school and parents. Together, we aim to nurture young minds with knowledge, values, discipline, and confidence.",
      "Thank you for choosing us as a partner in your child’s future.",
    ],
  },
  { name: "Mr. Praveen Gurung", role: "Vice Principal", portrait: "vicePrincipal" },
];

export default {
  title: "About Our School",
  description:
    "Learn about the school’s history, aims and leadership in Sasaram, Bihar.",
  render: ({ masthead, brief, photo, link, visit }) => `
      ${masthead("About", "Get to know G.S.", "A co-educational day and residential school in Sasaram, Rohtas.", "campus")}
      <section class="section"><div class="shell welcome-grid">
        <figure class="welcome-photo">${photo("grounds", 'loading="lazy" decoding="async"')}<figcaption>${icon("pin")} G.S. Residential School, Sasaram</figcaption></figure>
        <div class="welcome-copy">${brief("OUR SCHOOL", "An education grounded in character.")}
          <p>G.S. Residential School was established in memory of Late Guru Charan Singh and his son, Late Lalan Prasaad Singh, of Moresarai, Sasaram. The school began accepting student registrations on 22 December 2014.</p>
          <p>Today the school is a CBSE-affiliated, English-medium day and residential school serving Nursery to Class XII. Students learn through classroom study, technology, sports and creative activities.</p>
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
        ${brief("G.S. RESIDENTIAL SCHOOL", "Management &amp; Administration")}
        <div class="cards leadership-grid">
          ${leadership.map(({ name, role, portrait, id }) => `
            <article class="leadership-card">
              ${photo(portrait, 'loading="lazy" decoding="async"')}
              <div><p class="eyebrow">${role}</p><h3>${name}</h3>
              ${id ? link("Read the " + role.toLowerCase() + "’s letter", "#" + id) : ""}</div>
            </article>`).join("")}
        </div>
      </div></section>
      <section class="section section-tint" aria-label="Letters from school leadership"><div class="shell leadership-letters">
        ${leadership.filter(({ letter }) => letter).map(({ id, name, role, portrait, letter }) => `
          <article class="leadership-letter" id="${id}">
            ${photo(portrait, 'loading="lazy" decoding="async"')}
            <div>
              <h2>Letter from the ${role}</h2>
              ${letter.map((paragraph) => `<p>${paragraph}</p>`).join("")}
              <p class="letter-signature"><strong>${name}</strong><br>${role}, G.S. Residential School</p>
            </div>
          </article>`).join("")}
      </div></section>
      <section class="section" id="founders"><div class="shell">
        ${brief("OUR HISTORY", "Founders", "G.S. Residential School was established in their memory in Sasaram.")}
        <div class="founder-grid">
          ${founders.map(([portrait, name]) => `
            <figure class="founder-card">
              ${photo(portrait, 'loading="lazy" decoding="async"')}
              <figcaption>${name}</figcaption>
            </figure>`).join("")}
        </div>
      </div></section>${visit()}`,
};
