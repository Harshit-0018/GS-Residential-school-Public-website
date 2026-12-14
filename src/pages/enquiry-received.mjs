export default {
  title: "Enquiry Received",
  description: "Admissions enquiry confirmation.",
  noIndex: true,
  render: ({
    masthead,
    link,
  }) => `${masthead("Admissions", "Thank you for your enquiry", "The admissions office will use the contact details you provided to reply.")}
      <section class="section"><div class="shell">${link("Back to Admissions", "admissions/", "button button-blue")}</div></section>`,
};
