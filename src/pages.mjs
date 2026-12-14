import { admissionSteps, documents, gallery, school, stages } from './content.mjs';
import { escape, icon } from './components.mjs';

const list = (entries) => '<ul class="prose-list">' + entries.map((entry) => '<li>' + entry + '</li>').join('') + '</ul>';
const table = (label, headers, rows) => '<div class="table-wrap"><table><caption class="visually-hidden">' + label +
  '</caption><thead><tr>' + headers.map((head) => '<th scope="col">' + head + '</th>').join('') +
  '</tr></thead><tbody>' + rows.map(([first, ...rest]) => '<tr><th scope="row">' + first + '</th>' +
  rest.map((value) => '<td>' + value + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const details = (title, text, id) => [title, '<p>' + text + '</p>', id];

export const pages = {
  '': {
    title: 'G.S. Residential School | Sasaram, Bihar',
    description: 'Explore G.S. Residential School, a co-educational day-cum-residential school in Sasaram, Bihar. Find admission information, campus life and parent resources.',
    render: ({ url, link, photo, brief, galleryGrid, visit, lightbox }) => `
      <section class="hero">
        <div class="hero-image">${photo('parade', 'fetchpriority="high" decoding="async"')}</div>
        <div class="shell hero-inner">
          <p class="eyebrow hero-kicker">CBSE SCHOOL <span></span> SASARAM, BIHAR</p>
          <h1>Rooted in values.<br><em>Ready for life.</em></h1>
          <p>From the first day of Nursery to Class XII, our day and residential school helps students grow in confidence, character and curiosity.</p>
          <div class="button-row">
            ${link('Explore Admissions', 'admissions/', 'button button-gold')}
            ${link('Discover Our School', 'about/', 'button button-outline')}
          </div>
        </div>
        <div class="shell hero-caption"><span></span> A school parade on the G.S. campus</div>
      </section>
      <section class="quick-band" aria-label="Quick links">
        <div class="shell quick-grid">
          ${[
            ['clipboard', 'Admissions', 'Process, forms and enquiries', 'admissions/'],
            ['compass', 'Visit Our Campus', 'Find us on Malwar Road', 'contact/#visit'],
            ['download', 'Parent Downloads', 'Forms, fees and calendar', 'downloads/'],
            ['file', 'Public Disclosure', 'CBSE records and documents', 'mandatory-public-disclosure/'],
          ].map(([symbol, title, description, path]) => `
              <a class="quick-link" href="${url(path)}"><span class="quick-icon">${icon(symbol)}</span><span><strong>${title}</strong><small>${description}</small></span>${icon('chevron')}</a>
          `).join('')}
        </div>
      </section>
      <aside class="notice-strip" aria-label="School notices"><div class="shell">
        <span>${icon('calendar')} School notices</span>
        <a href="${url('assets/documents/academic-calendar.pdf')}" download>Academic calendar</a>
        <a href="${url('assets/documents/fee-structure.pdf')}" download>Fee structure 2026–27</a>
        ${link('All notices', 'notices/')}
      </div></aside>
      <section class="section welcome" id="welcome">
        <div class="shell welcome-grid">
          <figure class="welcome-photo">${photo('campus', 'loading="lazy" decoding="async" width="900" height="600"')}<figcaption>${icon('pin')} Our campus in Sasaram</figcaption></figure>
          <div class="welcome-copy">
            ${brief('WELCOME TO G.S. RESIDENTIAL SCHOOL', 'A place to learn.<br><em>A place to belong.</em>')}
            <p>Set on Malwar Road in Sasaram, G.S. Residential School brings classroom learning, sport and creative activities together in a day-cum-residential community.</p>
            <p>Named in honour of Late Guru Charan Singh, the school is guided by the belief that education should develop character alongside academic ability.</p>
            ${link('Get to know G.S.', 'about/')}
          </div>
        </div>
        <dl class="shell school-facts">
          <div><dt>Nursery–XII</dt><dd>Learning stages</dd></div><div><dt>Day & Residential</dt><dd>School community</dd></div><div><dt>330680</dt><dd>CBSE affiliation number</dd></div>
        </dl>
      </section>
      <section class="section section-tint">
        <div class="shell">
          <div class="section-heading">${brief('LEARNING AT G.S.', 'Room to grow at every age.', 'Find out what learning looks like as students progress through the school.')}${link('Explore Academics', 'academics/')}</div>
          <div class="cards four">
            ${stages.map(([title, years, text, symbol], index) => `<a class="info-card stage-card" href="${url('academics/#stage-' + (index + 1))}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p><span class="stage-arrow">${icon('arrow')}</span></a>`).join('')}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="shell">
          <div class="section-heading">${brief('LIFE ON CAMPUS', 'In the classroom and beyond.', 'A look at the activities, events and everyday moments that bring our school community together.')}${link('Explore the Gallery', 'gallery/')}</div>
          ${galleryGrid([gallery[1], gallery[2], gallery[4]])}
        </div>
      </section>
      ${visit()}${lightbox()}`,
  },
  'about/': {
    title: 'About Our School', description: 'Learn about the school’s history, aims and leadership in Sasaram, Bihar.',
    render: ({ masthead, brief, photo, link, visit }) => `
      ${masthead('About', 'Get to know G.S.', 'A co-educational day and residential school in Sasaram, Rohtas.', 'campus')}
      <section class="section"><div class="shell welcome-grid">
        <figure class="welcome-photo">${photo('grounds', 'loading="lazy" decoding="async"')}<figcaption>${icon('pin')} G.S. Residential School, Sasaram</figcaption></figure>
        <div class="welcome-copy">${brief('OUR SCHOOL', 'An education grounded in character.')}
          <p>G.S. Residential School is named in honour of Late Guru Charan Singh. The school is managed by the Late Lalan Prasad Singh Educational Memorial Trust and serves students from Nursery to Class XII.</p>
          <p>The school follows the CBSE curriculum and combines academic study with sports, creative activities and opportunities to take responsibility within the school community.</p>
          ${link('View CBSE and school records', 'mandatory-public-disclosure/')}
        </div></div></section>
      <section class="section section-tint" id="our-aim"><div class="shell">
        ${brief('OUR AIM', 'What we want for our students')}
        <div class="cards three">
          <article class="info-card"><h3>Curiosity</h3><p>Ask questions, explore ideas and build the confidence to learn independently.</p></article>
          <article class="info-card"><h3>Character</h3><p>Practise integrity, respect and responsibility in the classroom and school community.</p></article>
          <article class="info-card"><h3>Participation</h3><p>Take part in sport, creative activities and shared experiences that develop teamwork.</p></article>
        </div></div></section>
      <section class="section" id="leadership"><div class="shell">
        ${brief('SCHOOL LEADERSHIP', 'Meet the leadership team')}
        <div class="cards three">
          <article class="info-card"><p class="eyebrow">CHAIRMAN</p><h3>Shri Brajesh Kumar Singh</h3><p>Late Lalan Prasad Singh Educational Memorial Trust</p></article>
          <article class="info-card"><p class="eyebrow">DIRECTOR</p><h3>Shri Mithlesh Kumar Singh</h3><p>The Director’s message emphasises compassion, honesty, integrity and humility as part of an education for life.</p></article>
          <article class="info-card"><p class="eyebrow">PRINCIPAL</p><h3>Mrs. Ganga Gurung</h3><p>The Principal’s message highlights learning through experience, with opportunities to grow in the classroom and on the sports field.</p></article>
        </div></div></section>${visit()}`,
  },
  'academics/': {
    title: 'Academics', description: 'See the learning stages from Nursery to Class XII and find school guidelines for students and families.',
    render: ({ masthead, brief, accordion, link }) => `
      ${masthead('Academics', 'Learning at every stage', 'Explore the school’s CBSE curriculum from Nursery to Class XII.', 'artwork')}
      <section class="section"><div class="shell">${brief('LEARNING STAGES', 'From early years to senior secondary')}
        <div class="cards two">${stages.map(([title, years, text, symbol], index) => `<article class="info-card" id="stage-${index + 1}"><span class="card-icon">${icon(symbol)}</span><p class="eyebrow">${years}</p><h3>${title}</h3><p>${text}</p></article>`).join('')}</div></div></section>
      <section class="section section-tint"><div class="shell split">
        <div>${brief('SCHOOL GUIDELINES', 'Everyday information for families', 'Contact the school office for the latest class-specific requirements and schedules.')}${link('Academic calendar and downloads', 'downloads/')}</div>
        ${accordion([
          details('Uniform', 'Students are expected to arrive in proper school uniform with clean, polished shoes. Ask the school office for the current uniform list for your child’s class.', 'uniform'),
          details('Attendance and leave', 'Students should arrive before assembly, attend regularly and submit a leave application when they need to be absent.', 'attendance'),
          details('Guidelines for students', 'Students are expected to respect classmates and staff, take care of school property and follow classroom and campus rules.', 'students'),
          details('Guidelines for parents', 'Check the school diary for homework and teacher messages, attend parent–teacher meetings and let the school know if your contact information changes.', 'parents'),
        ])}
      </div></section>`,
  },
  'campus-life/': {
    title: 'Campus Life', description: 'Explore campus facilities, sports, residential life and transport at G.S. Residential School.',
    render: ({ masthead, brief, link, galleryGrid, visit, lightbox }) => `
      ${masthead('Campus Life', 'Life beyond the classroom', 'A school day with room for practical learning, creative work and sport.', 'grounds')}
      <section class="section" id="facilities"><div class="shell">
        ${brief('CAMPUS FACILITIES', 'Spaces to learn and take part')}
        <div class="cards three">
          <article class="info-card"><span class="card-icon">${icon('book')}</span><h3>Classrooms and library</h3><p>Classrooms have digital teaching aids, and the library offers resources for reading and research.</p></article>
          <article class="info-card"><span class="card-icon">${icon('compass')}</span><h3>Science and computing</h3><p>Science, mathematics and computer facilities give students opportunities for practical work.</p></article>
          <article class="info-card"><span class="card-icon">${icon('trophy')}</span><h3>Sports and wellness</h3><p>The school uses its playground and activity spaces for sport, exercise and yoga.</p></article>
        </div><div class="section-actions">${link('Watch the campus inspection video', school.inspectionVideo, 'text-link', 'play')}</div>
      </div></section>
      <section class="section section-tint"><div class="shell">
        <div class="section-heading">${brief('SPORTS & ACTIVITIES', 'Students in action')}${link('View the Gallery', 'gallery/')}</div>
        ${galleryGrid([gallery[5], gallery[6], gallery[7]])}
      </div></section>
      <section class="section"><div class="shell cards two">
        <article class="info-card" id="residential"><span class="card-icon">${icon('home')}</span><h2>Residential life</h2><p>Families interested in boarding can contact the school office to ask about available places, routines, facilities and fees.</p>${link('Ask about boarding', 'admissions/#enquiry')}</article>
        <article class="info-card" id="transport"><span class="card-icon">${icon('compass')}</span><h2>School transport</h2><p>Transport depends on available seats and written school approval. Students should arrive at their stop ten minutes before the scheduled pickup. Contact the office for current routes and charges.</p>${link('Contact the office', 'contact/')}</article>
      </div></section>${visit()}${lightbox()}`,
  },
  'admissions/': {
    title: 'Admissions', description: 'Find out how to apply, download the school’s admission form and contact the admissions office.',
    render: ({ masthead, brief, link, documentGroup, accordion, url }, options) => `
      ${masthead('Admissions', 'Your journey starts here', 'Find out how to apply and talk with the admissions office about joining G.S. Residential School.', 'assembly')}
      <section class="section"><div class="shell split admissions-layout" id="how-to-apply">
        <div>${brief('HOW TO APPLY', 'The admission process', 'Applications are submitted at the school office. Ask the admissions team about class availability, dates and requirements.')}
          <ol class="steps">${admissionSteps.map(([title, description]) => `<li><h3>${title}</h3><p>${description}</p></li>`).join('')}</ol>
        </div>
        <aside class="info-card admissions-kit"><h2>Application documents</h2><p>Download the form and review the school’s published fee structure and academic calendar.</p>
          ${documentGroup(documents.admissions)}
          ${link('Talk to Admissions', '#enquiry', 'button button-blue')}
        </aside>
      </div></section>
      <section class="section section-tint" id="enquiry"><div class="shell split enquiry-layout">
        <div>${brief('ADMISSION ENQUIRY', 'Talk to our admissions team', 'Ask about class availability, entrance assessments, boarding or a campus visit.')}
          <p class="contact-line">${icon('phone')} <a href="${school.phones[0].href}">${school.phones[0].label}</a></p>
          <p class="contact-line">${icon('mail')} <a href="mailto:${school.email}">${school.email}</a></p>
          ${link('Directions to the school', school.maps, 'text-link', 'external')}
        </div>
        ${options.netlify ? `<form class="enquiry-form" name="admissions" method="post" action="/enquiry-received/" data-netlify="true" netlify-honeypot="office-name">
          <input type="hidden" name="form-name" value="admissions"><p hidden><label>Leave this empty <input name="office-name" tabindex="-1" autocomplete="off"></label></p>` :
          `<form class="enquiry-form" data-email-form data-email="${school.email}" action="mailto:${school.email}" method="post" enctype="text/plain">`}
          <div class="form-grid">
            <label>Parent or guardian name <input name="parent" autocomplete="name" required maxlength="80"></label>
            <label>Email address <input name="email" type="email" autocomplete="email" required maxlength="120"></label>
            <label>Phone number <span>(optional)</span> <input name="phone" type="tel" autocomplete="tel" maxlength="25"></label>
            <label>Class of interest <select name="class" required><option value="">Select a class</option>${['Nursery', 'LKG', 'UKG', ...Array.from({ length: 12 }, (_, index) => 'Class ' + (index + 1))].map((grade) => '<option>' + grade + '</option>').join('')}</select></label>
          </div>
          <label>Your question <textarea name="question" rows="4" required maxlength="600"></textarea></label>
          <p class="form-note">${options.netlify ? 'We’ll use your contact details to respond to your enquiry.' : 'This opens an email draft for you to send to the school office.'} Please leave out identity numbers and documents.</p>
          <button class="button button-blue" type="submit">${options.netlify ? 'Send enquiry' : 'Open email draft'} ${icon('arrow')}</button>
          <p class="form-status" role="status" hidden></p>
        </form>
      </div></section>
      <section class="section"><div class="shell split"><div>${brief('FREQUENTLY ASKED QUESTIONS', 'Before you apply')}</div>
        ${accordion([
          details('Where do I submit the application?', 'Submit the completed form and supporting documents at the school office on Malwar Road, near Toll Plaza, Sasaram.'),
          details('What documents should I bring?', 'Contact the office for the checklist for your class. Previous school records and a transfer certificate may be required for transfers.'),
          details('Where can I find the fee structure?', 'The published fee structure is in Application documents above. For updated fees and residential charges, please contact the admissions office.', 'fees'),
          details('Can I visit the campus before applying?', 'Yes. Call or email the school office to arrange a time and find out where to report when you arrive.'),
        ])}
      </div></section>`,
  },
  'gallery/': {
    title: 'Photo Gallery', description: 'See campus photographs, sports activities and school events at G.S. Residential School.',
    render: ({ masthead, galleryGrid, lightbox }) => `
      ${masthead('Gallery', 'G.S. in pictures', 'Scenes from the campus, sports field and school stage.', 'sports')}
      <section class="section" id="events"><div class="shell">
        <div class="filter-bar" aria-label="Filter photos">${['All photos', 'Campus', 'Sports', 'Events'].map((label, index) => `<button data-category-filter="${label}" aria-pressed="${index === 0}">${label}</button>`).join('')}</div>
        <p class="visually-hidden" data-gallery-status aria-live="polite"></p>
        ${galleryGrid()}
      </div></section>${lightbox()}`,
  },
  'contact/': {
    title: 'Contact and Directions', description: 'Call or email G.S. Residential School. Find directions to Malwar Road, near Toll Plaza, Sasaram, Bihar.',
    render: ({ masthead, brief, link, photo }) => `
      ${masthead('Contact', 'Come and meet us', 'Get in touch with the school office or find your way to our campus in Sasaram.')}
      <section class="section" id="visit"><div class="shell welcome-grid">
        <div>${brief('SCHOOL OFFICE', 'Visit G.S. Residential School')}
          <div class="contact-details">
            <div class="contact-line">${icon('pin')} <address>${school.address}</address></div>
            <div class="contact-line">${icon('phone')} <div>${school.phones.map(({ label, href }) => `<a href="${href}">${label}</a>`).join('<br>')}</div></div>
            <div class="contact-line">${icon('mail')} <a href="mailto:${school.email}">${school.email}</a></div>
          </div>
          <div class="button-row">${link('Open in Google Maps', school.maps, 'button button-blue', 'external')}${link('Admission enquiries', 'admissions/#enquiry')}</div>
        </div>
        <figure class="welcome-photo">${photo('campus', 'loading="lazy" decoding="async"')}<figcaption>${icon('pin')} Malwar Road, Sasaram</figcaption></figure>
      </div></section>`,
  },
  'downloads/': {
    title: 'Parent Downloads', description: 'Download the admissions form, fee structure, academic calendar and published school documents.',
    render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead('Downloads', 'Parent downloads', 'Find forms, calendars, fees and school documents in one place.')}
      <section class="section"><div class="shell">${brief('FORMS & INFORMATION', 'Download a document')}
        ${documentGroup(documents.admissions)}
      </div></section>
      <section class="section section-tint"><div class="shell cards two">
        <article class="info-card"><h2>Mandatory Public Disclosure</h2><p>Affiliation records, school certificates and published academic and infrastructure information.</p>${link('View school disclosures', 'mandatory-public-disclosure/')}</article>
        <article class="info-card"><h2>Transfer Certificates</h2><p>Find the school’s transfer certificate service and office contacts.</p>${link('Transfer Certificate', 'tc/')}</article>
      </div></section>`,
  },
  'notices/': {
    title: 'School Notices', description: 'Find the published academic calendar, fee structure and admissions information.',
    render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead('School Notices', 'School notices', 'Published information for parents and prospective families.')}
      <section class="section"><div class="shell">
        ${brief('PUBLISHED INFORMATION', 'Calendar, fees and admissions')}
        ${documentGroup(documents.admissions)}
        <div class="section-actions">${link('Find out how to apply', 'admissions/')}</div>
      </div></section>`,
  },
  'mandatory-public-disclosure/': {
    title: 'Mandatory Public Disclosure', description: 'CBSE affiliation documents, school information, published Class X results and infrastructure details.',
    render: ({ masthead, brief, documentGroup, link }) => `
      ${masthead('Public Disclosure', 'Mandatory Public Disclosure', 'School details, CBSE records and published documents.')}
      <section class="section disclosure"><div class="shell">
        ${brief('CBSE DISCLOSURE', 'General information')}
        ${table('General information', ['Information', 'Details'], [
          ['School name', school.name], ['Affiliation number', '330680'], ['School code', '65677'],
          ['Address', school.address], ['Principal', 'Mrs. Ganga Gurung'],
          ['School email', '<a href="mailto:' + school.email + '">' + school.email + '</a>'],
          ['Disclosure contact', '<a href="tel:+918298999397">+91 82989 99397</a> / <a href="' + school.phones[0].href + '">' + school.phones[0].label + '</a>'],
        ])}
        <h2>Certificates and registration</h2>${documentGroup(documents.certificates)}
        <div class="section-actions">${link('Official CBSE school record', school.cbseRecord, 'text-link', 'external')}</div>
        <h2>Academics and administration</h2>${documentGroup(documents.academic)}
        <h2>Class X results</h2>
        ${table('Published Class X results', ['Academic year', 'Registered', 'Passed', 'Published pass rate'], [
          ['2022–23', '77', '69', '90%'], ['2024–25', '97', '89', '92%'], ['2025–26', '104', '96', '93%'],
        ])}
        <p class="small">Pass rates are shown as published by the school.</p>
        <h2>Infrastructure</h2>
        ${table('Campus infrastructure', ['Facility', 'Details'], [
          ['Campus area', '13,233.22 m²'], ['Classrooms', '25'], ['Laboratories', '5 laboratories and 1 computer laboratory'],
          ['Internet', 'Available'], ['Toilets for girls', '20'], ['Toilets for boys', '20'],
        ])}
        <div class="section-actions">${link('Infrastructure inspection video', school.inspectionVideo, 'text-link', 'external')}</div>
      </div></section>`,
  },
  'tc/': {
    title: 'Transfer Certificate', description: 'Find out how to look up or request a transfer certificate from G.S. Residential School.',
    render: ({ masthead, brief, link }, { transferPortal }) => `
      ${masthead('Transfer Certificate', 'Transfer Certificate', 'Use the school’s transfer certificate service or contact the office for help.')}
      <section class="section"><div class="shell split">
        <div>${brief('STUDENT RECORDS', 'Find or request a certificate', transferPortal
          ? 'Have the student’s admission number ready before opening the school’s certificate service.'
          : 'Contact the school office to request a transfer certificate or ask about one that has already been issued. Have the admission number ready for the office to verify the record.')}</div>
        <div class="info-card"><h2>Transfer certificate help</h2><p>For help with a request, call <a href="${school.phones[0].href}">${school.phones[0].label}</a>.</p>
          ${transferPortal ? link('Open certificate lookup', escape(transferPortal), 'button button-blue', 'external') : link('Contact the school office', 'contact/', 'button button-blue')}</div>
      </div></section>`,
  },
  'privacy/': {
    title: 'Privacy', description: 'How G.S. Residential School handles information when you make an enquiry.',
    render: ({ masthead, link }, { netlify }) => `
      ${masthead('Privacy', 'Website privacy', 'Information about using this site and contacting the school.')}
      <section class="section"><div class="shell prose">
        <h2>Admissions and contact enquiries</h2>
        <p>The admissions form asks for a parent or guardian’s contact details, the class of interest and a question. The school uses the information you send to respond to your enquiry. ${netlify ? 'Web form submissions are processed through Netlify Forms.' : 'The form prepares a draft in your email application for you to send.'}</p>
        <p>For identity documents, school records and other sensitive details, speak directly with the school office about how to submit them.</p>
        <h2>External services</h2><p>Links to maps, videos and a school services portal may take you to third-party sites with their own privacy practices.</p>
        ${link('Contact the school office', 'contact/')}
      </div></section>`,
  },
  'enquiry-received/': {
    title: 'Enquiry Received', description: 'Admissions enquiry confirmation.', noIndex: true,
    render: ({ masthead, link }) => `${masthead('Admissions', 'Thank you for your enquiry', 'The admissions office will use the contact details you provided to reply.')}
      <section class="section"><div class="shell">${link('Back to Admissions', 'admissions/', 'button button-blue')}</div></section>`,
  },
  '404.html': {
    title: 'Page Not Found', description: 'Find your way back to the G.S. Residential School website.', noIndex: true,
    render: ({ masthead, link }) => `${masthead('Page not found', 'This page could not be found', 'The page may have moved. Use the links below to get back to the school website.')}
      <section class="section"><div class="shell button-row">${link('Return home', '', 'button button-blue')}${link('Parent downloads', 'downloads/')}</div></section>`,
  },
};
