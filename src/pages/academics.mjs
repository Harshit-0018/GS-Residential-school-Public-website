import { stages } from "../content.mjs";
import { icon } from "../components.mjs";
const details = (title, text, id) => [title, "<p>" + text + "</p>", id];
export default {
  title: "Academics",
  description:
    "See the learning stages from Nursery to Class XII and find school guidelines for students and families.",
  render: ({ masthead, brief, accordion, link }) => `
      ${masthead("Academics", "Learning at every stage", "English-medium CBSE education from Nursery to Class XII, with an emphasis on reading, writing and spoken English.", "labSink")}
      <section class="section"><div class="shell">${brief("LEARNING STAGES", "From early years to senior secondary")}
        <div class="cards two">${stages.map(([title, years, text, symbol], index) => `<article class="info-card" id="stage-${index + 1}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div></section>
      <section class="section section-tint"><div class="shell split">
        ${brief("SCHOOL DAY", "Session and timings", "The academic session runs from 2 April to 30 March. The school informs parents in advance about seasonal or other schedule changes.")}
        <dl class="school-schedule">
          <div><dt>Morning assembly</dt><dd>8:20 am</dd></div>
          <div><dt>Classroom teaching begins</dt><dd>8:30 am</dd></div>
          <div><dt>School dispersal</dt><dd>1:40 pm</dd></div>
          <div><dt>Transport departure</dt><dd>1:50 pm</dd></div>
        </dl>
      </div></section>
      <section class="section"><div class="shell split">
        <div>${brief("SCHOOL GUIDELINES", "Everyday information for families", "Contact the school office for the latest class-specific requirements and schedules.")}${link("Academic calendar and downloads", "downloads/")}</div>
        ${accordion([
          details(
            "Uniform",
            "Wear a school ID card every day. On Monday, Tuesday, Thursday and Friday, boys wear light blue trousers and girls wear a long tunic or skirt, with a white shirt, school tie, black shoes and navy blue socks. Boys also wear the school belt. Wednesday is all-white uniform day. Saturday is for the house T-shirt and lower with sports shoes.",
            "uniform",
          ),
          details(
            "Attendance and leave",
            "Students should arrive before assembly and maintain at least 75% attendance. A parent or guardian should submit a leave application for absences.",
            "attendance",
          ),
          details(
            "Guidelines for students",
            "Respect classmates and staff, complete assignments, care for school property and report safety concerns to a teacher or the school office. Bullying is prohibited. Mobile phones, smartwatches and other devices require permission.",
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
