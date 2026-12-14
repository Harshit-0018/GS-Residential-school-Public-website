import { school } from "../content.mjs";
export default {
  title: "Transfer Certificate",
  description:
    "Find out how to look up or request a transfer certificate from G.S. Residential School.",
  render: ({ masthead, brief, link }, { transferPortal }) => `
      ${masthead("Transfer Certificate", "Transfer Certificate", "Use the school’s transfer certificate service or contact the office for help.")}
      <section class="section"><div class="shell split">
        <div>${brief(
          "STUDENT RECORDS",
          "Find or request a certificate",
          transferPortal
            ? "Have the student’s admission number ready before opening the school’s certificate service."
            : "Contact the school office to request a transfer certificate or ask about one that has already been issued. Have the admission number ready for the office to verify the record.",
        )}</div>
        <div class="info-card"><h2>Transfer certificate help</h2><p>For help with a request, call <a href="${school.phones[0].href}">${school.phones[0].label}</a>.</p>
          ${transferPortal ? link("Open certificate lookup", transferPortal, "button button-blue", "external") : link("Contact the school office", "contact/", "button button-blue")}</div>
      </div></section>`,
};
