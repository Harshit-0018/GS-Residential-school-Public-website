import { school } from "../content.mjs";
export default {
  title: "Privacy",
  description:
    "How G.S. Residential School handles information when you make an enquiry.",
  render: ({ masthead, link }, { netlify, backend }) => `
      ${masthead("Privacy", "Website privacy", "Information about using this site and contacting the school.")}
      <section class="section"><div class="shell prose">
        <h2>Admissions and contact enquiries</h2>
        <p>The admissions form asks for a parent or guardian’s contact details, the class of interest and a question. The school uses the information you send to respond to your enquiry. ${backend ? "Enquiries are stored in the school’s admissions database and sent by email to authorised staff." : netlify ? "Web form submissions are processed through Netlify Forms." : "The form prepares a draft in your email application for you to send."}</p>
        <p>For identity documents, school records and other sensitive details, speak directly with the school office about how to submit them.</p>
        <h2>External services</h2><p>Links to maps, videos and a school services portal may take you to third-party sites with their own privacy practices.</p>
        ${link("Contact the school office", "contact/")}
      </div></section>`,
};
