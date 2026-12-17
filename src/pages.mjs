import home from "./pages/home.mjs";
import about from "./pages/about.mjs";
import academics from "./pages/academics.mjs";
import campusLife from "./pages/campus-life.mjs";
import hostel from "./pages/hostel.mjs";
import admissions from "./pages/admissions.mjs";
import gallery from "./pages/gallery.mjs";
import contact from "./pages/contact.mjs";
import downloads from "./pages/downloads.mjs";
import notices from "./pages/notices.mjs";
import mandatoryPublicDisclosure from "./pages/mandatory-public-disclosure.mjs";
import tc from "./pages/tc.mjs";
import privacy from "./pages/privacy.mjs";
import enquiryReceived from "./pages/enquiry-received.mjs";
import missing from "./pages/missing.mjs";

export const pages = {
  "": home,
  "about/": about,
  "academics/": academics,
  "campus-life/": campusLife,
  "hostel/": hostel,
  "admissions/": admissions,
  "gallery/": gallery,
  "contact/": contact,
  "downloads/": downloads,
  "notices/": notices,
  "mandatory-public-disclosure/": mandatoryPublicDisclosure,
  "tc/": tc,
  "privacy/": privacy,
  "enquiry-received/": enquiryReceived,
  "404.html": missing,
};
