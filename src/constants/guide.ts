/**
 * Official dengue references shown on the Guide tab.
 * To update: edit an entry below, then change GUIDE_LAST_REVIEWED.
 */
export const GUIDE_LAST_REVIEWED = "21 December 2026";

export type GuideStatus = "current" | "superseded" | "check";

export type GuideResource = {
  id: string;
  title: string;
  publisher: string;
  /** Edition or year, as printed by the publisher. */
  edition: string;
  description: string;
  format: "PDF" | "Website";
  url: string;
  status?: GuideStatus;
};

export type GuideSection = { title: string; resources: GuideResource[] };

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    title: "Clinical guidelines",
    resources: [
      {
        id: "cpg-adult-4",
        title: "Management of Dengue in Adults",
        publisher: "MOH Malaysia, via Academy of Medicine",
        edition: "4th Edition, 2026",
        description:
          "Full guideline, quick reference and training module. Find it under Infectious Diseases.",
        format: "Website",
        url: "https://www.acadmed.org.my/index.cfm?menuid=67",
        status: "current",
      },
      {
        id: "cpg-children-2",
        title: "Management of Dengue in Children",
        publisher: "MOH Malaysia, via Academy of Medicine",
        edition: "2nd Edition, 2020",
        description:
          "Paediatric guideline on the same page. This calculator is for adults only.",
        format: "Website",
        url: "https://www.acadmed.org.my/index.cfm?menuid=67",
        status: "current",
      },
      {
        id: "cpg-adult-3",
        title: "Management of Dengue Infection in Adults",
        publisher: "MOH Malaysia, via Johor State Health Department",
        edition: "3rd Edition, 2015",
        description:
          "Replaced by the 4th Edition. Kept here because this calculator's formulas are based on it.",
        format: "PDF",
        url: "https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2023/02/CPG-Dengue-Adult.pdf",
        status: "superseded",
      },
      {
        id: "moh-cpg-list",
        title: "All MOH Clinical Practice Guidelines",
        publisher: "MOH Malaysia",
        edition: "Updated by MOH",
        description: "Check here for new editions.",
        format: "Website",
        url: "https://www.moh.gov.my/en/publications-and-reports/policies-act-policies-guide-lines/penerbitan-klinikal/senarai-penerbitan-klinikal/panduan-amalan-klinikal-cpg",
      },
    ],
  },
  {
    title: "Notification and control",
    resources: [
      {
        id: "notification-form",
        title: "Infectious Disease Notification Form",
        publisher: "MOH Malaysia, via Johor State Health Department",
        edition: "Rev. 2010",
        description:
          "Borang Notifikasi Penyakit Berjangkit. Confirm the current form with your district health office.",
        format: "PDF",
        url: "https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2023/02/Borang_Notifikasi_Penyakit_Berjangkit_Rev_2010.pdf",
        status: "check",
      },
      {
        id: "moh-disease-control",
        title: "MOH Disease Control Publications",
        publisher: "MOH Malaysia",
        edition: "Updated by MOH",
        description:
          "Includes the National Dengue Prevention and Control Strategic Plan 2022–2026.",
        format: "Website",
        url: "https://www.moh.gov.my/en/publications-and-reports/policies-act-policies-guide-lines/penerbitan-klinikal/senarai-penerbitan-klinikal/pengurusan-kesihatan-kawalan-penyakit",
      },
    ],
  },
  {
    title: "Outbreaks and hotspots",
    resources: [
      {
        id: "idengue",
        title: "iDengue",
        publisher: "MOH Malaysia and Malaysian Space Agency",
        edition: "Live portal",
        description: "Dengue hotspots, outbreak areas and case statistics.",
        format: "Website",
        url: "https://idengue.mysa.gov.my/",
      },
    ],
  },
  {
    title: "Vaccine",
    resources: [
      {
        id: "npra-qdenga",
        title: "Qdenga: Frequently Asked Questions",
        publisher: "NPRA, MOH Malaysia",
        edition: "May 2024",
        description:
          "Conditional registration was granted on 8 February 2024 for two years. Confirm the current status with NPRA.",
        format: "PDF",
        url: "https://www.npra.gov.my/media/attachments/2024/05/21/dengue-vaccine-qdenga---frequently-asked-questions.pdf",
        status: "check",
      },
    ],
  },
  {
    title: "For patients",
    resources: [
      {
        id: "infosihat",
        title: "Demam Denggi",
        publisher: "Info Sihat, MOH Malaysia",
        edition: "Bahasa Melayu",
        description: "Public information to share with patients and families.",
        format: "Website",
        url: "https://infosihat.moh.gov.my/demam-denggi.html",
      },
    ],
  },
  {
    title: "International",
    resources: [
      {
        id: "who-arboviral-2025",
        title: "Clinical Management of Arboviral Diseases",
        publisher: "World Health Organization",
        edition: "2025",
        description:
          "Covers dengue, chikungunya, Zika and yellow fever. Follow Malaysian guidance where they differ.",
        format: "Website",
        url: "https://www.who.int/publications/i/item/9789240111110",
      },
    ],
  },
];
