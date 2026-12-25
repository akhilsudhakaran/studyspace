// Facts about Study Space that appear in more than one place. Change them here, once.
export const site = {
  name: "Study Space",
  url: "https://mystudyspace.org",
  tagline: "Bloom Beyond Grades",
  strapline: "Bridging the gap between knowledge and success, online and offline",
  description:
    "Online tuition in Kerala for CBSE, ICSE and State Board students. Learn with expert tutors through flexible, personalized online classes.",
  phone: { label: "+91 98950 23504", href: "tel:+919895023504" },
  whatsapp: { label: "+91 97462 34956", number: "919746234956", href: "https://wa.me/919746234956" },
  email: "mystudyspace.org@gmail.com",
  address: "Vasanth Nagar Rd, Kaloor, Kochi",
  hours: "9 AM – 5 PM, Monday – Saturday",
  mapLink: "https://maps.google.com/?cid=15964007505739868514",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.03950297432!2d76.6270323!3d10.0135958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07e7d29aa23ce9%3A0xdd8b8c3edb4b6962!2sStudy%20Space!5e0!3m2!1sen!2sin!4v1747301128060!5m2!1sen!2sin",
  social: [
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/share/16KgqMLznp/" },
    { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/studyspace.tuition" },
    { name: "YouTube", icon: "youtube", href: "https://youtube.com/@studyspace4772" },
  ],
  usefulLinks: [
    { name: "CBSE", href: "https://www.cbse.gov.in/" },
    { name: "HSS", href: "https://www.hsslive.in/" },
  ],
  rating: { score: "4.8", count: 105 },
  // Carried over from the old site so analytics and Search Console keep working.
  analyticsId: "G-M0S0NN22GK",
  verification: [
    "MmtsxZwgUZP1jA96Cz0d8nIbRAxBEERGoF6twkhu8QQ",
    "hClWo5ii-bxRj0CQGbgHuzAFtZVm5QCzhDh800-j_kQ",
    "o1o4-fNuYsX67PwxwnOWfip800YjpSgHtGrh5WDNNto",
  ],
};

export const nav = [
  { label: "About", href: "/about-us-study-from-home-tuition/" },
  { label: "Services", href: "/online-tuition-services-kerala/" },
  { label: "Courses", href: "/online-platform-for-learning/" },
  { label: "Fees", href: "/pricing/" },
  { label: "Blog", href: "/online-tuition-in-kerala/" },
  { label: "Contact", href: "/contact-online-tuition-kerala/" },
];
export const contactHref = "/contact-online-tuition-kerala/";
export const blogHref = "/online-tuition-in-kerala/";

// The staircase on the home page. `band` decides which programmes and fees apply.
export const classes = ["LKG", "UKG", ...Array.from({ length: 12 }, (_, i) => String(i + 1))].map((c, i) => ({
  value: c,
  label: /KG/.test(c) ? c : `Class ${c}`,
  band: i <= 5 ? "lower" : i <= 8 ? "middle" : "upper",
}));
export type Band = "lower" | "middle" | "upper";
