import { documents, school } from "../content.mjs";
const table = (label, headers, rows) =>
  '<div class="table-wrap"><table><caption class="visually-hidden">' +
  label +
  "</caption><thead><tr>" +
  headers.map((head) => '<th scope="col">' + head + "</th>").join("") +
  "</tr></thead><tbody>" +
  rows
    .map(
      ([first, ...rest]) =>
        '<tr><th scope="row">' +
        first +
        "</th>" +
        rest.map((value) => "<td>" + value + "</td>").join("") +
        "</tr>",
    )
    .join("") +
  "</tbody></table></div>";

export default {
  title: "Mandatory Public Disclosure",
  description:
    "CBSE affiliation documents, school information, published Class X results and infrastructure details.",
  render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead("Public Disclosure", "Mandatory Public Disclosure", "School details, CBSE records and published documents.")}
      <section class="section disclosure"><div class="shell">
        ${brief("CBSE DISCLOSURE", "General information")}
        ${table(
          "General information",
          ["Information", "Details"],
          [
            ["School name", school.name],
            ["Affiliation number", "330680"],
            ["School code", "65677"],
            ["Address", school.address],
            ["Principal", "Mrs. Ganga Gurung"],
            [
              "School email",
              '<a href="mailto:' + school.email + '">' + school.email + "</a>",
            ],
            [
              "Disclosure contact",
              '<a href="tel:+918298999397">+91 82989 99397</a> / <a href="' +
                school.phones[0].href +
                '">' +
                school.phones[0].label +
                "</a>",
            ],
          ],
        )}
        <h2>Certificates and registration</h2>${documentGroup(documents.certificates)}
        <div class="section-actions">${link("Official CBSE school record", school.cbseRecord, "text-link", "external")}</div>
        <h2>Academics and administration</h2>${documentGroup(documents.academic)}
        <h2>Class X results</h2>
        ${table(
          "Published Class X results",
          ["Academic year", "Registered", "Passed", "Published pass rate"],
          [
            ["2022–23", "77", "69", "90%"],
            ["2024–25", "97", "89", "92%"],
            ["2025–26", "104", "96", "93%"],
          ],
        )}
        <p class="small">Pass rates are shown as published by the school.</p>
        <h2>Infrastructure</h2>
        ${table(
          "Campus infrastructure",
          ["Facility", "Details"],
          [
            ["Campus area", "13,233.22 m²"],
            ["Classrooms", "25"],
            ["Laboratories", "5 laboratories and 1 computer laboratory"],
            ["Internet", "Available"],
            ["Toilets for girls", "20"],
            ["Toilets for boys", "20"],
          ],
        )}
        <div class="section-actions">${link("Infrastructure inspection video", school.inspectionVideo, "text-link", "external")}</div>
      </div></section>`,
};
