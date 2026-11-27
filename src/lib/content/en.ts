import { sectionIds, siteConfig } from "../site";
import type { SiteContent } from "../../types/content";

const websiteFeatures = [
  "2 pages",
  "Modern design",
  "Works well on phones, tablets and computers",
  "One language (English)",
  "Simple ways for customers to get in touch",
  "Domain registration for the first year (basic cost around €20/year)",
  "Two rounds of revisions",
];

export const enContent: SiteContent = {
  locale: "en",
  metadata: {
    title: "Web design for Cypriot SMEs | One Page Cyprus",
    description: "Modern websites for Cypriot businesses and freelancers",
  },
  header: {
    brand: siteConfig.name,
    homeHref: "/en",
    navigation: [
      { label: "Process", href: `#${sectionIds.process}` },
      { label: "Pricing", href: `#${sectionIds.packages}` },
      { label: "Example", href: `#${sectionIds.examples}` },
    ],
    navigationLabel: "Primary navigation",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
    cta: { label: "Get in touch", href: `#${sectionIds.contact}` },
    localeSwitch: {
      label: "Ελληνικά",
      href: "/",
      ariaLabel: "Switch language to Greek",
    },
  },
  hero: {
    title: "Web design that speaks to the",
    highlightedTitle: "Cypriot audience",
    primaryCta: { label: "Get in touch", href: `#${sectionIds.contact}` },
    secondaryCta: { label: "See pricing", href: `#${sectionIds.packages}` },
    trustNote:
      "For SMEs and freelancers who need a strong online presence in Cyprus.",
  },
  packages: {
    title: "Yes, but... how much?",
    description: "",
    packages: [
      {
        name: "Basic",
        price: "€450",
        bestFor: "",
        description:
          "You provide all the website content or I draft the copy with AI for you to review and approve.",
        contentCondition: "",
        includesLabel: "INCLUDES",
        includes: websiteFeatures,
      },
      {
        name: "Complete",
        price: "€850",
        bestFor: "",
        description:
          "I research your business and competitors, work out what should be included and how to structure it, and I deliver a complete website for your review.",
        recommendedLabel: "Recommended",
        includesLabel: "INCLUDES",
        includes: ["Everything included in Basic but.."],
      },
      {
        name: "Need more?",
        price: "",
        bestFor: "",
        description: "",
        includesLabel: "OPTIONS",
        includes: [
          "Additional pages",
          "A contact form",
          "Additional revisions and changes",
          "A photo gallery",
          "Analytics and reporting so you can see who visits your site",
          "Additional languages (Greek, Russian or Spanish)",
          "Specific features, such as bookings or online orders",
          "Ongoing support for content changes/additions",
        ],
      },
    ],
    note: "",
  },
  process: {
    title: "The Process",
    description:
      "The whole process usually takes around 1–2 weeks and we will stay in touch throughout.",
    steps: [
      {
        title: "I understand your business",
        description:
          "We talk about what you do, what you need, who your customers are and whether it makes sense for us to work together.",
      },
      {
        title: "You send me the essentials",
        description:
          "Your logo, photos, processes and anything else you already have.",
      },
      {
        title: "I build your website",
        description:
          "I create your website and we make any changes you would like.",
      },
      {
        title: "Payment and we go live",
        description:
          "We choose the name you want (for example, onepage.com.cy), you pay me, and we go online.",
      },
    ],
  },
  examples: {
    title: "What your website could look like",
    project: {
      featuredLabel: "EXAMPLE",
      name: "LVG Blinds",
      description:
        "A website for a company providing indoor and outdoor shading solutions.",
      highlights: [
        "A clear presentation of the services",
        "Products shown with photographs",
        "Simple ways for customers to get in touch",
      ],
      ctaLabel: "View website",
      website: "https://www.lvgblinds.com",
      desktopImage: "/images/lvg-blinds-desktop.jpg",
      desktopImageAlt: "The LVG Blinds website on a desktop computer",
      mobileImage: "/images/lvg-blinds-mobile.jpg",
      mobileImageAlt: "The LVG Blinds website on a mobile phone",
    },
  },
  whyUs: {
    title: "Why work with me",
    description: `Hey, I’m Kyriakos and I’ve been building websites on the side for 7 years now, with my main career being in Business and Project Development.

My goal with a website is creating a professional digital image of your business that aligns with your brand and turns visitors into customers.

What do you have in mind?`,
    image: "/images/masonou.jpeg",
    imageAlt: "Kyriakos Masonou",
    linkedInLabel: "Kyriakos Masonou on LinkedIn",
    instagramLabel: "Kyriakos Masonou on Instagram",
  },
  contact: {
    title: "Tell me what you need",
    whatsappCtaLabel: "Message me on WhatsApp",
    whatsappMessage:
      "Hey Kyriakos! I’m interested in a website for my business.",
    formDividerLabel: "or",
    selectPlaceholder: "Select an option",
    requiredFieldMessage: "This field is required.",
    emailInvalidMessage: "Please enter a valid email address.",
    formFields: [
      {
        name: "name",
        label: "Name",
        type: "text",
        placeholder: "",
        required: true,
      },
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "",
        required: true,
      },
      {
        name: "phone",
        label: "Phone number",
        type: "tel",
        placeholder: "",
        required: true,
      },
      {
        name: "preferredCommunication",
        label: "How would you prefer me to get in touch?",
        type: "select",
        options: [
          { label: "WhatsApp", value: "whatsapp", preferred: true },
          { label: "Viber", value: "viber" },
          { label: "Email", value: "email" },
        ],
      },
      {
        name: "businessName",
        label: "Business name",
        type: "text",
        placeholder: "",
      },
      {
        name: "existingWebsite",
        label: "Do you already have a website?",
        type: "select",
        options: [
          { label: "No", value: "no" },
          { label: "Yes", value: "yes" },
        ],
      },
      {
        name: "needs",
        label: "Any details?",
        type: "textarea",
        placeholder:
          "Briefly describe what your business does. If you already have a website or social-media pages for your business (Instagram or Facebook), send them here.",
      },
    ],
    ctaLabel: "Send",
  },
  footer: {
    brand: siteConfig.name,
    tagline: "Straightforward websites for small businesses in Cyprus",
    localeLinks: [
      { label: "Greek", href: "/" },
      { label: "English", href: "/en" },
    ],
    email: siteConfig.email,
  },
};
