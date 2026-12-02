export const siteConfig = {
  name: "NLETA",
  fullName: "National Lift & Escalator Testing Agency",
  description:
    "Engineering services, lift and escalator safety, technical training, and digital governance.",
  url: "https://www.nleta.org.in",
};

export const mainNavigation = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Engineering Services", href: "/engineering-services" },
      { label: "Services by Sector", href: "/sectors" },
      { label: "Lift & Other Industries", href: "/industries" },
    ],
  },
  { label: "Training & Certifications", href: "/training" },
  { label: "Employment Connect", href: "/employment" },
];

export const footerNavigation = [
  { label: "Knowledge Centre", href: "/knowledge-centre" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Certifications", href: "/certifications" },
  { label: "Documents", href: "/documents" },
];
