import { stages } from "../content.mjs";
import { icon } from "../components.mjs";
const details = (title, text, id) => [title, "<p>" + text + "</p>", id];
export default {
  title: "Academics",
  description:
    "See the learning stages from Nursery to Class XII and find school guidelines for students and families.",
  render: ({ masthead, brief, accordion, link }) => `
      ${masthead("Academics", "Learning at every stage", "Explore the school’s CBSE curriculum from Nursery to Class XII.", "artwork")}
      <section class="section"><div class="shell">${brief("LEARNING STAGES", "From early years to senior secondary")}
        <div class="cards two">${stages.map(([title, years, text, symbol], index) => `<article class="info-card" id="stage-${index + 1}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
      <section class="section section-tint"><div class="shell split">
        <div>${brief("SCHOOL GUIDELINES", "Everyday information for families", "Contact the school office for the latest class-specific requirements and schedules.")}${link("Academic calendar and downloads", "downloads/")}</div>
        ${accordion([
          details(
            "Uniform",
            "Students are expected to arrive in proper school uniform with clean, polished shoes. Ask the school office for the current uniform list for your child’s class.",
            "uniform",
          ),
          details(
            "Attendance and leave",
            "Students should arrive before assembly, attend regularly and submit a leave application when they need to be absent.",
            "attendance",
          ),
          details(
            "Guidelines for students",
            "Students are expected to respect classmates and staff, take care of school property and follow classroom and campus rules.",
            "students",
          ),
          details(
            "Guidelines for parents",
            "Check the school diary for homework and teacher messages, attend parent–teacher meetings and let the school know if your contact information changes.",
            "parents",
          ),
        ])}
      </div></section>`,
};
