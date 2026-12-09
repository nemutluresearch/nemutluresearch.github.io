/*
  NEMERIQ team directory
  Add new profile objects to researchers or students below.
  Keep both English (en) and Turkish (tr) text for the bilingual site.
  Optional fields: interests (array), links (array), photo (relative image path).
*/
window.NEMERIQ_TEAM = {
  researchers: [
    {
      name: "Ömer Faruk Nemutlu",
      role: {
        en: "Founder & Research Lead",
        tr: "Kurucu ve Araştırma Yürütücüsü"
      },
      affiliation: {
        en: "Bingöl University · Visiting Assistant Researcher, UCLA (2026–2027)",
        tr: "Bingöl Üniversitesi · UCLA Misafir Araştırmacı (2026–2027)"
      },
      bio: {
        en: "Works at the intersection of earthquake engineering, structural dynamics, seismic risk and artificial intelligence.",
        tr: "Deprem mühendisliği, yapı dinamiği, sismik risk ve yapay zekâ kesişiminde çalışmalar yürütmektedir."
      },
      interests: [
        { en: "Earthquake Engineering", tr: "Deprem Mühendisliği" },
        { en: "Structural Dynamics", tr: "Yapı Dinamiği" },
        { en: "Seismic Risk & Loss", tr: "Sismik Risk ve Kayıp" },
        { en: "Artificial Intelligence", tr: "Yapay Zekâ" }
      ],
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/scholar?q=%22Omer+Faruk+Nemutlu%22" }
      ]
    }
  ],
  students: [
    // Add student profiles here using the same structure as the researcher example.
  ]
};
