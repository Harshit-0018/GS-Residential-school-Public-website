export default {
  title: "Page Not Found",
  description: "Find your way back to the G.S. Residential School website.",
  noIndex: true,
  render: ({
    masthead,
    link,
  }) => `${masthead("Page not found", "This page could not be found", "The page may have moved. Use the links below to get back to the school website.")}
      <section class="section"><div class="shell button-row">${link("Return home", "", "button button-blue")}${link("Parent downloads", "downloads/")}</div></section>`,
};
