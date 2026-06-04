import type { Metadata } from "next";
import { SITE } from "./site";

/** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.hotelshreeharianant.com) */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://www.hotelshreeharianant.com";

export const DEFAULT_OG_IMAGE = "https://i.postimg.cc/fW6dCFKQ/Image01.jpg";

export const SITE_KEYWORDS = [
  "Hotel Shree Hari Anant",
  "hotel shree hari anant badrinath",
  "shree hari anant hotel",
  "badrinath hotel",
  "hotel near badrinath temple",
  "best hotel badrinath",
  "budget hotel badrinath",
  "pilgrim hotel badrinath",
  "badrinath accommodation",
  "char dham hotel",
  "hotel in badrinath uttarakhand",
  "badrinath room booking",
  "badrinath hotel booking",
  "himalayan hotel badrinath",
] as const;

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonical = `${SITE_URL}${path === "/" ? "" : path}`;
  const allKeywords = [...new Set([...SITE_KEYWORDS, ...keywords])];
  const ogTitle =
    path === "/" ? title : `${title} | ${SITE.name}`;

  return {
    title:
      path === "/"
        ? { absolute: title }
        : title,
    description,
    keywords: allKeywords,
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    publisher: SITE.name,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: SITE.name,
      title: ogTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — Badrinath Himalayan hotel`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    other: {
      "geo.region": "IN-UT",
      "geo.placename": "Badrinath",
      "geo.position": "30.737462;79.496421",
      ICBM: "30.737462, 79.496421",
    },
  };
}

/** Per-route SEO copy */
export const PAGE_SEO = {
  home: {
    title:
      "Hotel Shree Hari Anant Badrinath | Best Hotel Near Badrinath Temple — Book Now",
    description:
      "Hotel Shree Hari Anant — premium stay in Badrinath near the temple. Hot water, Wi‑Fi, parking, vegetarian meals. Book rooms for Char Dham yatra. Call +91 75790 00878.",
    path: "/",
  },
  rooms: {
    title: "Rooms & Tariffs",
    description:
      "Deluxe, standard, and family rooms at Hotel Shree Hari Anant Badrinath. Geyser bathrooms, mountain views, fair tariffs for pilgrims. Reserve online.",
    path: "/rooms",
  },
  about: {
    title: "About Us",
    description:
      "Discover Hotel Shree Hari Anant — devoted hospitality for Badrinath pilgrims. Prime location, clean rooms, experienced staff, and Char Dham guidance.",
    path: "/about",
  },
  gallery: {
    title: "Photo Gallery",
    description:
      "View rooms, amenities, and Himalayan scenery at Hotel Shree Hari Anant Badrinath — your stay near Badrinath Temple.",
    path: "/gallery",
  },
  nearby: {
    title: "Nearby Places",
    description:
      "Explore Badrinath Temple, Mana Village, Tapt Kund, Vasudhara Falls, and Charan Paduka — all near Hotel Shree Hari Anant.",
    path: "/nearby",
  },
  booking: {
    title: "Book a Room",
    description:
      "Reserve your room at Hotel Shree Hari Anant Badrinath. Submit dates online — we confirm by phone. Near Badrinath Temple.",
    path: "/booking",
  },
  contact: {
    title: "Contact",
    description:
      "Contact Hotel Shree Hari Anant Badrinath: +91 75790 00878, email, Google Maps location, check-in times. 24/7 support in season.",
    path: "/contact",
  },
  admin: {
    title: "Admin",
    description: "Booking administration",
    path: "/admin",
    noIndex: true,
  },
} as const;
