import { escape } from "../components.mjs";

const categories = ["All photos", "Campus", "Learning", "Sports", "Culture", "Arts & Crafts", "Events"];

export default {
  title: "Photo Gallery",
  description:
    "See campus photographs, sports activities and school events at G.S. Residential School.",
  render: ({ masthead, galleryGrid, lightbox }) => `
      ${masthead("Gallery", "School life in pictures", "Explore the classrooms, sports field and cultural events at G.S. Residential School.", "stageWide")}
      <section class="section photo-library" id="events"><div class="shell">
        <div class="gallery-toolbar">
          <div class="filter-bar" role="group" aria-label="Filter photos">${categories.map((label, index) => `<button type="button" data-category-filter="${escape(label)}" aria-pressed="${index === 0}">${escape(label)}</button>`).join("")}</div>
          <p data-gallery-status aria-live="polite"></p>
        </div>
        ${galleryGrid()}
      </div></section>${lightbox()}`,
};
