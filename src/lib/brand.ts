/**
 * Brand Configuration
 * Centralized brand identity, copy, and configuration
 * Update this file to change brand messaging across the entire site
 */

export const brand = {
  // Identity
  name: "Shekhar Khadka",
  title: "Entrepreneur • Digital Marketer • Product Creator",
  tagline: "Building digital businesses, products, and audiences in the creator economy.",

  // SEO & Metadata
  siteName: "Shekhar Khadka",
  siteUrl: "https://shekharkhadka.com",
  description: "Entrepreneur, digital marketer, and digital product creator. Sharing insights on building online businesses, audience growth, and the creator economy.",
  ogImage: "/og-image.jpg",

  // Professional positioning
  positioning: {
    primary: "I build and grow digital businesses. From creating and selling digital products to building audiences and helping others do the same — I operate at the intersection of marketing, product, and entrepreneurship.",
    roles: [
      "Entrepreneur",
      "Digital Marketer",
      "Digital Product Creator",
      "Business Builder"
    ],
    focusAreas: [
      "Digital Product Creation & Sales",
      "Audience Building & Content Marketing",
      "Online Business Systems",
      "Creator Economy Strategies",
      "Marketing Funnels & Automation"
    ]
  },

  // Contact
  contact: {
    email: "shekharkhadka455@gmail.com",
    location: "Remote Worldwide",
    linkedin: "https://linkedin.com/in/shekharkhadka",
    github: "https://github.com/shekharkhadka",
    twitter: "https://twitter.com/shekharkhadka",
  },

  // Navigation
  navigation: [
    { name: "Home", href: "/" },
    // { name: "Ventures", href: "/work" },
    { name: "Businesses", href: "/businesses" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    // { name: "Insights", href: "/insights" },
    { name: "Contact", href: "/contact" },
  ],

  // CTAs
  cta: {
    primary: "Let's Work Together",
    secondary: "Explore My Work",
    contact: "Start a Conversation",
  },

  // Social proof placeholder
  testimonials: [
    // Add real testimonials here
    // { quote: "...", author: "...", role: "...", company: "..." }
  ],
} as const;

export type BrandConfig = typeof brand;