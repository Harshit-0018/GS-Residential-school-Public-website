import { icon } from "../components.mjs";

const campusPhotos = [
  ["grounds", "School campus and playground", "Campus"],
  ["fieldTeams", "Students gathering for sports", "Sports"],
  ["rangoliTeam", "Students with their finished rangoli", "Culture"],
];

export default {
  title: "Hostel and Boarding",
  description: "Explore boarding at G.S. Residential School in Sasaram, see the school campus and contact the office about hostel places and facilities.",
  render: ({ masthead, brief, link, galleryGrid, accordion, lightbox }) => `
    ${masthead("Hostel", "Hostel and boarding", "Explore residential life at G.S. and find out how to visit the campus or enquire about a place.", "grounds",
      link("Ask about boarding", "admissions/#enquiry", "button button-gold") +
      link("Plan a hostel visit", "#hostel-visit", "button button-outline"))}
    <section class="section">
      <div class="shell split hostel-overview">
        <div>
          ${brief("RESIDENTIAL LIFE", "Boarding at G.S.", "The school offers a hostel for students who live on campus. The admissions office can help you understand the facilities and daily arrangements before you apply.")}
        </div>
        <article class="info-card">
          <span class="card-icon">${icon("home")}</span>
          <h2>Hostel enquiries</h2>
          <p>Contact the school for current hostel availability, eligible classes, boarding charges and visit arrangements.</p>
          ${link("Contact the school office", "contact/")}
        </article>
      </div>
    </section>
    <section class="section section-tint">
      <div class="shell">
        <div class="section-heading">
          ${brief("AROUND CAMPUS", "School facilities and activities", "Explore the school grounds and see students taking part in sports and cultural activities.")}
          ${link("See campus facilities", "campus-life/#facilities")}
        </div>
        ${galleryGrid(campusPhotos)}
      </div>
    </section>
    <section class="section" id="hostel-visit">
      <div class="shell split">
        ${brief("FOR FAMILIES", "Planning a hostel visit")}
        ${accordion([
          ["Rooms and daily routine", "<p>Ask the school office about rooms, meals, study hours, supervision and how families can stay in touch with students.</p>"],
          ["Availability and fees", "<p>The school office can confirm the available places, current boarding fees and what is included.</p>"],
          ["Visiting the campus", "<p>Contact the school office to arrange a visit and ask about viewing the hostel facilities.</p>"],
        ])}
      </div>
    </section>
    ${lightbox()}`,
};
