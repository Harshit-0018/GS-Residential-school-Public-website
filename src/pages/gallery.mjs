export default {
  title: "Photo Gallery",
  description:
    "See campus photographs, sports activities and school events at G.S. Residential School.",
  render: ({ masthead, galleryGrid, lightbox }) => `
      ${masthead("Gallery", "G.S. in pictures", "Scenes from the campus, sports field and school stage.", "sports")}
      <section class="section" id="events"><div class="shell">
        <div class="filter-bar" aria-label="Filter photos">${["All photos", "Campus", "Sports", "Events"].map((label, index) => `<button data-category-filter="${label}" aria-pressed="${index === 0}">${label}</button>`).join("")}</div>
        <p class="visually-hidden" data-gallery-status aria-live="polite"></p>
        ${galleryGrid()}
      </div></section>${lightbox()}`,
};
